import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import hero from "@/assets/hero-stage.jpg";
import owl from "@/assets/owl-report.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SORYTH — From Ideas to Impact" },
      { name: "description", content: "SORYTH is a multidisciplinary business ecosystem: brand, growth, intelligence, ventures, technology and people working as one team." },
      { property: "og:title", content: "SORYTH — From Ideas to Impact" },
      { property: "og:description", content: "One connected ecosystem. Multiple capabilities. Measurable impact." },
    ],
  }),
  component: Index,
});

const CONTACT = "mailto:hello@soryth.com";

const nav = [
  ["About", "about"], ["Divisions", "divisions"], ["Process", "process"],
  ["Pricing", "pricing"], ["Founders", "founders"], ["FAQs", "faqs"], ["Contact", "contact"],
] as const;

const divisions = [
  ["Brand", "Positioning, identity, content and search visibility that make you the obvious choice."],
  ["Growth", "Go-to-market, sales systems, CRM and conversion — demand turned into revenue."],
  ["Intelligence", "AI, analytics and attribution so every decision comes with evidence."],
  ["Ventures", "Market entry, new business lines and partnerships, built from zero to launch."],
  ["Technology", "Websites, platforms and automations that make the plan actually run."],
  ["People", "Teams, roles and culture that keep the transformation going after we leave."],
];

const stages = [
  ["Discover", "Days 1–30", "Audit your business, search, funnel and reputation using public data first."],
  ["Define", "Day 30 gate", "Agree priorities, metrics and budget from your own baseline. No guessed targets."],
  ["Design", "Days 31–60", "Build the pilot: pages, booking paths, CRM workflows, content."],
  ["Deliver", "Days 61–90", "Run it in a pilot market, report weekly, fix what leaks."],
  ["Develop", "Day 90+", "Scale what worked. Drop what didn't. Decide with evidence."],
];

const findings = [
  ["~90%", "of a prospect's search decline traced to blog pages that sold nothing"],
  ["4×", "search traffic a smaller rival had over a market leader — the story gap, quantified"],
  ["48", "clinic listings rated and benchmarked city-by-city before our first meeting"],
  ["10", "priorities ranked by commercial impact, with a KPI for each"],
];

const plans = [
  ["Brand audit", "from ₹25,000", "A diagnosis of your brand, marketing and growth gaps, with a ranked fix list.", ["Business and search audit", "Competitor benchmark", "Priority roadmap"]],
  ["Diagnostic sprint", "from ₹2,20,000", "30 days to find where demand leaks and set up the measurement to prove the fix.", ["Funnel diagnostics", "Attribution and reporting set-up", "Day-30 decision gate"]],
  ["90-day programme", "from ₹3,00,000", "Diagnose, pilot and run — multiple divisions under one engagement lead.", ["Everything in the sprint", "Pilot build and CRO", "Monthly content and growth partnership"]],
] as const;

const faqs = [
  ["Is SORYTH an agency?", "No. We're a multidisciplinary business transformation partner — six divisions under one leadership, so strategy and execution never get lost between vendors."],
  ["Do you guarantee results?", "We don't promise numbers we haven't measured. Targets are set from your own baseline at the Day-30 gate, then tracked every week."],
  ["Do I need all six divisions?", "Rarely. Every engagement starts with your origin — the problem you bring — and we bring only the divisions it needs."],
  ["What does it cost?", "Prices are in INR, ex-GST, from our own 2026 rate card. Ad spend and shoots are billed separately."],
  ["How fast can we start?", "A discovery call this week, a diagnostic sprint the week after."],
];

function Index() {
  const [open, setOpen] = useState(false);
  return (
    <main className="overflow-x-hidden">
      {/* Header */}
      <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-4 md:px-10">
        <a href="#top" className="rounded-full bg-plum px-5 py-2 font-display text-xl font-extrabold tracking-[0.2em] text-ivory">SORYTH</a>
        <div className="flex items-center gap-3">
          <a href={CONTACT} className="pill hidden text-sm md:inline-flex">Book a call →</a>
          <button onClick={() => setOpen(true)} className="pill bg-ivory text-sm">Menu</button>
        </div>
      </header>
      {open && (
        <div className="fixed inset-0 z-[60] flex flex-col bg-plum p-6 text-ivory md:p-12">
          <button onClick={() => setOpen(false)} className="pill self-end text-sm">× Close</button>
          <nav className="mt-10 flex flex-col gap-2">
            {nav.map(([label, id], i) => (
              <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="group flex items-baseline gap-4 font-display text-5xl font-extrabold hover:text-gold md:text-7xl">
                {label}<span className="font-mono text-base text-gold">{String(i + 1).padStart(2, "0")}</span>
              </a>
            ))}
          </nav>
          <p className="eyebrow mt-auto text-orchid">Strategy · Brand · Growth · AI · Technology · People</p>
        </div>
      )}

      {/* Hero */}
      <section id="top" className="relative h-[100svh] min-h-[560px] bg-plum">
        <img src={hero} alt="Two owls on a velvet stage holding a golden planet with an orbit ring" width={1920} height={1088} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-plum/70 via-transparent to-plum/90" />
        <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col items-center justify-end px-5 pb-16 text-center text-ivory">
          <p className="eyebrow text-gold">The Orbit Origin</p>
          <h1 className="mt-4 text-4xl font-extrabold uppercase leading-[0.95] md:text-7xl">
            The business ecosystem companies call when they need ideas to turn into <span className="italic text-gold normal-case">impact</span>
          </h1>
          <div className="mt-8 flex gap-3">
            <a href={CONTACT} className="pill">Book a call →</a>
            <a href="#about" className="pill bg-ivory">Scroll ↓</a>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="overflow-hidden border-y-2 border-plum bg-gold py-4">
        <div className="marquee flex w-max gap-10 whitespace-nowrap font-display text-2xl font-extrabold uppercase text-plum">
          {Array.from({ length: 2 }).flatMap((_, k) =>
            ["Strategic", "Connected", "Evidence-led", "Transparent", "Measurable"].map((w) => <span key={k + w}>{w} ✦</span>))}
        </div>
      </div>

      {/* 01 About */}
      <Section n="01" id="about" title="One ecosystem. Multiple capabilities.">
        <div className="grid items-center gap-10 md:grid-cols-[1.3fr_1fr]">
          <div className="space-y-6 text-lg leading-relaxed md:text-xl">
            <p>Most businesses don't fail for lack of ideas. They stall in the gaps — between the brand team and the sales team, the agency and the developer, the strategy deck and Monday morning.</p>
            <p><strong>SORYTH was built to close those gaps.</strong> Every engagement starts with your origin — the problem or ambition you bring. Our six divisions move around it as one team, under one engagement lead, until the result can be measured.</p>
            <p className="font-display text-2xl font-extrabold text-plum-2">Practical · Connected · Rigorous · Transparent</p>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-sm">
            <div className="orbit-ring absolute inset-0" />
            <div className="orbit-ring absolute inset-8 [animation-direction:reverse]" />
            <img src={owl} alt="Owl carrying a golden report scroll" loading="lazy" width={1024} height={1024} className="absolute inset-14 rounded-full object-cover" />
          </div>
        </div>
      </Section>

      {/* 02 Divisions */}
      <Section n="02" id="divisions" title="Six divisions, one orbit." dark>
        <div className="grid gap-4 md:grid-cols-3">
          {divisions.map(([name, text], i) => (
            <div key={name} className="rounded-[var(--radius)] border-2 border-gold/40 p-7 transition hover:-translate-y-1 hover:border-gold">
              <p className="font-mono text-sm text-gold">0{i + 1}</p>
              <h3 className="mt-6 text-3xl font-extrabold">SORYTH <span className="text-gold">{name}</span></h3>
              <p className="mt-3 text-ivory/75">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 03 Proof / Process */}
      <Section n="03" id="process" title="We do the homework before the first meeting.">
        <p className="max-w-2xl text-lg">Our proposals are built from public evidence — search data, reviews, competitors, pricing — so you see the problem before you pay for the solution. A taste of what recent diagnostics surfaced:</p>
        <div className="mt-10 grid gap-4 md:grid-cols-4">
          {findings.map(([big, text]) => (
            <div key={big} className="rounded-[var(--radius)] bg-card p-6 shadow-[0_6px_0_var(--plum)]">
              <p className="font-display text-5xl font-extrabold text-plum-2">{big}</p>
              <p className="mt-3 text-sm">{text}</p>
            </div>
          ))}
        </div>
        <h3 className="mt-20 text-3xl font-extrabold md:text-4xl">The SORYTH Impact Framework</h3>
        <ol className="mt-8 grid gap-4 md:grid-cols-5">
          {stages.map(([name, when, text], i) => (
            <li key={name} className="relative rounded-[var(--radius)] border-2 border-plum p-5">
              <span className="font-mono text-xs">{String(i + 1).padStart(2, "0")} · {when}</span>
              <p className="mt-3 font-display text-2xl font-extrabold">{name}</p>
              <p className="mt-2 text-sm text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* 04 Pricing */}
      <Section n="04" id="pricing" title="Clear prices. No surprise retainers." tint>
        <div className="grid gap-5 md:grid-cols-3">
          {plans.map(([name, price, text, items], i) => (
            <div key={name} className={`flex flex-col rounded-[var(--radius)] p-8 ${i === 2 ? "bg-plum text-ivory" : "bg-ivory"} shadow-[0_6px_0_var(--plum)]`}>
              <p className="eyebrow text-orchid">{i === 2 ? "Most chosen" : "Engagement"}</p>
              <h3 className="mt-3 text-3xl font-extrabold">{name}</h3>
              <p className={`mt-2 font-display text-2xl font-extrabold ${i === 2 ? "text-gold" : "text-plum-2"}`}>{price}<span className="text-sm font-normal"> + GST</span></p>
              <p className="mt-4 opacity-80">{text}</p>
              <ul className="mt-6 space-y-2 text-sm">{items.map((x) => <li key={x}>✦ {x}</li>)}</ul>
              <a href={CONTACT} className="pill mt-8 self-start text-sm">Start here →</a>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted-foreground">INR, ex-GST, from the SORYTH 2026 rate card. Ad spend and shoots extra.</p>
      </Section>

      {/* 05 Founders */}
      <Section n="05" id="founders" title="The people behind the orbit.">
        <div className="grid gap-6 md:grid-cols-2">
          {[
            ["Artee Makhija", "Co-founder · Strategy & Brand", "https://www.linkedin.com/in/artee-makhija-36316083/", "Founder's office, brand positioning and strategic operations. Six years across growth, marketing, sales and procurement — working beside founders to connect strategy with execution."],
            ["Pratik Mishra", "Co-founder · Product & Technology", "https://www.linkedin.com/in/pm1946/", "Engineer turned product manager. Builds products, systems and AI-led workflows — from product strategy and UX to go-to-market — with a gamer's eye for what keeps people engaged."],
          ].map(([name, role, url, bio]) => (
            <a key={name} href={url} target="_blank" rel="noreferrer" className="group flex items-center gap-6 rounded-[var(--radius)] border-2 border-plum p-6 transition hover:bg-plum hover:text-ivory">
              <span className="grid size-24 shrink-0 place-items-center rounded-full bg-gold font-display text-3xl font-extrabold text-plum">
                {(name ?? "").split(" ").map((w) => w[0]).join("")}
              </span>
              <span>
                <span className="block font-display text-3xl font-extrabold">{name}</span>
                <span className="eyebrow mt-1 block">{role}</span>
                <span className="mt-3 block text-sm opacity-80">{bio}</span>
                <span className="mt-3 block text-sm underline underline-offset-4">LinkedIn →</span>
              </span>
            </a>
          ))}
        </div>
      </Section>

      {/* 06 FAQs */}
      <Section n="06" id="faqs" title="Questions, answered." tint>
        <div className="divide-y-2 divide-plum/20 border-y-2 border-plum/20">
          {faqs.map(([q, a]) => (
            <details key={q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between font-display text-xl font-extrabold md:text-2xl">
                {q}<span className="text-plum-2 transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 max-w-3xl text-lg">{a}</p>
            </details>
          ))}
        </div>
      </Section>

      {/* 07 Contact */}
      <section id="contact" className="bg-plum px-5 py-28 text-center text-ivory">
        <p className="eyebrow text-gold">07 · Contact</p>
        <h2 className="mx-auto mt-6 max-w-4xl text-5xl font-extrabold uppercase leading-none md:text-8xl">
          Let's take your next chapter from ideas to <span className="text-gold">impact.</span>
        </h2>
        <a href={CONTACT} className="pill mt-12 text-lg">Book a call →</a>
        <footer className="mx-auto mt-24 flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-ivory/15 pt-6 text-sm text-ivory/60 md:flex-row">
          <span className="font-display font-extrabold tracking-[0.2em] text-ivory">SORYTH</span>
          <span className="eyebrow">From Ideas to Impact</span>
          <span>© 2026 SORYTH</span>
        </footer>
      </section>
    </main>
  );
}

function Section({ n, id, title, children, dark, tint }: { n: string; id: string; title: string; children: React.ReactNode; dark?: boolean; tint?: boolean }) {
  return (
    <section id={id} className={`px-5 py-24 md:px-10 md:py-32 ${dark ? "bg-plum text-ivory" : tint ? "bg-petal" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <p className={`eyebrow ${dark ? "text-gold" : "text-plum-2"}`}>{n} · {id}</p>
        <h2 className="mt-4 max-w-4xl text-4xl font-extrabold leading-[1] md:text-6xl">{title}</h2>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}
