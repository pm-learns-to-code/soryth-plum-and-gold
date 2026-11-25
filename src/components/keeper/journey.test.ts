import { describe, expect, it } from "vitest";
import { journeyFrame } from "./journey";

const sections = [
  { key: "top", top: 0, bottom: 800 },
  { key: "positioning", top: 800, bottom: 1600 },
  { key: "pricing", top: 1600, bottom: 3200 },
  { key: "framework", top: 3200, bottom: 7200 },
  { key: "contact", top: 7200, bottom: 8000 },
  { key: "footer", top: 8000, bottom: 8600 },
];
describe("Phoenix journey", () => {
  it("keeps the entire bird inside the reserved margin at phone, tablet and desktop sizes", () => {
    for (const [width, height, rail] of [[390, 844, 76], [820, 1180, 116], [1198, 780, 160]]) {
      if (width === undefined || height === undefined || rail === undefined) continue;
      const frame = journeyFrame(sections, 1600, width, height);
      expect(frame.x - frame.size / 2).toBeGreaterThanOrEqual(width - rail);
      expect(frame.x + frame.size / 2).toBeLessThanOrEqual(width);
      expect(frame.y - frame.size / 2).toBeGreaterThanOrEqual(120);
      expect(frame.y + frame.size / 2).toBeLessThanOrEqual(height - 24);
    }
  });
  it("hands the stage to the dedicated hero, methodology and closing bird and clears the footer", () => {
    for (const scroll of [0, 3400, 7300, 8000]) {
      expect(journeyFrame(sections, scroll, 1198, 800).opacity).toBe(0);
    }
  });
  it("resolves the same beat when revisited in either scroll direction", () => {
    const first = journeyFrame(sections, 1800, 1198, 800);
    journeyFrame(sections, 3000, 1198, 800);
    expect(journeyFrame(sections, 1800, 1198, 800)).toEqual(first);
    expect(first.key).toBe("pricing");
  });
});