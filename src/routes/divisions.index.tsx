import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Section, CardLink } from "@/components/site/Shell";
import { divisions } from "@/content/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/divisions/")({
  head: () => pageHead({ title: "Six Specialist Divisions — Brand, Marketing, Intelligence, Ventures, Technology, People | SORYTH",
    description: "SORYTH's six specialist divisions work as one ecosystem: Brand, Growth, Intelligence, Ventures, Technology and People.", path: "/divisions", crumbs: [["Divisions", "/divisions"]] }),
  component: () => (
    <PageShell crumbs={[["Divisions", "/divisions"]]} eyebrow="Six divisions · one origin" title={<>Specialist capabilities. <span className="accent text-gold">One ecosystem.</span></>}
      lead="Six specialist disciplines working together around one objective: helping businesses identify opportunities, solve challenges and move forward with clarity.">
      <Section title="Choose where to begin" kicker="The divisions">
        <div className="grid gap-5 md:grid-cols-3">
          {divisions.map((d) => <CardLink key={d.slug} to="/divisions/$slug" params={{ slug: d.slug }} no={d.no} title={d.full} text={d.summary} />)}
        </div>
      </Section>
      <Section tone="light" title="Why they work together" kicker="Connected">
        <p className="max-w-3xl text-xl leading-relaxed text-plum/85">Most business problems cross disciplines. A drop in enquiries can be a brand problem, a search problem, a website problem and a follow-up problem at once. One engagement lead brings in only the divisions that problem needs — and holds them to one set of numbers.</p>
        <ol className="mt-10 grid gap-4 md:grid-cols-3">{([["One objective", "The engagement lead agrees the business objective and KPIs with you."], ["The right divisions", "Only the disciplines the problem needs are brought in, in the right order."], ["One plan, one report", "Every division works to one roadmap and reports against the same numbers."]] as [string, string][]).map(([t, d], i) => <li key={t} className="rounded-3xl bg-plum p-7 text-ivory"><span className="font-mono text-xs text-gold">0{i + 1}</span><h3 className="display-caps mt-2 text-xl">{t}</h3><p className="mt-3 text-ivory/75">{d}</p></li>)}</ol>
      </Section>
    </PageShell>
  ),
});
