"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { createBinaryTrieTrace, type BinaryTrieOperation, type BinaryTrieModel } from "../../../packages/algorithm-engine/src";

const EXAMPLE: BinaryTrieOperation[] = [
  { type: "insert", value: 13 },
  { type: "insert", value: 14 },
  { type: "insert", value: 45 },
  { type: "insert", value: 141 },
  { type: "search", value: 13 },
  { type: "search", value: 12 },
  { type: "delete", value: 14 },
];

function BinaryTrieView({ model, focusedNodeIds }: { model: BinaryTrieModel; focusedNodeIds: string[] }) {
  const width = 1024;
  const levelHeight = 62;
  const positions = new Map<string, { x: number; y: number }>();
  for (const node of model.nodes) {
    const prefixValue = node.prefix.length ? Number.parseInt(node.prefix, 2) : 0;
    const slots = 2 ** node.depth;
    positions.set(node.id, { x: ((prefixValue + 0.5) / slots) * width, y: 38 + node.depth * levelHeight });
  }
  const height = 38 + model.width * levelHeight + 34;
  const byId = new Map(model.nodes.map((node) => [node.id, node]));
  return (
    <div className="binary-trie-canvas" role="group" aria-label="Fixed-width binary trie visualization">
      <svg className="tree-svg" viewBox={"0 0 " + width + " " + height} role="img" aria-label={"Binary trie with " + model.size + " stored keys"} preserveAspectRatio="xMidYMin meet">
        {model.nodes.map((node) => {
          const parent = node.parentId ? positions.get(node.parentId) : undefined;
          const child = positions.get(node.id);
          if (!parent || !child) return null;
          return <line key={node.id + "-edge"} className="tree-edge" x1={parent.x} y1={parent.y} x2={child.x} y2={child.y} />;
        })}
        {model.nodes.map((node) => {
          const point = positions.get(node.id);
          if (!point) return null;
          const focused = focusedNodeIds.includes(node.id);
          return (
            <g key={node.id} className={"binary-trie-node" + (node.terminal ? " is-terminal" : "") + (focused ? " is-focused" : "")}>
              <circle cx={point.x} cy={point.y} r={node.depth === 0 ? 17 : 13} />
              <text x={point.x} y={point.y + 4} textAnchor="middle">{node.bit ?? "∅"}</text>
            </g>
          );
        })}
      </svg>
      <div className="binary-trie-levels"><span>Root</span>{Array.from({ length: model.width }, (_, index) => <span key={index}>Bit {index + 1}</span>)}</div>
      <p className="binary-trie-legend">Filled terminal nodes represent stored integers. Non-terminal nodes may still be shared prefixes.</p>
    </div>
  );
}

export function BinaryTrieLab() {
  const [operations, setOperations] = useState<BinaryTrieOperation[]>(EXAMPLE);
  const [operation, setOperation] = useState<BinaryTrieOperation["type"]>("insert");
  const [value, setValue] = useState("27");
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");
  const width = 8;
  const trace = useMemo(() => createBinaryTrieTrace(operations, width), [operations]);
  const event = trace.events[step - 1];
  const model = event?.model ?? trace.initialModel;
  const complete = step >= trace.events.length;

  function appendOperation() {
    const number = Number(value);
    if (!Number.isInteger(number) || number < 0 || number > 255) {
      setError("For an 8-bit trie, enter an integer from 0 to 255.");
      return;
    }
    if (operations.length >= 40) {
      setError("A trace is limited to 40 operations. Reset before adding more.");
      return;
    }
    setOperations((current) => [...current, { type: operation, value: number }]);
    setStep(0);
    setError("");
  }

  function reset() {
    setOperations(EXAMPLE);
    setOperation("insert");
    setValue("27");
    setStep(0);
    setError("");
  }

  return (
    <div className="container lab-detail-page">
      <Link href="/labs" className="course-back-link"><ArrowLeft size={14} aria-hidden="true" /> All labs</Link>
      <header className="lab-detail-header">
        <p className="eyebrow">Interactive lab / Advanced data structures</p>
        <h1>Binary Trie</h1>
        <p>Trace fixed-width integer keys one bit at a time. Leading zeroes matter, terminal markers distinguish stored keys from shared prefixes, and deletion prunes only unused branches.</p>
      </header>
      <section className="lab-workspace">
        <div className="lab-controls">
          <label className="lab-config-control">Operation
            <select value={operation} onChange={(event) => setOperation(event.target.value as BinaryTrieOperation["type"])}>
              <option value="insert">Insert</option><option value="search">Search</option><option value="delete">Delete</option>
            </select>
          </label>
          <label className="lab-config-control">Unsigned key (8-bit)
            <input className="lab-input" type="number" min="0" max="255" step="1" value={value} onChange={(event) => setValue(event.target.value)} />
          </label>
          <button className="button-primary" type="button" onClick={appendOperation}>Add operation</button>
          <button className="button-secondary" type="button" onClick={reset}><RotateCcw size={14} /> Reset example</button>
        </div>
        {error ? <p className="lab-error" role="alert">{error}</p> : null}
        <div className="binary-trie-summary">
          <span>Stored keys <strong>{model.size}</strong></span>
          <span>Width <strong>{model.width} bits</strong></span>
          <span>Current key <strong>{model.currentValue === null ? "—" : model.currentValue}</strong></span>
          <span>Binary <strong>{model.currentBits || "—"}</strong></span>
        </div>
        <BinaryTrieView model={model} focusedNodeIds={event?.focusNodeIds ?? []} />
        <div className="lab-playback">
          <button className="icon-button" type="button" aria-label="Previous step" disabled={step === 0} onClick={() => setStep((current) => Math.max(0, current - 1))}><ChevronLeft size={18} /></button>
          <button className="icon-button" type="button" aria-label="Next step" disabled={complete} onClick={() => setStep((current) => Math.min(trace.events.length, current + 1))}><ChevronRight size={18} /></button>
          <span>Step {step} / {trace.events.length}</span>
          <button className="button-secondary" type="button" onClick={() => setStep(0)}>Restart playback</button>
        </div>
        <div className="lab-event-panel" aria-live="polite">
          <p className="eyebrow">{event?.type ?? "ready"}</p>
          <p>{event?.message ?? "Start playback to inspect the bit-by-bit trace."}</p>
        </div>
        <div className="lab-complexity-note"><strong>Complexity:</strong> insert, exact search and delete take O(W) time for a fixed key width W. The uncompressed structure can use O(nW) nodes in the worst case.</div>
      </section>
    </div>
  );
}
