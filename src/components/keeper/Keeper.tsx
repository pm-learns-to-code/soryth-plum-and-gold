import { autoplayRef, isAppleWebKit } from "@/lib/autoplay";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useMotionValue, useMotionValueEvent, useSpring, useTransform, useMotionTemplate, animate, useReducedMotion } from "motion/react";
import phoenix from "@/assets/golden_phoenix.webp.asset.json";
import flight from "@/assets/phoenix_flight_720.mp4.asset.json";
import flightAnim from "@/assets/phoenix_flight_anim.webp.asset.json";

/**
 * The Eternal Phoenix — Soryth's signature character, rendered from the master artwork.
 * mode "intro" emerges on load; "scroll" reveals with its section; "retreat" fades out.
 * (KeeperScene.tsx holds the 3D placeholder for a future GLB.)
 */
export function Keeper({ framing = "hero", mode = "intro", target, className = "" }: {
  framing?: "hero" | "origin"; mode?: "intro" | "scroll" | "retreat";
  target?: React.RefObject<HTMLElement | null>; className?: string;
}) {
  const still = useReducedMotion();
  const reveal = useMotionValue(still ? 1 : 0);
  const { scrollYProgress } = useScroll(target ? { target, offset: ["start end", "end start"] } : undefined);
  const mx = useSpring(0, { stiffness: 40, damping: 18 });
  const my = useSpring(0, { stiffness: 40, damping: 18 });
  const lx = useMotionValue(50), ly = useMotionValue(40);
  const box = useRef<HTMLDivElement>(null);
  // phones/tablets: browsers there may refuse to autoplay video (battery saver, data saver, in-app browsers),
  // so they get the same loop as an animated image, which always plays the moment the page opens
  const [touch, setTouch] = useState<boolean | null>(null);
  useEffect(() => { setTouch(window.matchMedia("(pointer: coarse)").matches || isAppleWebKit()); }, []);

  useEffect(() => {
    if (mode !== "intro" || still) return;
    const c = animate(reveal, 1, { duration: 3.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] });
    return () => c.stop();
  }, [mode, still, reveal]);
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (still) return;
    if (mode === "scroll") reveal.set(Math.min(1, Math.max(0, (p - 0.1) / 0.35)));
    if (mode === "retreat") reveal.set(Math.min(1, Math.max(0, (p - 0.05) / 0.25)) * (1 - Math.min(1, Math.max(0, (p - 0.8) / 0.2))));
  });
  useEffect(() => {
    if (still) return;
    const on = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5, ny = e.clientY / window.innerHeight - 0.5;
      mx.set(nx); my.set(ny);
      const r = box.current?.getBoundingClientRect();
      if (r) { lx.set(((e.clientX - r.left) / r.width) * 100); ly.set(((e.clientY - r.top) / r.height) * 100); }
    };
    window.addEventListener("pointermove", on);
    return () => window.removeEventListener("pointermove", on);
  }, [still, mx, my, lx, ly]);

  const opacity = useTransform(reveal, [0, 0.35, 1], [0, 0.55, 1]);
  const bright = useTransform(reveal, [0, 1], [0.15, 1.05]);
  const filter = useMotionTemplate`brightness(${bright}) saturate(1.05)`;
  const wings = useTransform(reveal, [0, 1], [0.72, 1]);   // wings open
  const lift = useTransform(reveal, [0, 1], [60, 0]);
  const rotY = useTransform(mx, [-0.5, 0.5], [-6, 6]);
  const rotX = useTransform(my, [-0.5, 0.5], [4, -4]);
  const light = useMotionTemplate`radial-gradient(circle at ${lx}% ${ly}%, color-mix(in oklab, var(--gold) 45%, transparent), transparent 35%)`;

  const mask = framing === "hero"
    ? "radial-gradient(ellipse 50% 50% at 50% 50%, #000 40%, transparent 100%)"
    : "radial-gradient(ellipse 50% 52% at 50% 48%, #000 60%, transparent 100%)";

  return (
    <div ref={box} className={`pointer-events-none [perspective:1200px] ${className}`} aria-hidden>
      <motion.div className="relative flex h-full w-full items-center justify-center" style={{ opacity, rotateX: rotX, rotateY: rotY, y: lift }}>
        <motion.div className={`relative aspect-[1672/941] max-h-full w-full ${still ? "" : "animate-[phoenix-float_7s_ease-in-out_infinite]"}`}
          style={{ scaleX: wings, filter, WebkitMaskImage: mask, maskImage: mask }}>
          {/* the slow wing-beat loop is the character itself, so it plays even with Reduce Motion on */}
          {touch === null ? <img src={phoenix.url} alt="" className="h-full w-full object-cover" draggable={false} /> : touch ? <img src={flightAnim.url} alt="" className="h-full w-full object-cover" draggable={false} /> : <video src={flight.url} poster={phoenix.url} autoPlay muted loop playsInline preload={mode === "intro" ? "auto" : "metadata"} ref={autoplayRef()} className="h-full w-full object-cover" />}
          <motion.div className="absolute inset-0 mix-blend-overlay" style={{ backgroundImage: light }} />
          {!still && <div className="absolute inset-0 animate-[phoenix-sheen_9s_ease-in-out_infinite] bg-[linear-gradient(110deg,transparent_40%,color-mix(in_oklab,var(--ivory)_18%,transparent)_50%,transparent_60%)] bg-[length:250%_100%] mix-blend-overlay" />}
        </motion.div>
      </motion.div>
    </div>
  );
}
