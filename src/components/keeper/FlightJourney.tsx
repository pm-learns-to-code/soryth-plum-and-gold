import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent, useSpring, useVelocity, useReducedMotion, type MotionValue } from "motion/react";
import { LivePhoenix } from "./LivePhoenix";

/* A pinned chapter that scrolls sideways: the page moves left while the phoenix flies along a
   hand-drawn route, passing one stage of the 5D framework per panel. */
const BIRD_X = 82; // stays on the guide's side as it enters the flight chapter
const pathY = (x: number) => 80 + 6 * Math.sin((x / 100) * Math.PI * 1.1); // vh

const DOODLES: Record<string, string> = {
  Discover: "M30 70 C 10 40, 40 10, 70 30 S 110 80, 80 100 M80 100 L 120 140",
  Define: "M70 20 A50 50 0 1 0 70.1 20 M70 45 A25 25 0 1 0 70.1 45 M20 130 L 75 72",
  Design: "M20 130 L 40 80 L 110 10 L 130 30 L 60 100 Z M40 80 L 60 100",
  Deliver: "M10 80 L 140 20 L 90 140 L 70 95 Z M70 95 L 140 20",
  Develop: "M10 130 L 50 90 L 80 110 L 135 40 M110 40 L 135 40 L 135 65",
};

export function FlightJourney({ stages }: { stages: [string, string][] }) {
  const reduced = useReducedMotion();
  const PANELS = stages.length + 1;
  const W = PANELS * 100;
  const PATH = Array.from({ length: W / 2 + 1 }, (_, i) => `${i ? "L" : "M"}${i * 2} ${pathY(i * 2).toFixed(2)}`).join(" ");
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // each panel holds still for the first part of its scroll, then glides to the next one
  const step = useTransform(p, (v) => {
    const t = Math.min(PANELS - 1, Math.max(0, v * (PANELS - 1) * 1.04));
    const k = Math.floor(t), f = t - k;
    const g = Math.min(1, Math.max(0, (f - 0.4) / 0.6));
    return k + g * g * (3 - 2 * g);
  });
  const x = useTransform(step, (s) => `${-s * 100}vw`);
  const birdTrackX = useTransform(step, (s) => BIRD_X + s * 100);
  const top = useTransform(birdTrackX, (t) => `${pathY(t)}vh`);
  const vel = useVelocity(step);
  const bank = useSpring(useTransform(vel, [-4, 0, 4], [14, 0, -14]), { stiffness: 80, damping: 20 });
  const tilt = useTransform(birdTrackX, (t) => -Math.atan(6 * Math.PI * 1.1 / 100 * Math.cos((t / 100) * Math.PI * 1.1) * 0.6) * 57);
  const rotate = useTransform([tilt, bank] as MotionValue<number>[], (v: number[]) => (v[0] ?? 0) + (v[1] ?? 0));
  const drawn = useTransform(birdTrackX, (t) => `${t - 4}vw`);
  const birdOpacity = useTransform(p, [0, 0.025, 0.96, 1], [0, 1, 1, 0]);
  const [reverse, setReverse] = useState(false);
  useMotionValueEvent(vel, "change", (v) => { if (Math.abs(v) > 0.005) setReverse(v < 0); });
  const [active, setActive] = useState(-1);
  useMotionValueEvent(step, "change", (s) => setActive(Math.round(s) - 1));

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
          <div className="flex h-full w-screen shrink-0 flex-col justify-start px-6 pt-[18vh] md:px-16">
            <p className="eyebrow text-gold">Our approach · the 5D Impact Framework</p>
            <h2 className="display-caps mt-6 text-[11vw] leading-[0.9] md:text-[6.5vw]">
              Using our <span className="accent text-gold">5D impact</span><br />framework
            </h2>
            <p className="mt-6 max-w-md text-lg text-ivory/75">Five structured stages, from understanding the business to scaling what works.</p>
          </div>
          {stages.map(([name, text], i) => (
            <Panel key={name} i={i} total={stages.length} name={name} text={text} on={active >= i} />
          ))}
        </motion.div>

        <motion.div className="pointer-events-none absolute z-10 w-[32vw] md:w-[22vw]"
          style={{ left: `${BIRD_X}vw`, top, rotate: reduced ? 0 : rotate, opacity: birdOpacity, x: "-50%", y: "-62%" }}>
          <LivePhoenix flip={reverse} className="w-full drop-shadow-[0_0_40px_color-mix(in_oklab,var(--gold)_45%,transparent)]" />
        </motion.div>

        <div className="absolute bottom-6 left-6 right-6 flex items-center gap-4 md:left-16 md:right-16">
          <span className="font-mono text-xs text-gold">{String(Math.max(1, active + 1)).padStart(2, "0")}/{String(stages.length).padStart(2, "0")}</span>
          <div className="h-px flex-1 bg-ivory/15"><motion.div className="h-full origin-left bg-gold" style={{ scaleX: p }} /></div>
        </div>
      </div>
    </section>
  );
}

function Panel({ i, total, name, text, on }: { i: number; total: number; name: string; text: string; on: boolean }) {
  const ease = [0.22, 1, 0.36, 1] as const;
  return (
    <div className="relative flex h-full w-screen shrink-0 items-start px-6 pt-[14vh] md:px-16">
      <span className="pointer-events-none absolute right-6 top-[10vh] select-none font-display text-[38vw] font-extrabold leading-none text-ivory/[0.03] md:right-16 md:text-[24vw]" aria-hidden>0{i + 1}</span>
      <div className="relative grid w-full items-start gap-6 md:grid-cols-[auto_minmax(0,1fr)_auto] md:gap-12">
        <motion.span animate={{ opacity: on ? 1 : 0.1, y: on ? 0 : 40, scale: on ? 1 : 0.9 }} transition={{ duration: 0.8, ease }}
          className="display-caps origin-bottom-left text-[30vw] leading-[0.75] text-gold md:text-[15vw]">D</motion.span>
        <div className="max-w-xl">
            <motion.p animate={{ opacity: on ? 1 : 0 }} transition={{ duration: 0.4 }} className="eyebrow text-gold">Stage {String(i + 1).padStart(2, "0")} of {String(total).padStart(2, "0")}</motion.p>
          <div className="overflow-hidden pb-[0.18em]">
            <motion.h3 animate={{ y: on ? "0%" : "110%" }} transition={{ duration: 0.7, delay: 0.1, ease }}
              className="accent mt-2 text-6xl leading-[1.05] md:text-8xl">{name}</motion.h3>
          </div>
          <motion.p animate={{ opacity: on ? 1 : 0, y: on ? 0 : 20 }} transition={{ duration: 0.5, delay: 0.15, ease }}
            className="mt-5 text-xl leading-relaxed text-ivory/85 md:text-2xl">{text}</motion.p>
        </div>
        <svg viewBox="0 0 150 150" className="hidden h-48 w-48 md:block lg:h-60 lg:w-60" aria-hidden>
          <motion.path d={DOODLES[name]} fill="none" stroke="var(--gold)" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }} transition={{ duration: 1.4, delay: 0.4, ease: "easeInOut" }} />
        </svg>
      </div>
    </div>
  );
}
