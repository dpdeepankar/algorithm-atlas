import { describe, expect, it } from "vitest";
import blocks from "../../../content/courses/dbms/block-assessments.json";
import bank from "../../../content/courses/dbms/question-bank.json";
import syllabus from "../../../content/courses/dbms/syllabus-map.json";

describe("DBMS block assessments", () => {
  it("provides four assessments with eight unique worked questions each", () => {
    expect(blocks.blocks).toHaveLength(4);
    for (const assessment of blocks.blocks) {
      expect(assessment.questionIds).toHaveLength(8);
      expect(new Set(assessment.questionIds).size).toBe(8);
      expect(assessment.durationMinutes).toBe(150);
      const selected = assessment.questionIds.map((id) => bank.units.flatMap((unit) => unit.questions).find((question) => question.id === id));
      expect(selected.every(Boolean)).toBe(true);
      expect(assessment.maxMarks).toBe(selected.reduce((sum, question) => sum + (question?.marks ?? 0), 0));
    }
  });

  it("keeps each question inside the block's official unit boundary", () => {
    for (const assessment of blocks.blocks) {
      const selected = assessment.questionIds.map((id) => bank.units.find((unit) => unit.questions.some((question) => question.id === id)));
      expect(selected.every((unit) => unit && assessment.unitNumbers.includes(unit.unit))).toBe(true);
      for (const unitNumber of assessment.unitNumbers) {
        expect(syllabus.units.find((unit) => unit.unit === unitNumber)?.block).toBe(assessment.block);
      }
    }
  });

  it("covers all sixteen units and does not claim authentic past-paper provenance", () => {
    expect([...new Set(blocks.blocks.flatMap((item) => item.unitNumbers))].sort((a, b) => a - b)).toEqual(Array.from({ length: 16 }, (_, index) => index + 1));
    expect(blocks.methodology).toMatch(/not authentic past-paper questions/i);
    expect(blocks.methodology).toMatch(/not persisted or transmitted/i);
  });
});
