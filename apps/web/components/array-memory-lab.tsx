"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { calculateColumnMajorAddress, calculateRowMajorAddress, evaluatePolynomial, formatPolynomial, toSparseTriplets } from "../../../packages/algorithm-engine/src";

const DEFAULT_MATRIX = "0 0 7\n0 5 0\n9 0 0";

function parseMatrix(source: string): number[][] {
  if (!source.trim()) throw new Error("Enter at least one matrix row.");
  const rows = source.trim().split(/\n+/).map((line) => line.trim().split(/[\s,]+/).filter(Boolean).map(Number));
  if (rows.length === 0 || rows.some((row) => row.length === 0 || row.some((value) => !Number.isFinite(value)))) {
    throw new Error("Enter a rectangular matrix using finite numbers.");
  }
  if (rows.length > 8 || (rows[0]?.length ?? 0) > 8 || rows.some((row) => row.length !== rows[0]?.length)) {
    throw new Error("Use a rectangular matrix with at most 8 rows and 8 columns.");
  }
  return rows;
}

export function ArrayMemoryLab() {
  const [matrixSource, setMatrixSource] = useState(DEFAULT_MATRIX);
  const [row, setRow] = useState("1");
  const [column, setColumn] = useState("2");
  const [base, setBase] = useState("1000");
  const [width, setWidth] = useState("4");
  const [coefficients, setCoefficients] = useState("5, 0, 3, 0, -2");
  const [x, setX] = useState("2");
  const result = useMemo(() => {
    try {
      const matrix = parseMatrix(matrixSource);
      const sparse = toSparseTriplets(matrix);
      const r = Number(row), c = Number(column), b = Number(base), w = Number(width);
      const rowAddress = calculateRowMajorAddress(b, w, matrix.length, matrix[0]!.length, r, c);
      const columnAddress = calculateColumnMajorAddress(b, w, matrix.length, matrix[0]!.length, r, c);
      const polynomial = coefficients.split(",").map((value) => Number(value.trim()));
      const point = Number(x);
      return { matrix, sparse, rowAddress, columnAddress, polynomial, point, polynomialValue: evaluatePolynomial(polynomial, point), polynomialText: formatPolynomial(polynomial), error: "" };
    } catch (error) {
      return { matrix: null, sparse: null, rowAddress: null, columnAddress: null, polynomial: [], point: 0, polynomialValue: null, polynomialText: "", error: error instanceof Error ? error.message : "Invalid input." };
    }
  }, [matrixSource, row, column, base, width, coefficients, x]);

  return (
    <div className="container lab-detail-page">
      <Link href="/labs" className="course-back-link"><ArrowLeft size={14} aria-hidden="true" /> All labs</Link>
      <header className="lab-detail-header">
        <p className="eyebrow">Data structures practical</p>
        <h1>Array memory and sparse representation</h1>
        <p>Change the matrix and address parameters. Compare row-major and column-major offsets, inspect sparse triplets, and evaluate an array-represented polynomial.</p>
        <div className="lab-complexity"><span><strong>Dense matrix storage</strong>O(rows × columns)</span><span><strong>Sparse triplets</strong>O(non-zero entries)</span></div>
      </header>

      <section className="lab-workspace surface-card" aria-label="Array memory explorer">
        <div className="lab-workspace-heading"><div><p className="eyebrow">Experiment 1</p><h2>Two-dimensional array layout</h2></div></div>
        <div className="practical-lab-controls">
          <label>Matrix values<textarea aria-label="Matrix values" rows={4} value={matrixSource} onChange={(event) => setMatrixSource(event.target.value)} /></label>
          <div className="practical-lab-control-grid">
            <label>Row index<input aria-label="Row index" type="number" min="0" value={row} onChange={(event) => setRow(event.target.value)} /></label>
            <label>Column index<input aria-label="Column index" type="number" min="0" value={column} onChange={(event) => setColumn(event.target.value)} /></label>
            <label>Base address<input aria-label="Base address" type="number" value={base} onChange={(event) => setBase(event.target.value)} /></label>
            <label>Element width (bytes)<input aria-label="Element width" type="number" min="1" value={width} onChange={(event) => setWidth(event.target.value)} /></label>
          </div>
        </div>
        {result.error ? <p className="lab-generation-error" role="alert">{result.error}</p> : null}
        {result.matrix ? (
          <>
            <div className="practical-matrix-grid" role="group" aria-label="Matrix cells" style={{ gridTemplateColumns: "repeat(" + result.matrix[0]!.length + ", minmax(72px, 1fr))" }}>
              {result.matrix.map((matrixRow, rowIndex) => matrixRow.map((value, columnIndex) => (
                <div className={rowIndex === Number(row) && columnIndex === Number(column) ? "is-selected" : ""} key={rowIndex + ":" + columnIndex}>
                  <strong>{value}</strong><small>[{rowIndex},{columnIndex}]</small>
                </div>
              )))}
            </div>
            <div className="practical-address-results">
              <div><span>Row-major address</span><strong>{result.rowAddress ?? "Invalid index"}</strong><code>B + (i × columns + j) × width</code></div>
              <div><span>Column-major address</span><strong>{result.columnAddress ?? "Invalid index"}</strong><code>B + (j × rows + i) × width</code></div>
            </div>
            {result.sparse ? (
              <div className="practical-sparse-result">
                <h3>Sparse triplet representation</h3>
                <p>Header: {result.sparse.rows} rows, {result.sparse.columns} columns, {result.sparse.nonZeroCount} non-zero values</p>
                <table><thead><tr><th>Row</th><th>Column</th><th>Value</th></tr></thead><tbody>
                  {result.sparse.entries.map((entry) => <tr key={entry.row + ":" + entry.column}><td>{entry.row}</td><td>{entry.column}</td><td>{entry.value}</td></tr>)}
                </tbody></table>
                <p className="muted">Triplet coordinates are zero-based. Dense storage uses {result.sparse.rows * result.sparse.columns} values; the triplet body stores {result.sparse.nonZeroCount} entries.</p>
              </div>
            ) : null}
          </>
        ) : null}
      </section>

      <section className="lab-workspace surface-card" aria-label="Polynomial representation lab">
        <div className="lab-workspace-heading"><div><p className="eyebrow">Experiment 2</p><h2>Polynomial coefficient array</h2></div></div>
        <div className="practical-lab-control-grid">
          <label>Coefficients (a₀, a₁, …)<input aria-label="Polynomial coefficients" value={coefficients} onChange={(event) => setCoefficients(event.target.value)} /></label>
          <label>Evaluate at x<input aria-label="Polynomial x value" type="number" value={x} onChange={(event) => setX(event.target.value)} /></label>
        </div>
        <p className="practical-polynomial-expression"><strong>P(x) = {result.polynomialText || "Invalid polynomial"}</strong></p>
        <p>Array representation: <code>[{result.polynomial.join(", ")}]</code></p>
        <p>Evaluation: <code>P({result.point}) = {result.polynomialValue ?? "Invalid input"}</code></p>
      </section>

      <section className="lab-workspace surface-card" aria-label="C programming practical tasks">
        <div className="lab-workspace-heading"><div><p className="eyebrow">C implementation practice</p><h2>Independent implementation tasks</h2></div></div>
        <ol className="practical-practical-tasks">
          <li>Write a C function that computes a row-major offset. Pass row count and column count explicitly.</li>
          <li>Read a rectangular matrix and output triplets containing only non-zero values.</li>
          <li>Store polynomial coefficients in ascending exponent order and evaluate using Horner&apos;s method.</li>
          <li>Test invalid indices, an all-zero matrix, a dense matrix, negative coefficients and missing powers.</li>
        </ol>
        <p className="muted">This lab visualises the model and provides implementation tasks. It does not execute learner-supplied C code in the application server.</p>
      </section>
    </div>
  );
}
