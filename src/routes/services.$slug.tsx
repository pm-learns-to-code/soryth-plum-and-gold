import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { PageShell, Section, List, CardLink } from "@/components/site/Shell";
import { bySlug, divisions, enquiry, industries, services, serviceDetail } from "@/content/site";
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
  const x = serviceDetail[s.slug];
  const related = services.filter((o) => o.slug !== s.slug && (o.division === s.division || s.slug === "360-marketing")).slice(0, 3);
  const inds = industries.filter((i) => i.services.includes(s.slug));
  return (
    <PageShell crumbs={[["Services", "/services"], [s.name, `/services/${s.slug}`]]} eyebrow={`${s.name} · ${div.full}`}
      title={s.headline} lead={s.answer} cta={{ label: `Enquire about ${s.name}`, href: enquiry(s.name) }}>
      <Section tone="light" title={`How ${s.name} works at SORYTH`} kicker="Approach">
        <div className="max-w-3xl space-y-6 text-xl leading-relaxed text-plum/85">{s.body.map((p) => <p key={p}>{p}</p>)}</div>
      </Section>
      {x && <Section title="Who needs this service" kicker="Who it's for"><List items={x.who} /></Section>}
      {x && <Section tone="light" title="Problems addressed" kicker="When to call us"><List light items={x.problems} /></Section>}
      <Section title="Scope of services" kicker={`${s.capabilities.length} capabilities`}>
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
      {x && <Section tone="plum" title="Process and methodology" kicker="How it runs">
        <ol className="flex flex-wrap gap-3">{x.process.map((p, i) => <li key={p} className="rounded-full border border-gold/40 px-4 py-2"><span className="font-mono text-xs text-gold">{String(i + 1).padStart(2, "0")}</span> {p}</li>)}</ol>
        <p className="mt-8 max-w-3xl text-ivory/75">Each engagement follows our 5D framework — Discover, Define, Design, Deliver, Develop. <Link to="/about" hash="framework" className="text-gold hover:underline">See the methodology →</Link></p>
      </Section>}
      <Section title="Related services and industries" kicker="Connected">
        <div className="grid gap-5 md:grid-cols-3">{related.map((o) => <CardLink key={o.slug} to="/services/$slug" params={{ slug: o.slug }} title={o.name} text={o.headline} />)}</div>
        {inds.length > 0 && <p className="mt-8 text-ivory/75">Often applied in: {inds.map((i, k) => <span key={i.slug}>{k ? ", " : ""}<Link to="/industries/$slug" params={{ slug: i.slug }} className="text-gold hover:underline">{i.name}</Link></span>)}</p>}
      </Section>
      {x && <Section tone="light" title={`${s.name} — questions`} kicker="FAQs">
        <dl className="max-w-3xl space-y-6">{x.faqs.map(([q, a]) => <div key={q} className="border-b border-plum/15 pb-6"><dt className="display-caps text-xl">{q}</dt><dd className="mt-2 text-lg text-plum/80">{a}</dd></div>)}</dl>
      </Section>}
    </PageShell>
  );
}
