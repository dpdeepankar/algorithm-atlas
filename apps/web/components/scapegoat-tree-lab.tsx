"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { createScapegoatTreeTrace, type ScapegoatOperation, type ScapegoatTreeModel } from "../../../packages/algorithm-engine/src";

const EXAMPLE: ScapegoatOperation[] = [
  { type: "insert", key: 10 },
  { type: "insert", key: 20 },
  { type: "insert", key: 30 },
  { type: "insert", key: 40 },
  { type: "insert", key: 50 },
  { type: "insert", key: 60 },
  { type: "insert", key: 70 },
  { type: "delete", key: 20 },
  { type: "delete", key: 30 },
  { type: "delete", key: 40 },
];

type Point = { x: number; y: number };

function layoutTree(model: ScapegoatTreeModel) {
  const byId = new Map(model.nodes.map((node) => [node.id, node]));
  const positions = new Map<string, Point>();
  let cursor = 0;
  let maxDepth = 0;
  function visit(id: string | null, depth: number) {
    if (!id) return;
    const node = byId.get(id);
    if (!node) return;
    maxDepth = Math.max(maxDepth, depth);
    visit(node.leftId, depth + 1);
    positions.set(id, { x: 54 + cursor * 82, y: 48 + depth * 82 });
    cursor += 1;
    visit(node.rightId, depth + 1);
  }
  visit(model.rootId, 0);
  return { byId, positions, width: Math.max(360, cursor * 82 + 32), height: Math.max(150, (maxDepth + 1) * 82 + 24), maxDepth };
}

function ScapegoatTreeView({ model, focusedNodeIds }: { model: ScapegoatTreeModel; focusedNodeIds: string[] }) {
  const layout = layoutTree(model);
  if (model.nodes.length === 0) return <div className="tree-empty-state">The tree is empty. Add an insertion to begin.</div>;
  return (
    <div className="tree-canvas" role="group" aria-label="Scapegoat tree visualization">
      <svg className="tree-svg" viewBox={"0 0 " + layout.width + " " + layout.height} role="img" aria-label={"Scapegoat tree with " + model.size + " keys"} preserveAspectRatio="xMidYMin meet">
        {model.nodes.map((node) => {
          const parent = node.parentId ? layout.positions.get(node.parentId) : undefined;
          const child = layout.positions.get(node.id);
          if (!parent || !child) return null;
          return <line key={node.id + "-edge"} className="tree-edge" x1={parent.x} y1={parent.y} x2={child.x} y2={child.y} />;
        })}
        {model.nodes.map((node) => {
          const point = layout.positions.get(node.id);
          if (!point) return null;
          return (
            <g key={node.id} className={"tree-node" + (focusedNodeIds.includes(node.id) ? " is-focused" : "")}>
              <circle cx={point.x} cy={point.y} r="22" />
              <text x={point.x} y={point.y + 5} textAnchor="middle">{node.key}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function ScapegoatTreeLab() {
  const [operations, setOperations] = useState<ScapegoatOperation[]>(EXAMPLE);
  const [operation, setOperation] = useState<ScapegoatOperation["type"]>("insert");
  const [key, setKey] = useState("80");
  const [alpha, setAlpha] = useState("0.667");
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");
  const trace = useMemo(() => createScapegoatTreeTrace(operations, Number(alpha)), [operations, alpha]);
  const event = trace.events[step - 1];
  const model = event?.model ?? trace.initialModel;
  const height = layoutTree(model).maxDepth;
  const heightLimit = model.maxSize === 0 ? 0 : Math.floor(Math.log(model.maxSize) / Math.log(1 / model.alpha));
  const complete = step >= trace.events.length;

  function appendOperation() {
    const value = Number(key);
    if (!Number.isInteger(value) || value < -999 || value > 999) {
      setError("Enter an integer from -999 to 999.");
      return;
    }
    if (operations.length >= 40) {
      setError("A trace is limited to 40 operations. Reset before adding more.");
      return;
    }
    setOperations((current) => [...current, { type: operation, key: value }]);
    setStep(0);
    setError("");
  }

  function reset() {
    setOperations(EXAMPLE);
    setOperation("insert");
    setKey("80");
    setAlpha("0.667");
    setStep(0);
    setError("");
  }

  return (
    <div className="container lab-detail-page">
      <Link href="/labs" className="course-back-link"><ArrowLeft size={14} aria-hidden="true" /> All labs</Link>
      <header className="lab-detail-header">
        <p className="eyebrow">Interactive lab / Advanced trees</p>
        <h1>Scapegoat Tree</h1>
        <p>Trace BST insertion and deletion, identify the first ancestor that violates the alpha-weight condition, and inspect subtree or whole-tree rebuilding.</p>
      </header>
      <section className="lab-workspace">
        <div className="lab-controls">
          <label className="lab-config-control">Operation
            <select value={operation} onChange={(event) => setOperation(event.target.value as ScapegoatOperation["type"])}>
              <option value="insert">Insert</option><option value="search">Search</option><option value="delete">Delete</option>
            </select>
          </label>
          <label className="lab-config-control">Integer key
            <input className="lab-input" type="number" min="-999" max="999" step="1" value={key} onChange={(event) => setKey(event.target.value)} />
          </label>
          <label className="lab-config-control">Alpha
            <select value={alpha} onChange={(event) => { setAlpha(event.target.value); setStep(0); }}>
              <option value="0.55">0.55</option><option value="0.6">0.60</option><option value="0.667">0.667</option><option value="0.75">0.75</option>
            </select>
          </label>
          <button className="button-primary" type="button" onClick={appendOperation}>Add operation</button>
          <button className="button-secondary" type="button" onClick={reset}><RotateCcw size={14} /> Reset example</button>
        </div>
        {error ? <p className="lab-error" role="alert">{error}</p> : null}
        <div className="lab-metrics-grid">
          <div className="lab-metric"><span>Current size (n)</span><strong>{model.size}</strong></div>
          <div className="lab-metric"><span>Historical max (q)</span><strong>{model.maxSize}</strong></div>
          <div className="lab-metric"><span>Tree height</span><strong>{height}</strong></div>
          <div className="lab-metric"><span>Height limit</span><strong>{heightLimit}</strong></div>
        </div>
        <ScapegoatTreeView model={model} focusedNodeIds={event?.focusNodeIds ?? []} />
        <div className="lab-playback">
          <button className="icon-button" type="button" aria-label="Previous step" disabled={step === 0} onClick={() => setStep((value) => Math.max(0, value - 1))}><ChevronLeft size={18} /></button>
          <button className="icon-button" type="button" aria-label="Next step" disabled={complete} onClick={() => setStep((value) => Math.min(trace.events.length, value + 1))}><ChevronRight size={18} /></button>
          <span>Step {step} / {trace.events.length}</span>
          <button className="button-secondary" type="button" onClick={() => setStep(0)}>Restart playback</button>
        </div>
        <div className="lab-event-panel" aria-live="polite">
          <p className="eyebrow">{event?.type ?? "ready"}</p>
          <p>{event?.message ?? "Start playback to inspect the deterministic operation trace."}</p>
        </div>
        <div className="lab-complexity-note">
          <strong>Invariant:</strong> height is bounded by floor(log base 1/alpha of q). If n falls below alpha × q after deletion, the entire tree is rebuilt and q resets to n.
        </div>
      </section>
    </div>
  );
}
