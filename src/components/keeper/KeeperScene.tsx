import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useMemo, useRef, useEffect, useState } from "react";
import * as THREE from "three";

/**
 * THE ETERNAL PHOENIX — Soryth's master character.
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

const FEATHER_GOLD = new THREE.Color("#C99B55");
const FEATHER_PLUM = new THREE.Color("#5A2C58");
const OPEN_FOLDED = -1.05; // wing rotation when closed
const FLAP_SPEED = 0.7;
const FLAP_AMP = 0.07;

/** Long sculptural blade along +x, length 1, with a centre rib bevel. */
function useBlade(width: number) {
  return useMemo(() => {
    const sh = new THREE.Shape();
    sh.moveTo(0, 0);
    sh.bezierCurveTo(0.25, width, 0.7, width * 0.9, 1, 0);
    sh.bezierCurveTo(0.7, -width * 0.35, 0.25, -width * 0.45, 0, 0);
    const g = new THREE.ExtrudeGeometry(sh, { depth: 0.006, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.008, bevelSegments: 2, curveSegments: 14 });
    g.computeVertexNormals();
    return g;
  }, [width]);
}

type Layer = { n: number; len: (u: number) => number; a0: number; a1: number; from: number; z: number; w: number };
const LAYERS: Layer[] = [
  { n: 11, len: (u) => 1.1 + u * 1.5, a0: -0.55, a1: 1.05, from: 0.45, z: -0.02, w: 0.16 }, // primaries
  { n: 13, len: (u) => 0.95 + u * 0.35, a0: -1.75, a1: -0.6, from: 0.0, z: 0.0, w: 0.2 },   // secondaries
  { n: 16, len: (u) => 0.45 + u * 0.35, a0: -1.5, a1: 0.5, from: 0.05, z: 0.03, w: 0.22 },   // coverts
];
const arm = (t: number) => new THREE.Vector3(0.2 + t * 1.9, 0.55 + t * 0.85 - t * t * 0.25, -t * 0.25);

function Wing({ open, side, t }: { open: { current: number }; side: 1 | -1; t: { current: number } }) {
  const g = useRef<THREE.Group>(null);
  const refs = useRef<(THREE.InstancedMesh | null)[]>([]);
  const blades = [useBlade(0.16), useBlade(0.2), useBlade(0.22)];
  const tmp = useMemo(() => new THREE.Object3D(), []);
  const tint = useMemo(() => new THREE.Color(), []);
  useEffect(() => {
    LAYERS.forEach((L, li) => {
      const m = refs.current[li]; if (!m) return;
      for (let i = 0; i < L.n; i++) {
        const k = (i * 37 + li * 11) % 7;
        tint.copy(FEATHER_GOLD).lerp(FEATHER_PLUM, li === 0 ? (k < 3 ? 0.55 : 0.1) : k < 2 ? 0.45 : 0.05);
        m.setColorAt(i, tint);
      }
      if (m.instanceColor) m.instanceColor.needsUpdate = true;
    });
  }, [tint]);
  useFrame(() => {
    const o = open.current, time = t.current;
    if (g.current) {
      g.current.rotation.z = THREE.MathUtils.lerp(OPEN_FOLDED, 0, o) + Math.sin(time * FLAP_SPEED) * FLAP_AMP * o;
      g.current.rotation.y = Math.sin(time * FLAP_SPEED + 0.6) * 0.06 * o + (1 - o) * 0.5;
    }
    LAYERS.forEach((L, li) => {
      const m = refs.current[li]; if (!m) return;
      for (let i = 0; i < L.n; i++) {
        const u = i / (L.n - 1);
        const p = arm(L.from + u * (1 - L.from));
        const full = THREE.MathUtils.lerp(L.a0, L.a1, u);
        const ang = THREE.MathUtils.lerp(-1.45, full, 0.25 + 0.75 * o) + Math.sin(time * 1.3 + i * 0.6 + li) * 0.015;
        tmp.position.set(p.x, p.y, p.z + L.z + i * 0.002);
        tmp.rotation.set(0.15 * (1 - u), -0.12, ang);
        const l = L.len(u);
        tmp.scale.set(l, 1, 1);
        tmp.updateMatrix();
        m.setMatrixAt(i, tmp.matrix);
      }
      m.instanceMatrix.needsUpdate = true;
    });
  });
  return (
    <group ref={g} scale={[side, 1, 1]}>
      {LAYERS.map((L, li) => (
        <instancedMesh key={li} ref={(r) => { refs.current[li] = r; }} args={[blades[li], undefined, L.n]}>
          <meshPhysicalMaterial metalness={1} roughness={0.27 + li * 0.04} clearcoat={0.4} clearcoatRoughness={0.3} side={THREE.DoubleSide} />
        </instancedMesh>
      ))}
    </group>
  );
}

/** Tail: two ribbons tracing a vertical figure-8 beneath the body. */
class TailCurve extends THREE.Curve<THREE.Vector3> {
  constructor(private phase = 0) { super(); }
  override getPoint(t: number, target = new THREE.Vector3()) {
    const a = t * Math.PI * 1.85 + this.phase;
    const d = 1 + Math.sin(a) ** 2;
    return target.set((0.55 * Math.sin(a) * Math.cos(a)) / d * 2, 0.3 - (1.1 * (Math.cos(a) + 1)) / d - t * 0.4, 0.15 * Math.sin(a));
  }
}

function KeeperModel({ reveal, still }: { reveal: KeeperProps["reveal"]; still: boolean }) {
  const root = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const key = useRef<THREE.PointLight>(null);
  const eye = useRef<THREE.MeshStandardMaterial>(null);
  const open = useRef(0);
  const time = useRef(0);

  const body = useMemo(() => new THREE.LatheGeometry(
    [[0, -0.75], [0.16, -0.55], [0.26, -0.1], [0.27, 0.35], [0.18, 0.75], [0.1, 1.0], [0, 1.08]].map(([x, y]) => new THREE.Vector2(x!, y!)), 10), []);
  const tails = useMemo(() => [0, 0.5, -0.45].map((ph, i) => new THREE.TubeGeometry(new TailCurve(ph), 160, 0.035 - i * 0.008, 8, false)), []);
  const crest = useBlade(0.18);

  useFrame((state, dt) => {
    const d = Math.min(dt, 0.05);
    if (!still) time.current += d;
    const t = time.current;
    const r = THREE.MathUtils.clamp(reveal.current, 0, 1);
    open.current = still ? 1 : THREE.MathUtils.damp(open.current, THREE.MathUtils.smoothstep(r, 0.15, 1), 3, d);
    if (root.current) {
      root.current.position.y = Math.sin(t * 0.5) * FLOAT_AMP + (1 - r) * -0.3;
      root.current.scale.setScalar(0.9 + r * 0.1);
    }
    if (head.current && !still) {
      head.current.rotation.y = THREE.MathUtils.damp(head.current.rotation.y, state.pointer.x * 0.4 + Math.sin(t * 0.25) * 0.1, 1.5, d);
      head.current.rotation.x = THREE.MathUtils.damp(head.current.rotation.x, -state.pointer.y * 0.15, 1.5, d);
    }
    if (key.current) {
      key.current.position.x = THREE.MathUtils.damp(key.current.position.x, state.pointer.x * 3, 2, d);
      key.current.position.y = THREE.MathUtils.damp(key.current.position.y, 1 + state.pointer.y * 2, 2, d);
      key.current.intensity = r * 22;
    }
    if (eye.current) eye.current.emissiveIntensity = 0.3 + r * 2.5;
  });

  const gold = <meshPhysicalMaterial color={FEATHER_GOLD} metalness={1} roughness={0.25} clearcoat={0.4} />;
  return (
    <group ref={root}>
      <pointLight ref={key} position={[2, 1, 3]} color="#F1D6A0" distance={14} decay={2} />
      <Wing open={open} side={1} t={time} />
      <Wing open={open} side={-1} t={time} />
      <mesh geometry={body} position={[0, -0.1, 0.05]}>{gold}</mesh>
      {tails.map((g, i) => (
        <mesh key={i} geometry={g} position={[0, -0.6, 0]}>
          <meshPhysicalMaterial color={i === 1 ? FEATHER_PLUM : FEATHER_GOLD} metalness={1} roughness={0.22} />
        </mesh>
      ))}
      <group ref={head} position={[0, 1.05, 0.08]} scale={1.5}>
        <mesh scale={[0.15, 0.16, 0.2]}><sphereGeometry args={[1, 20, 16]} />{gold}</mesh>
        <mesh position={[0, -0.02, 0.24]} rotation-x={Math.PI / 2 + 0.35}><coneGeometry args={[0.05, 0.2, 8]} />{gold}</mesh>
        {[-1, 1].map((sd) => (
          <mesh key={sd} position={[sd * 0.1, 0.03, 0.12]}><sphereGeometry args={[0.022, 12, 12]} />
            <meshStandardMaterial ref={sd === 1 ? eye : null} color="#F6EFE6" emissive="#E8C27A" emissiveIntensity={2} /></mesh>
        ))}
        {[0, 1, 2, 3, 4].map((i) => (
          <mesh key={i} geometry={crest} position={[0, 0.06, -0.08]} rotation={[0, Math.PI / 2, 2.0 + i * 0.22]} scale={[0.45 + i * 0.06, 1, 1]}>{gold}</mesh>
        ))}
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
    const baseZ = framing === "hero" ? 8.5 : 9.5;
    c.position.x = THREE.MathUtils.damp(c.position.x, state.pointer.x * 0.3, 1.2, Math.min(dt, 0.05));
    c.position.y = THREE.MathUtils.damp(c.position.y, state.pointer.y * 0.2, 1.2, Math.min(dt, 0.05));
    c.position.z = baseZ;
    c.lookAt(0, framing === "origin" ? 0.7 : 0.6, 0);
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
        <directionalLight position={[3, 3, 4]} intensity={0.6} color="#F1D6A0" />
        <directionalLight position={[-3, 3, 4]} intensity={0.6} color="#F1D6A0" />
        <Environment resolution={128}>
          <Lightformer intensity={1.4} color="#F1D6A0" position={[0, 4, 2]} scale={[6, 1, 1]} />
          <Lightformer intensity={1.1} color="#F1D6A0" position={[-3, 3, 3]} scale={[4, 1, 1]} />
          <Lightformer intensity={1.1} color="#F1D6A0" position={[3, 3, 3]} scale={[4, 1, 1]} />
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
