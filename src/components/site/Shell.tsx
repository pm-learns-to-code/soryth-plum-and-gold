import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { LivePhoenix } from "@/components/keeper/LivePhoenix";
import { CONTACT, SITE, divisions, industries, services } from "@/content/site";

const links = [
  { to: "/about", label: "About" }, { to: "/divisions", label: "Divisions" }, { to: "/industries", label: "Industries" },
  { to: "/services", label: "Services" }, { to: "/work", label: "Work" }, { to: "/contact", label: "Contact" },
] as const;

/** Shared header + full-screen menu for every page. */
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-4 md:px-8">
        <Link to="/" className="display-caps rounded-full bg-obsidian px-4 py-2 text-sm tracking-[0.3em] text-ivory">Soryth</Link>
        <nav className="hidden items-center gap-1 rounded-full bg-obsidian/80 px-2 py-1 backdrop-blur lg:flex" aria-label="Main">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className="rounded-full px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-ivory/75 transition hover:text-gold"
              activeProps={{ className: "text-gold" }}>{l.label}</Link>
          ))}
        </nav>
        <div className="flex gap-2">
          <a href={CONTACT} className="hidden rounded-full border border-gold bg-obsidian px-4 py-2 font-display text-xs font-extrabold uppercase tracking-wider text-gold transition hover:bg-gold hover:text-obsidian md:block">Start a conversation →</a>
          <button onClick={() => setOpen(true)} className="rounded-full bg-gold px-4 py-2 font-display text-xs font-extrabold uppercase tracking-wider text-obsidian lg:hidden">☰ Menu</button>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ clipPath: "circle(0% at 95% 4%)" }} animate={{ clipPath: "circle(150% at 95% 4%)" }} exit={{ clipPath: "circle(0% at 95% 4%)" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-plum p-6 text-ivory md:p-12">
            <button onClick={() => setOpen(false)} className="self-end rounded-full bg-gold px-4 py-2 font-display text-xs font-extrabold uppercase text-obsidian">× Close</button>
            <nav className="mt-8 flex flex-col" aria-label="Menu">
              {[{ to: "/", label: "Home" } as const, ...links].map((l, i) => (
                <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="group flex items-baseline gap-4 border-b border-ivory/10 py-3">
                  <span className="display-caps text-5xl transition group-hover:translate-x-3 group-hover:text-gold md:text-7xl">{l.label}</span>
                  <span className="font-mono text-sm text-gold">0{i + 1}</span>
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function SiteFooter() {
  const col = "flex flex-col gap-2 text-sm text-ivory/70";
  const head = "eyebrow mb-2 text-gold";
  return (
    <footer className="bg-obsidian px-5 pb-10 pt-20 text-ivory md:px-10">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-5">
        <div className="md:col-span-2">
          <p className="display-caps text-3xl tracking-[0.2em]">Soryth</p>
          <p className="accent mt-2 text-2xl text-gold">{SITE.line}</p>
          <p className="mt-4 max-w-sm text-sm text-ivory/70">{SITE.summary}</p>
          <p className="mt-4 text-sm text-ivory/70">Based in {SITE.base} · working with {SITE.serves}.</p>
          <a href={CONTACT} className="mt-2 inline-block text-sm text-gold underline-offset-4 hover:underline">{SITE.email}</a>
        </div>
        <div className={col}><p className={head}>Divisions</p>{divisions.map((d) => <Link key={d.slug} to="/divisions/$slug" params={{ slug: d.slug }} className="hover:text-gold">{d.name}</Link>)}</div>
        <div className={col}><p className={head}>Industries</p>{industries.map((d) => <Link key={d.slug} to="/industries/$slug" params={{ slug: d.slug }} className="hover:text-gold">{d.name}</Link>)}</div>
        <div className={col}><p className={head}>Services</p>{services.map((d) => <Link key={d.slug} to="/services/$slug" params={{ slug: d.slug }} className="hover:text-gold">{d.name}</Link>)}
          <Link to="/about" className="mt-3 hover:text-gold">About</Link><Link to="/work" className="hover:text-gold">Work</Link><Link to="/contact" className="hover:text-gold">Contact</Link></div>
      </div>
      <div className="mx-auto mt-14 flex max-w-6xl justify-between border-t border-ivory/10 pt-6 text-xs text-ivory/65"><span>© 2026 SORYTH</span><span className="accent text-base">The Infinite Origin</span></div>
    </footer>
  );
}

/** Inner-page frame: header, breadcrumb trail, editorial hero, body, enquiry band and footer. */
export function PageShell({ crumbs, eyebrow, title, lead, cta, children }: {
  crumbs: [string, string][]; eyebrow: string; title: ReactNode; lead: string; cta?: { label: string; href: string }; children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-obsidian text-ivory">
      <SiteHeader />
      <main>
        <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_80%_0%,var(--plum-2),var(--obsidian)_60%)] px-5 pb-20 pt-36 md:px-10">
          <motion.div aria-hidden initial={{ opacity: 0, x: 80, y: -30 }} animate={{ opacity: 0.85, x: 0, y: 0 }} transition={{ duration: 1.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute right-[4vw] top-1/2 hidden w-[26vw] max-w-[440px] -translate-y-1/2 lg:block">
            <div className="phoenix-hover"><LivePhoenix flip className="w-full drop-shadow-[0_0_40px_color-mix(in_oklab,var(--gold)_35%,transparent)]" /></div>
          </motion.div>
          <div className="relative mx-auto max-w-6xl">
            <nav aria-label="Breadcrumb" className="font-mono text-xs uppercase tracking-wider text-ivory/60">
              <ol className="flex flex-wrap gap-2">
                <li><Link to="/" className="hover:text-gold">Home</Link></li>
                {crumbs.map(([n, p], i) => (
                  <li key={p} className="flex gap-2"><span aria-hidden>/</span>
                    {i === crumbs.length - 1 ? <span aria-current="page" className="text-gold">{n}</span> : <a href={p} className="hover:text-gold">{n}</a>}
                  </li>
                ))}
              </ol>
            </nav>
            <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="eyebrow mt-12 text-gold">{eyebrow}</motion.p>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="display-caps mt-4 max-w-5xl text-[11vw] leading-[0.92] md:text-[5.5vw] lg:max-w-[62%]">{title}</motion.h1>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="mt-8 max-w-2xl text-lg leading-relaxed text-ivory/80 md:text-xl">{lead}</motion.p>
            {cta && <a href={cta.href} className="mt-10 inline-block rounded-full bg-gold px-6 py-3 font-display text-sm font-extrabold uppercase text-obsidian transition hover:scale-105">{cta.label} →</a>}
          </div>
        </section>
        {children}
        <EnquiryBand href={cta?.href ?? CONTACT} />
      </main>
      <SiteFooter />
    </div>
  );
}

export function Section({ title, kicker, children, tone = "dark" }: { title: string; kicker?: string; children: ReactNode; tone?: "dark" | "light" | "plum" }) {
  const t = { dark: "bg-obsidian text-ivory", light: "bg-ivory text-plum", plum: "bg-plum text-ivory" }[tone];
  return (
    <section className={`px-5 py-20 md:px-10 ${t}`}>
      <div className="mx-auto max-w-6xl">
        {kicker && <p className={`eyebrow ${tone === "light" ? "text-orchid-deep" : "text-gold"}`}>{kicker}</p>}
        <motion.h2 initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1, margin: "0px 0px -10% 0px" }} transition={{ duration: 0.5 }}
          className="display-caps mt-3 max-w-4xl text-4xl leading-tight md:text-5xl">{title}</motion.h2>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

export function List({ items, light = false }: { items: string[]; light?: boolean }) {
  return (
    <ul className="grid gap-x-10 gap-y-3 sm:grid-cols-2">
      {items.map((x, i) => (
        <motion.li key={x} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}
          className={`flex gap-3 border-b py-3 text-lg ${light ? "border-plum/15" : "border-ivory/10"}`}>
          <span className={light ? "text-orchid-deep" : "text-gold"} aria-hidden>✦</span>{x}
        </motion.li>
      ))}
    </ul>
  );
}

export function CardLink({ to, params, no, title, text }: { to: string; params?: Record<string, string>; no?: string; title: string; text: string }) {
  return (
    <Link to={to as "/"} params={params as never} className="group flex flex-col rounded-3xl border border-ivory/10 bg-plum/40 p-7 transition hover:-translate-y-1 hover:border-gold">
      {no && <span className="font-mono text-xs text-gold">{no}</span>}
      <span className="display-caps mt-2 text-2xl transition group-hover:text-gold">{title}</span>
      <span className="mt-3 text-ivory/75">{text}</span>
      <span className="mt-6 font-mono text-xs uppercase tracking-wider text-gold">Explore →</span>
    </Link>
  );
}

function EnquiryBand({ href }: { href: string }) {
  return (
    <section className="bg-gold px-5 py-20 text-obsidian md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 md:flex-row md:items-end">
        <h2 className="display-caps max-w-3xl text-4xl leading-tight md:text-6xl">Every possibility begins <span className="accent text-plum">somewhere.</span></h2>
        <a href={href} className="rounded-full bg-obsidian px-7 py-4 font-display text-sm font-extrabold uppercase text-gold transition hover:scale-105">Start a conversation →</a>
      </div>
    </section>
  );
}
