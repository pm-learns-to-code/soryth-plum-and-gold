import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { PageShell, Section, List, CardLink } from "@/components/site/Shell";
import { bySlug, caseStudies, divisions, enquiry, industries, services } from "@/content/site";
import { pageHead, serviceLd } from "@/lib/seo";

export const Route = createFileRoute("/industries/$slug")({
  loader: ({ params }) => { const d = bySlug(industries, params.slug); if (!d) throw notFound(); return d; },
  head: ({ loaderData: d }) => d
    ? pageHead({ title: d.seoTitle, description: d.seoDescription, path: `/industries/${d.slug}`, crumbs: [["Industries", "/industries"], [d.name, `/industries/${d.slug}`]], jsonLd: [serviceLd(`${d.name} marketing and strategy`, d.seoDescription, `/industries/${d.slug}`)] })
    : { meta: [{ title: "Industry not found — SORYTH" }, { name: "robots", content: "noindex" }] },
  component: IndustryPage,
});

function IndustryPage() {
  const d = Route.useLoaderData();
  const proof = d.proof ? bySlug(caseStudies, d.proof) : undefined;
  return (
    <PageShell crumbs={[["Industries", "/industries"], [d.name, `/industries/${d.slug}`]]} eyebrow={d.name}
      title={<>{d.tagline.replace(/\.$/, "")}<span className="accent text-gold">.</span></>} lead={`${d.promise} ${d.intro}`} cta={{ label: `Discuss your ${d.name.toLowerCase()} brand`, href: enquiry(d.name) }}>
      <Section title={`How we help ${d.name.toLowerCase()} businesses`} kicker="Focus areas"><List items={d.focus} /></Section>
      <Section tone="light" title="Common business challenges" kicker="The problem"><List light items={d.challenges} /></Section>
      <Section title="What SORYTH can improve" kicker="Relevant solutions"><List items={d.solutions} />
        <p className="mt-8 max-w-3xl text-ivory/70">These describe the kind of work we scope for this sector. They are not a record of past client engagements.{d.slug === "healthcare" ? " We do not make medical or clinical outcome claims." : ""}</p></Section>
      <Section tone="plum" title="Divisions involved" kicker="The team">
        <div className="grid gap-5 md:grid-cols-2">
          {d.divisions.map((s) => { const x = bySlug(divisions, s)!; return <CardLink key={s} to="/divisions/$slug" params={{ slug: s }} no={x.no} title={x.name} text={x.short} />; })}
        </div>
        <p className="mt-8 text-ivory/75">Relevant services: {d.services.map((s, k) => { const x = bySlug(services, s)!; return <span key={s}>{k ? ", " : ""}<Link to="/services/$slug" params={{ slug: s }} className="text-gold hover:underline">{x.name}</Link></span>; })}</p>
      </Section>
      {proof && (
        <Section title="Relevant work" kicker={proof.status}>
          <Link to="/work" className="block rounded-3xl bg-gold p-8 text-obsidian transition hover:scale-[1.01]">
            <p className="display-caps text-2xl md:text-3xl">{proof.title}</p><p className="mt-3 max-w-2xl">{proof.challenge}</p><p className="mt-5 font-mono text-xs uppercase">Read the case study →</p>
          </Link>
        </Section>
      )}
    </PageShell>
  );
}
