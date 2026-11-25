import { motion, useScroll, useTransform, useInView, useMotionValueEvent, AnimatePresence, type MotionValue } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

/* Headline that rises in word by word. Wrap words in *asterisks* for the italic serif accent. */
export function Words({ text, className = "", accentClass = "", delay = 0, as: Tag = "h2" }: {
  text: string; className?: string; accentClass?: string; delay?: number; as?: "h1" | "h2" | "p";
}) {
  const parts = text.split(/(\*[^*]+\*)/).filter(Boolean);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  let idx = 0;
  return (
    <div ref={ref}><Tag className={className}>
      {parts.map((part, pi) => {
        const isAccent = part.startsWith("*");
        const words = part.replace(/\*/g, "").split(" ").filter(Boolean);
        return words.map((w, wi) => {
          const i = idx++;
          return (
            <span key={`${pi}-${wi}`} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
              <motion.span
                className={`inline-block ${isAccent ? `accent ${accentClass}` : ""}`}
                initial={{ y: "110%" }}
                animate={{ y: inView ? "0%" : "110%" }}
                transition={{ duration: 0.8, ease, delay: delay + i * 0.05 }}
              >
                {w}&nbsp;
              </motion.span>
            </span>
          );
        });
      })}
    </Tag></div>
  );
}

export function Fade({ children, delay = 0, className = "", y = 30 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  return (
    <motion.div initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.8, ease, delay }} className={className}>
      {children}
    </motion.div>
  );
}

/* A dashed orbit path that draws itself as the scene scrolls past, with a gold planet riding it. */
export function Trail({ d, className = "", tone = "gold" }: { d: string; className?: string; tone?: "gold" | "plum" | "ivory" }) {
  const ref = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [pt, setPt] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const len = useTransform(scrollYProgress, [0.1, 0.75], [0, 1]);
  useMotionValueEvent(len, "change", (v) => {
    const el = pathRef.current; if (!el) return;
    const q = el.getPointAtLength(el.getTotalLength() * v); setPt({ x: q.x, y: q.y });
  });
  const stroke = tone === "gold" ? "stroke-gold" : tone === "plum" ? "stroke-plum" : "stroke-ivory";
  const fill = tone === "plum" ? "fill-plum" : "fill-gold";
  return (
    <div ref={ref} className={`pointer-events-none absolute inset-x-0 ${className}`}>
      <svg viewBox="0 0 1200 200" preserveAspectRatio="none" className="h-40 w-full overflow-visible">
        <path ref={pathRef} d={d} className={`${stroke} opacity-25`} fill="none" strokeWidth="1.5" strokeDasharray="6 8" vectorEffect="non-scaling-stroke" />
        <motion.path d={d} className={stroke} fill="none" strokeWidth="2" strokeDasharray="6 8" vectorEffect="non-scaling-stroke" style={{ pathLength: len }} />
      </svg>
      <span className={`absolute size-4 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-[0_0_24px_var(--gold)] ${fill === "fill-plum" ? "bg-plum" : "bg-gold"}`}
        style={{ left: `${(pt.x / 1200) * 100}%`, top: `${(pt.y / 200) * 100}%` }} />
    </div>
  );
}

/* The Orbit Origin mark: a gold core with rings turning at different speeds. */
export function OrbitMark({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const rot = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.25]);
  return (
    <motion.div ref={ref} style={{ scale }} className={`relative aspect-square ${className}`}>
      <motion.div style={{ rotate: rot }} className="absolute inset-0">
        <div className="orbit-ring absolute inset-0" />
        <span className="absolute top-1/2 -left-2 size-4 rounded-full bg-gold" />
      </motion.div>
      <div className="orbit-ring absolute inset-[14%] [animation-direction:reverse] [animation-duration:28s]">
        <span className="absolute -top-1.5 left-1/2 size-3 rounded-full bg-orchid" />
      </div>
      <div className="orbit-ring absolute inset-[28%] [animation-duration:18s]">
        <span className="absolute -bottom-1 left-1/3 size-2 rounded-full bg-ivory" />
      </div>
      <motion.div
        initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ duration: 1.4, ease, delay: 0.3 }}
        className="absolute inset-[38%] rounded-full bg-gold shadow-[0_0_120px_10px_var(--gold)]"
      />
    </motion.div>
  );
}

export function Marquee({ items, reverse = false, outline = false }: { items: string[]; reverse?: boolean; outline?: boolean }) {
  const list = [...items, ...items, ...items];
  return (
    <div className="overflow-hidden">
      <div className={`marquee flex w-max gap-8 whitespace-nowrap py-2 ${reverse ? "[animation-direction:reverse]" : ""}`}>
        {list.map((t, i) => (
          <span key={i} className={`display-caps flex items-center gap-8 text-5xl md:text-7xl ${outline ? "text-transparent [-webkit-text-stroke:1.5px_var(--obsidian)]" : ""}`}>
            {t}<span className="text-2xl">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* Interactive fork in the road. */
export function Choice({ onYes }: { onYes: () => void }) {
  const [said, setSaid] = useState<"no" | "yes" | null>(null);
  return (
    <div className="relative mx-auto mt-14 grid max-w-3xl grid-cols-2 gap-6 text-center">
      <svg viewBox="0 0 600 80" className="absolute inset-x-0 -top-6 h-20 w-full" aria-hidden>
        <path d="M300 0 C300 40 120 30 60 70 M300 0 C300 40 480 30 540 70" className="stroke-plum" fill="none" strokeWidth="1.5" strokeDasharray="5 7" />
      </svg>
      <button onClick={() => setSaid("no")} className="group relative pt-16">
        <span className="accent text-6xl text-plum/50 transition group-hover:text-plum md:text-8xl">No</span>
        <span className="eyebrow mt-3 block text-plum/60">Sorry, the orbit ends here</span>
      </button>
      <button onClick={() => { setSaid("yes"); onYes(); }} className="group relative pt-16">
        <span className="accent text-6xl text-orchid-deep transition group-hover:text-plum md:text-8xl">Yes</span>
        <span className="eyebrow mt-3 block text-plum/60">Keep scrolling</span>
      </button>
      <AnimatePresence>
        {said === "no" && (
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="col-span-2 font-sans text-lg text-plum">
            Fair enough. When one shows up, you know where to find us. (Psst — most founders say yes.)
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

/* Five letters that light up one by one while the scene is pinned. */
export function FrameworkPinned({ stages }: { stages: [string, string][] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [active, setActive] = useState(0);
  useMotionValueEvent(p, "change", (v) => setActive(Math.min(stages.length - 1, Math.floor(v * stages.length))));
  return (
    <section ref={ref} className="relative bg-obsidian text-ivory" style={{ height: `${stages.length * 80 + 60}vh` }}>
      <div className="sticky top-0 flex h-[100svh] flex-col items-center justify-center px-5 text-center">
        <Words as="p" text="Using our *5D impact framework*" className="display-caps text-2xl md:text-4xl" accentClass="text-gold" />
        <div className="mt-10 flex gap-2 md:gap-6">
          {stages.map(([name], i) => (
            <div key={name} className="relative">
              <motion.span animate={{ opacity: i <= active ? 1 : 0.15, y: i === active ? -10 : 0 }} transition={{ duration: 0.5, ease }}
                className={`display-caps block text-[17vw] md:text-[12vw] ${i === active ? "text-gold" : "text-ivory"}`}>D</motion.span>
              <motion.span animate={{ opacity: i <= active ? 1 : 0 }} className="accent absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap text-lg md:text-2xl">
                {name}
              </motion.span>
            </div>
          ))}
        </div>
        <div className="mt-20 h-24 max-w-xl">
          <AnimatePresence mode="wait">
            <motion.p key={active} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.4 }}
              className="text-lg text-ivory/80 md:text-xl">
              <span className="font-mono text-sm text-gold">0{active + 1} — </span>{stages[active]?.[1]}
            </motion.p>
          </AnimatePresence>
        </div>
        <ProgressDots p={p} n={stages.length} />
      </div>
    </section>
  );
}
function ProgressDots({ p, n }: { p: MotionValue<number>; n: number }) {
  const w = useTransform(p, [0, 1], ["0%", "100%"]);
  return (
    <div className="absolute bottom-10 h-px w-48 bg-ivory/20" aria-hidden>
      <motion.div style={{ width: w }} className="h-full bg-gold" />
      <span className="sr-only">{n} stages</span>
    </div>
  );
}

/* Horizontal bars that grow when visible. */
export function Bars({ rows, max, min, fmt = (v: number) => v.toFixed(2) }: { rows: [string, number, string][]; max: number; min: number; fmt?: (v: number) => string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  return (
    <div ref={ref} className="grid items-end gap-2 border-t-2 border-plum pt-4 md:gap-4" style={{ height: "22rem", gridTemplateColumns: `repeat(${rows.length}, minmax(0, 1fr))` }}>
      {rows.map(([label, v, note], i) => (
        <div key={label} className="flex h-full flex-col justify-end">
          <p className="eyebrow mb-auto text-plum">{label}</p>
          <p className="accent text-4xl text-orchid-deep md:text-6xl">{fmt(v)}</p>
          <motion.div initial={{ height: 0 }} animate={{ height: inView ? `${((v - min) / (max - min)) * 70 + 10}%` : 0 }}
            transition={{ duration: 1.2, ease, delay: i * 0.12 }}
            className={`mt-2 rounded-t-lg ${["bg-plum", "bg-plum-2", "bg-orchid-deep", "bg-orchid", "bg-gold"][i]}`} />
          <p className="mt-2 font-mono text-xs text-plum/70">{note}</p>
        </div>
      ))}
    </div>
  );
}

/* Smooth inertial scrolling, like the reference. */
export function useSmoothScroll() {
  useEffect(() => {
    let raf = 0; let lenis: { raf: (t: number) => void; destroy: () => void } | null = null;
    import("lenis").then(({ default: Lenis }) => {
      lenis = new Lenis({ lerp: 0.09, anchors: true });
      const loop = (t: number) => { lenis?.raf(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    });
    return () => { cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);
}
