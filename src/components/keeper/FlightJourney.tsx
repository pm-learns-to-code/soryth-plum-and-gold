import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent, useSpring, useVelocity, type MotionValue } from "motion/react";
import { LivePhoenix } from "./LivePhoenix";

/* A pinned chapter that scrolls sideways: the page moves left while the phoenix flies along a
   hand-drawn route, passing one stage of the 5D framework per panel. */
const PANELS = 6; // intro + five stages
const W = PANELS * 100; // track width in vw
const BIRD_X = 22; // phoenix screen position, vw
const pathY = (x: number) => 74 + 9 * Math.sin((x / 100) * Math.PI * 1.1); // vh
const PATH = Array.from({ length: W / 2 + 1 }, (_, i) => `${i ? "L" : "M"}${i * 2} ${pathY(i * 2).toFixed(2)}`).join(" ");

const DOODLES = [
  "M30 70 C 10 40, 40 10, 70 30 S 110 80, 80 100 M80 100 L 120 140", // magnifier-ish loop + handle
  "M70 20 A50 50 0 1 0 70.1 20 M70 45 A25 25 0 1 0 70.1 45 M20 130 L 75 72", // target + arrow
  "M20 130 L 40 80 L 110 10 L 130 30 L 60 100 Z M40 80 L 60 100", // pencil
  "M10 80 L 140 20 L 90 140 L 70 95 Z M70 95 L 140 20", // paper plane
  "M10 130 L 50 90 L 80 110 L 135 40 M110 40 L 135 40 L 135 65", // rising arrow
];

export function FlightJourney({ stages }: { stages: [string, string][] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(p, [0, 1], ["0vw", `-${W - 100}vw`]);
  const birdTrackX = useTransform(p, (v) => BIRD_X + v * (W - 100));
  const top = useTransform(birdTrackX, (t) => `${pathY(t)}vh`);
  const vel = useVelocity(p);
  const bank = useSpring(useTransform(vel, [-1, 0, 1], [14, 0, -14]), { stiffness: 80, damping: 20 });
  const tilt = useTransform(birdTrackX, (t) => -Math.atan(9 * Math.PI * 1.1 / 100 * Math.cos((t / 100) * Math.PI * 1.1) * 0.6) * 57);
  const rotate = useTransform([tilt, bank] as MotionValue<number>[], (v: number[]) => (v[0] ?? 0) + (v[1] ?? 0));
  const drawn = useTransform(birdTrackX, (t) => `${t - 4}vw`);
  const [active, setActive] = useState(-1);
  useMotionValueEvent(p, "change", (v) => setActive(Math.round(v * (PANELS - 1)) - 1));

  return (
    <section ref={ref} className="relative bg-obsidian text-ivory" style={{ height: `${PANELS * 90}vh` }}>
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <motion.div style={{ x, width: `${W}vw` }} className="absolute inset-y-0 left-0 flex">
          <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox={`0 0 ${W} 100`} preserveAspectRatio="none" aria-hidden>
            <path d={PATH} fill="none" stroke="var(--ivory)" strokeOpacity={0.15} strokeWidth={1.5} strokeDasharray="2 8" vectorEffect="non-scaling-stroke" />
          </svg>
          <motion.div className="pointer-events-none absolute inset-y-0 left-0 overflow-hidden" style={{ width: drawn }} aria-hidden>
            <svg className="absolute inset-y-0 left-0 h-full" style={{ width: `${W}vw` }} viewBox={`0 0 ${W} 100`} preserveAspectRatio="none">
              <path d={PATH} fill="none" stroke="var(--gold)" strokeWidth={2} vectorEffect="non-scaling-stroke" />
            </svg>
          </motion.div>
          <div className="flex h-full w-screen shrink-0 flex-col justify-center px-6 md:px-16">
            <p className="eyebrow text-gold">Chapter two · the flight path</p>
            <h2 className="display-caps mt-6 text-[11vw] leading-[0.9] md:text-[6.5vw]">
              Using our <span className="accent text-gold">5D impact</span><br />framework
            </h2>
            <p className="mt-6 max-w-md text-ivory/60">Five stages, one route. Keep scrolling — the phoenix leads the way →</p>
          </div>
          {stages.map(([name, text], i) => (
            <Panel key={name} i={i} name={name} text={text} on={active >= i} />
          ))}
        </motion.div>

        <motion.div className="pointer-events-none absolute z-10 w-[46vw] md:w-[22vw]"
          style={{ left: `${BIRD_X}vw`, top, rotate, x: "-50%", y: "-62%" }}>
          <LivePhoenix className="w-full drop-shadow-[0_0_40px_color-mix(in_oklab,var(--gold)_45%,transparent)]" />
        </motion.div>

        <div className="absolute bottom-6 left-6 right-6 flex items-center gap-4 md:left-16 md:right-16">
          <span className="font-mono text-xs text-gold">0{Math.max(1, active + 1)}/05</span>
          <div className="h-px flex-1 bg-ivory/15"><motion.div className="h-full origin-left bg-gold" style={{ scaleX: p }} /></div>
        </div>
      </div>
    </section>
  );
}

function Panel({ i, name, text, on }: { i: number; name: string; text: string; on: boolean }) {
  return (
    <div className="relative flex h-full w-screen shrink-0 items-start px-6 pt-[16vh] md:px-16">
      <div className="grid w-full items-start gap-8 md:grid-cols-[auto_1fr_auto]">
        <motion.span animate={{ opacity: on ? 1 : 0.12, y: on ? 0 : 30 }} transition={{ duration: 0.7 }}
          className="display-caps text-[34vw] leading-[0.75] text-gold md:text-[16vw]">D</motion.span>
        <div className="max-w-lg">
          <motion.p animate={{ opacity: on ? 1 : 0 }} className="font-mono text-sm text-gold">0{i + 1} — stage</motion.p>
          <motion.h3 animate={{ opacity: on ? 1 : 0, x: on ? 0 : 40 }} transition={{ duration: 0.6, delay: 0.1 }}
            className="accent mt-2 text-5xl md:text-7xl">{name}</motion.h3>
          <motion.p animate={{ opacity: on ? 1 : 0, y: on ? 0 : 20 }} transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-5 text-lg text-ivory/75 md:text-xl">{text}</motion.p>
        </div>
        <svg viewBox="0 0 150 150" className="hidden h-40 w-40 md:block" aria-hidden>
          <motion.path d={DOODLES[i]} fill="none" stroke="var(--gold)" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"
            initial={{ pathLength: 0 }} animate={{ pathLength: on ? 1 : 0 }} transition={{ duration: 1.2, delay: 0.3, ease: "easeInOut" }} />
        </svg>
      </div>
    </div>
  );
}
