import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "motion/react";
import perched from "@/assets/phoenix_perched.webp.asset.json";
import { LivePhoenix } from "./LivePhoenix";

/** One stop of the phoenix's journey through the page. x/y are viewport % (centre of the bird). */
type Stop = { x: number; y: number; w: number; perch?: boolean; hidden?: boolean; say?: string };
const OFF_LEFT: Stop = { x: -20, y: 45, w: 18, hidden: true };
const JOURNEY: Record<string, Stop> = {
  top: OFF_LEFT, origin: OFF_LEFT,
  // every stop sits in empty space at the edge of its screen, never over words
  positioning: { x: 88, y: 78, w: 12, perch: true, say: "Many disciplines. One flight." },
  letters:   { x: 88, y: 76, w: 11, perch: true },
  m360:      { x: 10, y: 80, w: 11, perch: true, say: "Every channel, connected." },
  industries:{ x: 8, y: 84, w: 10, perch: true },
  about:     { x: 88, y: 76, w: 12, perch: true, say: "Every flight starts with one question." },
  hello:     { x: 10, y: 50, w: 12, perch: true, say: "Meet the two behind the fire." },
  leaks:     { x: 88, y: 78, w: 12, perch: true, say: "First, we hunt the leaks." },
  fix:       { x: 10, y: 78, w: 12, perch: true, say: "Then we fix them — together." },
  // hand-off: it lands where the sideways chapter's phoenix starts, then that one takes over
  framework: { x: 22, y: 80, w: 22, hidden: true },
  divisions: { x: 95, y: 92, w: 7, perch: true },
  askproof:  { x: 86, y: 78, w: 12, perch: true, say: "Fair question…" },
  proof:     { x: 94, y: 90, w: 8, perch: true },
  rupee:     { x: 88, y: 80, w: 11, perch: true },
  measure:   { x: 88, y: 80, w: 11, perch: true, say: "Now it's measurable." },
  cards:     { x: 92, y: 80, w: 9, perch: true },
  concept:   { x: 92, y: 10, w: 9, perch: true, say: "Every industry, one method." },
  fwdetail:  { x: 92, y: 10, w: 9, perch: true },
  pricing:   { x: 93, y: 20, w: 9, perch: true, say: "Choose your flight." },
  faqs:      { x: 90, y: 80, w: 10, perch: true, say: "Ask me anything." },
  contact:   { x: 120, y: 8, w: 16, hidden: true },
};

export function PhoenixCompanion() {
  const still = useReducedMotion();
  const [key, setKey] = useState("top");
  const [flying, setFlying] = useState(false);
  const [facingLeft, setFacingLeft] = useState(false);
  const x = useMotionValue(OFF_LEFT.x), y = useMotionValue(OFF_LEFT.y), w = useMotionValue(OFF_LEFT.w);
  const prev = useRef<Stop>(OFF_LEFT);

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-phoenix]"));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setKey((e.target as HTMLElement).dataset["phoenix"] ?? "top"); });
    }, { rootMargin: "-45% 0px -45% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const [narrow, setNarrow] = useState(false);
  useEffect(() => { const m = window.matchMedia("(max-width: 767px)"); const f = () => setNarrow(m.matches); f(); m.addEventListener("change", f); return () => m.removeEventListener("change", f); }, []);

  useEffect(() => {
    const raw = JOURNEY[key] ?? OFF_LEFT;
    // phones: perch along the bottom edge, a little larger, clear of the text column
    const to = narrow && raw.perch ? { ...raw, y: 93, x: raw.x > 50 ? 84 : 16, w: 20 } : raw;
    const from = prev.current;
    prev.current = to;
    setFacingLeft(to.x < from.x);
    setFlying(true);
    const spring = still ? { duration: 0 } : { type: "spring" as const, stiffness: 16, damping: 11, mass: 1.6 };
    // arc: rise above the straight line on the way, then settle
    const peak = Math.min(from.y, to.y) - (still ? 0 : 12);
    const ax = animate(x, to.x, spring);
    const ay = animate(y, [from.y, peak, to.y], still ? { duration: 0 } : { duration: 2.6, ease: "easeInOut" });
    const aw = animate(w, to.w, spring);
    const t = setTimeout(() => setFlying(false), still ? 0 : 2700);
    return () => { ax.stop(); ay.stop(); aw.stop(); clearTimeout(t); };
  }, [key, still, narrow, x, y, w]);

  const stop = JOURNEY[key] ?? OFF_LEFT;
  const showPerch = !!stop.perch && !flying;
  // GPU-only motion: translate + scale instead of animating left/top/width
  const tx = useTransform(x, (v) => `calc(${v}vw - 50%)`);
  const ty = useTransform(y, (v) => `calc(${v}vh - 50%)`);
  const scale = useTransform(w, (v) => v / 12);

  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden" aria-hidden>
      {!still && [0.06, 0.1, 0.15, 0.22, 0.3].map((k, i) => <Spark key={i} x={x} y={y} k={k} i={i} on={flying && !stop.hidden} />)}
      <motion.div className="absolute left-0 top-0 w-[12vw] will-change-transform" style={{ x: tx, y: ty, scale }}
        animate={{ opacity: stop.hidden ? 0 : 1 }} transition={{ duration: 0.7 }}>
        <AnimatePresence mode="popLayout" initial={false}>
          {showPerch ? (
            <motion.div key="perch" initial={{ opacity: 0, scale: 0.8, y: -20 }} animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.1 }} transition={{ duration: 0.5 }} className="relative">
              <div className="absolute inset-[15%] animate-pulse rounded-full bg-gold/30 blur-2xl" />
              <div className="relative origin-bottom animate-[phoenix-breathe_3.2s_ease-in-out_infinite]">
                <img src={perched.url} alt="" draggable={false} className={`w-full ${facingLeft ? "" : "-scale-x-100"}`} />
              </div>
            </motion.div>
          ) : (
            <motion.div key="fly" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}
              className="animate-[phoenix-float_4.5s_ease-in-out_infinite]">
              <LivePhoenix flip={facingLeft} className="w-full drop-shadow-[0_0_30px_color-mix(in_oklab,var(--gold)_45%,transparent)]" />
            </motion.div>
          )}
        </AnimatePresence>
        <AnimatePresence mode="wait">
          {stop.say && !flying && (
            <motion.p key={key} initial={{ opacity: 0, y: 8, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35 }}
              className="absolute -bottom-2 left-1/2 hidden -translate-x-1/2 translate-y-full whitespace-nowrap md:block rounded-full border border-current bg-obsidian px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-gold">
              {stop.say}
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

/** A glowing ember that trails the phoenix while it flies. */
function Spark({ x, y, k, i, on }: { x: MotionValue<number>; y: MotionValue<number>; k: number; i: number; on: boolean }) {
  const sx = useSpring(x, { stiffness: 120 * (1 - k * 2), damping: 18 + i * 4 });
  const sy = useSpring(y, { stiffness: 120 * (1 - k * 2), damping: 18 + i * 4 });
  const left = useTransform(sx, (v) => `${v}vw`);
  const top = useTransform(sy, (v) => `${v + 3}vh`);
  return (
    <motion.span className="absolute block rounded-full bg-gold" animate={{ opacity: on ? 0.9 - i * 0.15 : 0 }}
      style={{ left, top, width: 10 - i * 1.5, height: 10 - i * 1.5, boxShadow: "0 0 14px 4px color-mix(in oklab, var(--gold) 60%, transparent)" }} />
  );
}
