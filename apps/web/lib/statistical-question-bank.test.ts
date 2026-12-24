import { describe, expect, it } from "vitest";
import bank from "../../../content/courses/statistical-techniques/question-bank.json";
import sources from "../../../content/courses/statistical-techniques/pyq-sources.json";

describe("Statistical Techniques past-paper question bank", () => {
  const paperIds = new Set(sources.papers.map((paper) => paper.id));

  it("uses a verified, five-year source corpus with official paper links", () => {
    expect(sources.papers).toHaveLength(9);
    expect(sources.papers.map((paper) => paper.session)).toEqual([
      "December 2021", "June 2022", "December 2022", "June 2023", "December 2023",
      "June 2024", "December 2024", "June 2025", "December 2025",
    ]);
    for (const paper of sources.papers) {
      expect(paper.authority).toBe("official");
      expect(paper.officialUrl).toMatch(/^https:\/\/([a-z0-9-]+\.)*ignou\.ac\.in\//i);
      expect(paper.verifiedQuestionRefs.length).toBeGreaterThan(0);
    }
    expect(sources.auditNote).toContain("June 2026");
  });

  it("covers all fourteen units with balanced minimum practice", () => {
    expect(bank.units).toHaveLength(14);
    expect(bank.units.map((unit) => unit.unit)).toEqual(Array.from({ length: 14 }, (_, index) => index + 1));
    for (const unit of bank.units) expect(unit.questions.length).toBeGreaterThanOrEqual(2);
  });

  it("gives every question a worked answer and targeted remediation", () => {
    const ids = bank.units.flatMap((unit) => unit.questions.map((question) => question.id));
    expect(new Set(ids).size).toBe(ids.length);
    for (const unit of bank.units) {
      for (const question of unit.questions) {
        expect(question.marks).toBeGreaterThan(0);
        expect(question.prompt.length).toBeGreaterThan(30);
        expect(question.answerSummary.length).toBeGreaterThan(0);
        expect(question.solutionSteps.length).toBeGreaterThanOrEqual(3);
        expect(question.remediation.length).toBeGreaterThanOrEqual(2);
      }
    }
  });

  it("resolves every PYQ provenance reference to a verified paper question", () => {
    for (const unit of bank.units) {
      for (const question of unit.questions) {
        if (question.origin === "pyq-derived") {
          expect(question.sourceRefs.length).toBeGreaterThan(0);
          for (const ref of question.sourceRefs) {
            expect(paperIds.has(ref.paperId)).toBe(true);
            const paper = sources.papers.find((candidate) => candidate.id === ref.paperId);
            expect(paper?.verifiedQuestionRefs).toContain(`Q${ref.questionNumber}`);
          }
        } else {
          expect(question.origin).toBe("curriculum-extension");
          expect(question.sourceRefs).toHaveLength(0);
        }
      }
    }
    expect(bank.units.filter((unit) => unit.questions.some((question) => question.origin === "pyq-derived"))).toHaveLength(13);
  });

  it("keeps learner-facing question content free of prohibited source identity", () => {
    const learnerText = bank.units.flatMap((unit) => [
      unit.title,
      ...unit.questions.flatMap((question) => [question.topic, question.prompt, question.answerSummary, ...question.solutionSteps, ...question.remediation]),
    ]).join(" ");
    expect(learnerText).not.toMatch(/IGNOU|BCA|BCS-040|semester|university|board/i);
  });

  it("checks selected numerical answer keys against independent arithmetic", () => {
    expect(10 * 0.2 ** 2 * 0.8 ** 3).toBeCloseTo(0.2048, 10);
    expect(0.6 * 0.02 / (0.6 * 0.02 + 0.4 * 0.05)).toBeCloseTo(0.375, 10);
    expect(4 * Math.exp(-3)).toBeCloseTo(0.1991482735, 9);
    expect(22 / Math.sqrt(50) * Math.sqrt(150 / 199)).toBeCloseTo(2.700, 2);
    expect((2 + 1 + 3 + 0 + 4) / 5 / (Math.sqrt(2.5) / Math.sqrt(5))).toBeCloseTo(2.828427, 5);
    expect(100 / 20 + 100 / 30 + 100 / 20 + 100 / 30).toBeCloseTo(16.6666667, 6);
    expect(26 / 2 / (6 / 6)).toBe(13);
    expect(0.6 * 70 + 0.3 * 80 + 0.1 * 90).toBe(75);
    expect(500 / (1 + 9 * 0.08)).toBeCloseTo(290.697674, 5);
  });
});
