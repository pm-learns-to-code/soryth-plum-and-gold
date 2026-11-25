import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import perched from "@/assets/phoenix_perched.webp.asset.json";
import { LivePhoenix } from "./LivePhoenix";
import { journeyFrame, type JourneySection } from "./journey";

/** One guide: glide while reading moves, settle facing left when the reader pauses. */
export function PhoenixCompanion() {
  const reduced = useReducedMotion();
  const [flying, setFlying] = useState(false);
  const [key, setKey] = useState("top");
  const direction = useRef(0);
  const [flip, setFlip] = useState(false);
  const x = useMotionValue(0), y = useMotionValue(0), size = useMotionValue(140), opacity = useMotionValue(0);
  const springY = useSpring(y, { stiffness: 38, damping: 22, mass: 1.2 });

  useEffect(() => {
    let raf = 0;
    let settle: ReturnType<typeof setTimeout> | undefined;
    let sections: JourneySection[] = [];
    const measure = () => {
      sections = Array.from(document.querySelectorAll<HTMLElement>("[data-phoenix]")).map((el) => {
        const rect = el.getBoundingClientRect();
        return { key: el.dataset["phoenix"] ?? "top", top: rect.top + window.scrollY, bottom: rect.bottom + window.scrollY };
      });
    };
    const update = () => {
      raf = 0;
      const frame = journeyFrame(sections, window.scrollY, window.innerWidth, window.innerHeight);
      x.set(frame.x); y.set(frame.y); size.set(frame.size); opacity.set(frame.opacity); setKey(frame.key);
    };
    const onScroll = () => {
      const delta = window.scrollY - direction.current;
      if (Math.abs(delta) > 1) {
        setFlip(delta < 0); setFlying(true);
        clearTimeout(settle);
        settle = setTimeout(() => setFlying(false), 360);
      }
      direction.current = window.scrollY;
      if (!raf) raf = requestAnimationFrame(update);
    };
    const onResize = () => { measure(); update(); };
    const observer = new ResizeObserver(onResize);
    const main = document.querySelector("main");
    if (main) observer.observe(main);
    measure(); update(); direction.current = window.scrollY;
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => { observer.disconnect(); cancelAnimationFrame(raf); clearTimeout(settle); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onResize); };
  }, [x, y, size, opacity]);

  return (
    <div className="phoenix-companion pointer-events-none fixed inset-0 z-30 overflow-hidden" aria-hidden data-journey-beat={key}>
      <motion.div className="absolute left-0 top-0 aspect-square will-change-transform" data-phoenix-guide
        style={{ x, y: reduced ? y : springY, width: size, opacity, translateX: "-50%", translateY: "-50%" }}>
        <motion.div className="absolute inset-0 flex items-center justify-center" animate={{ opacity: flying ? 1 : 0 }} transition={{ duration: 0.45 }}>
          <LivePhoenix flip={flip} className="w-full" />
        </motion.div>
        <motion.div className="absolute inset-0" animate={{ opacity: flying ? 0 : 1 }} transition={{ duration: 0.45 }}>
          <img src={perched.url} alt="" draggable={false} className="h-full w-full -scale-x-100 object-contain" />
        </motion.div>
      </motion.div>
    </div>
  );
}