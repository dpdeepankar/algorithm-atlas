"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, RotateCcw } from "lucide-react";
import {
  applyBitwiseOperation, countSetBits, enumerateSubsets, formatUnsignedBits,
  type BitWidth, type BitwiseOperation,
} from "../../../packages/algorithm-engine/src";

const DEFAULT_ITEMS = ["A", "B", "C"];

export function BitManipulationLab() {
  const [width, setWidth] = useState<BitWidth>(8);
  const [value, setValue] = useState("13");
  const [operand, setOperand] = useState("10");
  const [operation, setOperation] = useState<BitwiseOperation>("and");
  const [bitIndex, setBitIndex] = useState("2");
  const [shift, setShift] = useState("1");
  const [error, setError] = useState("");
  const numericValue = Number(value);
  const numericOperand = Number(operand);
  const result = useMemo(() => {
    try {
      if (value.trim() === "" || !Number.isSafeInteger(numericValue)) return null;
      return applyBitwiseOperation({
        value: numericValue, width, operation, operand: numericOperand,
        bitIndex: Number(bitIndex), shift: Number(shift),
      });
    } catch {
      return null;
    }
  }, [value, operand, width, operation, bitIndex, shift, numericValue, numericOperand]);
  const valueBits = result ? formatUnsignedBits(numericValue, width) : "";
  const operandBits = Number.isSafeInteger(numericOperand) && numericOperand >= 0 && numericOperand < 2 ** width
    ? formatUnsignedBits(numericOperand, width) : "";
  const subsets = enumerateSubsets(DEFAULT_ITEMS);

  function reset() {
    setWidth(8); setValue("13"); setOperand("10"); setOperation("and");
    setBitIndex("2"); setShift("1"); setError("");
  }

  return (
    <div className="container lab-detail-page">
      <Link href="/labs" className="course-back-link"><ArrowLeft size={14} aria-hidden="true" /> All labs</Link>
      <header className="lab-detail-header">
        <p className="eyebrow">Interactive lab / Algorithm design</p>
        <h1>Bit Manipulation</h1>
        <p>Experiment with fixed-width unsigned values, masks, shifts, population count, and subset enumeration. Results use BigInt internally so JavaScript Number bitwise coercion does not silently corrupt the model.</p>
      </header>
      <section className="lab-workspace">
        <div className="lab-controls">
          <label className="lab-config-control">Word width
            <select value={width} onChange={(event) => { setWidth(Number(event.target.value) as BitWidth); setError(""); }}>
              <option value={8}>8 bits</option><option value={16}>16 bits</option><option value={32}>32 bits</option>
            </select>
          </label>
          <label className="lab-config-control">Unsigned value
            <input className="lab-input" type="number" min="0" max={2 ** width - 1} step="1" value={value} onChange={(event) => { setValue(event.target.value); setError(""); }} />
          </label>
          <label className="lab-config-control">Operation
            <select value={operation} onChange={(event) => { setOperation(event.target.value as BitwiseOperation); setError(""); }}>
              <option value="and">AND</option><option value="or">OR</option><option value="xor">XOR</option><option value="not">NOT</option>
              <option value="left-shift">Left shift</option><option value="logical-right-shift">Logical right shift</option>
              <option value="set-bit">Set bit</option><option value="clear-bit">Clear bit</option><option value="toggle-bit">Toggle bit</option><option value="test-bit">Test bit</option>
            </select>
          </label>
          {["and", "or", "xor"].includes(operation) ? (
            <label className="lab-config-control">Second operand
              <input className="lab-input" type="number" min="0" max={2 ** width - 1} step="1" value={operand} onChange={(event) => { setOperand(event.target.value); setError(""); }} />
            </label>
          ) : null}
          {["set-bit", "clear-bit", "toggle-bit", "test-bit"].includes(operation) ? (
            <label className="lab-config-control">Bit position (LSB = 0)
              <input className="lab-input" type="number" min="0" max={width - 1} step="1" value={bitIndex} onChange={(event) => { setBitIndex(event.target.value); setError(""); }} />
            </label>
          ) : null}
          {["left-shift", "logical-right-shift"].includes(operation) ? (
            <label className="lab-config-control">Shift amount
              <input className="lab-input" type="number" min="0" max={width} step="1" value={shift} onChange={(event) => { setShift(event.target.value); setError(""); }} />
            </label>
          ) : null}
          <button className="button-primary" type="button" onClick={() => setError(result ? "" : "Check the value, operand, bit position, and shift amount against the selected width.")}>Evaluate operation</button>
          <button className="button-secondary" type="button" onClick={reset}><RotateCcw size={14} /> Reset</button>
        </div>

        {error ? <p className="lab-error" role="alert">{error}</p> : null}
        <div className="binary-trie-summary">
          <span>Width <strong>{width} bits</strong></span>
          <span>Input decimal <strong>{valueBits ? numericValue : "Invalid"}</strong></span>
          <span>Input binary <strong>{valueBits || "—"}</strong></span>
          <span>Set bits <strong>{valueBits ? countSetBits(numericValue, width) : "—"}</strong></span>
        </div>
        <div className="lab-event-panel" aria-live="polite">
          <p className="eyebrow">Result</p>
          {result ? <>
            <p><strong>{result.result}</strong> decimal / <strong>{result.binary}</strong> binary</p>
            {result.testResult === null ? null : <p>Selected bit is <strong>{result.testResult ? "SET (1)" : "CLEAR (0)"}</strong>.</p>}
            <p>{result.explanation}</p>
            {operandBits && ["and", "or", "xor"].includes(operation) ? <p>Operand: <strong>{operandBits}</strong></p> : null}
          </> : <p>Enter a valid value and operation parameters to see the result.</p>}
        </div>
        <div className="lab-event-panel">
          <p className="eyebrow">Bit positions</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(38px, 1fr))", gap: 6 }}>
            {valueBits.split("").map((bit, index) => {
              const position = width - index - 1;
              return <div key={position} style={{ textAlign: "center", border: "1px solid var(--border)", borderRadius: 8, padding: "8px 2px" }}>
                <strong>{bit}</strong><div style={{ fontSize: 12, color: "var(--muted)" }}>bit {position}</div>
              </div>;
            })}
          </div>
          <p>Bit 0 is the least-significant bit on the right. A mask for bit i is 1 shifted left by i positions.</p>
        </div>
        <div className="lab-event-panel">
          <p className="eyebrow">Subset enumeration</p>
          <p>Three elements produce 2^3=8 distinct subsets. Each mask is a unique membership vector.</p>
          <div style={{ overflowX: "auto" }}>
            <table><thead><tr><th>Mask</th><th>Decimal</th><th>Selected elements</th></tr></thead>
              <tbody>{subsets.map((entry) => <tr key={entry.mask}><td><code>{entry.binary}</code></td><td>{entry.mask}</td><td>{entry.subset.length ? entry.subset.join(", ") : "∅"}</td></tr>)}</tbody>
            </table>
          </div>
        </div>
        <div className="lab-complexity-note"><strong>Complexity:</strong> fixed-width bitwise operations are O(1) on the word-RAM model. Counting set bits with Kernighan's method takes O(k), where k is the number of set bits. Enumerating subsets takes O(2^n) outputs.</div>
      </section>
    </div>
  );
}
