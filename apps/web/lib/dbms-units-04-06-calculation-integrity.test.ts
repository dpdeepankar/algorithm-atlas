import { describe, expect, it } from "vitest";
import bank from "../../../content/courses/dbms/question-bank.json";

const question = (unitNumber: number, id: string) => {
  const unit = bank.units.find((entry) => entry.unit === unitNumber);
  const item = unit?.questions.find((entry) => entry.id === id);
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

function allCandidateKeys(attributes: string[], dependencies: FD[]): string[] {
  const subsets = Array.from({ length: 1 << attributes.length }, (_, mask) =>
    attributes.filter((_, index) => (mask & (1 << index)) !== 0),
  );
  const superkeys = subsets.filter((subset) => closure(subset, dependencies).size === attributes.length);
  return superkeys
    .filter((subset) => !superkeys.some((other) =>
      other.length < subset.length && other.every((attribute) => subset.includes(attribute)),
    ))
    .map((subset) => subset.join(""))
    .sort();
}

describe("DBMS Units 4–6 calculation integrity", () => {
  it("recomputes blocking factor and page count from the published storage question", () => {
    const item = question(4, "dbms-u04-q01");
    const pageBytes = 8_192;
    const recordBytes = 320;
    const records = 10_000;
    const blockingFactor = Math.floor(pageBytes / recordBytes);
    const pages = Math.ceil(records / blockingFactor);

    expect(blockingFactor).toBe(25);
    expect(pages).toBe(400);
    expect(item.answerSummary).toContain("25 records/page");
    expect(item.answerSummary).toContain("400");
  });

  it("recomputes the hash buckets and preserves collision handling", () => {
    const item = question(4, "dbms-u04-q05");
    const bucket = (key: number) => key % 11;
    const buckets = [27, 38, 49].map(bucket);

    expect(buckets).toEqual([5, 5, 5]);
    expect(new Set(buckets).size).toBe(1);
    expect(item.answerSummary).toContain("All three keys map to bucket 5");
    expect(item.solutionSteps.join(" ")).toMatch(/overflow pages/i);
  });

  it("exhaustively derives the complete candidate-key set in Unit 5", () => {
    const item = question(5, "dbms-u05-q02");
    const attributes = ["A", "B", "C", "D", "E"];
    const dependencies: FD[] = [
      { determinant: ["A"], dependent: ["B"] },
      { determinant: ["B", "C"], dependent: ["D"] },
      { determinant: ["D"], dependent: ["E"] },
      { determinant: ["E"], dependent: ["C"] },
    ];

    expect(allCandidateKeys(attributes, dependencies)).toEqual(["AC", "AD", "AE"]);
    expect([...closure(["A"], dependencies)]).toEqual(["A", "B"]);
    expect(item.answerSummary).toContain("AC, AD and AE");
  });

  it("checks the 4NF cross-product calculation and independent-fact count", () => {
    const item = question(6, "dbms-u06-q04");
    const certifications = 5;
    const regions = 4;
    const combinedRows = certifications * regions;
    const independentFacts = certifications + regions;

    expect(combinedRows).toBe(20);
    expect(independentFacts).toBe(9);
    expect(item.answerSummary).toContain("5×4=20");
    expect(item.answerSummary).toContain("9 independent facts");
  });

  it("retains the concrete spurious-tuple counterexample for a false join dependency", () => {
    const item = question(6, "dbms-u06-q05");
    const original = new Set(["a1|b1|c1", "a1|b2|c2", "a2|b1|c2"]);
    const ab = new Set(["a1|b1", "a1|b2", "a2|b1"]);
    const ac = new Set(["a1|c1", "a1|c2", "a2|c2"]);
    const bc = new Set(["b1|c1", "b2|c2", "b1|c2"]);
    const joined = new Set<string>();

    for (const abRow of ab) {
      const [a, b] = abRow.split("|");
      for (const acRow of ac) {
        const [a2, c] = acRow.split("|");
        if (a !== a2) continue;
        if (bc.has(`${b}|${c}`)) joined.add(`${a}|${b}|${c}`);
      }
    }

    expect(joined.has("a1|b1|c2")).toBe(true);
    expect(original.has("a1|b1|c2")).toBe(false);
    expect(item.answerSummary).toContain("(a1,b1,c2)");
    expect(item.answerSummary).toContain("lossy");
  });
});
