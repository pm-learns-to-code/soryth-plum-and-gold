/** The guide's flight through the homepage. Each tagged section has one resting place at the
    edge of the screen; between sections the bird is flown by the scroll itself, along an arc. */
export type JourneySection = { key: string; top: number; bottom: number };
type Tone = "dark" | "light";
/** x/y are fractions of the viewport. side pins the bird to an edge; "c" uses x. hidden = another
    full-size phoenix owns that screen (hero, 5D chapter, closing), so the guide merges into it. */
export type Stop = { side: "l" | "r" | "c"; x?: number; y: number; scale?: number; hidden?: boolean; label?: string; tone?: Tone };

export const STOPS: Record<string, Stop> = {
  top:         { side: "c", x: 0.7, y: 0.45, scale: 3.2, hidden: true },
  positioning: { side: "r", y: 0.8, label: "The ecosystem", tone: "dark" },
  industries:  { side: "l", y: 0.86, label: "Industries", tone: "light" },
  divisions:   { side: "r", y: 0.62, label: "Six divisions", tone: "dark" },
  selected:    { side: "r", y: 0.88, label: "Live work", tone: "dark" },
  proof:       { side: "r", y: 0.52, label: "The evidence", tone: "dark" },
  concept:     { side: "r", y: 0.3, label: "How we'd approach it", tone: "light" },
  framework:   { side: "c", x: 0.82, y: 0.79, scale: 2.4, hidden: true },
  fwdetail:    { side: "r", y: 0.82, label: "Why SORYTH", tone: "dark" },
  letters:     { side: "r", y: 0.2, label: "Our philosophy", tone: "dark" },
  hello:       { side: "l", y: 0.55, label: "The founders", tone: "dark" },
  pricing:     { side: "r", y: 0.3, label: "Pricing", tone: "dark" },
  faqs:        { side: "r", y: 0.62, label: "FAQs", tone: "light" },
  contact:     { side: "c", x: 0.5, y: 0.5, scale: 3, hidden: true },
  footer:      { side: "c", x: 0.5, y: 0.3, scale: 3, hidden: true },
};

export const birdSize = (width: number) => (width < 768 ? 72 : width < 1024 ? 104 : 130);

export function place(stop: Stop, width: number, height: number) {
  const base = birdSize(width);
  const size = base * (stop.scale ?? 1);
  // Keep the entire artwork inside the viewport, including the wider flying wings and glow.
  // LivePhoenix spans 150% of the guide square, so body-only padding clips feathers at either edge.
  const edge = size * 0.8 + 14;
  const x = stop.side === "l" ? edge : stop.side === "r" ? width - edge : (stop.x ?? 0.5) * width;
  // resting places stay fully on screen and below the header
  const y = stop.hidden ? stop.y * height : Math.min(height - size / 2 - 14, Math.max(84 + size / 2, stop.y * height));
  return { x, y, size, opacity: stop.hidden ? 0 : 1 };
}

const smooth = (t: number) => { const c = Math.min(1, Math.max(0, t)); return c * c * (3 - 2 * c); };

export type Frame = { key: string; x: number; y: number; size: number; opacity: number; travelling: boolean; facing: 1 | -1; label: string; tone: Tone };

export function journeyFrame(raw: JourneySection[], scroll: number, width: number, height: number): Frame {
  // merge neighbouring sections that share a stop and drop keys without one
  const spans: JourneySection[] = [];
  for (const s of raw) {
    if (!STOPS[s.key]) continue;
    const last = spans[spans.length - 1];
    if (last && last.key === s.key) last.bottom = Math.max(last.bottom, s.bottom);
    else spans.push({ ...s });
  }
  const fallback = STOPS["top"] as Stop;
  if (!spans.length) return { key: "top", ...place(fallback, width, height), travelling: false, facing: -1, label: "", tone: "dark" };

  const c = scroll + height * 0.5;
  let i = spans.findIndex((s) => c < s.bottom);
  if (i < 0) i = spans.length - 1;
  const span = spans[i] as JourneySection;
  const len = (s: JourneySection) => s.bottom - s.top;
  let from = i, to = i, g = 0;
  const prev = spans[i - 1], next = spans[i + 1];
  if (prev) {
    const win = Math.min(height * 0.42, len(prev) * 0.45, len(span) * 0.45);
    if (c < span.top + win) { from = i - 1; to = i; g = (c - (span.top - win)) / (2 * win); }
  }
  if (from === to && next) {
    const win = Math.min(height * 0.42, len(span) * 0.45, len(next) * 0.45);
    if (c > next.top - win) { from = i; to = i + 1; g = (c - (next.top - win)) / (2 * win); }
  }
  const t = smooth(g);
  const a = STOPS[(spans[from] as JourneySection).key] as Stop, b = STOPS[(spans[to] as JourneySection).key] as Stop;
  const A = place(a, width, height), B = place(b, width, height);
  const lerp = (p: number, q: number) => p + (q - p) * t;
  const lift = from !== to && !a.hidden && !b.hidden ? Math.sin(Math.PI * t) * height * 0.12 : 0;
  const travelling = from !== to && t > 0.02 && t < 0.98;
  const rest = t < 0.5 ? a : b;
  return {
    key: (spans[t < 0.5 ? from : to] as JourneySection).key,
    x: lerp(A.x, B.x), y: lerp(A.y, B.y) - lift, size: lerp(A.size, B.size), opacity: lerp(A.opacity, B.opacity),
    travelling, facing: travelling && B.x > A.x + 1 ? 1 : -1, label: rest.label ?? "", tone: rest.tone ?? "dark",
  };
}
