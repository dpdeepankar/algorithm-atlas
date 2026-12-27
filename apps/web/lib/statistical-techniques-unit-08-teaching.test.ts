import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const root = resolve(process.cwd(), "../../content/courses/statistical-techniques");
const readLesson = (name: string) => readFileSync(resolve(root, "lessons", name), "utf8");

describe("Statistical Techniques Unit 8 one-way ANOVA teaching contract", () => {
  const files = ["u08-one-way-anova.mdx", "u08-one-way-anova-worked.mdx"];

  it("keeps both lessons substantial and beginner-oriented", () => {
    for (const name of files) {
      const source = readLesson(name);
      expect(source.trim().split(/\s+/).length, name).toBeGreaterThan(1100);
      for (const heading of ["What you will learn", "Three worked examples", "Independent practice", "Worked answer checks", "Key takeaway"]) {
        expect(source.toLowerCase(), name).toContain(heading.toLowerCase());
      }
    }
  });

  it("provides three worked examples and at least five independent questions per lesson", () => {
    for (const name of files) {
      const source = readLesson(name);
      expect((source.match(/### Example /g) ?? []).length, name).toBeGreaterThanOrEqual(3);
      const practice = source.split("Independent practice")[1]?.split("### Worked answer checks")[0] ?? "";
      expect(practice.split("\n").filter((line) => /^\d+[.] /.test(line)).length, name).toBeGreaterThanOrEqual(5);
    }
  });

  it("checks raw-data ANOVA decomposition and F arithmetic", () => {
    const groups = [[4, 5, 6], [5, 6, 7], [8, 9, 10]];
    const means = groups.map((g) => g.reduce((a, b) => a + b, 0) / g.length);
    const all = groups.flat();
    const grand = all.reduce((a, b) => a + b, 0) / all.length;
    const ssb = groups.reduce((sum, group, i) => sum + group.length * (means[i] - grand) ** 2, 0);
    const ssw = groups.reduce((sum, group, i) => sum + group.reduce((s, x) => s + (x - means[i]) ** 2, 0), 0);
    expect(grand).toBeCloseTo(60 / 9, 12);
    expect(ssb).toBeCloseTo(26, 10);
    expect(ssw).toBeCloseTo(6, 12);
    expect(ssb + ssw).toBeCloseTo(all.reduce((s, x) => s + (x - grand) ** 2, 0), 10);
    expect((ssb / 2) / (ssw / 6)).toBeCloseTo(13, 10);
  });

  it("checks unequal-size grand mean and ANOVA table arithmetic", () => {
    const weightedGrand = (4 * 8 + 6 * 10 + 10 * 13) / 20;
    const ssb = 4 * (8 - weightedGrand) ** 2 + 6 * (10 - weightedGrand) ** 2 + 10 * (13 - weightedGrand) ** 2;
    const msb = ssb / 2;
    const msw = 90 / 17;
    expect(weightedGrand).toBeCloseTo(11.1, 12);
    expect(ssb).toBeCloseTo(81.8, 10);
    expect(msb / msw).toBeCloseTo(7.7255555556, 8);
  });

  it("checks eta-squared and degrees-of-freedom identities", () => {
    expect(54 / (54 + 24)).toBeCloseTo(0.6923076923, 10);
    const k = 5, n = 35;
    expect((k - 1) + (n - k)).toBe(n - 1);
  });

  it("keeps Unit 8 lesson order and real prerequisites", () => {
    const manifest = JSON.parse(readFileSync(resolve(root, "manifest.json"), "utf8"));
    const first = manifest.lessons.find((x: { id: string }) => x.id === "stat-lesson-u08");
    const second = manifest.lessons.find((x: { id: string }) => x.id === "stat-lesson-u08-anova-worked");
    expect(first).toBeTruthy();
    expect(second).toBeTruthy();
    expect(first.sequence).toBeLessThan(second.sequence);
    expect(first.prerequisiteLessonIds).toContain("stat-lesson-u06");
    expect(second.prerequisiteLessonIds).toContain(first.id);
    expect(second.prerequisiteLessonIds).toContain("stat-lesson-u07-goodness-independence");
  });

  it("preserves Unit 8 question identities, provenance and worked remediation", () => {
    const bank = JSON.parse(readFileSync(resolve(root, "question-bank.json"), "utf8"));
    const unit = bank.units.find((x: { unit: number }) => x.unit === 8);
    expect(unit.questions).toHaveLength(7);
    for (const item of unit.questions) {
      expect(item.solutionSteps.length, item.id).toBeGreaterThanOrEqual(5);
      expect(item.remediation.length, item.id).toBeGreaterThanOrEqual(3);
      if (item.origin === "pyq-derived") {
        expect(item.sourceRefs.length, item.id).toBeGreaterThan(0);
      } else {
        expect(item.origin).toBe("curriculum-extension");
        expect(item.sourceRefs).toHaveLength(0);
      }
    }
  });
});
