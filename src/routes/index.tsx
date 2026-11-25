import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { Keeper } from "@/components/keeper/Keeper";
import { Embers, useEmberScroll } from "@/components/keeper/Embers";
import { FlightJourney } from "@/components/keeper/FlightJourney";
import { PhoenixCompanion } from "@/components/keeper/PhoenixCompanion";
import { motion, AnimatePresence } from "motion/react";
import arteeImg from "@/assets/artee-makhija.png.asset.json";
import pratikImg from "@/assets/pratik-mishra.jpg.asset.json";
import { Words, Fade, Trail, OrbitMark, Marquee, Choice, Bars, useSmoothScroll } from "@/components/scenes";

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

const nav: [string, string][] = [
  ["About", "about"], ["Framework", "framework"], ["Proof", "proof"],
  ["Pricing", "pricing"], ["FAQs", "faqs"], ["Contact", "contact"],
];

const divisions: [string, string][] = [
  ["Brand", "Positioning, identity, content"],
  ["Growth", "GTM, sales systems, CRM"],
  ["Intelligence", "AI, analytics, attribution"],
  ["Ventures", "Market entry, new lines"],
  ["Technology", "Websites, platforms, automation"],
  ["People", "Teams, roles, culture"],
];

const stages: [string, string][] = [
  ["Discover", "We audit your business, search, funnel and reputation — from public data, before you pay us a rupee."],
  ["Define", "At the Day-30 gate we agree priorities, metrics and budget from your own baseline. No invented targets."],
  ["Design", "We build the pilot: pages, booking paths, CRM workflows and content, planned as one system."],
  ["Deliver", "We run it in a pilot market, report every week and fix whatever leaks."],
  ["Develop", "We scale what worked and drop what didn't. Every decision, with evidence."],
];

const findings: [string, string, string][] = [
  ["~90%", "of a national brand's search decline sat in blog pages that sold nothing.", "Search"],
  ["4×", "the search traffic a smaller rival had over the market leader — with half the clinics.", "Competition"],
  ["1 form", "behind every homepage banner. No treatment, no clinic, no context captured.", "Conversion"],
  ["10", "priorities, ranked by commercial impact, each with a KPI and an owner.", "Roadmap"],
];

const plans: [string, string, string, string[], string][] = [
  ["Brand audit", "₹25,000", "Best for teams who want an honest outside read before committing to anything bigger.", ["Business and search audit", "Competitor benchmark", "Ranked fix list"], "bg-petal text-plum"],
  ["Diagnostic sprint", "₹2,20,000", "Best for businesses that know demand is leaking but not where — 30 days to find it and measure it.", ["Funnel diagnostics", "Attribution and reporting set-up", "Day-30 decision gate"], "bg-gold text-obsidian"],
  ["90-day programme", "₹3,00,000", "Best for leaders ready to diagnose, pilot and run — multiple divisions under one engagement lead.", ["Everything in the sprint", "Pilot build and conversion fixes", "Monthly growth and content partnership"], "bg-ivory text-plum"],
];

const faqs: [string, string][] = [
  ["Is SORYTH an agency?", "No. We're a multidisciplinary business transformation partner — six divisions under one leadership, so strategy and execution never get lost between vendors."],
  ["Do you guarantee results?", "We don't promise numbers we haven't measured. Targets are set from your own baseline at the Day-30 gate, then tracked every week."],
  ["Do I need all six divisions?", "Rarely. Every engagement starts with your origin — the problem you bring — and we bring only the divisions it needs."],
  ["How does pricing work?", "Fixed fees in INR, ex-GST, from our own 2026 rate card. Ad spend and shoots are billed at cost, separately."],
  ["How fast can we start?", "A discovery call this week. A diagnostic sprint the week after."],
  ["What does SORYTH mean?", "The Orbit Origin: your idea sits at the centre, and our capabilities orbit it until it becomes impact."],
];

const scene = "scene-card relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-5 py-24 text-center md:px-10";
const big = "display-caps mx-auto max-w-6xl text-[11vw] md:text-[6.4vw]";

function Index() {
  useSmoothScroll();
  const [menu, setMenu] = useState(false);
  const [faq, setFaq] = useState<number | null>(0);
  const originRef = useRef<HTMLElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLElement>(null);
  const heroEmbers = useEmberScroll(heroRef, 0.12);
  const originEmbers = useEmberScroll(originRef, 0.2);
  const contactEmbers = useEmberScroll(contactRef, 0.3);
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <main className="overflow-x-clip bg-obsidian">
      {/* Chrome */}
      <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-4 md:px-8">
        <a href="#top" className="display-caps rounded-full bg-obsidian px-4 py-2 text-sm tracking-[0.3em] text-ivory">Soryth</a>
        <div className="flex gap-2">
          <a href={CONTACT} className="hidden rounded-full border border-gold bg-obsidian px-4 py-2 font-display text-xs font-extrabold uppercase tracking-wider text-gold transition hover:bg-gold hover:text-obsidian md:block">Book a call →</a>
          <button onClick={() => setMenu(true)} className="rounded-full bg-gold px-4 py-2 font-display text-xs font-extrabold uppercase tracking-wider text-obsidian">☰ Menu</button>
        </div>
      </header>
      <AnimatePresence>
        {menu && (
          <motion.div initial={{ clipPath: "circle(0% at 95% 4%)" }} animate={{ clipPath: "circle(150% at 95% 4%)" }} exit={{ clipPath: "circle(0% at 95% 4%)" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="fixed inset-0 z-[60] flex flex-col bg-plum p-6 text-ivory md:p-12">
            <button onClick={() => setMenu(false)} className="self-end rounded-full bg-gold px-4 py-2 font-display text-xs font-extrabold uppercase text-obsidian">× Close</button>
            <nav className="mt-8 flex flex-col">
              {nav.map(([label, id], i) => (
                <button key={id} onClick={() => { setMenu(false); setTimeout(() => go(id), 400); }}
                  className="group flex items-baseline gap-4 border-b border-ivory/10 py-3 text-left">
                  <span className="display-caps text-5xl transition group-hover:translate-x-3 group-hover:text-gold md:text-7xl">{label}</span>
                  <span className="font-mono text-sm text-gold">0{i + 1}</span>
                </button>
              ))}
            </nav>
            <p className="eyebrow mt-auto text-orchid">Strategic · Connected · Evidence-led · Transparent</p>
          </motion.div>
        )}
      </AnimatePresence>

      <PhoenixCompanion />

      {/* 1 · Hero */}
      <section data-phoenix="top" id="top" ref={heroRef} className={`${scene} bg-obsidian text-ivory`}>
        <Embers intensity={heroEmbers} className="absolute inset-0" />
        <Keeper framing="hero" className="absolute inset-y-0 right-[-30vw] my-auto h-[70vh] w-[110vw] opacity-50 md:right-[-8vw] md:h-[90vh] md:w-[62vw] md:opacity-90" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_60%,var(--obsidian)_30%,transparent_75%)]" />
        <div className="relative z-10 mt-24 w-full max-w-6xl text-left">
          <Words as="h1" text="The business partner growing companies call when their ideas need to *turn into impact*"
            className="display-caps text-[10vw] md:text-[5.6vw]" accentClass="text-gold" />
          <Fade delay={0.9} className="mt-10 flex flex-wrap items-center gap-4">
            <a href={CONTACT} className="rounded-full bg-gold px-6 py-3 font-display text-sm font-extrabold uppercase text-obsidian">Book a call →</a>
            <button onClick={() => go("band")} className="eyebrow text-ivory/60">Scroll ↓</button>
          </Fade>
        </div>
        <Trail d="M0 120 C 300 20, 600 200, 1200 60" className="bottom-6" />
      </section>

      {/* 2 · Capability band */}
      <section id="band" className="relative -rotate-2 scale-105 bg-gold py-6 text-obsidian">
        <Marquee items={["Brand", "Growth", "Intelligence", "Ventures", "Technology", "People"]} />
        <Marquee items={["Strategy", "Search", "AI", "CRM", "Content", "Go-to-market"]} reverse outline />
      </section>

      {/* 2b · The Infinite Origin — full reveal of the Keeper */}
      <section data-phoenix="origin" id="origin" ref={originRef} className="relative h-[200svh] bg-obsidian text-ivory">
        <div className="sticky top-0 flex h-[100svh] flex-col items-center justify-end">
          <Keeper framing="origin" mode="scroll" target={originRef} className="absolute inset-x-0 top-0 h-[78%]" />
          <Embers intensity={originEmbers} className="absolute inset-0" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-obsidian to-transparent" />
          <div className="relative z-10 mb-12 px-5 text-center">
            <p className="eyebrow text-gold">The Eternal Phoenix</p>
            <Words text="Every impact begins at an *origin*" className="display-caps mt-4 text-[8vw] md:text-[4vw]" accentClass="text-gold" />
            <Fade delay={0.4}><p className="mx-auto mt-4 max-w-md text-ivory/75">Your idea sits at the centre. Our capabilities orbit it — endlessly — until it becomes impact.</p></Fade>
          </div>
        </div>
      </section>

      {/* 3 · The fork */}
      <section data-phoenix="about" id="about" className={`${scene} bg-petal text-plum`}>
        <Words text="Do you have an idea that *deserves to grow?*" className={big} accentClass="text-orchid-deep" />
        <Choice onYes={() => go("hello")} />
      </section>

      {/* 4 · Hello */}
      <section data-phoenix="hello" id="hello" className={`${scene} bg-plum text-ivory`}>
        <Words as="p" text="Hi, we're *Artee & Pratik*" className="display-caps text-[9vw] md:text-[5vw]" accentClass="text-gold" />
        <Fade delay={0.3}><p className="eyebrow mt-4 text-orchid">Co-founders · Strategy, brand, product & technology</p></Fade>
        <div className="mt-14 flex flex-wrap justify-center gap-8">
          {([["Artee Makhija", "Strategy & Brand", arteeImg.url, -5], ["Pratik Mishra", "Product & Technology", pratikImg.url, 4]] as [string, string, string, number][]).map(([n, r, img, rot], i) => (
            <motion.figure key={n} initial={{ opacity: 0, y: 80, rotate: 0 }} whileInView={{ opacity: 1, y: 0, rotate: rot }} whileHover={{ rotate: 0, scale: 1.04 }}
              viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.9, delay: 0.2 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="w-60 bg-ivory p-3 pb-5 text-left text-plum shadow-2xl md:w-72">
              <img src={img} alt={`Portrait of ${n}`} loading="lazy" width={800} height={800} className="aspect-square w-full object-cover grayscale" />
              <figcaption className="mt-4">
                <span className="display-caps block text-lg">{n}</span>
                <span className="accent text-xl text-orchid-deep">{r}</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
        <Trail d="M0 40 C 400 180, 800 0, 1200 150" className="bottom-4" />
      </section>

      {/* 5 · What we do */}
      <section data-phoenix="leaks" className={`${scene} bg-gold text-obsidian`}>
        <Words text="We help growing businesses find exactly *where demand leaks.*" className={big} accentClass="text-plum" />
        <Trail d="M1200 60 C 800 200, 400 0, 0 140" tone="plum" className="bottom-4" />
      </section>
      <section data-phoenix="fix" className={`${scene} bg-ivory text-plum`}>
        <Words text="Then we fix it — brand, growth and tech — *as one team.*" className={big} accentClass="text-orchid-deep" />
        <Fade delay={0.6}><p className="mx-auto mt-10 max-w-xl text-lg text-plum/75">No relay race between an agency, a developer and a consultant. One engagement lead, the divisions your problem needs, and one set of numbers.</p></Fade>
      </section>

      {/* 6 · Framework (pinned) */}
      <div id="framework" data-phoenix="framework"><FlightJourney stages={stages} /></div>

      {/* 7 · Divisions */}
      <section data-phoenix="divisions" className={`${scene} bg-plum text-ivory`}>
        <div className="grid w-full max-w-6xl items-center gap-12 text-left md:grid-cols-2">
          <Words text="Across six divisions that orbit *your origin*" className="display-caps text-[10vw] md:text-[4.6vw]" accentClass="text-gold" />
          <div className="rounded-3xl bg-petal p-4 text-plum md:p-6">
            {divisions.map(([d, t], i) => (
              <motion.div key={d} initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.6 }}
                className="group flex items-baseline justify-between gap-4 border-b border-plum/15 py-3 last:border-0">
                <span className="font-mono text-xs text-plum/50">0{i + 1}</span>
                <span className="display-caps flex-1 text-2xl transition group-hover:translate-x-2 group-hover:text-orchid-deep md:text-3xl">{d}</span>
                <span className="accent text-right text-lg text-plum/70">{t}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 8 · Show 'em */}
      <section data-phoenix="askproof" className={`${scene} bg-orchid text-obsidian`}>
        <motion.div initial={{ scale: 0.6, opacity: 0, rotate: -6 }} whileInView={{ scale: 1, opacity: 1, rotate: -3 }} viewport={{ once: true, amount: 0.5 }}
          transition={{ type: "spring", stiffness: 120, damping: 14 }}
          className="relative rounded-[3rem] bg-ivory px-10 py-12 md:px-20 md:py-16">
          <p className="display-caps text-[13vw] md:text-[7vw]">Show us<br />the <span className="accent text-orchid-deep">proof</span>!</p>
          <span className="absolute -bottom-6 left-16 size-12 rotate-45 bg-ivory" />
        </motion.div>
      </section>
      <section className={`${scene} bg-gold text-obsidian`}>
        <motion.p initial={{ scale: 1.6, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="display-caps text-[26vw] leading-[0.8] md:text-[18vw]">Ok,<br />fine.</motion.p>
        <Trail d="M0 100 C 300 0, 900 200, 1200 40" tone="plum" className="bottom-4" />
      </section>

      {/* 9 · The stat */}
      <section data-phoenix="proof" id="proof" className={`${scene} bg-ivory text-plum`}>
        <div className="w-full max-w-5xl">
          <p className="eyebrow text-orchid-deep">Before our first meeting, we audited</p>
          <Words text="48 clinics of a *national chain*" className="display-caps mt-3 text-[10vw] md:text-[5.5vw]" accentClass="text-orchid-deep" />
          <Fade delay={0.3}><p className="mx-auto mt-4 max-w-xl text-lg text-plum/75">Turns out the brand was strong everywhere — but not equally strong. Weighted Google rating by city, from public listings:</p></Fade>
          <div className="mt-12 text-left">
            <Bars min={4.6} max={4.95} rows={[["Surat", 4.9, "590 reviews/clinic"], ["Ahmedabad", 4.77, "981"], ["Delhi", 4.76, "896"], ["Pune", 4.73, "863"], ["Mumbai", 4.72, "—"]]} />
          </div>
          <p className="mt-4 text-left font-mono text-xs text-plum/60">Showing 5 of the cities sampled · public data, checked November 2026</p>
        </div>
      </section>

      {/* 10 · Narrative run */}
      <section data-phoenix="rupee" className={`${scene} bg-obsidian text-ivory`}>
        <Words text="By finding the leaks *first,*" className={big} accentClass="text-gold" />
        <Trail d="M0 20 C 300 200, 900 0, 1200 180" className="bottom-0" />
      </section>
      <section className={`${scene} bg-plum-2 text-ivory`}>
        <Words text="every rupee you spend *works harder*" className={big} accentClass="text-gold" />
      </section>
      <section data-phoenix="measure" className={`${scene} bg-petal text-plum`}>
        <Words text="and growth stops being a guess. It becomes *measurable.*" className={big} accentClass="text-orchid-deep" />
        <Fade delay={0.8} className="mt-16">
          <p className="accent text-3xl text-plum/70">Our work here is done.</p>
          <button onClick={() => go("cards")} className="eyebrow mt-3 text-plum">See what we found ↓</button>
        </Fade>
      </section>

      {/* 11 · Stacked findings */}
      <section data-phoenix="cards" id="cards" className="relative bg-ivory px-5 pt-24 pb-[30vh] text-plum md:px-10">
        <div className="mx-auto max-w-5xl">
          <p className="display-caps text-center text-[18vw] leading-[0.8] text-orchid-deep md:text-[13vw]">Found</p>
          <p className="accent mt-4 text-center text-2xl text-plum/70">in recent diagnostics — before anyone signed anything</p>
          <div className="mt-16 space-y-6">
            {findings.map(([n, t, tag], i) => (
              <div key={n} className={`sticky rounded-3xl p-8 md:p-12 ${["bg-plum text-ivory", "bg-gold text-obsidian", "bg-petal text-plum", "bg-obsidian text-ivory"][i]}`}
                style={{ top: `${90 + i * 28}px` }}>
                <p className="font-mono text-xs opacity-60">0{i + 1} / 0{findings.length} · {tag}</p>
                <div className="mt-4 grid items-end gap-6 md:grid-cols-[auto_1fr]">
                  <p className="display-caps text-7xl md:text-9xl">{n}</p>
                  <p className="text-xl md:text-2xl">{t}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values band */}
      <section className="-rotate-1 scale-105 bg-gold py-3 text-obsidian">
        <Marquee items={["Strategic", "Connected", "Evidence-led", "Transparent", "Measurable"]} />
      </section>

      {/* 12 · Pricing */}
      <section data-phoenix="pricing" id="pricing" className="relative bg-obsidian px-5 py-28 text-ivory md:px-10">
        <div className="mx-auto max-w-6xl">
          <Words text="Pricing" className="display-caps text-[22vw] leading-[0.8] text-gold md:text-[14vw]" />
          <p className="accent mt-2 text-2xl text-ivory/70">fixed fees, no surprise retainers</p>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {plans.map(([name, price, text, items, tone], i) => (
              <Fade key={name} delay={i * 0.12} className={`flex flex-col rounded-3xl p-8 ${tone}`}>
                <h3 className="display-caps text-2xl">{name}</h3>
                <p className="eyebrow mt-6 opacity-60">Starts at</p>
                <p className="display-caps text-5xl">{price}</p>
                <p className="mt-1 text-sm opacity-70">+ GST</p>
                <p className="mt-6 text-base">{text}</p>
                <ul className="mt-6 space-y-2 text-sm">{items.map((x) => <li key={x}>✦ {x}</li>)}</ul>
                <a href={CONTACT} className="mt-auto inline-block self-start rounded-full bg-obsidian px-5 py-2.5 pt-2.5 font-display text-xs font-extrabold uppercase text-ivory [margin-top:2rem]">Book a call →</a>
              </Fade>
            ))}
          </div>
          <p className="mt-6 text-sm text-ivory/50">INR, ex-GST, from the SORYTH 2026 rate card. Ad spend and shoots billed separately.</p>
        </div>
      </section>

      {/* 13 · FAQs */}
      <section data-phoenix="faqs" id="faqs" className="bg-gold px-5 pt-24 text-obsidian md:px-10">
        <div className="mx-auto flex max-w-6xl items-end justify-between">
          <Words text="FAQs" className="display-caps text-[22vw] leading-[0.8] md:text-[14vw]" />
          <span className="accent mb-4 rotate-6 rounded-full bg-obsidian px-5 py-3 text-xl text-gold">{faqs.length} honest answers</span>
        </div>
      </section>
      <section className="bg-ivory px-5 py-16 text-plum md:px-10">
        <div className="mx-auto max-w-4xl">
          {faqs.map(([q, a], i) => (
            <div key={q} className="border-b border-plum/15">
              <button onClick={() => setFaq(faq === i ? null : i)} className="flex w-full items-center gap-6 py-6 text-left">
                <span className="accent text-2xl text-orchid-deep">{i + 1}</span>
                <span className="display-caps flex-1 text-xl md:text-2xl">{q}</span>
                <motion.span animate={{ rotate: faq === i ? 45 : 0 }} className="text-2xl">+</motion.span>
              </button>
              <AnimatePresence initial={false}>
                {faq === i && (
                  <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden pl-12 text-lg text-plum/80"><span className="block pb-6">{a}</span></motion.p>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>

      {/* 14 · Finale */}
      <section data-phoenix="contact" id="contact" ref={contactRef} className={`${scene} bg-plum text-ivory`}>
        <Keeper framing="origin" mode="retreat" target={contactRef} className="absolute inset-0 opacity-50" />
        <OrbitMark className="absolute -bottom-[20vw] left-1/2 w-[70vw] -translate-x-1/2 opacity-40 md:w-[40vw]" />
        <Embers intensity={contactEmbers} className="absolute inset-0" />
        <div className="relative z-10">
          <Words text="Let's take your next chapter from ideas *to impact.*" className={big} accentClass="text-gold" />
          <Fade delay={0.6}><a href={CONTACT} className="mt-12 inline-block rounded-full bg-gold px-8 py-4 font-display text-base font-extrabold uppercase text-obsidian transition hover:scale-105">Book a call →</a></Fade>
        </div>
        <footer className="absolute inset-x-0 bottom-0 z-10 flex flex-col items-center justify-between gap-2 px-8 py-6 text-sm text-ivory/50 md:flex-row">
          <span className="display-caps tracking-[0.3em] text-ivory">Soryth</span>
          <span className="accent text-lg">From Ideas to Impact</span>
          <span>© 2026 SORYTH</span>
        </footer>
      </section>
    </main>
  );
}
