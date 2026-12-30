import { describe, expect, it } from "vitest";
import bank from "../../../content/courses/dbms/question-bank.json";

const question = (unitNumber: number, id: string) => {
  const item = bank.units.find((unit) => unit.unit === unitNumber)?.questions.find((entry) => entry.id === id);
  if (!item) throw new Error(`Missing DBMS Unit ${unitNumber} question ${id}`);
  return item;
};

type FD = { determinant: string[]; dependent: string[] };

function closure(seed: string[], dependencies: FD[]): Set<string> {
  const result = new Set(seed);
  let changed = true;
  while (changed) {
    changed = false;
    for (const dependency of dependencies) {
      if (dependency.determinant.every((attribute) => result.has(attribute))) {
        for (const attribute of dependency.dependent) {
          if (!result.has(attribute)) {
            result.add(attribute);
            changed = true;
          }
        }
      }
    }
  }
  return result;
}

function relationalDivision<TLeft, TRight>(
  rows: Array<[TLeft, TRight]>,
  required: TRight[],
): TLeft[] {
  const leftValues = [...new Set(rows.map(([left]) => left))];
  return leftValues.filter((left) =>
    required.every((right) => rows.some(([candidateLeft, candidateRight]) =>
      candidateLeft === left && candidateRight === right,
    )),
  );
}

describe("DBMS Units 1–3 relational model and ER invariants", () => {
  it("recomputes degree and cardinality of a Cartesian product", () => {
    const left = { degree: 2, cardinality: 12 };
    const right = { degree: 3, cardinality: 5 };

    expect(left.degree + right.degree).toBe(5);
    expect(left.cardinality * right.cardinality).toBe(60);
    expect(question(2, "dbms-u02-q06").answerSummary).toContain("degree 5 and cardinality 60");
  });

  it("computes relational division as the set of left values paired with every required right value", () => {
    const takes: Array<[number, string]> = [
      [1, "A"], [1, "B"], [2, "A"], [3, "A"], [3, "B"], [3, "C"],
    ];
    const result = relationalDivision(takes, ["A", "B"]);

    expect(result).toEqual([1, 3]);
    expect(question(2, "dbms-u02-q08").answerSummary).toContain("StudentId {1,3}");
  });

  it("derives the sole candidate key by attribute closure", () => {
    const dependencies: FD[] = [
      { determinant: ["A"], dependent: ["B"] },
      { determinant: ["B"], dependent: ["C"] },
      { determinant: ["C"], dependent: ["D"] },
    ];
    const allAttributes = ["A", "B", "C", "D"];

    expect([...closure(["A"], dependencies)]).toEqual(["A", "B", "C", "D"]);
    expect(closure(["B"], dependencies).size).toBe(3);
    expect(closure(["C"], dependencies).size).toBe(2);
    expect(question(2, "dbms-u02-q02").answerSummary).toContain("only candidate key is A");
    expect(allAttributes.every((attribute) => closure(["A"], dependencies).has(attribute))).toBe(true);
  });

  it("keeps the weak-entity partial key scoped by its owner key", () => {
    const policyId = "P-17";
    const assetNumber = "A-4";
    const compositeKey = [policyId, assetNumber].join(":");

    expect(compositeKey).toBe("P-17:A-4");
    expect(question(3, "dbms-u03-q04").answerSummary).toContain("(PolicyId, AssetNumber)");
    expect(question(3, "dbms-u03-q04").answerSummary).toContain("partial key");
  });

  it("checks the mandatory many-to-one foreign-key placement and associative entity", () => {
    const customerOrder = question(3, "dbms-u03-q07");
    const relationship = question(3, "dbms-u03-q02");

    expect(customerOrder.answerSummary).toContain("CustomerId is a mandatory FK in ORDER");
    expect(customerOrder.answerSummary).toContain("ORDER_LINE");
    expect(relationship.answerSummary).toContain("HourlyRate and AssignedHours belong to ASSIGNMENT");
  });

  it("preserves overlapping and partial specialization semantics", () => {
    const item = question(3, "dbms-u03-q06");
    const personMayBe = { employee: true, student: true, neither: false };

    expect(personMayBe.employee && personMayBe.student).toBe(true);
    expect(item.answerSummary).toContain("overlapping and partial");
    expect(question(3, "dbms-u03-q08").answerSummary).toContain("total coverage and disjointness");
  });
});
