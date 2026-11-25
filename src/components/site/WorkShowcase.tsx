import { motion } from "motion/react";
import { PROOF } from "@/components/site/proof";
import { projects } from "@/content/site";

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
              <div className="relative">
                <div className="overflow-hidden rounded-[2rem] bg-petal">
                  <motion.img initial={{ scale: 1.15 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, ease }}
                    src={PROOF[p.key]![0]!.src} alt={PROOF[p.key]![0]!.alt} loading="lazy" width={1000} height={750}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="mt-3 grid grid-cols-3 gap-3">
                  {PROOF[p.key]!.slice(1).map((pc, k) => (
                    <motion.img key={pc.src} src={pc.src} alt={pc.alt} loading="lazy" width={400} height={300}
                      initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 + k * 0.1, duration: 0.7, ease }}
                      className="aspect-square w-full rounded-2xl object-cover" />
                  ))}
                </div>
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
