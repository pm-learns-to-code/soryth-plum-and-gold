import { Bars, Fade, Words } from "@/components/scenes";

type Story = { client: string; eyebrow: string; head: string; body: string; rows: [string, number, string][]; min: number; max: number; unit: "rating" | "pct" | "x" | "n"; note: string; bg: string };

/* Work proof as statistics. Real diagnostic findings only, framed by service; clients stay anonymous. */
const STORIES: Story[] = [
  { client: "Reputation · Multi-city brand", eyebrow: "Before our first meeting, we audited", head: "48 locations across *India*", body: "The brand was strong everywhere — but not equally strong. Weighted Google rating by city, from public listings:",
    rows: [["Surat", 4.9, "590 avg. reviews per location"], ["Ahmedabad", 4.77, "981 avg. reviews per location"], ["Delhi", 4.76, "896 avg. reviews per location"], ["Pune", 4.73, "863 avg. reviews per location"], ["Mumbai", 4.72, "review count not captured"]], min: 4.6, max: 4.95, unit: "rating", note: "Method: Google rating per city, weighted by review count, from public listings at the time of the audit · 5 of the cities sampled shown", bg: "bg-ivory" },
  { client: "SEO · Content audit", eyebrow: "We found demand leaking from", head: "Pages that *stopped* working", body: "Old blog pages had lost most of their search visits — traffic nobody was watching:",
    rows: [["At peak", 100, "search visits"], ["Today", 10, "~90% lower"]], min: 0, max: 100, unit: "pct", note: "Indexed to peak = 100%", bg: "bg-petal" },
  { client: "Intelligence · Competitor study", eyebrow: "Then we looked at the competition", head: "Rivals pulling *4×* the traffic", body: "The nearest rival drew around four times the organic visits:",
    rows: [["The brand", 1, "baseline"], ["Top rival", 4, "≈4× traffic"]], min: 0, max: 4, unit: "x", note: "Estimated organic traffic, relative", bg: "bg-ivory" },
  { client: "Strategy · Prioritisation", eyebrow: "Finally, we made it actionable", head: "48 sites, *10* to fix first", body: "Instead of fixing everything at once, we ranked where effort would return the most:",
    rows: [["Audited", 48, "locations"], ["Fix first", 10, "highest return"]], min: 0, max: 48, unit: "n", note: "Priority list from the diagnostic", bg: "bg-petal" },
];
const fmt = { rating: (v: number) => v.toFixed(2), pct: (v: number) => `${v}%`, x: (v: number) => `${v}×`, n: (v: number) => `${v}` };

export function ProofStats() {
  return (
    <div id="proof" data-phoenix="proof">
      <section className="bg-plum px-5 py-24 text-center text-ivory md:px-10">
        <p className="eyebrow text-gold">Diagnostic proof</p>
        <h2 className="display-caps mx-auto mt-3 max-w-4xl text-[9vw] leading-[0.95] md:text-[4.5vw]">Every engagement starts <span className="accent text-gold">with evidence.</span></h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-ivory/75">Real findings from a recent diagnostic — the same method we apply to brands, retailers, restaurants and enterprises.</p>
      </section>
      {STORIES.map((s) => (
        <section key={s.client} className={`flex min-h-[100svh] items-center justify-center px-5 py-24 text-center text-plum md:px-10 ${s.bg}`}>
          <div className="w-full max-w-5xl">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-orchid-deep">{s.client}</p>
            <p className="eyebrow mt-4 text-plum/70">{s.eyebrow}</p>
            <Words text={s.head} className="display-caps mt-3 text-[10vw] md:text-[5.5vw]" accentClass="text-orchid-deep" />
            <Fade delay={0.3}><p className="mx-auto mt-4 max-w-xl text-lg text-plum/75">{s.body}</p></Fade>
            <div className="mt-12 text-left"><Bars min={s.min} max={s.max} rows={s.rows} fmt={fmt[s.unit]} /></div>
            <p className="mt-4 text-left font-mono text-xs text-plum/60">{s.note} · real diagnostic · client kept private</p>
          </div>
        </section>
      ))}
    </div>
  );
}
