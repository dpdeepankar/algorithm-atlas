export type ComplexityModel = "constant" | "linear" | "quadratic" | "triangular" | "logarithmic";
export type ComplexityAnalysis = {
  inputSize: number;
  operationCount: number;
  doubledInputSize: number;
  doubledOperationCount: number;
  growthClass: string;
  formula: string;
};

function countOperations(model: ComplexityModel, n: number): number {
  switch (model) {
    case "constant": return 1;
    case "linear": return n;
    case "quadratic": return n * n;
    case "triangular": return (n * (n + 1)) / 2;
    case "logarithmic": return Math.floor(Math.log2(n)) + 1;
  }
}

const MODEL_DETAILS: Record<ComplexityModel, { growthClass: string; formula: string }> = {
  constant: { growthClass: "Θ(1)", formula: "1" },
  linear: { growthClass: "Θ(n)", formula: "n" },
  quadratic: { growthClass: "Θ(n²)", formula: "n × n" },
  triangular: { growthClass: "Θ(n²)", formula: "n(n + 1) / 2" },
  logarithmic: { growthClass: "Θ(log n)", formula: "floor(log₂ n) + 1" },
};

export function analyzeOperationCount(model: ComplexityModel, inputSize: number): ComplexityAnalysis {
  if (!Number.isSafeInteger(inputSize) || inputSize < 1 || inputSize > 1_000_000) {
    throw new Error("Input size must be an integer between 1 and 1,000,000.");
  }
  const doubledInputSize = inputSize * 2;
  const operationCount = countOperations(model, inputSize);
  const doubledOperationCount = countOperations(model, doubledInputSize);
  if (!Number.isSafeInteger(operationCount) || !Number.isSafeInteger(doubledOperationCount)) {
    throw new Error("Operation count exceeds the safe integer range.");
  }
  return {
    inputSize,
    operationCount,
    doubledInputSize,
    doubledOperationCount,
    ...MODEL_DETAILS[model],
  };
}
