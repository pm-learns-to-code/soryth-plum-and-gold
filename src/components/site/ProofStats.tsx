import { Fade } from "@/components/scenes";

/* Work proof as statistics. Real diagnostic findings only, framed by service; clients stay anonymous.
   All four findings sit together on one screen so they read as one diagnostic. */
const RATINGS: [string, number, string][] = [
  ["Surat", 4.9, "590 avg. reviews"], ["Ahmedabad", 4.77, "981 avg. reviews"], ["Delhi", 4.76, "896 avg. reviews"],
  ["Pune", 4.73, "863 avg. reviews"], ["Mumbai", 4.72, "reviews not captured"],
];

export function ProofStats() {
  return (
    <section id="proof" data-phoenix="proof" className="bg-plum px-5 py-24 text-ivory md:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="eyebrow text-gold">Diagnostic proof</p>
          <h2 className="display-caps mx-auto mt-3 max-w-4xl text-[9vw] leading-[0.95] md:text-[4.5vw]">Every engagement starts <span className="accent text-gold">with evidence.</span></h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-ivory/75">Four real findings from one recent diagnostic of a multi-city brand — the same method we apply across industries.</p>
        </div>
        <div className="mt-14 grid gap-4 md:grid-cols-2">
          <Fade className="rounded-3xl bg-ivory p-7 text-plum md:row-span-2">
            <Tag n="01" label="Reputation" />
            <p className="display-caps mt-4 text-5xl md:text-6xl">48</p>
            <p className="mt-1 text-lg">locations audited across India — strong everywhere, but not equally.</p>
            <ul className="mt-6 space-y-3">
              {RATINGS.map(([city, v, note]) => (
                <li key={city} className="grid grid-cols-[6.5rem_minmax(0,1fr)_3rem] items-center gap-3 text-sm">
                  <span className="font-semibold">{city}</span>
                  <span className="h-2 rounded-full bg-plum/10"><span className="block h-full rounded-full bg-orchid-deep" style={{ width: `${((v - 4.6) / 0.35) * 100}%` }} /></span>
                  <span className="text-right font-mono">{v.toFixed(2)}</span>
                  <span className="col-span-3 -mt-2 font-mono text-[11px] text-plum/55">{note}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 font-mono text-[11px] text-plum/60">Google rating per city, weighted by review count, from public listings at the time of the audit. 5 of the cities sampled shown.</p>
          </Fade>
          <Stat n="02" label="SEO · Content audit" big="~90%" text="drop in search visits to old blog pages since their peak — demand nobody was watching." note="Indexed to peak = 100%" />
          <Stat n="03" label="Intelligence · Competitors" big="≈4×" text="the organic traffic drawn by the nearest rival compared with the brand." note="Estimated organic traffic, relative" />
          <Stat n="04" label="Strategy · Prioritisation" big="10 of 48" text="locations ranked to fix first, where effort would return the most." note="Priority list from the diagnostic" className="md:col-span-2" />
        </div>
        <p className="mt-6 text-center font-mono text-xs text-ivory/55">Real diagnostic · client kept private</p>
      </div>
    </section>
  );
}

function Tag({ n, label }: { n: string; label: string }) {
  return <p className="font-mono text-xs uppercase tracking-[0.25em] text-orchid-deep"><span className="text-gold">{n}</span> · {label}</p>;
}

function Stat({ n, label, big, text, note, className = "" }: { n: string; label: string; big: string; text: string; note: string; className?: string }) {
  return (
    <Fade className={`flex flex-col rounded-3xl bg-petal p-7 text-plum ${className}`}>
      <Tag n={n} label={label} />
      <p className="accent mt-4 text-5xl text-orchid-deep md:text-6xl">{big}</p>
      <p className="mt-2 text-lg">{text}</p>
      <p className="mt-auto pt-4 font-mono text-[11px] text-plum/60">{note}</p>
    </Fade>
  );
}
