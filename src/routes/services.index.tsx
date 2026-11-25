import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Section, CardLink } from "@/components/site/Shell";
import { services } from "@/content/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/services/")({
  head: () => pageHead({ title: "Services · 360° Marketing, Brand, Performance, SEO, PR & Technology | SORYTH",
    description: "SORYTH services: 360° marketing, brand strategy, performance marketing, SEO/AEO/GEO, public relations, websites and technology.", path: "/services", crumbs: [["Services", "/services"]] }),
  component: () => (
    <PageShell crumbs={[["Services", "/services"]]} eyebrow="Services" title={<>One strategy. <span className="accent text-gold">Every channel.</span></>}
      lead="Engage a single service or combine multiple capabilities. Every engagement is scoped around your objectives, existing position and desired outcomes.">
      <Section title="What you can engage us for" kicker="Services">
        <div className="grid gap-5 md:grid-cols-3">{services.map((s) => <CardLink key={s.slug} to="/services/$slug" params={{ slug: s.slug }} title={s.name} text={s.headline} />)}</div>
      </Section>
    </PageShell>
  ),
});
