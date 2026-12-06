import { describe, expect, it } from "vitest";
import { journeyFrame, birdSize, place, STOPS } from "./journey";

const H = 800;
const sections = [
  { key: "top", top: 0, bottom: 800 },
  { key: "positioning", top: 800, bottom: 1600 },
  { key: "industries", top: 1600, bottom: 2400 },
  { key: "unknown-section", top: 2400, bottom: 2600 },
  { key: "divisions", top: 2600, bottom: 6000 },
  { key: "framework", top: 6000, bottom: 10000 },
  { key: "pricing", top: 10000, bottom: 11600 },
  { key: "contact", top: 11600, bottom: 12400 },
  { key: "footer", top: 12400, bottom: 13000 },
];

describe("Phoenix guide journey", () => {
  it("keeps the full perched and flying artwork inside both screen edges at every visible stop", () => {
    for (const width of [390, 820, 1083, 1308]) {
      for (const stop of Object.values(STOPS)) {
        if (stop.hidden) continue;
        const f = place(stop, width, H);
        // The flying artwork reaches 76% of the guide size from its centre.
        expect(f.x - f.size * 0.76).toBeGreaterThanOrEqual(14);
        expect(f.x + f.size * 0.76).toBeLessThanOrEqual(width - 14);
        expect(f.y - f.size / 2).toBeGreaterThanOrEqual(84);
        expect(f.y + f.size / 2).toBeLessThanOrEqual(H - 14);
      }
    }
  });
  it("is visible and fully on screen while the reader is between the hero and the 5D chapter", () => {
    for (const width of [390, 820, 1308]) {
      for (let scroll = 900; scroll <= 5000; scroll += 50) {
        const f = journeyFrame(sections, scroll, width, H);
        expect(f.opacity).toBeGreaterThan(0.99);
        // the bird itself spans the middle half of its square artwork
        expect(f.x - birdSize(width) / 4).toBeGreaterThanOrEqual(0);
        expect(f.x + birdSize(width) / 4).toBeLessThanOrEqual(width);
        expect(f.y - f.size / 2).toBeGreaterThanOrEqual(0);
        expect(f.y + f.size / 2).toBeLessThanOrEqual(H);
      }
    }
  });
  it("moves with every bit of scroll between sections instead of jumping", () => {
    let last = journeyFrame(sections, 0, 1308, H);
    for (let scroll = 10; scroll <= 12000; scroll += 10) {
      const f = journeyFrame(sections, scroll, 1308, H);
      expect(Math.hypot(f.x - last.x, f.y - last.y)).toBeLessThan(60);
      last = f;
    }
  });
  it("rests facing left and only faces right while flying rightwards", () => {
    const resting = journeyFrame(sections, 1200 - H / 2, 1308, H);
    expect(resting.travelling).toBe(false);
    expect(resting.facing).toBe(-1);
    // positioning (right edge) -> industries (left edge): flying left
    expect(journeyFrame(sections, 1600 - H / 2, 1308, H).facing).toBe(-1);
    // industries (left) -> divisions (right): flying right
    expect(journeyFrame(sections, 2600 - H / 2, 1308, H).facing).toBe(1);
  });
  it("hands over to the full-size phoenix in the hero, 5D chapter and closing", () => {
    for (const scroll of [0, 7500, 11800, 12600]) expect(journeyFrame(sections, scroll, 1308, H).opacity).toBe(0);
  });
});
