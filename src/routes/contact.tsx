import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, Section } from "@/components/site/Shell";
import { CONTACT, enquiry, industries, plans, SITE, divisions } from "@/content/site";
import { pageHead, orgLd } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () => pageHead({ title: "Contact SORYTH — Book a Discovery Call", description: "Contact SORYTH in Ahmedabad: email hello@soryth.com to book a discovery call about brand, growth, technology or a new venture.", path: "/contact", crumbs: [["Contact", "/contact"]], jsonLd: [orgLd] }),
  component: Contact,
});

function Contact() {
  return (
    <PageShell crumbs={[["Contact", "/contact"]]} eyebrow="Contact" title={<>Every possibility <span className="accent text-gold">begins somewhere.</span></>}
      lead={`Tell us where you are and where you want to go. We reply within two working days. Based in ${SITE.base}, working with ${SITE.serves}.`} cta={{ label: SITE.email, href: CONTACT }}>
      <Section title="Start with an engagement" kicker="Fixed fees · INR + GST">
        <div className="grid gap-5 md:grid-cols-3">
          {plans.map((p) => (
            <a key={p.name} href={enquiry(p.name)} className="rounded-3xl border border-ivory/10 p-7 transition hover:border-gold">
              <p className="display-caps text-2xl">{p.name}</p><p className="mt-2 text-gold">From {p.price} + GST</p><p className="mt-3 text-ivory/75">{p.who}</p>
            </a>
          ))}
        </div>
      </Section>
      <Section tone="light" title="Or ask about a specific need" kicker="Enquiry paths">
        <div className="grid gap-8 md:grid-cols-2">
          <ul className="space-y-2 text-lg">{divisions.map((d) => <li key={d.slug}><a href={enquiry(`${d.name} division`)} className="hover:text-orchid-deep">✦ {d.name} — {d.short}</a></li>)}</ul>
          <ul className="space-y-2 text-lg">{industries.map((d) => <li key={d.slug}><a href={enquiry(d.name)} className="hover:text-orchid-deep">✦ {d.name}</a></li>)}
            <li className="pt-4 text-base text-plum/70">Not sure yet? Read <Link to="/about" className="underline">how we work</Link> first.</li></ul>
        </div>
      </Section>
    </PageShell>
  );
}
