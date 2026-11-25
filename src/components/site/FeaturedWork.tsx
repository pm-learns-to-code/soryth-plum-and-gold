import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { bySlug, divisions, projects, type Project } from "@/content/site";
import { SHOTS } from "./projectImages";

const ease = [0.22, 1, 0.36, 1] as const;

/** Editorial featured-project rows: large real screenshot, metadata, links to case study and live site. */
export function FeaturedProjects({ list = projects }: { list?: Project[] }) {
  return (
    <div className="space-y-24">
      {list.map((p, i) => {
        const shots = SHOTS[p.slug] ?? [];
        const [cover, second] = shots;
        return (
          <motion.article key={p.slug} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.9, ease }}
            className={`grid items-center gap-10 lg:grid-cols-12 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
            <Link to="/work/$slug" params={{ slug: p.slug }} className="group relative block lg:col-span-7" aria-label={`View the ${p.name} project`}>
              {cover && <div className="relative z-0 overflow-hidden transition-transform duration-500 hover:z-30 hover:scale-[1.02] rounded-[1.75rem] border border-ivory/10 shadow-2xl">
                <div className="flex items-center gap-1.5 bg-plum px-4 py-2.5"><i className="h-2.5 w-2.5 rounded-full bg-ivory/30" /><i className="h-2.5 w-2.5 rounded-full bg-ivory/30" /><i className="h-2.5 w-2.5 rounded-full bg-ivory/30" /><span className="ml-3 font-mono text-[11px] text-ivory/60">{p.url.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "")}</span></div>
                <img src={cover.src} alt={cover.alt} width={cover.w} height={cover.h} loading="lazy" className="w-full" />
              </div>}
              {second && <img src={second.src} alt={second.alt} width={second.w} height={second.h} loading="lazy"
                className={`absolute -bottom-10 z-10 hidden w-[42%] rounded-2xl transition-transform duration-500 hover:z-40 hover:scale-105 border border-ivory/15 shadow-2xl md:block ${i % 2 ? "-left-6" : "-right-6"}`} />}
            </Link>
            <div className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-widest text-gold">{String(i + 1).padStart(2, "0")} · {p.category}</p>
              <h3 className="display-caps mt-4 text-4xl md:text-5xl">{p.name}</h3>
              <p className="mt-2 inline-block rounded-full border border-gold/50 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-gold">{p.relation}</p>
              <p className="mt-5 text-lg text-ivory/80">{p.intro}</p>
              <p className="eyebrow mt-6 text-ivory/50">{p.type}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {p.divisions.map((d) => <li key={d}><Link to="/divisions/$slug" params={{ slug: d }} className="rounded-full bg-ivory/10 px-3 py-1 text-sm hover:bg-gold hover:text-obsidian">{bySlug(divisions, d)?.name}</Link></li>)}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Link to="/work/$slug" params={{ slug: p.slug }} className="rounded-full bg-gold px-5 py-2.5 font-display text-xs font-extrabold uppercase text-obsidian">View project →</Link>
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="eyebrow text-ivory/70 underline-offset-4 hover:text-gold hover:underline">Visit live site ↗</a>
              </div>
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}

/** Homepage block: the real featured projects. */
export function FeaturedWork() {
  return (
    <section id="selected-work" data-phoenix="selected" className="bg-obsidian px-5 pb-28 pt-16 text-ivory md:px-10">
      <div className="mx-auto max-w-7xl">
        <p className="eyebrow text-gold">Selected work · live projects</p>
        <h2 className="display-caps mt-3 max-w-4xl text-[10vw] leading-[0.9] md:text-[5vw]">Work you can <span className="accent text-gold">open and use.</span></h2>
        <p className="mt-5 max-w-2xl text-lg text-ivory/75">Two live projects — one product platform, one founder-led fashion brand. Real screens, real scope, no invented results.</p>
        <div className="mt-20"><FeaturedProjects /></div>
        <Link to="/work" className="mt-24 inline-block eyebrow text-gold hover:underline">All work, diagnostics and concepts →</Link>
      </div>
    </section>
  );
}
