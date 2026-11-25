import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Section, CardLink } from "@/components/site/Shell";
import { industries } from "@/content/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/industries/")({
  head: () => pageHead({ title: "Industries We Serve — Food, Fashion, Healthcare, Enterprise | SORYTH",
    description: "SORYTH works with food and hospitality, fashion and lifestyle, healthcare and enterprise businesses — and other sectors where our capabilities fit.", path: "/industries", crumbs: [["Industries", "/industries"]] }),
  component: () => (
    <PageShell crumbs={[["Industries", "/industries"]]} eyebrow="Industries" title={<>Different industries. <span className="accent text-gold">Connected thinking.</span></>}
      lead="Every sector has its own buyers, rhythms and rules. We bring the same connected approach — brand, growth, intelligence and technology together — and adapt it to how your industry actually buys.">
      <Section title="Sectors we focus on" kicker="Where we work">
        <div className="grid gap-5 md:grid-cols-2">
          {industries.map((i) => <CardLink key={i.slug} to="/industries/$slug" params={{ slug: i.slug }} title={i.name} text={`${i.tagline} ${i.intro.split(". ")[0]}.`} />)}
        </div>
        <p className="mt-10 max-w-2xl text-ivory/70">These are the industries we focus on, not a list of past clients. Outside these sectors? If the problem fits our capabilities, we'd still like to hear it.</p>
      </Section>
    </PageShell>
  ),
});
