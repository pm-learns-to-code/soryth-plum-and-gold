import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import perched from "@/assets/phoenix_perched.webp.asset.json";
import { LivePhoenix } from "./LivePhoenix";
import { journeyFrame, type JourneySection } from "./journey";

/** The guide lives on a perch in the bottom-right corner. While the reader scrolls it takes off
    out of frame; when they pause it flies back and settles on its perch, facing left. */
export function PhoenixCompanion() {
  const reduced = useReducedMotion();
  const [away, setAway] = useState(false);
  const [frame, setFrame] = useState({ key: "top", x: 0, y: 0, size: 140, opacity: 0 });

  useEffect(() => {
    let raf = 0;
    let settle: ReturnType<typeof setTimeout> | undefined;
    let sections: JourneySection[] = [];
    let last = window.scrollY;
    const measure = () => {
      sections = Array.from(document.querySelectorAll<HTMLElement>("[data-phoenix]")).map((el) => {
        const r = el.getBoundingClientRect();
        return { key: el.dataset["phoenix"] ?? "top", top: r.top + window.scrollY, bottom: r.bottom + window.scrollY };
      });
    };
    const update = () => { raf = 0; setFrame(journeyFrame(sections, window.scrollY, window.innerWidth, window.innerHeight)); };
    const onScroll = () => {
      if (Math.abs(window.scrollY - last) > 4) {
        setAway(true);
        clearTimeout(settle);
        settle = setTimeout(() => setAway(false), 650);
      }
      last = window.scrollY;
      if (!raf) raf = requestAnimationFrame(update);
    };
    const onResize = () => { measure(); update(); };
    const observer = new ResizeObserver(onResize);
    const main = document.querySelector("main");
    if (main) observer.observe(main);
    measure(); update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => { observer.disconnect(); cancelAnimationFrame(raf); clearTimeout(settle); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onResize); };
  }, []);

  const { size } = frame;
  const gone = away && !reduced;
  return (
    <div className="phoenix-companion pointer-events-none fixed inset-0 z-30 overflow-hidden" aria-hidden data-journey-beat={frame.key} data-phoenix-state={gone ? "away" : "perched"}>
      <motion.div className="absolute" style={{ left: frame.x - size / 2 - 8, top: 0, bottom: 0, width: size }}
        animate={{ opacity: frame.opacity }} transition={{ duration: 0.4 }}>
        {/* the perch: a slim gold pole with a cross-bar the bird returns to */}
        <div className="absolute bottom-0 left-1/2 w-[3px] -translate-x-1/2 rounded-full bg-gradient-to-t from-gold/10 via-gold/70 to-gold"
          style={{ height: 24 + size * 0.22 }} />
        <div className="absolute left-1/2 h-[3px] -translate-x-1/2 rounded-full bg-gold shadow-[0_0_12px_var(--gold)]"
          style={{ bottom: 24 + size * 0.22, width: size * 0.55 }} />
        <motion.div className="absolute left-1/2 aspect-square will-change-transform" data-phoenix-guide
          style={{ width: size, bottom: 18 + size * 0.1, translateX: "-50%" }}
          animate={gone ? { x: size * 1.6, y: "-55vh", rotate: -18, scale: 0.8 } : { x: 0, y: "0vh", rotate: 0, scale: 1 }}
          transition={gone ? { duration: 0.7, ease: [0.55, 0, 0.8, 0.4] } : { duration: 1.3, ease: [0.16, 1, 0.3, 1] }}>
          <motion.div className="absolute inset-0" animate={{ opacity: gone ? 1 : 0 }} transition={{ duration: gone ? 0.15 : 0.5, delay: gone ? 0 : 0.8 }}>
            <LivePhoenix className="w-full" />
          </motion.div>
          <motion.div className="absolute inset-0" animate={{ opacity: gone ? 0 : 1 }} transition={{ duration: gone ? 0.15 : 0.5, delay: gone ? 0 : 0.8 }}>
            <img src={perched.url} alt="" draggable={false} className="h-full w-full object-contain" />
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
