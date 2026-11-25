import { motion } from "motion/react";
import { stages } from "@/content/site";

const ease = [0.22, 1, 0.36, 1] as const;

/* Concept work: demonstrations of capability, never presented as client projects. */
const CONCEPTS = [
  { sector: "Food & Hospitality", title: "A neighbourhood café ready for its second outlet", challenge: "Loved locally, invisible online, and every outlet decision made on gut feel.", work: ["Brand refresh", "Local search & reviews", "Site-selection study"], divisions: "Brand · Growth · Intelligence" },
  { sector: "Fashion & Lifestyle", title: "An ethnic-wear label moving beyond marketplaces", challenge: "Most sales sit on platforms that own the customer and squeeze the margin.", work: ["D2C storefront", "Launch campaign", "CRM & repeat journeys"], divisions: "Technology · Growth · Brand" },
  { sector: "Healthcare & Clinics", title: "A clinic group turning trust into bookings", challenge: "Strong ratings, but enquiries leak between ads, calls and the front desk.", work: ["Booking journey", "Reputation programme", "Front-desk playbook"], divisions: "Growth · Technology · People" },
  { sector: "Enterprise & Corporates", title: "A services firm entering a new region", challenge: "A proven offer at home, no partners, data or team in the new market.", work: ["Market-entry plan", "Partner pitch deck", "Hiring & org design"], divisions: "Ventures · Intelligence · People" },
];

export function ConceptWork() {
  return (
    <section id="work" data-phoenix="concept" className="bg-ivory px-5 py-28 text-plum md:px-10">
      <div className="mx-auto max-w-6xl">
        <p className="eyebrow text-orchid-deep">Concept projects — illustrative work, not client engagements</p>
        <h2 className="display-caps mt-3 max-w-4xl text-[10vw] leading-[0.9] md:text-[5vw]">How we'd approach it — <span className="accent text-orchid-deep">across industries.</span></h2>
        <p className="mt-5 max-w-2xl text-lg text-plum/75">Demonstrations of how our divisions combine on typical briefs. These are concepts, not client projects.</p>
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {CONCEPTS.map((c, i) => (
            <motion.article key={c.title} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: (i % 2) * 0.12, ease }}
              className="flex flex-col rounded-[2rem] border border-plum/15 bg-petal/60 p-7 md:p-10">
              <div className="flex items-center justify-between gap-4 font-mono text-xs uppercase tracking-widest text-orchid-deep">
                <span>{c.sector}</span><span className="rounded-full border border-orchid-deep/40 px-2 py-0.5">Concept project</span>
              </div>
              <h3 className="display-caps mt-5 text-2xl leading-tight md:text-3xl">{c.title}</h3>
              <p className="mt-5 text-sm"><span className="eyebrow block text-plum/60">The challenge</span>{c.challenge}</p>
              <div className="mt-5"><span className="eyebrow block text-sm text-plum/60">What we'd deliver</span>
                <ul className="mt-2 flex flex-wrap gap-2">{c.work.map((w) => <li key={w} className="rounded-full bg-ivory px-3 py-1 text-sm">{w}</li>)}</ul>
              </div>
              <p className="mt-auto pt-6 font-mono text-xs text-plum/60">{c.divisions}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* What happens at each 5D stage, and how the sprint and programme relate. */
export function FrameworkDetail() {
  return (
    <section data-phoenix="fwdetail" className="bg-obsidian px-5 py-24 text-ivory md:px-10">
      <div className="mx-auto max-w-6xl">
        <p className="eyebrow text-gold">The 5D framework, stage by stage</p>
        <ol className="mt-10 divide-y divide-ivory/15 border-y border-ivory/15">
          {stages.map((s, i) => (
            <li key={s.name} className="grid gap-3 py-7 md:grid-cols-[3rem_10rem_1fr_1fr_1fr] md:gap-8">
              <span className="font-mono text-sm text-gold">0{i + 1}</span>
              <h3 className="display-caps text-2xl">{s.name}</h3>
              <p className="text-ivory/80"><span className="eyebrow block text-xs text-ivory/50">What happens</span>{s.text}</p>
              <p className="text-ivory/80"><span className="eyebrow block text-xs text-ivory/50">You receive</span>{s.get}</p>
              <p className="text-ivory/80"><span className="eyebrow block text-xs text-ivory/50">Your part</span>{s.you}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <div className="rounded-3xl bg-plum p-8"><p className="font-mono text-xs text-gold">Discover + Define</p><h3 className="display-caps mt-2 text-2xl">30-day diagnostic sprint</h3><p className="mt-3 text-ivory/80">An audit, ranked priorities and agreed KPIs, ending in a Day-30 decision gate. You can stop here and keep the plan.</p></div>
          <div className="rounded-3xl bg-plum-2 p-8"><p className="font-mono text-xs text-gold">Design + Deliver + Develop</p><h3 className="display-caps mt-2 text-2xl">90-day programme</h3><p className="mt-3 text-ivory/80">If you go ahead, we build and run the plan in a pilot, report weekly and scale what works. Individual services can also be hired on their own.</p></div>
        </div>
      </div>
    </section>
  );
}
