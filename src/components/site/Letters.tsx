import { motion } from "motion/react";

/** The SORYTH philosophy: a concise editorial grid — six letters, six principles. */
export function Letters({ letters }: { letters: [string, string, string][] }) {
  return (
    <section className="relative bg-obsidian px-5 py-28 text-ivory md:px-10" aria-labelledby="philosophy-title">
      <div className="mx-auto max-w-6xl">
        <p className="eyebrow text-gold">The SORYTH philosophy</p>
        <h2 id="philosophy-title" className="display-caps mt-4 max-w-4xl text-[10vw] leading-[0.9] md:text-[5vw]">
          The Infinite Origin. <span className="accent text-gold">Six letters, six principles.</span>
        </h2>
        <p className="mt-6 max-w-2xl text-lg text-ivory/75">Every possibility begins somewhere. Every transformation creates another beginning. That is the idea behind our name and the phoenix that carries it.</p>
        <ol className="mt-14 grid gap-px overflow-hidden rounded-3xl bg-ivory/10 md:grid-cols-3">
          {letters.map(([l, w, t], i) => (
            <motion.li key={l} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }} className="bg-obsidian p-8">
              <span className="display-caps text-6xl text-gold">{l}</span>
              <h3 className="accent mt-3 text-3xl">{w}</h3>
              <p className="mt-3 text-ivory/75">{t}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
