import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, Section } from "@/components/site/Shell";
import { bySlug, caseStudies, divisions, industries } from "@/content/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/work")({
  head: () => pageHead({ title: "Work & Case Studies — SORYTH", description: "SORYTH case studies and diagnostics: the challenge, approach, capabilities and evidence — anonymised where permission isn't available.", path: "/work", crumbs: [["Work", "/work"]] }),
  component: Work,
});

function Work() {
  return (
    <PageShell crumbs={[["Work", "/work"]]} eyebrow="Work" title={<>Evidence <span className="accent text-gold">before promises.</span></>}
      lead="We publish what we can verify. Where a client hasn't given permission, the work is anonymised, and diagnostics are labelled as diagnostics — never dressed up as results.">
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
      <Section tone="light" title="More case studies are on the way" kicker="Food · Fashion · Enterprise">
        <p className="max-w-2xl text-lg text-plum/80">We add new stories as engagements finish and clients agree to share them. Every one follows the same structure: context, challenge, approach, capabilities, execution, outcome and evidence.</p>
      </Section>
    </PageShell>
  );
}
