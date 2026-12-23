import { describe, expect, it } from "vitest";
import { applyBitwiseOperation, countSetBits, enumerateSubsets, formatUnsignedBits } from "../../../packages/algorithm-engine/src";

describe("fixed-width bit manipulation", () => {
  it("formats unsigned values with leading zeroes", () => {
    expect(formatUnsignedBits(13, 8)).toBe("00001101");
    expect(formatUnsignedBits(4294967295, 32)).toBe("11111111111111111111111111111111");
  });

  it("rejects values outside the selected unsigned width", () => {
    expect(() => formatUnsignedBits(-1, 8)).toThrow(/between 0 and 255/);
    expect(() => formatUnsignedBits(256, 8)).toThrow(/between 0 and 255/);
  });

  it("applies AND, OR and XOR without signed Number coercion", () => {
    expect(applyBitwiseOperation({ value: 12, operand: 10, width: 8, operation: "and" }).result).toBe(8);
    expect(applyBitwiseOperation({ value: 12, operand: 10, width: 8, operation: "or" }).result).toBe(14);
    expect(applyBitwiseOperation({ value: 12, operand: 10, width: 8, operation: "xor" }).result).toBe(6);
  });

  it("limits NOT to the declared word width", () => {
    const result = applyBitwiseOperation({ value: 13, width: 8, operation: "not" });
    expect(result.result).toBe(242);
    expect(result.binary).toBe("11110010");
  });

  it("sets, clears, toggles and tests the requested bit", () => {
    expect(applyBitwiseOperation({ value: 13, width: 8, operation: "set-bit", bitIndex: 1 }).result).toBe(15);
    expect(applyBitwiseOperation({ value: 13, width: 8, operation: "clear-bit", bitIndex: 2 }).result).toBe(9);
    expect(applyBitwiseOperation({ value: 13, width: 8, operation: "toggle-bit", bitIndex: 3 }).result).toBe(5);
    expect(applyBitwiseOperation({ value: 13, width: 8, operation: "test-bit", bitIndex: 2 }).testResult).toBe(true);
    expect(applyBitwiseOperation({ value: 13, width: 8, operation: "test-bit", bitIndex: 1 }).testResult).toBe(false);
  });

  it("models fixed-width left shift and logical right shift", () => {
    expect(applyBitwiseOperation({ value: 200, width: 8, operation: "left-shift", shift: 1 }).result).toBe(144);
    expect(applyBitwiseOperation({ value: 200, width: 8, operation: "logical-right-shift", shift: 1 }).result).toBe(100);
    expect(applyBitwiseOperation({ value: 200, width: 8, operation: "left-shift", shift: 8 }).result).toBe(0);
  });

  it("handles the unsigned high bit in a 32-bit word", () => {
    const result = applyBitwiseOperation({ value: 2147483648, width: 32, operation: "set-bit", bitIndex: 0 });
    expect(result.result).toBe(2147483649);
    expect(result.binary).toBe("10000000000000000000000000000001");
  });

  it("counts set bits using one iteration per set bit", () => {
    expect(countSetBits(0, 8)).toBe(0);
    expect(countSetBits(13, 8)).toBe(3);
    expect(countSetBits(255, 8)).toBe(8);
  });

  it("enumerates every subset exactly once, including the empty set", () => {
    const subsets = enumerateSubsets(["A", "B", "C"]);
    expect(subsets).toHaveLength(8);
    expect(subsets[0]).toEqual({ mask: 0, binary: "000", subset: [] });
    expect(subsets[7]).toEqual({ mask: 7, binary: "111", subset: ["A", "B", "C"] });
    expect(new Set(subsets.map((entry) => entry.binary)).size).toBe(8);
  });

  it("bounds subset enumeration to prevent accidental exponential allocations", () => {
    expect(() => enumerateSubsets(Array.from({ length: 11 }, (_, index) => index))).toThrow(/limited to 10/);
  });
});
