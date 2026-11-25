import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useMemo, useRef, useEffect, useState } from "react";
import * as THREE from "three";

/**
 * THE KEEPER OF ORIGIN — Soryth's master character.
 * Procedural placeholder: swap <KeeperModel/> for a GLB later; keep the same props.
 */
export type KeeperProps = {
  /** 0 = hidden in darkness, 1 = fully revealed. Read every frame. */
  reveal: { current: number };
  framing?: "hero" | "origin";
};

const GOLD = new THREE.Color("#B8904A");
const PLUM = new THREE.Color("#4F294E");
const FLOAT_AMP = 0.06;
const RING_SPEED = 0.12;

class Lemniscate extends THREE.Curve<THREE.Vector3> {
  constructor(private s = 1) { super(); }
  override getPoint(t: number, target = new THREE.Vector3()) {
    const a = t * Math.PI * 2;
    const d = 1 + Math.sin(a) ** 2;
    return target.set((this.s * Math.cos(a)) / d, (this.s * Math.sin(a) * Math.cos(a)) / d, 0.18 * this.s * Math.sin(a));
  }
}

function useReducedMotion() {
  const [r, setR] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    setR(m.matches);
  }, []);
  return r;
}

function KeeperModel({ reveal, still }: { reveal: KeeperProps["reveal"]; still: boolean }) {
  const root = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const infinity = useRef<THREE.Group>(null);
  const key = useRef<THREE.PointLight>(null);
  const goldMat = useRef<THREE.MeshPhysicalMaterial>(null);

  // Faceless architectural helmet — a lathe silhouette, tall and narrow, cut by a vertical slit.
  const helmet = useMemo(() => {
    const pts: THREE.Vector2[] = [];
    const prof: [number, number][] = [
      [0.0, -1.55], [0.32, -1.5], [0.42, -1.25], [0.36, -1.0], [0.5, -0.7], [0.66, -0.25],
      [0.72, 0.2], [0.7, 0.6], [0.6, 0.95], [0.42, 1.25], [0.2, 1.48], [0.0, 1.58],
    ];
    prof.forEach(([x, y]) => pts.push(new THREE.Vector2(x, y)));
    const g = new THREE.LatheGeometry(pts, 7, Math.PI * 0.08, Math.PI * 1.84); // heptagonal facets, open front seam
    g.computeVertexNormals();
    return g;
  }, []);
  const inner = useMemo(() => new THREE.LatheGeometry(
    [[0, -1.2], [0.4, -0.8], [0.55, 0], [0.48, 0.8], [0, 1.25]].map(([x, y]) => new THREE.Vector2(x!, y!)), 24), []);
  const loop = useMemo(() => new THREE.TubeGeometry(new Lemniscate(1.9), 300, 0.05, 12, true), []);
  const loopThin = useMemo(() => new THREE.TubeGeometry(new Lemniscate(2.1), 300, 0.012, 6, true), []);
  const ribs = useMemo(() => Array.from({ length: 5 }, (_, i) => -0.9 + i * 0.45), []);

  useFrame((state, dt) => {
    const d = Math.min(dt, 0.05);
    const t = state.clock.elapsedTime;
    const r = THREE.MathUtils.clamp(reveal.current, 0, 1);
    if (root.current) {
      root.current.position.y = still ? 0 : Math.sin(t * 0.5) * FLOAT_AMP;
      root.current.scale.setScalar(0.92 + r * 0.08);
    }
    if (head.current && !still) {
      const px = state.pointer.x, py = state.pointer.y;
      head.current.rotation.y = THREE.MathUtils.damp(head.current.rotation.y, px * 0.35 + Math.sin(t * 0.2) * 0.08, 1.5, d);
      head.current.rotation.x = THREE.MathUtils.damp(head.current.rotation.x, -py * 0.12, 1.5, d);
    }
    if (infinity.current && !still) {
      infinity.current.rotation.z += d * RING_SPEED;
      infinity.current.rotation.y = Math.sin(t * 0.3) * 0.25;
    }
    if (key.current) {
      key.current.position.x = THREE.MathUtils.damp(key.current.position.x, state.pointer.x * 3, 2, d);
      key.current.position.y = THREE.MathUtils.damp(key.current.position.y, 1 + state.pointer.y * 2, 2, d);
      key.current.intensity = r * 18;
    }
    if (goldMat.current) goldMat.current.envMapIntensity = 0.15 + r * 1.1;
  });

  return (
    <group ref={root}>
      <pointLight ref={key} position={[2, 1, 3]} color="#F1D6A0" distance={12} decay={2} />
      <group ref={head}>
        <mesh geometry={helmet}>
          <meshPhysicalMaterial ref={goldMat} color={GOLD} metalness={1} roughness={0.32} clearcoat={0.3} clearcoatRoughness={0.4} side={THREE.DoubleSide} flatShading />
        </mesh>
        <mesh geometry={inner}>
          <meshPhysicalMaterial color="#120612" metalness={0.6} roughness={0.5} sheen={1} sheenColor={PLUM} />
        </mesh>
        {ribs.map((y, i) => (
          <mesh key={i} position={[0, y, 0]} rotation-x={Math.PI / 2}>
            <torusGeometry args={[0.6 + Math.cos(y) * 0.12, 0.008, 6, 64]} />
            <meshStandardMaterial color={GOLD} metalness={1} roughness={0.25} />
          </mesh>
        ))}
        {/* Infinity worn through the head: vertical figure-8 crossing at the brow */}
        <group ref={infinity} position={[0, 0.1, 0.35]} rotation={[0, 0, Math.PI / 2]}>
          <mesh geometry={loop}><meshStandardMaterial color="#D6AD63" metalness={1} roughness={0.18} /></mesh>
          <mesh geometry={loopThin} rotation-x={0.4}><meshStandardMaterial color="#B98BA7" metalness={0.9} roughness={0.35} /></mesh>
          <mesh><sphereGeometry args={[0.07, 24, 24]} /><meshStandardMaterial color="#F6EFE6" emissive="#D6AD63" emissiveIntensity={1.4} /></mesh>
        </group>
      </group>
    </group>
  );
}

function Dust({ count = 160 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const pos = useMemo(() => {
    const a = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) { a[i * 3] = (Math.random() - 0.5) * 8; a[i * 3 + 1] = (Math.random() - 0.5) * 6; a[i * 3 + 2] = (Math.random() - 0.5) * 4; }
    return a;
  }, [count]);
  useFrame((_, dt) => { if (ref.current) ref.current.rotation.y += Math.min(dt, 0.05) * 0.02; });
  return (
    <points ref={ref}>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[pos, 3]} /></bufferGeometry>
      <pointsMaterial size={0.018} color="#D6AD63" transparent opacity={0.5} depthWrite={false} />
    </points>
  );
}

function Rig({ framing }: { framing: "hero" | "origin" }) {
  useFrame((state, dt) => {
    const c = state.camera;
    const baseZ = framing === "hero" ? 6.6 : 7.4;
    c.position.x = THREE.MathUtils.damp(c.position.x, state.pointer.x * 0.3, 1.2, Math.min(dt, 0.05));
    c.position.y = THREE.MathUtils.damp(c.position.y, state.pointer.y * 0.2, 1.2, Math.min(dt, 0.05));
    c.position.z = baseZ;
    c.lookAt(0, framing === "origin" ? 0.3 : 0, 0);
  });
  return null;
}

export default function KeeperScene({ reveal, framing = "hero" }: KeeperProps) {
  const still = useReducedMotion();
  const [ready, setReady] = useState(false);
  return (
    <div className="absolute inset-0" data-scene-ready={ready ? "" : undefined}>
      <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0, 5], fov: 35 }} gl={{ antialias: true, alpha: true }}
        onCreated={() => setReady(true)} frameloop={still ? "demand" : "always"} eventSource={document.body} eventPrefix="client">
        <ambientLight intensity={0.05} />
        <directionalLight position={[-4, 2, -3]} intensity={1.2} color="#7A4A78" />
        <directionalLight position={[3, -2, 2]} intensity={0.3} color="#D6AD63" />
        <Environment resolution={128}>
          <Lightformer intensity={1.4} color="#F1D6A0" position={[0, 4, 2]} scale={[6, 1, 1]} />
          <Lightformer intensity={0.8} color="#4F294E" position={[-4, 0, 0]} rotation-y={Math.PI / 2} scale={[8, 3, 1]} />
          <Lightformer intensity={0.5} color="#B98BA7" position={[4, -1, -2]} rotation-y={-Math.PI / 2} scale={[6, 2, 1]} />
        </Environment>
        <KeeperModel reveal={reveal} still={still} />
        {!still && <Dust />}
        <Rig framing={framing} />
      </Canvas>
    </div>
  );
}
