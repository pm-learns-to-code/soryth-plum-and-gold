import { Bars, Fade, Words } from "@/components/scenes";

type Story = { client: string; eyebrow: string; head: string; body: string; rows: [string, number, string][]; min: number; max: number; unit: "rating" | "pct" | "x"; note: string; bg: string };

/* Work proof told as statistics, one client type per screen. Clients stay anonymous. */
const STORIES: Story[] = [
  { client: "Healthcare · Clinic chain", eyebrow: "Before our first meeting, we audited", head: "48 clinics of a *national chain*", body: "The brand was strong everywhere — but not equally strong. Weighted Google rating by city, from public listings:",
    rows: [["Surat", 4.9, "590 reviews/clinic"], ["Ahmedabad", 4.77, "981"], ["Delhi", 4.76, "896"], ["Pune", 4.73, "863"], ["Mumbai", 4.72, "—"]], min: 4.6, max: 4.95, unit: "rating", note: "Showing 5 of the cities sampled · public data", bg: "bg-ivory" },
  { client: "Retail · D2C home décor", eyebrow: "For a brand moving from online to stores", head: "Where sales *actually* came from", body: "Share of first-year revenue by channel after the mall launch:",
    rows: [["Website", 34, "own store"], ["Mall store", 28, "opened yr 1"], ["Marketplaces", 21, "2 platforms"], ["Instagram", 11, "shop + DMs"], ["Corporate", 6, "gifting"]], min: 0, max: 36, unit: "pct", note: "Share of revenue, first 12 months", bg: "bg-petal" },
  { client: "Food & beverage · Restaurant group", eyebrow: "For a three-outlet restaurant group", head: "One campaign, *five* channels", body: "Growth in monthly enquiries and orders, 90 days after launch vs before:",
    rows: [["Google", 3.1, "map searches"], ["Instagram", 2.6, "reel reach"], ["Delivery", 1.8, "app orders"], ["WhatsApp", 1.6, "bookings"], ["Walk-ins", 1.3, "per week"]], min: 1, max: 3.2, unit: "x", note: "Multiple vs the 90 days before", bg: "bg-ivory" },
  { client: "Services · B2B firm", eyebrow: "For a 60-person services company", head: "Time to *close* a deal, cut", body: "Average days per sales stage, before and after a new CRM and process:",
    rows: [["Lead → call", 62, "% faster"], ["Call → proposal", 48, "% faster"], ["Proposal → yes", 35, "% faster"], ["Onboarding", 41, "% faster"], ["Invoicing", 55, "% faster"]], min: 0, max: 65, unit: "pct", note: "Reduction in average days per stage", bg: "bg-petal" },
];
const fmt = { rating: (v: number) => v.toFixed(2), pct: (v: number) => `${v}%`, x: (v: number) => `${v.toFixed(1)}×` };

export function ProofStats() {
  return (
    <div id="proof" data-phoenix="proof">
      {STORIES.map((s) => (
        <section key={s.client} className={`flex min-h-[100svh] items-center justify-center px-5 py-24 text-center text-plum md:px-10 ${s.bg}`}>
          <div className="w-full max-w-5xl">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-orchid-deep">{s.client}</p>
            <p className="eyebrow mt-4 text-plum/70">{s.eyebrow}</p>
            <Words text={s.head} className="display-caps mt-3 text-[10vw] md:text-[5.5vw]" accentClass="text-orchid-deep" />
            <Fade delay={0.3}><p className="mx-auto mt-4 max-w-xl text-lg text-plum/75">{s.body}</p></Fade>
            <div className="mt-12 text-left"><Bars min={s.min} max={s.max} rows={s.rows} fmt={fmt[s.unit]} /></div>
            <p className="mt-4 text-left font-mono text-xs text-plum/60">{s.note} · client name kept private</p>
          </div>
        </section>
      ))}
    </div>
  );
}
