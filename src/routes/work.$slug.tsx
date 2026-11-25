import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { PageShell, Section, List } from "@/components/site/Shell";
import { bySlug, divisions, enquiry, projects } from "@/content/site";
import { SHOTS } from "@/components/site/projectImages";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => { const p = bySlug(projects, params.slug); if (!p) throw notFound(); return p; },
  head: ({ loaderData: p }) => p
    ? pageHead({ title: `${p.name} — ${p.type} | SORYTH Work`, description: `${p.intro} ${p.relation}.`.slice(0, 158), path: `/work/${p.slug}`, crumbs: [["Work", "/work"], [p.name, `/work/${p.slug}`]] })
    : { meta: [{ title: "Project not found — SORYTH" }, { name: "robots", content: "noindex" }] },
  component: ProjectPage,
});

function ProjectPage() {
  const p = Route.useLoaderData();
  const shots = SHOTS[p.slug] ?? [];
  const [cover, ...rest] = shots;
  return (
    <PageShell crumbs={[["Work", "/work"], [p.name, `/work/${p.slug}`]]} eyebrow={`${p.category} · ${p.relation}`}
      title={<>{p.name} <span className="accent text-gold">— {p.type.toLowerCase()}</span></>} lead={p.intro}
      cta={{ label: "Start a conversation", href: enquiry(`Work like ${p.name}`) }}>
      {cover && <section className="bg-obsidian px-5 pb-16 md:px-10"><div className="mx-auto max-w-7xl">
        <img src={cover.src} alt={cover.alt} width={cover.w} height={cover.h} className="w-full rounded-[1.75rem] border border-ivory/10 shadow-2xl" />
        <a href={p.url} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block rounded-full bg-gold px-5 py-2.5 font-display text-xs font-extrabold uppercase text-obsidian">Visit the live site ↗</a>
      </div></section>}
      <Section title="Context" kicker="01 · The business"><p className="max-w-3xl text-lg text-ivory/85">{p.context}</p></Section>
      <Section tone="light" title="The challenge" kicker="02 · Opportunity"><p className="max-w-3xl text-lg text-plum/85">{p.challenge}</p></Section>
      <Section tone="plum" title="Our scope of work" kicker="03 · What SORYTH did"><List items={p.scope} /></Section>
      <Section title="Strategy and thinking" kicker="04 · Strategy"><p className="max-w-3xl text-lg text-ivory/85">{p.strategy}</p></Section>
      <Section tone="light" title="Creative and technical execution" kicker="05 · Execution"><p className="max-w-3xl text-lg text-plum/85">{p.execution}</p></Section>
      {rest.length > 0 && <section className="bg-obsidian px-5 py-20 text-ivory md:px-10"><div className="mx-auto max-w-7xl">
        <p className="eyebrow text-gold">06 · The work, up close</p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {rest.map((s, i) => (
            <figure key={s.src} className={i === 0 ? "md:col-span-2" : ""}>
              <img src={s.src} alt={s.alt} width={s.w} height={s.h} loading="lazy" className="w-full rounded-2xl border border-ivory/10" />
              <figcaption className="mt-3 font-mono text-xs uppercase tracking-wider text-gold">{s.kind}</figcaption>
            </figure>
          ))}
        </div>
      </div></section>}
      <Section tone="plum" title="Deliverables" kicker="07 · What was delivered"><List items={p.deliverables} /></Section>
      <Section title="Capabilities involved" kicker="08 · Divisions">
        <ul className="flex flex-wrap gap-3">{p.divisions.map((d) => <li key={d}><Link to="/divisions/$slug" params={{ slug: d }} className="rounded-full border border-gold px-4 py-2 text-gold hover:bg-gold hover:text-obsidian">{bySlug(divisions, d)?.name}</Link></li>)}</ul>
        <p className="mt-8 max-w-3xl font-mono text-xs text-ivory/60">{p.note}</p>
        <p className="mt-8"><a href={p.url} target="_blank" rel="noopener noreferrer" className="text-gold underline-offset-4 hover:underline">{p.url} ↗</a> · <Link to="/work" className="text-ivory/70 hover:text-gold">All work</Link></p>
      </Section>
    </PageShell>
  );
}
