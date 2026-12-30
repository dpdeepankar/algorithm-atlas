import { describe, expect, it } from "vitest";
import bank from "../../../content/courses/dbms/question-bank.json";

const question = (unitNumber: number, id: string) => {
  const item = bank.units.find((unit) => unit.unit === unitNumber)?.questions.find((entry) => entry.id === id);
  if (!item) throw new Error(`Missing DBMS Unit ${unitNumber} question ${id}`);
  return item;
};

type OrderState = "packed" | "shipped" | "cancelled";

function shouldAuditTransition(oldState: OrderState, newState: OrderState): boolean {
  return oldState === "packed" && newState === "shipped";
}

function reconstructHorizontalFragments<T extends { id: number }>(...fragments: T[][]): T[] {
  return fragments.flat();
}

function hasUniqueKeys(rows: Array<{ id: number }>): boolean {
  return new Set(rows.map((row) => row.id)).size === rows.length;
}

describe("DBMS Units 9, 13 and 16 procedural, object and distributed invariants", () => {
  it("audits only the intended packed-to-shipped row transition", () => {
    expect(shouldAuditTransition("packed", "shipped")).toBe(true);
    expect(shouldAuditTransition("packed", "cancelled")).toBe(false);
    expect(shouldAuditTransition("shipped", "shipped")).toBe(false);
    const item = question(16, "dbms-u16-q06");
    expect(item.answerSummary).toContain("OLD.status='packed'");
    expect(item.answerSummary).toContain("NEW.status='shipped'");
    expect(item.answerSummary).toContain("outbox");
  });

  it("protects the set-based update and durable outbox boundary", () => {
    const item = question(9, "dbms-u09-q04");
    const steps = item.solutionSteps.join(" ");
    expect(steps).toMatch(/single UPDATE/i);
    expect(steps).toMatch(/outbox/i);
    expect(steps).toMatch(/asynchronously/i);
    expect(question(9, "dbms-u09-q06").answerSummary).toMatch(/caller or procedure owns commit and rollback/i);
  });

  it("distinguishes persistent object identity from equal attribute values", () => {
    const employeeOne = { oid: "OID-100", name: "Riya", dateOfBirth: "1990-01-01" };
    const employeeTwo = { oid: "OID-101", name: "Riya", dateOfBirth: "1990-01-01" };

    expect(employeeOne.name).toBe(employeeTwo.name);
    expect(employeeOne.dateOfBirth).toBe(employeeTwo.dateOfBirth);
    expect(employeeOne.oid).not.toBe(employeeTwo.oid);
    expect(question(13, "dbms-u13-q02").answerSummary).toContain("independently of their current attribute values");
  });

  it("checks that horizontal fragments reconstruct the source without loss or duplicate keys", () => {
    const north = [{ id: 1 }, { id: 4 }];
    const west = [{ id: 2 }, { id: 5 }];
    const south = [{ id: 3 }];
    const original = [{ id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }, { id: 5 }];
    const reconstructed = reconstructHorizontalFragments(north, west, south);

    expect(reconstructed.map((row) => row.id).sort((a, b) => a - b)).toEqual(original.map((row) => row.id));
    expect(hasUniqueKeys(reconstructed)).toBe(true);
    expect(question(16, "dbms-u16-q02").answerSummary).toContain("complete and pairwise disjoint");
  });

  it("checks vertical-fragment reconstruction requires the repeated tuple identifier", () => {
    const publicRows = [{ id: 7, name: "Mina" }];
    const privateRows = [{ id: 7, salary: 90_000 }];
    const joined = publicRows.flatMap((left) =>
      privateRows.filter((right) => right.id === left.id).map((right) => ({ ...left, ...right })),
    );

    expect(joined).toEqual([{ id: 7, name: "Mina", salary: 90_000 }]);
    expect(question(16, "dbms-u16-q03").answerSummary).toContain("employeeId appears in both fragments");
  });

  it("keeps XML namespace identity and XXE mitigation distinct from XSD validation", () => {
    const first = "urn:orders:v1";
    const second = "urn:billing:v1";
    expect(first).not.toBe(second);

    const item = question(16, "dbms-u16-q07");
    const steps = item.solutionSteps.join(" ");
    expect(steps).toMatch(/namespace URIs/i);
    expect(steps).toMatch(/XSD/i);
    expect(steps).toMatch(/external entity/i);
    expect(steps).toMatch(/Disable external entity/i);
  });

  it("distinguishes spatial candidate filtering from exact geometry predicates", () => {
    const boundingBoxesOverlap = true;
    const exactGeometriesIntersect = false;

    expect(boundingBoxesOverlap).toBe(true);
    expect(exactGeometriesIntersect).toBe(false);
    const item = question(16, "dbms-u16-pyq-2024-dec-q5c");
    expect(item.solutionSteps.join(" ")).toMatch(/bounding-box candidates/i);
    expect(item.solutionSteps.join(" ")).toMatch(/exact geometric predicate/i);
  });
});
