import { describe, expect, it } from "vitest";
import practicals from "../../../content/courses/dbms/practicals/sessions.json";

describe("DBMS practical companion content", () => {
  it("defines ten unique, ordered DBMS-only sessions", () => {
    expect(practicals.dialect.name).toBe("PostgreSQL");
    expect(practicals.dialect.minimumVersion).toBe("16");
    expect(practicals.sessions).toHaveLength(10);
    expect(practicals.sessions.map((session) => session.sequence)).toEqual([1,2,3,4,5,6,7,8,9,10]);
    expect(new Set(practicals.sessions.map((session) => session.id)).size).toBe(10);
    expect(practicals.sessions.every((session) => session.id.startsWith("dbms-lab-"))).toBe(true);
  });

  it("gives every session executable preparation, tasks, solutions and verification", () => {
    for (const session of practicals.sessions) {
      expect(session.title.length).toBeGreaterThan(12);
      expect(session.objectives.length).toBeGreaterThanOrEqual(3);
      expect(session.prerequisites.length).toBeGreaterThan(0);
      expect(session.setupSql.length).toBeGreaterThan(0);
      expect(session.tasks.length).toBeGreaterThanOrEqual(3);
      expect(session.solutionSql.length).toBeGreaterThanOrEqual(3);
      expect(session.expectedResults.length).toBeGreaterThanOrEqual(3);
      expect(session.commonFailures.length).toBeGreaterThanOrEqual(3);
      expect(session.verification.length).toBeGreaterThanOrEqual(2);
      expect(session.assessment.length).toBeGreaterThan(30);
      expect(session.origin).toBe("curriculum-practice");
    }
  });

  it("covers the complete practical progression without C++ material", () => {
    const text = JSON.stringify(practicals).toLowerCase();
    for (const topic of [
      "create schema", "insert into", "foreign key", "group by", "left join",
      "correlated", "explain (analyze", "normalized relational schema",
      "trigger", "rollback", "repeatable read",
    ]) expect(text).toContain(topic);
    expect(text).not.toMatch(/c\+\+/i);
  });

  it("guards the transfer example against partial debit and unsafe concurrent row order", () => {
    const transfer = practicals.sessions[9].solutionSql.join("\n");
    expect(transfer).toContain("ORDER BY account_id FOR UPDATE");
    expect(transfer).toContain("insufficient funds");
    expect(transfer).toContain("account missing");
    expect(transfer).toContain("training.transfer_funds");
  });

  it("includes students with zero paid payments in the per-student average", () => {
    const averageQuery = practicals.sessions[5].solutionSql[2].toLowerCase();
    expect(averageQuery).toContain("from training.student s2 left join training.payment p2");
    expect(averageQuery).toContain("coalesce(sum(p2.amount), 0)");
    expect(averageQuery).toContain("group by s2.student_id");
  });

  it("rejects null transfer amounts and account identifiers", () => {
    const transfer = practicals.sessions[9].solutionSql[0].toLowerCase();
    expect(transfer).toContain("p_amount is null");
    expect(transfer).toContain("p_from is null");
    expect(transfer).toContain("p_to is null");
  });

  it("keeps learner-facing practical content institution-neutral", () => {
    const text = practicals.sessions.map((session) => [
      session.title, ...session.objectives, ...session.prerequisites,
      ...session.tasks, ...session.expectedResults, ...session.commonFailures,
      ...session.verification, session.assessment,
    ].join(" ")).join(" ");
    expect(text).not.toMatch(/\b(?:IGNOU|BCA|MCS-207|MCS-023|semester|university|board)\b/i);
  });
});
