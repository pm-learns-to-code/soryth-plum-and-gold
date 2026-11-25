import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { useScroll, useMotionValueEvent, animate } from "motion/react";

const KeeperScene = lazy(() => import("./KeeperScene"));

/** Reusable Keeper of Origin. mode "intro" emerges on load; "scroll" reveals with its section's scroll. */
export function Keeper({ framing = "hero", mode = "intro", target, className = "" }: {
  framing?: "hero" | "origin"; mode?: "intro" | "scroll" | "retreat";
  target?: React.RefObject<HTMLElement | null>; className?: string;
}) {
  const [mounted, setMounted] = useState(false);
  const reveal = useRef(0);
  const { scrollYProgress } = useScroll(target ? { target, offset: ["start end", "end start"] } : undefined);
  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (mode !== "intro") return;
    const c = animate(0, 1, { duration: 3.2, delay: 0.3, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => (reveal.current = v) });
    return () => c.stop();
  }, [mode]);
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (mode === "scroll") reveal.current = Math.min(1, Math.max(0, (p - 0.15) / 0.35));
    if (mode === "retreat") reveal.current = 1 - Math.min(1, Math.max(0, (p - 0.3) / 0.4));
  });
  return (
    <div className={`pointer-events-none ${className}`} aria-hidden>
      {mounted && <Suspense fallback={null}><KeeperScene reveal={reveal} framing={framing} /></Suspense>}
    </div>
  );
}
