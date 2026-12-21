import { describe, expect, it } from "vitest";
import { createSearchingTrace, createSortingTrace } from "../../../packages/algorithm-engine/src";

const input = [7, 3, 9, 1, 5];

function permutations(values: number[]): number[][] {
  if (values.length <= 1) return [values];
  return values.flatMap((value, index) =>
    permutations([...values.slice(0, index), ...values.slice(index + 1)]).map((rest) => [value, ...rest]),
  );
}

describe("sorting trace engine", () => {
  it.each(["bubble-sort", "selection-sort", "insertion-sort"] as const)(
    "%s sorts values without mutating the caller input",
    (algorithm) => {
      const original = [...input];
      const trace = createSortingTrace(algorithm, input);
      expect(trace.result).toEqual([1, 3, 5, 7, 9]);
      expect(input).toEqual(original);
      expect(trace.events.at(-1)?.type).toBe("complete");
      expect(trace.events.map((event) => event.sequence)).toEqual(
        trace.events.map((_, index) => index),
      );
    },
  );

  it.each(["bubble-sort", "selection-sort", "insertion-sort"] as const)(
    "%s sorts every permutation of five distinct values",
    (algorithm) => {
      for (const permutation of permutations([1, 2, 3, 4, 5])) {
        expect(createSortingTrace(algorithm, permutation).result).toEqual([1, 2, 3, 4, 5]);
      }
    },
  );

  it("produces deterministic event sequences", () => {
    expect(createSortingTrace("insertion-sort", input)).toEqual(
      createSortingTrace("insertion-sort", input),
    );
  });

  it("keeps event snapshots independent from later state changes", () => {
    const trace = createSortingTrace("bubble-sort", [3, 1, 2]);
    expect(trace.events[0].values).toEqual([3, 1, 2]);
    expect(trace.events[1].values).not.toBe(trace.events[0].values);
  });

  it("handles duplicates and already sorted input", () => {
    expect(createSortingTrace("bubble-sort", [2, 2, 1, 1]).result).toEqual([1, 1, 2, 2]);
    expect(createSortingTrace("bubble-sort", [1, 2, 3]).result).toEqual([1, 2, 3]);
  });

  it("rejects empty, oversized, and non-finite inputs", () => {
    expect(() => createSortingTrace("bubble-sort", [])).toThrow(/at least one/);
    expect(() => createSortingTrace("bubble-sort", Array.from({ length: 41 }, (_, index) => index))).toThrow(/40 values/);
    expect(() => createSortingTrace("bubble-sort", [1, Number.NaN])).toThrow(/finite/);
  });
});

describe("search trace engine", () => {
  it("finds a value using linear search", () => {
    const trace = createSearchingTrace("linear-search", input, 9);
    expect(trace.events.some((event) => event.type === "found" && event.indices[0] === 2)).toBe(true);
    expect(trace.comparisons).toBe(3);
  });

  it("finds a value using binary search on sorted input", () => {
    const trace = createSearchingTrace("binary-search", [1, 3, 5, 7, 9], 7);
    expect(trace.events.some((event) => event.type === "found" && event.indices[0] === 3)).toBe(true);
  });

  it("reports missing values without counting a mutation", () => {
    const trace = createSearchingTrace("linear-search", input, 100);
    expect(trace.events.some((event) => event.type === "not-found")).toBe(true);
    expect(trace.writes).toBe(0);
  });

  it("rejects unsorted binary-search input and non-finite targets", () => {
    expect(() => createSearchingTrace("binary-search", input, 7)).toThrow(/sorted in ascending order/);
    expect(() => createSearchingTrace("linear-search", input, Number.NaN)).toThrow(/finite number/);
  });
});
