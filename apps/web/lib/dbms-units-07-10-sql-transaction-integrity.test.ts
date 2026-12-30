import { describe, expect, it } from "vitest";
import bank from "../../../content/courses/dbms/question-bank.json";

const question = (unitNumber: number, id: string) => {
  const unit = bank.units.find((entry) => entry.unit === unitNumber);
  const item = unit?.questions.find((entry) => entry.id === id);
  if (!item) throw new Error(`Missing DBMS Unit ${unitNumber} question ${id}`);
  return item;
};

type SqlTruth = "TRUE" | "FALSE" | "UNKNOWN";

function sqlEquals(left: number | null, right: number): SqlTruth {
  if (left === null) return "UNKNOWN";
  return left === right ? "TRUE" : "FALSE";
}

function sqlNot(value: SqlTruth): SqlTruth {
  if (value === "UNKNOWN") return "UNKNOWN";
  return value === "TRUE" ? "FALSE" : "TRUE";
}

describe("DBMS Units 7–10 SQL and transaction integrity", () => {
  it("models SQL three-valued logic for NULL comparisons", () => {
    const values: Array<number | null> = [5, null, 10];
    const rowsPassingWhereNotEqualFive = values.filter((value) =>
      sqlNot(sqlEquals(value, 5)) === "TRUE",
    );

    expect(values.map((value) => sqlEquals(value, 5))).toEqual(["TRUE", "UNKNOWN", "FALSE"]);
    expect(values.map((value) => sqlNot(sqlEquals(value, 5)))).toEqual(["FALSE", "UNKNOWN", "TRUE"]);
    expect(rowsPassingWhereNotEqualFive).toEqual([10]);
    expect(question(7, "dbms-u07-q05").answerSummary).toContain("only 10");
  });

  it("recomputes aggregate NULL semantics without counting NULL as a value", () => {
    const values: Array<number | null> = [100, null, 300, null];
    const nonNull = values.filter((value): value is number => value !== null);
    const countStar = values.length;
    const countExpression = nonNull.length;
    const sum = nonNull.reduce((total, value) => total + value, 0);
    const average = sum / countExpression;

    expect([countStar, countExpression, sum, average]).toEqual([4, 2, 400, 200]);
    expect(question(7, "dbms-u07-q07").answerSummary).toContain("AVG=200");
  });

  it("distinguishes the NULL-extended outer-join row from a real employee", () => {
    const unmatchedDepartment = [{ employeeId: null }];
    const countStar = unmatchedDepartment.length;
    const countEmployeeId = unmatchedDepartment.filter((row) => row.employeeId !== null).length;

    expect(countStar).toBe(1);
    expect(countEmployeeId).toBe(0);
    expect(question(8, "dbms-u08-q04").answerSummary).toContain("COUNT(*) is 1");
    expect(question(8, "dbms-u08-q04").answerSummary).toContain("COUNT(EmployeeId) is 0");
  });

  it("builds the Unit 10 precedence graph and detects the cycle", () => {
    const edges = new Set<string>();
    // w1(A) precedes r2(A); w2(B) precedes r1(B).
    edges.add("T1->T2");
    edges.add("T2->T1");

    expect([...edges].sort()).toEqual(["T1->T2", "T2->T1"]);
    expect(edges.has("T1->T2") && edges.has("T2->T1")).toBe(true);
    expect(question(10, "dbms-u10-q03").answerSummary).toContain("not conflict-serializable");
  });

  it("detects a deadlock from a cyclic wait-for graph", () => {
    const waitFor = new Map<string, string[]>([
      ["T1", ["T2"]],
      ["T2", ["T1"]],
    ]);
    const hasTwoTransactionCycle =
      waitFor.get("T1")?.includes("T2") === true &&
      waitFor.get("T2")?.includes("T1") === true;

    expect(hasTwoTransactionCycle).toBe(true);
    expect(question(10, "dbms-u10-q05").answerSummary).toContain("cycle indicating deadlock");
  });
});
