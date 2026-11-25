import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Section, CardLink } from "@/components/site/Shell";
import { divisions } from "@/content/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/divisions/")({
  head: () => pageHead({ title: "Six Business Divisions — Brand, Growth, Intelligence, Ventures, Technology, People | SORYTH",
    description: "SORYTH's six specialist divisions work as one ecosystem: Brand, Growth, Intelligence, Ventures, Technology and People.", path: "/divisions", crumbs: [["Divisions", "/divisions"]] }),
  component: () => (
    <PageShell crumbs={[["Divisions", "/divisions"]]} eyebrow="Six divisions · one origin" title={<>Specialist capabilities. <span className="accent text-gold">One ecosystem.</span></>}
      lead="Each division is a specialist team. Together they orbit one origin — the problem you bring — so strategy, creativity, technology and execution move in the same direction.">
      <Section title="Choose where to begin" kicker="The divisions">
        <div className="grid gap-5 md:grid-cols-3">
          {divisions.map((d) => <CardLink key={d.slug} to="/divisions/$slug" params={{ slug: d.slug }} no={d.no} title={d.name} text={d.short} />)}
        </div>
      </Section>
      <Section tone="light" title="Why they work together" kicker="Connected">
        <p className="max-w-3xl text-xl leading-relaxed text-plum/85">Most business problems cross disciplines. A drop in enquiries can be a brand problem, a search problem, a website problem and a follow-up problem at once. One engagement lead brings in only the divisions that problem needs — and holds them to one set of numbers.</p>
      </Section>
    </PageShell>
  ),
});
