import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { PageShell, Section } from "@/components/site/Shell";
import { CONTACT, enquiry, industries, plans, planExclusions, SITE, divisions } from "@/content/site";
import { pageHead, orgLd } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () => pageHead({ title: "Contact SORYTH — Start a Conversation | Business Consultancy, Ahmedabad", description: "Contact SORYTH in Ahmedabad: email hello@soryth.com about brand, growth, research, technology, people or a new venture. We reply within two working days.", path: "/contact", crumbs: [["Contact", "/contact"]], jsonLd: [orgLd] }),
  component: Contact,
});

const rows: [string, (p: (typeof plans)[number]) => string][] = [
  ["Purpose", (p) => p.purpose], ["Duration", (p) => p.duration], ["Suitable for", (p) => p.stage],
  ["Typical scope", (p) => p.includes.join(" · ")], ["You receive", (p) => p.receive], ["Next step", (p) => p.next],
];

function Contact() {
  return (
    <PageShell crumbs={[["Contact", "/contact"]]} eyebrow="Contact" title={<>Every possibility <span className="accent text-gold">begins somewhere.</span></>}
      lead={`Tell us where your business stands and where you want to go. Share the challenge, opportunity or idea you're working on. We'll respond within two working days. Based in ${SITE.base}, working with ${SITE.serves}.`} cta={{ label: SITE.email, href: CONTACT }}>
      <Section title="Start with an engagement that fits" kicker="Starting prices · INR + GST">
        <div className="grid gap-5 md:grid-cols-3">
          {plans.map((p) => (
            <article key={p.name} className="flex flex-col rounded-3xl border border-ivory/10 bg-plum/40 p-7">
              <h3 className="display-caps text-2xl">{p.name}</h3><p className="mt-2 text-gold">From {p.price} + GST</p>
              <p className="mt-3 text-ivory/75">{p.purpose}</p>
              <dl className="mt-6 space-y-3 text-sm">
                {rows.slice(1).map(([k, f]) => <div key={k}><dt className="eyebrow text-ivory/50">{k}</dt><dd className="mt-1 text-ivory/85">{f(p)}</dd></div>)}
              </dl>
              <a href={enquiry(p.name)} className="mt-auto self-start rounded-full border border-gold px-5 py-2.5 pt-2.5 font-display text-xs font-extrabold uppercase text-gold transition hover:bg-gold hover:text-obsidian [margin-top:2rem]">Ask about the {p.name.toLowerCase()} →</a>
            </article>
          ))}
        </div>
        <p className="mt-8 max-w-3xl text-sm text-ivory/60">{planExclusions} Packages are separate engagements; not every service is included in every package.</p>
      </Section>
      <Section tone="light" title="Tell us about the challenge" kicker="Enquiry">
        <EnquiryForm />
      </Section>
      <Section title="Or ask about a specific need" kicker="Enquiry paths">
        <div className="grid gap-10 md:grid-cols-2">
          <div><p className="eyebrow text-gold">By division</p>
            <ul className="mt-4 space-y-2 text-lg">{divisions.map((d) => <li key={d.slug}><a href={enquiry(`${d.full}`)} className="hover:text-gold">✦ {d.name} — {d.short}</a></li>)}</ul></div>
          <div><p className="eyebrow text-gold">By industry</p>
            <ul className="mt-4 space-y-2 text-lg">{industries.map((d) => <li key={d.slug}><a href={enquiry(d.name)} className="hover:text-gold">✦ {d.name}</a></li>)}</ul>
            <p className="mt-6 text-base text-ivory/70">Want to see the approach first? Explore <Link to="/work" className="text-gold underline">our work</Link> or <Link to="/about" hash="framework" className="text-gold underline">how we work</Link>.</p></div>
        </div>
      </Section>
    </PageShell>
  );
}

const field = "mt-2 w-full rounded-xl border border-plum/25 bg-ivory px-4 py-3 text-plum outline-none focus-visible:border-orchid-deep focus-visible:ring-2 focus-visible:ring-orchid-deep/30";

/** No backend yet: validates, then opens the visitor's email app with the enquiry pre-filled. */
function EnquiryForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    if (v("company_url_hp")) return; // honeypot
    const err: Record<string, string> = {};
    if (v("name").length < 2) err["name"] = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email"))) err["email"] = "Please enter a valid work email.";
    if (!v("company")) err["company"] = "Please enter your company.";
    if (v("message").length < 20) err["message"] = "Please describe the challenge in at least 20 characters.";
    setErrors(err);
    if (Object.keys(err).length) return;
    const body = [["Name", v("name")], ["Email", v("email")], ["Company", v("company")], ["Website", v("website")], ["Industry", v("industry")],
      ["Need", v("need")], ["Preferred engagement", v("engagement")], ["Approximate budget", v("budget")], ["", v("message")]]
      .filter(([, x]) => x).map(([k, x]) => (k ? `${k}: ${x}` : `\n${x}`)).join("\n");
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(`Enquiry: ${v("company")}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }
  const L = ({ id, label, children }: { id: string; label: string; children: React.ReactNode }) => (
    <div><label htmlFor={id} className="eyebrow text-plum/70">{label}</label>{children}
      {errors[id] && <p id={`${id}-err`} role="alert" className="mt-1 text-sm text-destructive">{errors[id]}</p>}</div>
  );
  const aria = (id: string) => ({ id, name: id, "aria-invalid": !!errors[id], "aria-describedby": errors[id] ? `${id}-err` : undefined });
  return (
    <form onSubmit={submit} noValidate className="grid max-w-4xl gap-5 md:grid-cols-2">
      <input type="text" name="company_url_hp" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <L id="name" label="Full name *"><input {...aria("name")} autoComplete="name" className={field} /></L>
      <L id="email" label="Work email *"><input {...aria("email")} type="email" autoComplete="email" className={field} /></L>
      <L id="company" label="Company *"><input {...aria("company")} autoComplete="organization" className={field} /></L>
      <L id="website" label="Website (optional)"><input {...aria("website")} type="url" className={field} /></L>
      <L id="industry" label="Industry"><select {...aria("industry")} className={field}><option value="">Select…</option>{industries.map((i) => <option key={i.slug}>{i.name}</option>)}<option>Other</option></select></L>
      <L id="need" label="What do you need help with?"><select {...aria("need")} className={field}><option value="">Select…</option>{divisions.map((d) => <option key={d.slug}>{d.full}</option>)}<option>Not sure yet</option></select></L>
      <L id="engagement" label="Preferred engagement"><select {...aria("engagement")} className={field}><option value="">Select…</option>{plans.map((p) => <option key={p.name}>{p.name}</option>)}<option>A single service</option><option>Not sure yet</option></select></L>
      <L id="budget" label="Approximate budget (optional)"><input {...aria("budget")} className={field} placeholder="e.g. ₹2–5 lakh" /></L>
      <div className="md:col-span-2"><L id="message" label="Brief description of the challenge *"><textarea {...aria("message")} rows={5} className={field} /></L></div>
      <div className="md:col-span-2">
        <button type="submit" className="rounded-full bg-plum px-6 py-3 font-display text-sm font-extrabold uppercase text-ivory transition hover:scale-105">Prepare my email →</button>
        <p className="mt-4 max-w-2xl text-sm text-plum/70">This opens your email app with your enquiry filled in — nothing is sent until you press send there, and we don't store anything on this site. Your details are used only to reply to you.</p>
        {sent && <p role="status" className="mt-3 text-sm text-plum">Your email app should now be open. If it didn't open, write to <a href={CONTACT} className="underline">{SITE.email}</a>.</p>}
      </div>
    </form>
  );
}
