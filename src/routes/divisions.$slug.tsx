import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { PageShell, Section, List, CardLink } from "@/components/site/Shell";
import { bySlug, divisions, enquiry, industries, services } from "@/content/site";
import { pageHead, serviceLd } from "@/lib/seo";

export const Route = createFileRoute("/divisions/$slug")({
  loader: ({ params }) => { const d = bySlug(divisions, params.slug); if (!d) throw notFound(); return d; },
  head: ({ loaderData: d }) => d
    ? pageHead({ title: d.seoTitle, description: d.seoDescription, path: `/divisions/${d.slug}`, crumbs: [["Divisions", "/divisions"], [d.name, `/divisions/${d.slug}`]], jsonLd: [serviceLd(`${d.name} division`, d.seoDescription, `/divisions/${d.slug}`)] })
    : { meta: [{ title: "Division not found — SORYTH" }, { name: "robots", content: "noindex" }] },
  component: DivisionPage,
});

function DivisionPage() {
  const d = Route.useLoaderData();
  const related = services.filter((s) => s.division === d.slug);
  return (
    <PageShell crumbs={[["Divisions", "/divisions"], [d.full, `/divisions/${d.slug}`]]} eyebrow={`Division ${d.no}`}
      title={d.full} lead={`${d.summary} ${d.intro}`} cta={{ label: `Talk to ${d.name}`, href: enquiry(`${d.name} division`) }}>
      <Section title="What we do" kicker="Services"><List items={d.services} /></Section>
      <Section tone="light" title="Problems we solve" kicker="When to call us"><List light items={d.problems} /></Section>
      <Section tone="plum" title="What you receive" kicker="Typical deliverables"><List items={d.deliverables} />
        <p className="mt-10 max-w-3xl text-xl text-ivory/85"><span className="eyebrow block text-gold">Business value</span>{d.value}</p>
        <p className="mt-6 max-w-3xl text-ivory/70">Divisions rarely work alone: this team joins others under one engagement lead when your objective crosses disciplines. <Link to="/divisions" className="text-gold hover:underline">See how the divisions collaborate →</Link></p></Section>
      <Section title="Where we apply it" kicker="Industries">
        <div className="grid gap-5 md:grid-cols-2">
          {d.industries.map((s) => { const i = bySlug(industries, s)!; return <CardLink key={s} to="/industries/$slug" params={{ slug: s }} title={i.name} text={i.tagline} />; })}
        </div>
        {related.length > 0 && (
          <p className="mt-10 text-ivory/75">Related services: {related.map((s, k) => (
            <span key={s.slug}>{k ? ", " : ""}<Link to="/services/$slug" params={{ slug: s.slug }} className="text-gold underline-offset-4 hover:underline">{s.name}</Link></span>))}</p>
        )}
      </Section>
    </PageShell>
  );
}
