import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { FrameworkDetail } from "@/components/site/ConceptWork";
import { PageShell, Section } from "@/components/site/Shell";
import { letters, stages, SITE } from "@/content/site";
import { pageHead, orgLd } from "@/lib/seo";
import arteeImg from "@/assets/artee-makhija.webp.asset.json";
import pratikImg from "@/assets/pratik-mishra.jpg.asset.json";

const founders = [
  { name: "Artee Makhija", role: "Co-founder · Strategy & Brand", img: arteeImg.url, bio: "Founder's office, brand positioning and strategic operations. Six years across growth, marketing, sales and procurement — working beside founders to connect strategy with execution." },
  { name: "Pratik Mishra", role: "Co-founder · Product & Technology", img: pratikImg.url, bio: "Engineer turned product manager. Builds products, systems and AI-led workflows — from product strategy and UX to go-to-market." },
];

export const Route = createFileRoute("/about")({
  head: () => pageHead({ title: "About SORYTH — The Infinite Origin | Multidisciplinary Business Ecosystem",
    description: "SORYTH is a multidisciplinary business ecosystem based in Ahmedabad. Meet the founders, the meaning behind the name and the 5D framework.",
    path: "/about", crumbs: [["About", "/about"]],
    jsonLd: [orgLd, ...founders.map((f) => ({ "@context": "https://schema.org", "@type": "Person", name: f.name, jobTitle: f.role.replace(" · ", ", "), worksFor: { "@type": "Organization", name: SITE.name } }))] }),
  component: About,
});

function About() {
  return (
    <PageShell crumbs={[["About", "/about"]]} eyebrow="About SORYTH" title={<>Beyond the boundaries of <span className="accent text-gold">a single discipline.</span></>}
      lead={`${SITE.summary} We are based in ${SITE.base} and work with ${SITE.serves}.`}>
      <Section title="The Infinite Origin" kicker="What SORYTH stands for">
        <p className="max-w-3xl text-xl text-ivory/80">Every possibility begins somewhere. Every transformation creates another beginning. The six letters of our name are the principles we work by — our philosophy, not a translation.</p>
        <ol className="mt-12 grid gap-4 md:grid-cols-3">
          {letters.map(([l, w, t], i) => (
            <motion.li key={l} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              className="rounded-3xl border border-ivory/10 p-7">
              <span className="display-caps text-7xl text-gold">{l}</span>
              <h3 className="accent mt-2 text-3xl">{w}</h3><p className="mt-3 text-ivory/75">{t}</p>
            </motion.li>
          ))}
        </ol>
      </Section>
      <Section tone="light" title="The people behind it" kicker="Founders">
        <div className="grid gap-8 md:grid-cols-2">
          {founders.map((f) => (
            <article key={f.name} className="flex gap-6">
              <img src={f.img} alt={`Portrait of ${f.name}, ${f.role}`} loading="lazy" width={160} height={160} className="size-32 shrink-0 rounded-2xl object-cover grayscale md:size-40" />
              <div><h3 className="display-caps text-2xl">{f.name}</h3><p className="accent text-xl text-orchid-deep">{f.role}</p><p className="mt-3 text-plum/80">{f.bio}</p></div>
            </article>
          ))}
        </div>
      </Section>
      <div id="framework" />
      <Section tone="plum" title="How we work: the 5D framework" kicker="Methodology">
        <ol className="space-y-4">
          {stages.map((s, i) => (
            <li key={s.name} className="grid gap-4 rounded-3xl bg-obsidian/40 p-7 md:grid-cols-[10rem_1fr_1fr_1fr]">
              <div><span className="font-mono text-xs text-gold">0{i + 1}</span><h3 className="accent text-3xl">{s.name}</h3></div>
              <p className="text-ivory/85">{s.text}</p>
              <p className="text-ivory/75"><span className="eyebrow block text-gold">You receive</span>{s.get}</p>
              <p className="text-ivory/75"><span className="eyebrow block text-gold">Your part</span>{s.you}</p>
            </li>
          ))}
        </ol>
      </Section>
      <FrameworkDetail />
    </PageShell>
  );
}
