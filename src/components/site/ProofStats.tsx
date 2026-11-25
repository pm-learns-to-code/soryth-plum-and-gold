import { Bars, Fade, Words } from "@/components/scenes";

type Story = { client: string; eyebrow: string; head: string; body: string; rows: [string, number, string][]; min: number; max: number; unit: "rating" | "pct" | "x"; note: string; bg: string };

/* Work proof as statistics. Real, verified findings only — add a story when the founders supply its numbers. */
const STORIES: Story[] = [
  { client: "Healthcare · Clinic chain", eyebrow: "Before our first meeting, we audited", head: "48 clinics of a *national chain*", body: "The brand was strong everywhere — but not equally strong. Weighted Google rating by city, from public listings:",
    rows: [["Surat", 4.9, "590 reviews/clinic"], ["Ahmedabad", 4.77, "981"], ["Delhi", 4.76, "896"], ["Pune", 4.73, "863"], ["Mumbai", 4.72, "—"]], min: 4.6, max: 4.95, unit: "rating", note: "Showing 5 of the cities sampled · public data", bg: "bg-ivory" },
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
