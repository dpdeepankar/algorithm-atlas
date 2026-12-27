import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const root = resolve(process.cwd(), "../../content/courses/statistical-techniques");
const readLesson = (name: string) => readFileSync(resolve(root, "lessons", name), "utf8");

describe("Statistical Techniques Unit 7 chi-square teaching contract", () => {
  const files = [
    "u07-chi-square-categorical-data.mdx",
    "u07-goodness-of-fit-and-independence.mdx",
  ];

  it("keeps the two lessons substantial, distinct and beginner-oriented", () => {
    const [fit, independence] = files.map(readLesson);
    for (const [name, source] of files.map((name) => [name, readLesson(name)] as const)) {
      expect(source.trim().split(/\s+/).length, name).toBeGreaterThan(1100);
      for (const heading of ["What you will learn", "Three worked examples", "Independent practice", "Worked answer checks", "Key takeaway"]) {
        expect(source.toLowerCase(), name).toContain(heading.toLowerCase());
      }
      expect((source.match(/### Example /g) ?? []).length, name).toBeGreaterThanOrEqual(3);
      const practice = source.split("Independent practice")[1]?.split("### Worked answer checks")[0] ?? "";
      expect(practice.split("\n").filter((line) => /^\d+[.] /.test(line)).length, name).toBeGreaterThanOrEqual(5);
    }
    expect(fit).toContain("estimated from the same sample");
    expect(fit).toContain("k−1−m");
    expect(independence).toContain("Association is not causation");
    expect(independence).toContain("(r−1)(c−1)");
  });

  it("checks worked chi-square arithmetic independently", () => {
    const fitStatistic = [8, 9, 11, 12, 10, 10].reduce((sum, observed) => sum + ((observed - 10) ** 2) / 10, 0);
    expect(fitStatistic).toBeCloseTo(1, 12);

    const serviceStatistic = ((112 - 100) ** 2) / 100 + ((54 - 60) ** 2) / 60 + ((34 - 40) ** 2) / 40;
    expect(serviceStatistic).toBeCloseTo(2.94, 12);

    const expected = [30.1194211912, 36.1433054295, 21.6859832577, 12.0512901212];
    const observed = [28, 40, 20, 12];
    const poissonStatistic = observed.reduce((sum, value, index) => sum + ((value - expected[index]) ** 2) / expected[index], 0);
    expect(poissonStatistic).toBeCloseTo(0.6919645, 6);

    const twoByTwo = [30, 20, 20, 30].reduce((sum, value, index) => sum + ((value - [25, 25, 25, 25][index]) ** 2) / 25, 0);
    expect(twoByTwo).toBeCloseTo(4, 12);

    const largeTable = [
      [20, 15, 5],
      [7, 18, 10],
      [3, 7, 15],
    ];
    const rowTotals = largeTable.map((row) => row.reduce((a, b) => a + b, 0));
    const colTotals = [0, 1, 2].map((col) => largeTable.reduce((sum, row) => sum + row[col], 0));
    const grandTotal = rowTotals.reduce((a, b) => a + b, 0);
    const independenceStatistic = largeTable.reduce((sum, row, i) => sum + row.reduce((rowSum, value, j) => {
      const e = (rowTotals[i] * colTotals[j]) / grandTotal;
      return rowSum + ((value - e) ** 2) / e;
    }, 0), 0);
    expect(independenceStatistic).toBeCloseTo(22.9125, 4);
  });

  it("keeps source identity out of learner-facing lessons and preserves verified PYQ provenance", () => {
    for (const name of files) {
      const source = readLesson(name);
      expect(source).not.toMatch(/IGNOU|BCS-040|source syllabus|semester/i);
    }
    const bank = JSON.parse(readFileSync(resolve(root, "question-bank.json"), "utf8"));
    const unit = bank.units.find((entry: { unit: number }) => entry.unit === 7);
    const juneQuestion = unit.questions.find((entry: { id: string }) => entry.id === "st-u07-q03");
    expect(juneQuestion.origin).toBe("pyq-derived");
    expect(juneQuestion.sourceRefs).toContainEqual({ paperId: "pyq-2026-jun", questionNumber: 9 });
  });

  it("preserves published lesson identities and a real prerequisite sequence", () => {
    const manifest = JSON.parse(readFileSync(resolve(root, "manifest.json"), "utf8"));
    const first = manifest.lessons.find((entry: { id: string }) => entry.id === "stat-lesson-u07");
    const second = manifest.lessons.find((entry: { id: string }) => entry.id === "stat-lesson-u07-goodness-independence");
    expect(first.slug).toBe("u07-chi-square-categorical-data");
    expect(second.slug).toBe("u07-goodness-of-fit-and-independence");
    expect(first.prerequisiteLessonIds).toContain("stat-lesson-u06");
    expect(second.prerequisiteLessonIds).toEqual(["stat-lesson-u07"]);
    expect(first.sequence).toBe(1);
    expect(second.sequence).toBe(2);
  });
});
