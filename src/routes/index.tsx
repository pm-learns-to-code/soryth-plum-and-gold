import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { Keeper } from "@/components/keeper/Keeper";
import { Embers, useEmberScroll } from "@/components/keeper/Embers";
import { FlightJourney } from "@/components/keeper/FlightJourney";
import { PhoenixCompanion } from "@/components/keeper/PhoenixCompanion";
import { motion, AnimatePresence } from "motion/react";
import arteeImg from "@/assets/artee-makhija.webp.asset.json";
import pratikImg from "@/assets/pratik-mishra.jpg.asset.json";
import { Link } from "@tanstack/react-router";
import { SiteHeader, SiteFooter } from "@/components/site/Shell";
import { CONTACT, faqs as siteFaqs, plans as sitePlans, stages as siteStages, industries, letters, divisions, planExclusions } from "@/content/site";
import { pageHead, orgLd, websiteLd, faqLd } from "@/lib/seo";
import { FeaturedWork } from "@/components/site/FeaturedWork";
import { ProofStats } from "@/components/site/ProofStats";
import { SplitServices } from "@/components/site/SplitServices";
import { Letters } from "@/components/site/Letters";
import { Words, Fade, Trail, OrbitMark, useSmoothScroll } from "@/components/scenes";
import { ConceptWork } from "@/components/site/ConceptWork";

export const Route = createFileRoute("/")({
  head: () => pageHead({
    title: "SORYTH — One Origin. Infinite Directions. | Multidisciplinary Business Ecosystem",
    description: "SORYTH is a business growth consultancy in Ahmedabad combining brand strategy, 360° marketing, market research, technology and people under one strategic direction.",
    path: "/", jsonLd: [orgLd, websiteLd, faqLd(siteFaqs)],
  }),
  component: Index,
});








const scene = "scene-card relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-5 py-24 text-center md:px-10";
const big = "display-caps mx-auto max-w-6xl text-[11vw] md:text-[6.4vw]";

function Index() {
  useSmoothScroll();
  const [faq, setFaq] = useState<number | null>(0);
  const heroRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLElement>(null);
  const heroEmbers = useEmberScroll(heroRef, 0.12);
  const contactEmbers = useEmberScroll(contactRef, 0.3);

  return (
    <main className="phoenix-story overflow-x-clip bg-obsidian">
      <SiteHeader />

      <PhoenixCompanion />

      {/* 1 · Hero */}
      <section data-phoenix="top" id="top" ref={heroRef} className={`${scene} bg-obsidian text-ivory`}>
        <Embers intensity={heroEmbers} className="absolute inset-0" />
        <Keeper framing="hero" className="absolute inset-x-0 top-14 h-[46svh] w-full opacity-90 md:h-[44svh] lg:inset-x-auto lg:inset-y-0 lg:top-auto lg:right-[-8vw] lg:my-auto lg:h-[90vh] lg:w-[62vw]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_60%,var(--obsidian)_30%,transparent_75%)]" />
        <div className="relative z-10 mt-[36svh] w-full max-w-6xl text-left md:mt-[40svh] lg:mt-24">
          <Words as="h1" text="One origin. *Infinite directions.*"
            className="display-caps text-[12vw] md:text-[7vw]" accentClass="text-gold" />
          <Fade delay={0.7}><p className="mt-8 max-w-xl text-lg leading-relaxed text-ivory/80 md:text-xl">An integrated business growth partner combining strategy, brand, marketing, technology and intelligence to help organisations turn complex challenges into measurable progress.</p></Fade>
          <Fade delay={0.9} className="mt-10 flex flex-wrap items-center gap-4">
            <a href="#services" className="rounded-full bg-gold px-6 py-3 font-display text-sm font-extrabold uppercase text-obsidian">Explore what we do →</a>
            <a href={CONTACT} className="rounded-full border border-gold px-6 py-3 font-display text-sm font-extrabold uppercase text-gold">Start a conversation →</a>
          </Fade>
        </div>
        <Trail d="M0 120 C 300 20, 600 200, 1200 60" className="bottom-6" />
      </section>

      {/* Positioning */}
      <section data-phoenix="positioning" className={`${scene} bg-plum text-ivory`}>
        <Words text="One ecosystem. *Six disciplines.*" className={big} accentClass="text-gold" />
        <Fade delay={0.5}><p className="mx-auto mt-10 max-w-2xl text-lg leading-relaxed text-ivory/80 md:text-xl">Business challenges rarely exist in isolation. A growth problem can involve positioning, customer acquisition, technology, operations and people. SORYTH brings the right specialist capabilities together under one strategic direction.</p></Fade>
        <Fade delay={0.7}><ul className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-2">
          {divisions.map((d) => <li key={d.slug}><Link to="/divisions/$slug" params={{ slug: d.slug }} className="inline-block rounded-full border border-ivory/20 px-4 py-2 text-sm text-ivory/85 transition hover:border-gold hover:text-gold"><span className="font-mono text-gold">{d.no}</span> {d.full}</Link></li>)}
        </ul></Fade>
      </section>

      {/* Industries */}
      <section data-phoenix="industries" className={`${scene} bg-ivory text-plum`}>
        <Words text="Different industries. *Connected thinking.*" className={big} accentClass="text-orchid-deep" />
        <div className="mt-14 grid w-full max-w-6xl gap-4 text-left md:grid-cols-4">
          {industries.map((ind, i) => (
            <motion.div key={ind.slug} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.6 }}>
              <Link to="/industries/$slug" params={{ slug: ind.slug }} className="group flex h-full flex-col rounded-3xl bg-plum p-6 text-ivory transition hover:-translate-y-1">
                <span className="font-mono text-xs text-gold">0{i + 1}</span>
                <span className="display-caps mt-2 text-xl">{ind.name}</span>
                <span className="accent mt-2 text-xl text-gold">{ind.tagline}</span>
                <ul className="mt-4 space-y-1.5 text-sm text-ivory/75">{ind.challenges.slice(0, 2).map((c) => <li key={c}>— {c}</li>)}</ul>
                <span className="mt-auto pt-6 font-mono text-xs uppercase text-ivory/70 group-hover:text-gold">Explore →</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 7 · Services — split screen */}
      <div data-phoenix="divisions"><SplitServices /></div>

      {/* Selected work: real diagnostic first, then clearly labelled concepts */}
      <FeaturedWork />
      <ProofStats />
      <ConceptWork />

      {/* 6 · Framework (pinned) */}
      <div id="framework" data-phoenix="framework"><FlightJourney stages={siteStages.map((x) => [x.name, x.text] as [string, string])} /></div>
      <section data-phoenix="fwdetail" className="bg-obsidian px-5 pb-24 text-center text-ivory md:px-10">
        <p className="mx-auto max-w-2xl text-lg text-ivory/75">Start with a 30-day diagnostic sprint, continue into a 90-day programme, or engage a single service on its own.</p>
        <Link to="/about" hash="framework" className="mt-6 inline-block rounded-full border border-gold px-5 py-2.5 font-display text-xs font-extrabold uppercase text-gold">See the full methodology →</Link>
        <div className="mx-auto mt-24 max-w-6xl text-left">
          <p className="eyebrow text-gold">Why SORYTH</p>
          <h2 className="display-caps mt-3 max-w-4xl text-4xl leading-tight md:text-5xl">More than services. <span className="accent text-gold">One connected approach.</span></h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {([["One strategic direction", "One engagement lead owns your objective, so every division works to the same plan."], ["Specialist expertise", "Each discipline is handled by people who focus on it, not generalists covering everything."], ["Flexible engagement", "Start with an audit, a sprint, a programme or a single service — and add only what you need."], ["Integrated execution", "Brand, marketing, technology and people work in sequence instead of handing off between vendors."], ["Shared objectives", "Every team is held to the same KPIs, agreed with you before work begins."], ["Measurable progress", "Tracking comes first; progress is reported against your own baseline, not borrowed benchmarks."]] as [string, string][]).map(([t, d], i) => (
              <Fade key={t} delay={i * 0.06} className="rounded-3xl border border-ivory/10 bg-plum/40 p-7">
                <span className="font-mono text-xs text-gold">0{i + 1}</span>
                <h3 className="display-caps mt-2 text-xl">{t}</h3>
                <p className="mt-3 text-ivory/75">{d}</p>
              </Fade>
            ))}
          </div>
        </div>
      </section>
      {/* Philosophy: the six letters */}
      <div data-phoenix="letters"><Letters letters={letters} /></div>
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

      {/* 12 · Pricing */}
      <section data-phoenix="pricing" id="pricing" className="relative bg-obsidian px-5 py-28 text-ivory md:px-10">
        <div className="mx-auto max-w-6xl">
          <Words text="Pricing" className="display-caps text-6xl leading-[0.8] text-gold md:text-8xl lg:text-9xl" />
          <p className="accent mt-2 text-2xl text-ivory/70">every engagement is scoped and quoted at a fixed fee — published amounts are starting prices</p>
          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {sitePlans.map(({ name, price, who: text, includes: items, receive, next, duration, involvement }, i) => { const tone = ["bg-petal text-plum", "bg-gold text-obsidian", "bg-ivory text-plum"][i]; return (
              <Fade key={name} delay={i * 0.12} className={`flex flex-col rounded-3xl p-8 ${tone}`}>
                <h3 className="display-caps text-2xl">{name}</h3>
                <p className="eyebrow mt-6 opacity-60">Starts at</p>
                <p className="display-caps text-4xl md:text-5xl">{price}</p>
                <p className="mt-1 text-sm opacity-70">+ GST</p>
                <p className="mt-6 text-base">{text}</p>
                <ul className="mt-6 space-y-2 text-sm">{items.map((x) => <li key={x}>✦ {x}</li>)}</ul>
                <p className="mt-6 text-sm"><span className="eyebrow block opacity-60">You receive</span>{receive}</p>
                <p className="mt-3 text-sm"><span className="eyebrow block opacity-60">Duration</span>{duration}</p>
                <p className="mt-3 text-sm"><span className="eyebrow block opacity-60">Your involvement</span>{involvement}</p>
                <p className="mt-3 text-sm"><span className="eyebrow block opacity-60">What happens next</span>{next}</p>
                <a href={CONTACT} className="mt-auto inline-block self-start rounded-full bg-obsidian px-5 py-2.5 pt-2.5 font-display text-xs font-extrabold uppercase text-ivory [margin-top:2rem]">Start a conversation →</a>
              </Fade>
            ); })}
          </div>
          <p className="mt-6 text-sm text-ivory/50">INR, ex-GST. {planExclusions} Individual services (a website, a campaign, a research study) can be engaged on their own and are quoted separately.</p>
        </div>
      </section>

      {/* 13 · FAQs */}
      <section data-phoenix="faqs" id="faqs" className="bg-gold px-5 pt-24 text-obsidian md:px-10">
        <div className="mx-auto flex max-w-6xl items-end justify-between">
          <Words text="FAQs" className="display-caps text-6xl leading-[0.8] md:text-8xl lg:text-9xl" />
          <span className="accent mb-4 hidden rotate-6 rounded-full bg-obsidian px-5 py-3 text-xl text-gold sm:block">{siteFaqs.length} honest answers</span>
        </div>
      </section>
      <section data-phoenix="faqs" className="bg-ivory px-5 py-16 text-plum md:px-10">
        <div className="mx-auto max-w-4xl">
          {siteFaqs.map(([q, a], i) => (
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
          <Words text="Every possibility *begins somewhere.*" className={big} accentClass="text-gold" />
          <Fade delay={0.4}><p className="mx-auto mt-8 max-w-xl text-lg text-ivory/80 md:text-xl">Bring us the challenge. Together, we will find the direction and build the way forward.</p></Fade>
          <Fade delay={0.6}><a href={CONTACT} className="mt-12 inline-block rounded-full bg-gold px-8 py-4 font-display text-base font-extrabold uppercase text-obsidian transition hover:scale-105">Start a conversation →</a></Fade>
        </div>
      </section>
      <div data-phoenix="footer"><SiteFooter /></div>
    </main>
  );
}
