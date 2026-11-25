import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { PageShell, Section } from "@/components/site/Shell";
import { bySlug, divisions, enquiry, services } from "@/content/site";
import { pageHead, serviceLd } from "@/lib/seo";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => { const d = bySlug(services, params.slug); if (!d) throw notFound(); return d; },
  head: ({ loaderData: d }) => d
    ? pageHead({ title: d.seoTitle, description: d.seoDescription, path: `/services/${d.slug}`, crumbs: [["Services", "/services"], [d.name, `/services/${d.slug}`]], jsonLd: [serviceLd(d.name, d.answer, `/services/${d.slug}`)] })
    : { meta: [{ title: "Service not found — SORYTH" }, { name: "robots", content: "noindex" }] },
  component: ServicePage,
});

function ServicePage() {
  const s = Route.useLoaderData();
  const div = bySlug(divisions, s.division)!;
  const groups = [...new Set(s.capabilities.map((c) => c[1]))];
  return (
    <PageShell crumbs={[["Services", "/services"], [s.name, `/services/${s.slug}`]]} eyebrow={`${s.name} · ${div.name} division`}
      title={s.headline} lead={s.answer} cta={{ label: `Enquire about ${s.name}`, href: enquiry(s.name) }}>
      <Section tone="light" title={`How ${s.name} works at SORYTH`} kicker="Approach">
        <div className="max-w-3xl space-y-6 text-xl leading-relaxed text-plum/85">{s.body.map((p) => <p key={p}>{p}</p>)}</div>
      </Section>
      <Section title="Capabilities, connected" kicker={`${s.capabilities.length} capabilities`}>
        <div className="grid gap-5 md:grid-cols-3">
          {groups.map((g, gi) => (
            <motion.div key={g} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: gi * 0.08 }}
              className="rounded-3xl border border-ivory/10 bg-plum/40 p-7">
              <p className="font-mono text-xs uppercase tracking-wider text-gold">0{gi + 1} · {g}</p>
              <ul className="mt-4 space-y-2 text-lg">{s.capabilities.filter((c) => c[1] === g).map(([c]) => <li key={c}>✦ {c}</li>)}</ul>
            </motion.div>
          ))}
        </div>
        <p className="mt-10 text-ivory/75">Delivered by our <Link to="/divisions/$slug" params={{ slug: div.slug }} className="text-gold hover:underline">{div.name} division</Link>, with others joining when the brief needs them. Scope always follows your objectives — not every channel is part of every engagement.</p>
      </Section>
    </PageShell>
  );
}
