import { motion, useScroll, useTransform, useInView, useMotionValueEvent, type MotionValue } from "motion/react";
import { useRef, useState, useEffect, type ReactNode } from "react";

/* Curtain hero: velvet panels part as you scroll, revealing the stage. */
export function CurtainHero({ image, children }: { image: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const left = useTransform(p, [0, 0.55], ["0%", "-105%"]);
  const right = useTransform(p, [0, 0.55], ["0%", "105%"]);
  const scale = useTransform(p, [0, 1], [1.15, 1]);
  const titleOpacity = useTransform(p, [0.35, 0.6], [0, 1]);
  const titleY = useTransform(p, [0.35, 0.6], [60, 0]);
  const introOpacity = useTransform(p, [0, 0.15], [1, 0]);
  return (
    <section id="top" ref={ref} className="relative h-[260vh] bg-plum">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <motion.img src={image} alt="Two owls on a velvet stage holding a golden planet with an orbit ring" width={1920} height={1088} style={{ scale }} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-plum/60 via-transparent to-plum/90" />
        <motion.div style={{ x: left }} className="velvet absolute inset-y-0 left-0 z-20 w-1/2">
          <div className="velvet-hem absolute inset-x-0 bottom-0 h-3" />
        </motion.div>
        <motion.div style={{ x: right }} className="velvet absolute inset-y-0 right-0 z-20 w-1/2">
          <div className="velvet-hem absolute inset-x-0 bottom-0 h-3" />
        </motion.div>
        <motion.div style={{ opacity: introOpacity }} className="absolute inset-0 z-30 grid place-items-center text-center text-ivory">
          <div>
            <p className="eyebrow text-gold">Tonight's performance</p>
            <p className="mt-4 font-display text-5xl font-extrabold tracking-[0.25em] md:text-8xl">SORYTH</p>
            <p className="eyebrow mt-8 animate-bounce text-gold">Scroll to raise the curtain ↓</p>
          </div>
        </motion.div>
        <motion.div style={{ opacity: titleOpacity, y: titleY }} className="relative z-10 mx-auto flex h-full max-w-6xl flex-col items-center justify-end px-5 pb-16 text-center text-ivory">
          {children}
        </motion.div>
      </div>
    </section>
  );
}

/* Origin story: three acts reveal as the owl flies across the sky. */
export function OriginStory({ owl }: { owl: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(p, [0, 1], ["-10vw", "75vw"]);
  const y = useTransform(p, [0, 0.25, 0.5, 0.75, 1], ["10vh", "-4vh", "8vh", "-6vh", "4vh"]);
  const rotate = useTransform(p, [0, 0.5, 1], [-12, 8, -6]);
  const planet = useTransform(p, [0.6, 1], [0.2, 1]);
  const acts: [string, string][] = [
    ["Act I", "Every business begins with an idea."],
    ["Act II", "Most stall in the gaps — between brand and sales, agency and developer, deck and Monday morning."],
    ["Act III", "SORYTH is the orbit around your origin. Six divisions, one team, until the result can be measured."],
  ];
  return (
    <section ref={ref} className="relative h-[320vh] bg-ivory">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <motion.div style={{ scale: planet }} className="absolute -right-24 -bottom-24 size-[28rem] rounded-full bg-gold/90 shadow-[0_0_120px_var(--gold)]">
          <div className="orbit-ring absolute -inset-10" />
        </motion.div>
        <motion.img src={owl} alt="Owl carrying a golden report" loading="lazy" width={1024} height={1024} style={{ x, y, rotate }} className="absolute bottom-[8%] left-0 z-10 w-32 mix-blend-multiply md:w-44" />
        <div className="relative z-20 mx-auto flex h-full max-w-5xl items-center px-5">
          {acts.map(([label, text], i) => (
            <Act key={label} p={p} i={i} label={label} text={text} />
          ))}
        </div>
      </div>
    </section>
  );
}
function Act({ p, i, label, text }: { p: MotionValue<number>; i: number; label: string; text: string }) {
  const s = i / 3, e = (i + 1) / 3;
  const opacity = useTransform(p, [s, s + 0.08, e - 0.08, e], i === 2 ? [0, 1, 1, 1] : [0, 1, 1, 0]);
  const y = useTransform(p, [s, s + 0.08, e - 0.08, e], [40, 0, 0, -40]);
  return (
    <motion.div style={{ opacity, y }} className="absolute inset-x-5 max-w-4xl">
      <p className="eyebrow text-plum-2">{label}</p>
      <p className="mt-4 font-display text-4xl font-extrabold leading-[1.05] md:text-7xl">{text}</p>
    </motion.div>
  );
}

/* Divisions orbit: the ring turns with scroll; the division at the top takes the spotlight. */
export function DivisionOrbit({ divisions }: { divisions: [string, string][] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const n = divisions.length;
  const rotate = useTransform(p, [0, 1], [0, -360 * ((n - 1) / n)]);
  const counter = useTransform(rotate, (r) => -r);
  const [active, setActive] = useState(0);
  useMotionValueEvent(p, "change", (v) => setActive(Math.min(n - 1, Math.round(v * (n - 1)))));
  const [name, text] = divisions[active] ?? ["", ""];
  return (
    <section id="divisions" ref={ref} className="relative bg-plum text-ivory" style={{ height: `${n * 70}vh` }}>
      <div className="sticky top-0 grid h-[100svh] items-center gap-8 overflow-hidden px-5 md:grid-cols-2 md:px-10">
        <div className="mx-auto max-w-lg">
          <p className="eyebrow text-gold">02 · Divisions</p>
          <h2 className="mt-4 text-4xl font-extrabold leading-none md:text-6xl">Six divisions, one orbit.</h2>
          <motion.div key={active} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-10">
            <p className="font-mono text-gold">0{active + 1} / 0{n}</p>
            <h3 className="mt-2 text-4xl font-extrabold">SORYTH <span className="text-gold">{name}</span></h3>
            <p className="mt-3 text-lg text-ivory/80">{text}</p>
          </motion.div>
        </div>
        <div className="relative mx-auto aspect-square w-[min(80vw,30rem)]">
          <div className="absolute inset-[35%] grid place-items-center rounded-full bg-gold text-center font-display text-sm font-extrabold text-plum shadow-[0_0_80px_var(--gold)]">YOUR<br />ORIGIN</div>
          <motion.div style={{ rotate }} className="absolute inset-0 rounded-full border-2 border-dashed border-gold/40">
            {divisions.map(([d], i) => {
              const a = (i / n) * 2 * Math.PI - Math.PI / 2;
              return (
                <motion.div key={d} style={{ rotate: counter, left: `${50 + 50 * Math.cos(a)}%`, top: `${50 + 50 * Math.sin(a)}%` }}
                  className={`absolute grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 text-xs font-bold transition-colors md:size-24 md:text-sm ${i === active ? "border-gold bg-gold text-plum" : "border-gold/50 bg-plum text-ivory"}`}>
                  {d}
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* Horizontal timeline pinned while you scroll down. */
export function ProcessTrack({ stages }: { stages: [string, string, string][] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(p, [0, 1], ["0%", "-62%"]);
  const line = useTransform(p, [0, 1], ["0%", "100%"]);
  return (
    <section ref={ref} className="relative h-[300vh] bg-petal">
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
        <div className="px-5 md:px-10">
          <p className="eyebrow text-plum-2">The SORYTH Impact Framework</p>
          <h3 className="mt-3 text-4xl font-extrabold md:text-6xl">Five stages. A decision gate after each.</h3>
          <div className="mt-8 h-1 w-full rounded bg-plum/15"><motion.div style={{ width: line }} className="h-full rounded bg-plum" /></div>
        </div>
        <motion.ol style={{ x }} className="mt-10 flex w-max gap-6 px-5 md:px-10">
          {stages.map(([name, when, text], i) => (
            <li key={name} className="w-[78vw] shrink-0 rounded-[var(--radius)] bg-ivory p-8 shadow-[0_8px_0_var(--plum)] md:w-[34vw]">
              <span className="font-mono text-sm text-plum-2">{String(i + 1).padStart(2, "0")} · {when}</span>
              <p className="mt-6 font-display text-5xl font-extrabold">{name}</p>
              <p className="mt-4 text-lg text-muted-foreground">{text}</p>
            </li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}

/* Counts up when it enters the screen. */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const m = value.match(/^(\D*)(\d+)(.*)$/);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView || !m) return;
    const target = Number(m[2]); let f = 0;
    const id = setInterval(() => { f++; setN(Math.round((target * f) / 30)); if (f >= 30) clearInterval(id); }, 30);
    return () => clearInterval(id);
  }, [inView]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!m) return <span>{value}</span>;
  return <span ref={ref}>{m[1]}{n}{m[3]}</span>;
}

/* Fade-and-rise for any block. */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.2, 0.8, 0.2, 1] }} className={className}>
      {children}
    </motion.div>
  );
}
