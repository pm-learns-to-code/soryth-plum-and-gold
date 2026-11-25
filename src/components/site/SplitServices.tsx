import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import brand from "@/assets/service_brand.webp.asset.json";
import growth from "@/assets/service_growth.webp.asset.json";
import intelligence from "@/assets/service_intelligence.webp.asset.json";
import ventures from "@/assets/service_ventures.webp.asset.json";
import technology from "@/assets/service_technology.webp.asset.json";
import people from "@/assets/service_people.webp.asset.json";
import { divisions } from "@/content/site";

/* Presentation layer for the six divisions: title + art direction per division; copy comes from site.ts. */
const ART: Record<string, { title: string; img: string; alt: string }> = {
  brand: { title: "Brand Strategy & Creative", img: brand.url, alt: "Gold-foiled brand identity stationery, packaging and type specimens on dark velvet" },
  growth: { title: "360° Marketing & Growth", img: growth.url, alt: "Campaign panels for ads, social and video linked by gold lines like a constellation" },
  intelligence: { title: "Intelligence & Strategy", img: intelligence.url, alt: "Gold holographic charts and maps floating above a dark analytics table" },
  ventures: { title: "Ventures & Business Development", img: ventures.url, alt: "Monumental arches and bridges opening onto a gold horizon" },
  technology: { title: "Technology & Digital Solutions", img: technology.url, alt: "Layered website and app interfaces floating in purple and gold light" },
  people: { title: "People & Organisation", img: people.url, alt: "A team collaborating around a table under warm gold pendant lights" },
};
const ease = [0.22, 1, 0.36, 1] as const;

export function SplitServices() {
  const [active, setActive] = useState(0);
  const items = useRef<(HTMLElement | null)[]>([]);
  const still = useReducedMotion();
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset["i"]));
    }), { rootMargin: "-50% 0px -50% 0px" });
    items.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  // cursor-responsive parallax on the visual
  const mx = useMotionValue(0), my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 50, damping: 20 }), sy = useSpring(my, { stiffness: 50, damping: 20 });
  const tx = useTransform(sx, (v) => `${v * -14}px`), ty = useTransform(sy, (v) => `${v * -14}px`);
  const glowX = useTransform(sx, (v) => `${50 + v * 40}%`), glowY = useTransform(sy, (v) => `${40 + v * 40}%`);
  const d = divisions[active]!;
  const art = ART[d.slug]!;

  return (
    <section id="services" className="relative bg-obsidian text-ivory" aria-labelledby="services-title">
      <div className="mx-auto max-w-[96rem] px-5 pt-28 md:px-10">
        <p className="eyebrow text-gold">Our services · six divisions, one origin</p>
        <h2 id="services-title" className="display-caps mt-4 max-w-4xl text-[10vw] leading-[0.95] md:text-[4.6vw]">What we <span className="accent text-gold">build with you</span></h2>
      </div>
      <div className="mx-auto grid max-w-[96rem] lg:grid-cols-2">
        {/* LEFT — the services */}
        <div className="px-5 md:px-10">
          {divisions.map((div, i) => {
            const a = ART[div.slug]!;
            const on = i === active;
            return (
              <article key={div.slug} ref={(el) => { items.current[i] = el; }} data-i={i}
                className="flex flex-col justify-center border-b border-ivory/10 py-16 lg:min-h-[100svh] lg:py-0">
                <img src={a.img} alt={a.alt} loading="lazy" width={900} height={1350} className="mb-8 aspect-[4/5] w-full rounded-3xl object-cover lg:hidden" />
                <motion.span animate={{ color: on ? "var(--gold)" : "var(--orchid)" }} className="font-mono text-sm">{div.no} / 06</motion.span>
                <motion.h3 animate={{ opacity: on || still ? 1 : 0.35, x: on ? 0 : -6 }} transition={{ duration: 0.7, ease }}
                  className="display-caps mt-4 text-5xl leading-[0.95] md:text-6xl xl:text-7xl">{a.title}</motion.h3>
                <motion.div animate={{ opacity: on || still ? 1 : 0.4 }} transition={{ duration: 0.7 }}>
                  <p className="mt-6 max-w-lg text-lg leading-relaxed text-ivory/85">{div.intro.split(". ").slice(0, 2).join(". ").replace(/\.?$/, ".")}</p>
                  <ul className="mt-8 flex max-w-lg flex-wrap gap-2">
                    {div.services.map((s, k) => (
                      <motion.li key={s} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 + k * 0.04 }}
                        className="rounded-full border border-ivory/20 px-3 py-1.5 text-sm text-ivory/85">{s}</motion.li>
                    ))}
                  </ul>
                  <Link to="/divisions/$slug" params={{ slug: div.slug }}
                    className="group mt-10 inline-flex items-center gap-3 font-display text-sm font-extrabold uppercase tracking-wider text-gold">
                    Explore {div.name}
                    <span className="inline-block h-px w-10 bg-gold transition-all group-hover:w-16" aria-hidden /> →
                  </Link>
                </motion.div>
              </article>
            );
          })}
        </div>

        {/* RIGHT — sticky visual, desktop only */}
        <div className="hidden lg:block">
          <div className="sticky top-0 flex h-[100svh] items-center p-10"
            onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); mx.set((e.clientX - r.left) / r.width - 0.5); my.set((e.clientY - r.top) / r.height - 0.5); }}
            onPointerLeave={() => { mx.set(0); my.set(0); }}>
            <div className="relative h-[82svh] w-full overflow-hidden rounded-[2rem] bg-plum">
              <AnimatePresence initial={false}>
                <motion.div key={d.slug} className="absolute inset-0"
                  initial={still ? { opacity: 0, zIndex: 2 } : { clipPath: "inset(100% 0% 0% 0%)", opacity: 1, zIndex: 2 }}
                  animate={still ? { opacity: 1, zIndex: 2 } : { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, zIndex: 2 }}
                  exit={{ opacity: 0, zIndex: 1, transition: { duration: 0.6, delay: 0.9 } }}
                  transition={{ duration: 1.1, ease }}>
                  <motion.img src={art.img} alt={art.alt} width={900} height={1350} style={{ x: tx, y: ty }}
                    initial={{ scale: still ? 1.06 : 1.18 }} animate={{ scale: 1.06 }} transition={{ duration: 1.6, ease }}
                    className="absolute -inset-4 h-[calc(100%+2rem)] w-[calc(100%+2rem)] object-cover" />
                </motion.div>
              </AnimatePresence>
              <motion.div className="pointer-events-none absolute inset-0 mix-blend-screen"
                style={{ background: useTransform([glowX, glowY] as never, ([x, y]: string[]) => `radial-gradient(circle at ${x} ${y}, color-mix(in oklab, var(--gold) 22%, transparent), transparent 45%)`) }} />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent" />
              <div className="absolute inset-x-8 bottom-8 flex items-end justify-between">
                <AnimatePresence mode="wait">
                  <motion.p key={d.slug} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.5, delay: 0.3 }}
                    className="accent text-3xl text-gold">{d.name}</motion.p>
                </AnimatePresence>
                <div className="flex gap-1.5" aria-hidden>
                  {divisions.map((x, i) => <span key={x.slug} className={`h-1 rounded-full transition-all duration-700 ${i === active ? "w-8 bg-gold" : "w-3 bg-ivory/30"}`} />)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
