import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import perched from "@/assets/phoenix_perched.webp.asset.json";
import { LivePhoenix } from "./LivePhoenix";
import { birdSize, journeyFrame, type Frame, type JourneySection } from "./journey";

/** The guide: it rises out of the hero phoenix, then the scroll itself flies it from one resting
    place to the next — wings beating while the page moves, perched and facing left when it stops. */
export function PhoenixCompanion() {
  const [base, setBase] = useState(100);
  const [frame, setFrame] = useState<Pick<Frame, "key" | "travelling" | "facing" | "label" | "tone">>({ key: "top", travelling: false, facing: -1, label: "", tone: "dark" });
  const [moving, setMoving] = useState(false);
  const spring = { stiffness: 90, damping: 22, mass: 0.9 };
  const x = useSpring(useMotionValue(0), spring);
  const y = useSpring(useMotionValue(0), spring);
  const scale = useSpring(useMotionValue(1), spring);
  const opacity = useSpring(useMotionValue(0), { stiffness: 120, damping: 26 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let raf = 0;
    let idle: ReturnType<typeof setTimeout> | undefined;
    let sections: JourneySection[] = [];
    let first = true;
    const measure = () => {
      sections = Array.from(document.querySelectorAll<HTMLElement>("[data-phoenix]")).map((el) => {
        const r = el.getBoundingClientRect();
        return { key: el.dataset["phoenix"] ?? "", top: r.top + window.scrollY, bottom: r.bottom + window.scrollY };
      });
    };
    const update = () => {
      raf = 0;
      measure(); // cheap while scrolling, and never stale after images or fonts load
      const w = window.innerWidth, h = window.innerHeight;
      const f = journeyFrame(sections, window.scrollY, w, h);
      const b = birdSize(w);
      setBase(b);
      const targets: [typeof x, number][] = [[x, f.x], [y, f.y], [scale, f.size / b], [opacity, f.opacity]];
      for (const [mv, v] of targets) { if (first) mv.jump(v); else mv.set(v); }
      first = false;
      setVisible(f.opacity > 0.05);
      setFrame((p) => (p.key === f.key && p.travelling === f.travelling && p.facing === f.facing ? p
        : { key: f.key, travelling: f.travelling, facing: f.facing, label: f.label, tone: f.tone }));
    };
    const onScroll = () => {
      setMoving(true);
      clearTimeout(idle);
      idle = setTimeout(() => setMoving(false), 450);
      if (!raf) raf = requestAnimationFrame(update);
    };
    const onResize = () => { measure(); update(); };
    const observer = new ResizeObserver(onResize);
    const main = document.querySelector("main");
    if (main) observer.observe(main);
    measure(); update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => { observer.disconnect(); cancelAnimationFrame(raf); clearTimeout(idle); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onResize); };
  }, [x, y, scale, opacity]);

  const flying = frame.travelling || moving;
  // the art faces right: flip it to face left at rest, and whenever it flies leftwards
  const flip = !flying || frame.facing < 0;
  return (
    <div className="phoenix-companion pointer-events-none fixed inset-0 z-30 overflow-hidden" aria-hidden
      data-journey-beat={frame.key} data-phoenix-state={!visible ? "merged" : flying ? "flying" : "perched"}>
      <motion.div className="absolute left-0 top-0 will-change-transform" data-phoenix-guide
        style={{ x, y, scale, opacity, width: base, height: base, marginLeft: -base / 2, marginTop: -base / 2 }}>
        <div className={`absolute inset-0 transition-transform duration-500 ${flying ? "animate-[phoenix-hover_2.4s_ease-in-out_infinite]" : ""}`}>
          <div className="absolute inset-0 flex items-center transition-opacity duration-300" style={{ opacity: flying ? 1 : 0 }}>
            <LivePhoenix flip={flip} className="w-[150%] max-w-none -translate-x-[16%] drop-shadow-[0_0_18px_color-mix(in_oklab,var(--gold)_45%,transparent)]" />
          </div>
          <img src={perched.url} alt="" draggable={false} className="absolute inset-0 h-full w-full object-contain transition-opacity duration-500 drop-shadow-[0_0_14px_color-mix(in_oklab,var(--gold)_35%,transparent)]"
            style={{ opacity: flying ? 0 : 1, transform: "scaleX(-1)" }} />
        </div>
      </motion.div>
    </div>
  );
}
