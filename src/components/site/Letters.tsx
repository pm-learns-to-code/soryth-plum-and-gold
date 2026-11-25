import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";

/** Pinned brand-philosophy scene: SORYTH lights up one letter at a time, each revealing its principle,
 *  then resolves into the brand line. */
export function Letters({ letters }: { letters: [string, string, string][] }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const n = letters.length;
  const [active, setActive] = useState(-1);
  useMotionValueEvent(p, "change", (v) => setActive(Math.min(n, Math.floor(v * (n + 1.5)) - 0)));
  const bar = useTransform(p, [0, 1], ["0%", "100%"]);
  const done = active >= n;
  const cur = letters[Math.min(Math.max(active, 0), n - 1)];
  return (
    <section ref={ref} className="relative bg-obsidian text-ivory" style={{ height: `${(n + 2) * 70}vh` }} aria-label="What SORYTH stands for">
      <div className="sticky top-0 flex h-[100svh] flex-col items-center justify-center overflow-hidden px-5 text-center">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,color-mix(in_oklab,var(--plum-2)_70%,transparent),transparent_65%)]" />
        <p className="eyebrow relative text-gold">The Infinite Origin · what our name stands for</p>
        <h2 className="relative mt-8 flex gap-[1vw]" aria-label="SORYTH">
          {letters.map(([l], i) => (
            <motion.span key={l} aria-hidden
              animate={{ opacity: done || i <= active ? 1 : 0.12, y: i === active && !done ? -16 : 0, color: i === active || done ? "var(--gold)" : "var(--ivory)" }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="display-caps text-[18vw] leading-none md:text-[13vw]">{l}</motion.span>
          ))}
        </h2>
        <div className="relative mt-10 h-36 max-w-xl">
          <AnimatePresence mode="wait">
            {done ? (
              <motion.div key="done" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <p className="accent text-4xl text-gold md:text-5xl">One origin. Infinite directions.</p>
                <p className="mt-4 text-lg text-ivory/80">Every possibility begins somewhere. Every transformation creates another beginning.</p>
              </motion.div>
            ) : active >= 0 && cur ? (
              <motion.div key={cur[0]} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.4 }}>
                <p className="accent text-4xl text-gold md:text-5xl">{cur[0]} — {cur[1]}</p>
                <p className="mt-4 text-lg text-ivory/85">{cur[2]}</p>
              </motion.div>
            ) : (
              <motion.p key="hint" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-lg text-ivory/70">Six letters. Six principles. Keep scrolling.</motion.p>
            )}
          </AnimatePresence>
        </div>
        {/* full text for readers and search engines */}
        <ul className="sr-only">{letters.map(([l, w, t]) => <li key={l}>{l} — {w}: {t}</li>)}</ul>
        <div className="absolute bottom-10 h-px w-48 bg-ivory/20"><motion.div style={{ width: bar }} className="h-full bg-gold" /></div>
      </div>
    </section>
  );
}
