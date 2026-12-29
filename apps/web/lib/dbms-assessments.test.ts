import { describe, expect, it } from "vitest";
import assessments from "../../../content/courses/dbms/assessments.json";
import bank from "../../../content/courses/dbms/question-bank.json";
import syllabus from "../../../content/courses/dbms/syllabus-map.json";

describe("DBMS unit assessments", () => {
  it("provides one timed assessment for every official unit", () => {
    expect(assessments.units).toHaveLength(16);
    expect(assessments.units.map((unit) => unit.unit)).toEqual(Array.from({ length: 16 }, (_, index) => index + 1));
    expect(assessments.units.every((unit) => unit.durationMinutes === 75)).toBe(true);
  });

  it("references four unique published practice questions per unit and calculates marks correctly", () => {
    for (const assessment of assessments.units) {
      const source = bank.units.find((unit) => unit.unit === assessment.unit);
      expect(source).toBeDefined();
      expect(assessment.questionIds).toHaveLength(4);
      expect(new Set(assessment.questionIds).size).toBe(4);
      const selected = assessment.questionIds.map((id) => source?.questions.find((question) => question.id === id));
      expect(selected.every(Boolean)).toBe(true);
      expect(assessment.maxMarks).toBe(selected.reduce((total, question) => total + (question?.marks ?? 0), 0));
      expect(assessment.maxMarks).toBeGreaterThan(0);
    }
  });

  it("covers every official unit title and block mapping", () => {
    for (const assessment of assessments.units) {
      const official = syllabus.units.find((unit) => unit.unit === assessment.unit);
      expect(official).toBeDefined();
      expect(assessment.title).toBe(bank.units.find((unit) => unit.unit === assessment.unit)?.title);
      expect(official?.block).toBeGreaterThanOrEqual(1);
      expect(official?.block).toBeLessThanOrEqual(4);
    }
  });

  it("does not claim PYQ provenance or persistent readiness scoring", () => {
    expect(assessments.methodology).toMatch(/not authentic past-paper questions/i);
    expect(assessments.methodology).toMatch(/not persisted/i);
    expect(assessments.methodology).toMatch(/not transmitted/i);
  });
});
