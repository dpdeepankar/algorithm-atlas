import { describe, expect, it } from "vitest";
import bank from "../../../content/courses/dbms/question-bank.json";

type FunctionalDependency = { determinant: string[]; dependent: string[] };

const attributes = ["A", "B", "C", "D", "E"];
const dependencies: FunctionalDependency[] = [
  { determinant: ["A"], dependent: ["B"] },
  { determinant: ["B", "C"], dependent: ["D"] },
  { determinant: ["D"], dependent: ["E"] },
  { determinant: ["E"], dependent: ["C"] },
];

function closure(seed: string[]): Set<string> {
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

function candidateKeys(): string[] {
  const subsets = Array.from({ length: 1 << attributes.length }, (_, mask) =>
    attributes.filter((_, index) => (mask & (1 << index)) !== 0),
  );
  const superkeys = subsets.filter((subset) => closure(subset).size === attributes.length);
  return superkeys
    .filter((subset) => !superkeys.some((other) =>
      other.length < subset.length && other.every((attribute) => subset.includes(attribute)),
    ))
    .map((subset) => subset.join(""))
    .sort();
}

describe("DBMS Unit 5 candidate-key reasoning", () => {
  it("derives every minimal key for the Unit 5 FD exercise", () => {
    expect(candidateKeys()).toEqual(["AC", "AD", "AE"]);
    expect([...closure(["A"])]).toEqual(["A", "B"]);
  });

  it("publishes the complete candidate-key set and explains why C is not mandatory", () => {
    const question = bank.units.find((unit) => unit.unit === 5)
      ?.questions.find((item) => item.id === "dbms-u05-q02");
    expect(question?.answerSummary).toContain("AC, AD and AE");
    expect(question?.solutionSteps.join(" ")).toContain("E → C");
    expect(question?.solutionSteps.join(" ")).toContain("complete candidate-key set");
    expect(question?.remediation.join(" ")).toContain("C means C is derivable");
  });
});
