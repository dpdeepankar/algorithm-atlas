import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const root = resolve(process.cwd(), "../../content/courses/statistical-techniques");
const readLesson = (name: string) => readFileSync(resolve(root, "lessons", name), "utf8");
const files = [
  "u14-cluster-multistage-sampling.mdx",
  "u14-cluster-multistage-estimation-design-effect.mdx",
];

describe("Statistical Techniques Unit 14 teaching and mathematical contract", () => {
  it("keeps both lessons substantial and includes multiple reproducible worked examples", () => {
    for (const name of files) {
      const source = readLesson(name);
      expect(source.trim().split(/\s+/).length, name).toBeGreaterThan(1100);
      for (const heading of ["Learning outcomes", "worked examples", "Independent practice with worked answers", "Takeaway"]) {
        expect(source.toLowerCase(), name).toContain(heading.toLowerCase());
      }
      expect((source.match(/^###\s+(?:(?:Worked example)\s+[1-9]|[1-9]\.\s+)/gim) ?? []).length, name).toBeGreaterThanOrEqual(3);
      expect(source.toLowerCase()).toContain("assumptions");
      expect(source.toLowerCase()).toContain("common mistakes");
    }
  });

  it("checks conditional stage probabilities and reciprocal base weights", () => {
    const probability = 0.4 * 0.5 * 0.2;
    expect(probability).toBeCloseTo(0.04, 12);
    expect(1 / probability).toBeCloseTo(25, 12);
  });

  it("checks equal-probability cluster expansion and unequal-probability expansion", () => {
    const equalProbabilityTotal = (30 / 6) * [120, 150, 90, 110, 130, 100].reduce((a, b) => a + b, 0);
    expect(equalProbabilityTotal).toBe(3500);
    const unequalProbabilityTotal = 100 / 0.5 + 80 / 0.25 + 120 / 0.2;
    expect(unequalProbabilityTotal).toBe(1120);
  });

  it("checks design effect and effective sample size calculations", () => {
    const deff = 1 + (10 - 1) * 0.08;
    expect(deff).toBeCloseTo(1.72, 12);
    expect(500 / deff).toBeCloseTo(290.6976744186, 9);
    const deffByClusterSize = 1 + (30 - 1) * 0.05;
    const deffBySmallerClusters = 1 + (10 - 1) * 0.05;
    expect(deffByClusterSize).toBeCloseTo(2.45, 12);
    expect(deffBySmallerClusters).toBeCloseTo(1.45, 12);
    expect(240 / deffBySmallerClusters).toBeGreaterThan(240 / deffByClusterSize);
  });

  it("preserves Unit 14 lesson identities and real sampling prerequisites", () => {
    const manifest = JSON.parse(readFileSync(resolve(root, "manifest.json"), "utf8"));
    const first = manifest.lessons.find((item: { id: string }) => item.id === "stat-lesson-u14");
    const second = manifest.lessons.find((item: { id: string }) => item.id === "stat-lesson-u14-cluster-multistage");
    expect(first).toBeTruthy();
    expect(second).toBeTruthy();
    expect(first.sequence).toBeLessThan(second.sequence);
    expect(second.prerequisiteLessonIds).toContain(first.id);
    expect(second.prerequisiteLessonIds).toContain("stat-lesson-u12-srs-fpc-systematic");
    expect(second.prerequisiteLessonIds).toContain("stat-lesson-u13-stratified-estimation");
  });

  it("keeps Unit 14 questions honestly labelled as curriculum extensions", () => {
    const bank = JSON.parse(readFileSync(resolve(root, "question-bank.json"), "utf8"));
    const unit = bank.units.find((entry: { unit: number }) => entry.unit === 14);
    expect(unit.questions).toHaveLength(7);
    for (const item of unit.questions) {
      expect(item.origin).toBe("curriculum-extension");
      expect(item.sourceRefs).toEqual([]);
      expect(item.solutionSteps.length).toBeGreaterThanOrEqual(3);
      expect(item.remediation.length).toBeGreaterThanOrEqual(2);
    }
  });

  it("keeps learner-facing Unit 14 lessons free of source identity", () => {
    const combined = files.map(readLesson).join("\n").toLowerCase();
    expect(combined).not.toMatch(/\b(ignou|bca|semester|course code|source syllabus)\b/);
  });
});
