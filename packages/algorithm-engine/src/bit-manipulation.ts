export const SUPPORTED_BIT_WIDTHS = [8, 16, 32] as const;
export type BitWidth = (typeof SUPPORTED_BIT_WIDTHS)[number];

export type BitwiseOperation =
  | "and" | "or" | "xor" | "not"
  | "left-shift" | "logical-right-shift"
  | "set-bit" | "clear-bit" | "toggle-bit" | "test-bit";

export type BitwiseOperationInput = {
  value: number;
  width: BitWidth;
  operation: BitwiseOperation;
  operand?: number;
  bitIndex?: number;
  shift?: number;
};

export type BitwiseOperationResult = {
  result: number;
  binary: string;
  testResult: boolean | null;
  explanation: string;
};

function assertUnsigned(value: number, width: BitWidth, label: string): bigint {
  if (!Number.isSafeInteger(value)) throw new Error(label + " must be a safe integer.");
  const converted = BigInt(value);
  const maximum = (BigInt(1) << BigInt(width)) - BigInt(1);
  if (converted < BigInt(0) || converted > maximum) {
    throw new Error(label + " must be between 0 and " + maximum.toString() + " for " + width + " bits.");
  }
  return converted;
}

function assertBitIndex(bitIndex: number | undefined, width: BitWidth): number {
  if (!Number.isInteger(bitIndex) || bitIndex === undefined || bitIndex < 0 || bitIndex >= width) {
    throw new Error("Bit position must be an integer from 0 to " + (width - 1) + ".");
  }
  return bitIndex;
}

export function formatUnsignedBits(value: number, width: BitWidth): string {
  return assertUnsigned(value, width, "Value").toString(2).padStart(width, "0");
}

export function countSetBits(value: number, width: BitWidth): number {
  let remaining = assertUnsigned(value, width, "Value");
  let count = 0;
  while (remaining !== BigInt(0)) {
    remaining &= remaining - BigInt(1);
    count += 1;
  }
  return count;
}

export function applyBitwiseOperation(input: BitwiseOperationInput): BitwiseOperationResult {
  const { width, operation } = input;
  const value = assertUnsigned(input.value, width, "Value");
  const mask = (BigInt(1) << BigInt(width)) - BigInt(1);
  let result = value;
  let testResult: boolean | null = null;
  let explanation = "";

  if (operation === "and" || operation === "or" || operation === "xor") {
    const operand = assertUnsigned(input.operand ?? 0, width, "Operand");
    if (operation === "and") {
      result = value & operand;
      explanation = "AND keeps a position only when both corresponding bits are 1.";
    } else if (operation === "or") {
      result = value | operand;
      explanation = "OR sets a position when either corresponding bit is 1.";
    } else {
      result = value ^ operand;
      explanation = "XOR sets a position when the corresponding bits differ.";
    }
  } else if (operation === "not") {
    result = (~value) & mask;
    explanation = "NOT flips every bit, then the width mask discards bits outside the selected word.";
  } else if (operation === "left-shift" || operation === "logical-right-shift") {
    const shift = input.shift;
    if (!Number.isInteger(shift) || shift === undefined || shift < 0 || shift > width) {
      throw new Error("Shift amount must be an integer from 0 to " + width + ".");
    }
    result = operation === "left-shift" ? (value << BigInt(shift)) & mask : value >> BigInt(shift);
    explanation = operation === "left-shift"
      ? "Left shift moves bits toward higher positions; the width mask models fixed-width unsigned truncation."
      : "Logical right shift moves bits toward lower positions and inserts zeroes on the left.";
  } else {
    const bitIndex = assertBitIndex(input.bitIndex, width);
    const bitMask = BigInt(1) << BigInt(bitIndex);
    if (operation === "set-bit") {
      result = value | bitMask;
      explanation = "OR with a one-bit mask forces the selected bit to 1.";
    } else if (operation === "clear-bit") {
      result = value & (mask ^ bitMask);
      explanation = "AND with the width-limited inverse mask forces the selected bit to 0.";
    } else if (operation === "toggle-bit") {
      result = value ^ bitMask;
      explanation = "XOR with a one-bit mask flips the selected bit.";
    } else {
      testResult = (value & bitMask) !== BigInt(0);
      explanation = "AND isolates the selected bit; a non-zero result means that bit is set.";
    }
  }

  return {
    result: Number(result),
    binary: result.toString(2).padStart(width, "0"),
    testResult,
    explanation,
  };
}

export function enumerateSubsets<T>(items: readonly T[], maximumItems = 10): Array<{ mask: number; binary: string; subset: T[] }> {
  if (!Number.isInteger(maximumItems) || maximumItems < 0 || maximumItems > 10) {
    throw new Error("maximumItems must be an integer from 0 to 10.");
  }
  if (items.length > maximumItems) {
    throw new Error("Subset enumeration is limited to " + maximumItems + " items to keep the exponential output bounded.");
  }
  const total = BigInt(1) << BigInt(items.length);
  return Array.from({ length: Number(total) }, (_, index) => {
    const mask = BigInt(index);
    const subset = items.filter((_, bit) => (mask & (BigInt(1) << BigInt(bit))) !== BigInt(0));
    return { mask: index, binary: mask.toString(2).padStart(items.length, "0"), subset };
  });
}
