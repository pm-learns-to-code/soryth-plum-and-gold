import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { divisions } from "@/content/site";
import { PROOF } from "@/components/site/proof";

const TITLE: Record<string, string> = {
  brand: "Brand Strategy & Creative", growth: "360° Marketing & Growth", intelligence: "Intelligence & Strategy",
  ventures: "Ventures & Business Development", technology: "Technology & Digital Solutions", people: "People & Organisation",
};
const ease = [0.22, 1, 0.36, 1] as const;
/* collage slots: left%, top%, width%, rotate, parallax depth */
const SLOTS = [
  { l: 4, t: 5, w: 54, h: 46, r: -2, d: 10 },
  { l: 44, t: 9, w: 52, h: 42, r: 2.5, d: 22 },
  { l: 6, t: 50, w: 46, h: 45, r: 2, d: 30 },
  { l: 47, t: 48, w: 49, h: 47, r: -2.5, d: 16 },
];

/* KOTA-style services: full-width cards that stack as you scroll, each with a collage of real work pieces. */
export function SplitServices() {
  return (
    <section id="services" className="relative bg-obsidian text-ivory" aria-labelledby="services-title">
      <div className="mx-auto max-w-[96rem] px-5 pt-28 pb-12 md:px-10">
        <p className="eyebrow tracking-[0.6em] text-gold">Our services</p>
        <h2 id="services-title" className="display-caps mt-4 max-w-5xl text-[11vw] leading-[0.9] md:text-[6vw]">
          Six divisions. <span className="accent text-gold">One team on your side.</span>
        </h2>
      </div>
      <div className="mx-auto max-w-[96rem] px-3 pb-10 md:px-8 lg:pb-[6vh]">
        {divisions.map((d, i) => <Card key={d.slug} i={i} slug={d.slug} no={d.no} name={d.name} intro={d.intro} tags={d.services.slice(0, 4)} />)}
      </div>
    </section>
  );
}

function Card({ i, slug, no, name, intro, tags }: { i: number; slug: string; no: string; name: string; intro: string; tags: readonly string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  // as the next card slides over, this one sinks back
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, still ? 1 : 0.92]);
  const dim = useTransform(scrollYProgress, [0, 1], [0, still ? 0 : 0.55]);
  const mx = useMotionValue(0), my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 }), sy = useSpring(my, { stiffness: 60, damping: 18 });
  const pieces = PROOF[slug] ?? [];
  const [front, setFront] = useState<number | null>(null);
  const lead = intro.split(". ").slice(0, 2).join(". ").replace(/\.?$/, ".");

  return (
    <div ref={ref} className="lg:sticky lg:h-[100svh]" style={{ top: 0, zIndex: i + 1 }}>
      <motion.article style={{ scale }} className="relative mb-6 flex origin-top flex-col overflow-hidden rounded-[2.5rem] bg-ivory text-plum shadow-2xl lg:absolute lg:inset-x-0 lg:top-[11svh] lg:mb-0 lg:h-[80svh] lg:flex-row">
        <div className="flex flex-col justify-center p-8 md:p-14 lg:w-[45%]">
          <span className="font-mono text-sm text-orchid-deep">{no} —</span>
          <h3 className="display-caps mt-4 text-3xl leading-[0.95] md:text-5xl lg:text-3xl xl:text-4xl 2xl:text-5xl [overflow-wrap:anywhere]">{TITLE[slug]}</h3>
          <ul className="mt-6 flex flex-wrap gap-2">
            {tags.map((t) => <li key={t} className="rounded-full border border-plum/20 px-3 py-1 text-sm text-plum/80">{t}</li>)}
          </ul>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-plum/80">{lead}</p>
          <Link to="/divisions/$slug" params={{ slug }}
            className="group mt-8 inline-flex w-fit items-center gap-3 rounded-full border border-plum px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-plum hover:text-ivory">
            Explore {name} <span className="transition-transform group-hover:translate-x-1" aria-hidden>→</span>
          </Link>
        </div>
        <div className="relative m-3 h-[70vw] max-h-[520px] overflow-hidden rounded-[2rem] rounded-tr-[7rem] bg-obsidian md:h-[60vw] lg:m-5 lg:ml-0 lg:h-auto lg:max-h-none lg:flex-1"
          onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); mx.set((e.clientX - r.left) / r.width - 0.5); my.set((e.clientY - r.top) / r.height - 0.5); }}
          onPointerLeave={() => { mx.set(0); my.set(0); }}>
          {pieces.map((pc, k) => <Piece key={pc.src} k={k} src={pc.src} alt={pc.alt} sx={sx} sy={sy} still={!!still} front={front === k} onFront={(on) => setFront(on ? k : null)} />)}
          <span className="absolute bottom-5 left-6 font-mono text-xs uppercase tracking-widest text-ivory/60">Illustrative examples of the work</span>
        </div>
        <motion.div aria-hidden style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-obsidian" />
      </motion.article>
    </div>
  );
}

function Piece({ k, src, alt, sx, sy, still, front, onFront }: { k: number; src: string; alt: string; sx: MotionValue<number>; sy: MotionValue<number>; still: boolean; front: boolean; onFront: (on: boolean) => void }) {
  const s = SLOTS[k % SLOTS.length] ?? { l: 4, t: 5, w: 54, h: 46, r: -2, d: 10 };
  const x = useTransform(sx, (v) => v * -s.d), y = useTransform(sy, (v) => v * -s.d);
  return (
    <motion.div className="absolute" style={{ left: `${s.l}%`, top: `${s.t}%`, width: `${s.w}%`, height: `${s.h}%`, x, y, zIndex: front ? 20 : k + 1 }}
      onPointerEnter={() => onFront(true)} onPointerLeave={() => onFront(false)}
      animate={{ scale: front ? 1.1 : 1 }} transition={{ duration: 0.4, ease }}>
      <motion.img src={src} alt={alt} loading="lazy" width={1000} height={750}
        initial={still ? false : { opacity: 0, y: 80, rotate: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, y: 0, rotate: s.r, scale: 1 }} viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1, delay: 0.15 + k * 0.12, ease }}
        className="h-full w-full cursor-zoom-in rounded-xl object-cover shadow-[0_20px_50px_-10px_rgba(0,0,0,0.6)]" />
    </motion.div>
  );
}
