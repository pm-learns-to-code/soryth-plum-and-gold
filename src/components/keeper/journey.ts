/** The guide's home is a fixed perch in the bottom-right corner, like a widget. */
export type JourneySection = { key: string; top: number; bottom: number };

const TAKEOVER = ["top", "framework", "contact", "footer"];

export function journeyFrame(sections: JourneySection[], scroll: number, width: number, height: number) {
  const center = scroll + height * 0.5;
  const active = [...sections].reverse().find((s) => s.top <= center && s.bottom > center);
  const key = active?.key ?? "top";
  const rail = width < 768 ? 76 : width < 1024 ? 116 : 160;
  const size = width < 768 ? 72 : width < 1024 ? 108 : 140;
  // The opening, sideways methodology and closing have their own full-size bird.
  let opacity = 1;
  for (const s of sections.filter((s) => TAKEOVER.includes(s.key))) {
    const top = s.top - scroll, bottom = s.bottom - scroll;
    if (top < height && bottom > 0) {
      const coverage = Math.min(height, bottom) - Math.max(0, top);
      opacity *= 1 - Math.min(1, coverage / (height * 0.5));
    }
  }
  return { key, x: width - rail / 2, y: height - size / 2 - 24, size, opacity };
}
