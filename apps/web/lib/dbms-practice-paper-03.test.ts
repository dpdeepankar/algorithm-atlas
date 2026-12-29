import { describe, expect, it } from "vitest";
import paper from "../../../content/courses/dbms/practice-papers/paper-03.json";

describe("DBMS full practice paper 3", () => {
  it("matches the three-hour 100-mark examination structure", () => {
    expect(paper.durationMinutes).toBe(180);
    expect(paper.totalMarks).toBe(100);
    expect(paper.sections).toHaveLength(5);
    const compulsory = paper.sections.filter((section) => section.compulsory);
    const optional = paper.sections.filter((section) => !section.compulsory);
    expect(compulsory).toHaveLength(1);
    expect(compulsory[0].number).toBe(1);
    expect(compulsory[0].marks).toBe(40);
    expect(optional.map((section) => section.number)).toEqual([2, 3, 4, 5]);
    expect(optional.every((section) => section.marks === 20)).toBe(true);
    expect(compulsory[0].parts.reduce((sum, part) => sum + part.marks, 0)).toBe(40);
    expect(optional.every((section) => section.parts.reduce((sum, part) => sum + part.marks, 0) === 20)).toBe(true);
  });

  it("provides complete worked answers and marking points for every sub-question", () => {
    const parts = paper.sections.flatMap((section) => section.parts);
    expect(parts).toHaveLength(24);
    expect(new Set(parts.map((part) => part.id)).size).toBe(24);
    for (const part of parts) {
      expect(part.prompt.length).toBeGreaterThan(40);
      expect(part.answer.length).toBeGreaterThan(80);
      expect(part.marking.length).toBeGreaterThanOrEqual(2);
      expect(part.marks).toBeGreaterThan(0);
    }
    expect(paper.markingGuidance.length).toBeGreaterThanOrEqual(5);
  });

  it("labels the paper as generated practice and makes no unsupported provenance claim", () => {
    expect(paper.origin).toBe("generated-curriculum-practice");
    expect(paper.authenticity).toMatch(/not an authentic past paper/i);
    expect(JSON.stringify(paper)).not.toMatch(/\b(IGNOU|BCA|semester|degree|board)\b/i);
  });

  it("includes the core syllabus domains across compulsory and optional questions", () => {
    const topics = paper.sections.flatMap((section) => section.parts.map((part) => part.topic.toLowerCase())).join(" ");
    for (const term of ["database architecture", "relational algebra", "er cardinality", "normalisation", "sql", "serializability", "recovery", "distributed replication"]) {
      expect(topics).toContain(term);
    }
  });
});
