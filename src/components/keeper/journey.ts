/** Narrative beats stay in the reserved right-hand reading margin. */
export const PHOENIX_BEATS: Record<string, number> = {
  positioning: 0.68, industries: 0.58, divisions: 0.5, selected: 0.56,
  proof: 0.64, concept: 0.6, fwdetail: 0.64, letters: 0.62,
  hello: 0.7, pricing: 0.56, faqs: 0.68,
};

export type JourneySection = { key: string; top: number; bottom: number };

export function journeyFrame(sections: JourneySection[], scroll: number, width: number, height: number) {
  const center = scroll + height * 0.5;
  const active = [...sections].reverse().find((s) => s.top <= center && s.bottom > center);
  const key = active?.key ?? "top";
  const rail = width < 768 ? 76 : width < 1024 ? 116 : 160;
  const size = width < 768 ? 72 : width < 1024 ? 108 : 140;
  let y = PHOENIX_BEATS[key] ?? 0.64;
  if (active) {
    const previous = sections.filter((s) => s.bottom <= active.top + 1).at(-1);
    const blend = Math.min(1, Math.max(0, (center - active.top) / (height * 0.45)));
    const eased = blend * blend * (3 - 2 * blend);
    y = (PHOENIX_BEATS[previous?.key ?? ""] ?? y) * (1 - eased) + y * eased;
  }
  // The opening, sideways methodology and closing have their own full-size bird.
  // Their takeover follows visible screen edges, not an asynchronous observer callback.
  let opacity = PHOENIX_BEATS[key] === undefined ? 0 : 1;
  for (const s of sections.filter((s) => ["top", "framework", "contact", "footer"].includes(s.key))) {
    const top = s.top - scroll, bottom = s.bottom - scroll;
    if (top < height && bottom > 0) {
      const coverage = Math.min(height, bottom) - Math.max(0, top);
      opacity *= 1 - Math.min(1, coverage / (height * 0.5));
    }
  }
  return { key, x: width - rail / 2, y: Math.max(120 + size / 2, Math.min(height - size / 2 - 24, height * y)), size, opacity };
}