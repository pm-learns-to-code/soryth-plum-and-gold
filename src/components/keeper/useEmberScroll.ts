import { useRef } from "react";
import { useScroll, useMotionValueEvent } from "motion/react";

export function useEmberScroll(target: React.RefObject<HTMLElement | null>, base = 0.15) {
  const v = useRef(base);
  const { scrollYProgress } = useScroll({ target, offset: ["start end", "end start"] });
  useMotionValueEvent(scrollYProgress, "change", (p) => { v.current = base + Math.sin(Math.min(1, Math.max(0, p)) * Math.PI) * (1 - base); });
  return v;
}
