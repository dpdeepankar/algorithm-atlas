import { describe, expect, it } from "vitest";
import guide from "../../../content/courses/dbms/revision-guide.json";

describe("DBMS revision reference", () => {
  it("covers all sixteen units in syllabus order with substantive entries", () => {
    expect(guide.units).toHaveLength(16);
    expect(guide.units.map((unit) => unit.unit)).toEqual(Array.from({ length: 16 }, (_, index) => index + 1));
    expect(guide.units.every((unit) => unit.title.length > 4 && unit.items.length >= 3)).toBe(true);
    for (const unit of guide.units) {
      for (const item of unit.items) {
        expect(item.label.length).toBeGreaterThan(3);
        expect(item.rule.length).toBeGreaterThan(60);
        expect(item.example.length).toBeGreaterThan(10);
        expect(item.warning.length).toBeGreaterThan(10);
      }
    }
  });

  it("includes core calculations, correctness rules and exam method guidance", () => {
    const text = JSON.stringify(guide).toLowerCase();
    for (const term of ["attribute closure", "lossless", "precedence graph", "write-ahead logging", "selectivity", "support(a→b)", "fragmentation", "replication", "null", "semijoin"]) {
      expect(text).toContain(term);
    }
    expect(guide.examMethod.length).toBeGreaterThanOrEqual(8);
  });

  it("keeps learner-facing revision content institution-neutral", () => {
    expect(JSON.stringify(guide)).not.toMatch(/\b(?:IGNOU|BCA|MCS-207|MCS-023|semester|university|board)\b/i);
  });
});
