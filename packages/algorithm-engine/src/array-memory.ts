export type SparseTriplet = { row: number; column: number; value: number };
export type SparseMatrix = { rows: number; columns: number; nonZeroCount: number; entries: SparseTriplet[] };

function assertDimension(value: number, name: string): void {
  if (!Number.isInteger(value) || value < 1) throw new Error(name + " must be a positive integer.");
}

function assertCoordinate(row: number, column: number, rows: number, columns: number): void {
  if (!Number.isInteger(row) || row < 0 || row >= rows) throw new Error("Row index is outside the matrix.");
  if (!Number.isInteger(column) || column < 0 || column >= columns) throw new Error("Column index is outside the matrix.");
}

export function calculateRowMajorAddress(baseAddress: number, elementWidth: number, rows: number, columns: number, row: number, column: number): number {
  assertDimension(rows, "Row count");
  assertDimension(columns, "Column count");
  if (!Number.isSafeInteger(baseAddress) || baseAddress < 0) throw new Error("Base address must be a non-negative safe integer.");
  if (!Number.isSafeInteger(elementWidth) || elementWidth < 1) throw new Error("Element width must be a positive safe integer.");
  assertCoordinate(row, column, rows, columns);
  const address = baseAddress + (row * columns + column) * elementWidth;
  if (!Number.isSafeInteger(address)) throw new Error("Calculated address exceeds the safe integer range.");
  return address;
}

export function calculateColumnMajorAddress(baseAddress: number, elementWidth: number, rows: number, columns: number, row: number, column: number): number {
  assertDimension(rows, "Row count");
  assertDimension(columns, "Column count");
  if (!Number.isSafeInteger(baseAddress)) throw new Error("Base address must be a safe integer.");
  if (!Number.isSafeInteger(elementWidth) || elementWidth < 1) throw new Error("Element width must be a positive safe integer.");
  assertCoordinate(row, column, rows, columns);
  const address = baseAddress + (column * rows + row) * elementWidth;
  if (!Number.isSafeInteger(address)) throw new Error("Calculated address exceeds the safe integer range.");
  return address;
}

export function toSparseTriplets(matrix: number[][]): SparseMatrix {
  if (matrix.length === 0 || matrix[0]?.length === 0) throw new Error("Matrix must contain at least one row and one column.");
  const columns = matrix[0]!.length;
  if (!matrix.every((row) => row.length === columns && row.every(Number.isFinite))) {
    throw new Error("Matrix must be rectangular and contain only finite numbers.");
  }
  const entries: SparseTriplet[] = [];
  matrix.forEach((row, rowIndex) => row.forEach((value, columnIndex) => {
    if (value !== 0) entries.push({ row: rowIndex, column: columnIndex, value });
  }));
  return { rows: matrix.length, columns, nonZeroCount: entries.length, entries };
}

export function evaluatePolynomial(coefficients: number[], x: number): number {
  if (coefficients.length === 0 || !coefficients.every(Number.isFinite) || !Number.isFinite(x)) {
    throw new Error("Polynomial coefficients and x must be finite, and at least one coefficient is required.");
  }
  return coefficients.reduceRight((value, coefficient) => value * x + coefficient, 0);
}

export function formatPolynomial(coefficients: number[]): string {
  if (coefficients.length === 0 || !coefficients.every(Number.isFinite)) throw new Error("Polynomial coefficients must be finite and non-empty.");
  const terms: string[] = [];
  coefficients.forEach((coefficient, exponent) => {
    if (coefficient === 0) return;
    const magnitude = Math.abs(coefficient);
    const variable = exponent === 0 ? "" : exponent === 1 ? "x" : "x^" + exponent;
    const term = variable ? (magnitude === 1 ? variable : String(magnitude) + variable) : String(magnitude);
    terms.push((terms.length === 0 ? (coefficient < 0 ? "-" : "") : coefficient < 0 ? " - " : " + ") + term);
  });
  return terms.length ? terms.join("") : "0";
}
