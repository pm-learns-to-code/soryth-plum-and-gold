import { motion } from "motion/react";
import brand from "@/assets/work_brand.webp.asset.json";
import growth from "@/assets/work_growth.webp.asset.json";
import intelligence from "@/assets/work_intelligence.webp.asset.json";
import ventures from "@/assets/work_ventures.webp.asset.json";
import technology from "@/assets/work_technology.webp.asset.json";
import people from "@/assets/work_people.webp.asset.json";
import { projects } from "@/content/site";

const IMG: Record<string, string> = { brand: brand.url, growth: growth.url, intelligence: intelligence.url, ventures: ventures.url, technology: technology.url, people: people.url };
const ease = [0.22, 1, 0.36, 1] as const;

/* KOTA-style "Our work": spaced eyebrow, headline, staggered two-column project cards. */
export function WorkShowcase() {
  return (
    <section data-phoenix="proof" id="proof" className="relative bg-ivory px-5 py-28 text-plum md:px-10">
      <div className="mx-auto max-w-7xl">
        <p className="eyebrow text-center tracking-[0.6em] text-orchid-deep">Our work</p>
        <h2 className="display-caps mx-auto mt-5 max-w-4xl text-center text-[10vw] leading-[0.95] md:text-[5vw]">
          Making brands <span className="accent text-orchid-deep">grow on purpose.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-center text-lg text-plum/75">A few of the projects from our first year — client names kept private, the work speaks for itself.</p>
        <div className="mt-20 grid gap-x-10 gap-y-20 md:grid-cols-2">
          {projects.map((p, i) => (
            <motion.article key={p.key} initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.9, ease }} className={`group ${i % 2 ? "md:mt-32" : ""}`}>
              <div className="overflow-hidden rounded-[2rem] bg-petal">
                <motion.img initial={{ scale: 1.15 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, ease }}
                  src={IMG[p.key]} alt={`${p.client} — ${p.line}`} loading="lazy" width={900} height={1125}
                  className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="mt-6 flex items-baseline justify-between gap-4">
                <h3 className="display-caps text-2xl md:text-3xl">{p.client}</h3>
                <span className="font-mono text-sm text-plum/60">{p.year}</span>
              </div>
              <p className="mt-2 max-w-md text-lg text-plum/80">{p.line}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((t) => <li key={t} className="rounded-full border border-plum/20 px-3 py-1 text-sm text-plum/80">{t}</li>)}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
