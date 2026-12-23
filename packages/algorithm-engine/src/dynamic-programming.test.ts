import { describe, expect, it } from "vitest";
import { computeKnapsackTrace } from "./dynamic-programming";

const items = [
  { id: "a", name: "A", weight: 2, value: 3 },
  { id: "b", name: "B", weight: 3, value: 4 },
  { id: "c", name: "C", weight: 4, value: 5 },
];

describe("0/1 knapsack dynamic-programming trace", () => {
  it("builds the expected table and optimum for a worked example", () => {
    const result = computeKnapsackTrace(items, 5);
    expect(result.table).toEqual([
      [0, 0, 0, 0, 0, 0],
      [0, 0, 3, 3, 3, 3],
      [0, 0, 3, 4, 4, 7],
      [0, 0, 3, 4, 5, 7],
    ]);
    expect(result.optimumValue).toBe(7);
    expect(result.selectedItems.map((item) => item.id)).toEqual(["a", "b"]);
    expect(result.usedWeight).toBe(5);
  });

  it("handles zero capacity, empty items, and items that cannot fit", () => {
    expect(computeKnapsackTrace(items, 0).optimumValue).toBe(0);
    expect(computeKnapsackTrace([], 5).steps).toHaveLength(0);
    const result = computeKnapsackTrace([{ id: "x", name: "X", weight: 8, value: 20 }], 3);
    expect(result.optimumValue).toBe(0);
    expect(result.selectedItems).toEqual([]);
    expect(result.steps[3].includeValue).toBeNull();
  });

  it("does not reuse an item and deterministically skips ties", () => {
    const result = computeKnapsackTrace([{ id: "x", name: "X", weight: 2, value: 4 }], 4);
    expect(result.optimumValue).toBe(4);
    expect(result.selectedItems).toHaveLength(1);
    const tied = computeKnapsackTrace([
      { id: "a", name: "A", weight: 1, value: 1 },
      { id: "b", name: "B", weight: 1, value: 1 },
    ], 1);
    expect(tied.selectedItems.map((item) => item.id)).toEqual(["a"]);
  });

  it("rejects invalid capacity and malformed items", () => {
    expect(() => computeKnapsackTrace(items, -1)).toThrow(/Capacity/);
    expect(() => computeKnapsackTrace(items, 1.5)).toThrow(/Capacity/);
    expect(() => computeKnapsackTrace([{ id: "x", name: "X", weight: 0, value: 1 }], 2)).toThrow(/weight/);
    expect(() => computeKnapsackTrace([
      { id: "x", name: "X", weight: 1, value: 1 },
      { id: "x", name: "Duplicate", weight: 2, value: 2 },
    ], 2)).toThrow(/unique/);
  });
});
