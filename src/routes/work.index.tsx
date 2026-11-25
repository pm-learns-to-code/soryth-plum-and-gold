import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { FeaturedProjects } from "@/components/site/FeaturedWork";
import { ConceptWork } from "@/components/site/ConceptWork";
import { SHOTS } from "@/components/site/projectImages";
import { PageShell, Section } from "@/components/site/Shell";
import { bySlug, caseStudies, divisions, industries, projects } from "@/content/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/work/")({
  head: () => pageHead({ title: "Work & Case Studies — SORYTH", description: "SORYTH work: live projects (OnlyFounders, A&I), real deliverables, an anonymised diagnostic and clearly labelled concept work across six divisions.", path: "/work", crumbs: [["Work", "/work"]] }),
  component: Work,
});

function Work() {
  const [div, setDiv] = useState<string | null>(null);
  const shown = div ? projects.filter((p) => p.divisions.includes(div)) : projects;
  const gallery = shown.flatMap((p) => (SHOTS[p.slug] ?? []).map((s) => ({ ...s, project: p.name, slug: p.slug })));
  return (
    <PageShell crumbs={[["Work", "/work"]]} eyebrow="Work" title={<>Evidence <span className="accent text-gold">before promises.</span></>}
      lead="We believe credibility comes from showing the thinking, work and evidence behind every engagement. Explore live projects, an independent diagnostic and clearly labelled concept demonstrations.">
      <section className="bg-obsidian px-5 py-20 text-ivory md:px-10" aria-labelledby="featured-title">
        <div className="mx-auto max-w-7xl">
          <p className="eyebrow text-gold">Featured projects · live</p>
          <h2 id="featured-title" className="display-caps mt-3 text-4xl md:text-6xl">What we've <span className="accent text-gold">actually built.</span></h2>
          <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter work by capability">
            {[{ slug: null as string | null, name: "All" }, ...divisions.map((d) => ({ slug: d.slug as string | null, name: d.name }))].map((d) => (
              <button key={d.name} type="button" onClick={() => setDiv(d.slug)} aria-pressed={div === d.slug}
                className={`rounded-full border px-4 py-1.5 text-sm transition ${div === d.slug ? "border-gold bg-gold text-obsidian" : "border-ivory/25 text-ivory/80 hover:border-gold"}`}>{d.name}</button>
            ))}
          </div>
          <div className="mt-16">
            {shown.length ? <FeaturedProjects list={shown} /> : <p className="max-w-xl text-lg text-ivory/70">No live project in this capability yet. See the diagnostic and concept work below, or ask us about it.</p>}
          </div>
        </div>
      </section>
      {gallery.length > 0 && <section className="bg-plum px-5 py-20 text-ivory md:px-10" aria-labelledby="gallery-title">
        <div className="mx-auto max-w-7xl">
          <p className="eyebrow text-gold">Work across capabilities</p>
          <h2 id="gallery-title" className="display-caps mt-3 text-4xl md:text-5xl">The deliverables, <span className="accent text-gold">up close.</span></h2>
          <div className="mt-12 columns-1 gap-5 md:columns-2 lg:columns-3">
            {gallery.map((g) => (
              <Link key={g.src} to="/work/$slug" params={{ slug: g.slug }} className="group mb-5 block break-inside-avoid overflow-hidden rounded-2xl bg-obsidian">
                <img src={g.src} alt={g.alt} width={g.w} height={g.h} loading="lazy" className="w-full transition-transform duration-500 group-hover:scale-[1.03]" />
                <p className="flex justify-between gap-3 px-4 py-3 font-mono text-[11px] uppercase tracking-wider"><span className="text-gold">{g.kind}</span><span className="text-ivory/60">{g.project}</span></p>
              </Link>
            ))}
          </div>
        </div>
      </section>}
      {caseStudies.map((c) => {
        const ind = bySlug(industries, c.industry)!;
        return (
          <Section key={c.slug} title={c.title} kicker={`${ind.name} · ${c.status}`}>
            <dl className="grid gap-6 md:grid-cols-2">
              {([["Context", c.context], ["Business challenge", c.challenge], ["Strategic approach", c.approach], ["Execution", c.execution], ["Outcome", c.outcome]] as const).map(([k, v]) => (
                <div key={k} className="border-t border-ivory/10 pt-4"><dt className="eyebrow text-gold">{k}</dt><dd className="mt-2 text-lg text-ivory/85">{v}</dd></div>
              ))}
              <div className="border-t border-ivory/10 pt-4"><dt className="eyebrow text-gold">Capabilities involved</dt>
                <dd className="mt-2 text-lg">{c.divisions.map((d, i) => <span key={d}>{i ? ", " : ""}<Link to="/divisions/$slug" params={{ slug: d }} className="text-gold hover:underline">{bySlug(divisions, d)!.name}</Link></span>)}</dd></div>
            </dl>
            <div className="mt-10 grid gap-4 md:grid-cols-4">
              {c.evidence.map(([n, t]) => <div key={n} className="rounded-3xl bg-gold p-6 text-obsidian"><p className="display-caps text-4xl">{n}</p><p className="mt-2 text-sm">{t}</p></div>)}
            </div>
          </Section>
        );
      })}
      <ConceptWork />
    </PageShell>
  );
}
