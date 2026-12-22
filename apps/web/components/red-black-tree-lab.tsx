"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { createRedBlackTreeTrace } from "../../../packages/algorithm-engine/src";
import type { TreeVisualizationModel, TreeVisualizationNode } from "../../../packages/algorithm-engine/src";

const EXAMPLES = {
  "red-uncle": [10, 5, 15, 1],
  "left-line": [10, 5, 1],
  "right-line": [10, 15, 20],
  "left-triangle": [10, 5, 7],
  "right-triangle": [10, 15, 13],
} as const;

type Point = { x: number; y: number };

function getTreeLayout(model: TreeVisualizationModel) {
  const positions = new Map<string, Point>();
  const byId = new Map(model.nodes.map((node) => [node.id, node]));
  let cursor = 0;
  let depth = 0;

  function visit(id: string | null, level: number) {
    if (!id) return;
    const node = byId.get(id);
    if (!node) return;
    depth = Math.max(depth, level);
    visit(node.leftId, level + 1);
    positions.set(node.id, { x: 54 + cursor * 104, y: 48 + level * 104 });
    cursor += 1;
    visit(node.rightId, level + 1);
  }

  visit(model.rootId, 0);
  return { positions, width: Math.max(300, cursor * 104 + 20), height: Math.max(160, (depth + 1) * 104 + 16) };
}

function RedBlackTreeView({ model, focusedNodeIds }: { model: TreeVisualizationModel; focusedNodeIds: string[] }) {
  const layout = getTreeLayout(model);
  if (!model.nodes.length) return <div className="tree-empty-state">The red-black tree is empty. Step forward to insert the root.</div>;

  return (
    <div className="tree-canvas" role="group" aria-label="Red-black tree visualization">
      <svg className="tree-svg" viewBox={"0 0 " + layout.width + " " + layout.height} role="img"
        aria-label={"Red-black tree with " + model.nodes.length + " nodes"} preserveAspectRatio="xMidYMin meet">
        {model.nodes.map((node) => {
          const parent = node.parentId ? layout.positions.get(node.parentId) : undefined;
          const child = layout.positions.get(node.id);
          if (!parent || !child) return null;
          return <line key={node.id + "-edge"} className="tree-edge" x1={parent.x} y1={parent.y} x2={child.x} y2={child.y} />;
        })}
        {model.nodes.map((node: TreeVisualizationNode) => {
          const point = layout.positions.get(node.id);
          if (!point) return null;
          const focused = focusedNodeIds.includes(node.id);
          const nodeColor = node.color ?? "black";
          return (
            <g key={node.id} className={"tree-node red-black-node is-" + nodeColor + (focused ? " is-focused" : "")}>
              <circle cx={point.x} cy={point.y} r="23" />
              <text x={point.x} y={point.y + 5} textAnchor="middle">{node.value}</text>
              <text className="tree-node-meta" x={point.x} y={point.y + 42} textAnchor="middle">{nodeColor.toUpperCase()}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function RedBlackTreeLab() {
  const [insertions, setInsertions] = useState<number[]>([10, 5, 15, 1]);
  const [step, setStep] = useState(0);
  const [newValue, setNewValue] = useState("7");
  const [inputError, setInputError] = useState("");
  const trace = useMemo(() => createRedBlackTreeTrace(insertions), [insertions]);
  const model = step === 0 ? trace.initialModel : trace.events[Math.min(step, trace.events.length) - 1]?.model ?? trace.finalModel;
  const event = step > 0 ? trace.events[step - 1] : undefined;
  const complete = step >= trace.events.length;
  const focusedNodeIds = event?.focus.nodeIds ?? [];
  const rootColor = model.nodes.find((node) => node.id === model.rootId)?.color ?? "—";

  function loadExample(name: keyof typeof EXAMPLES) {
    setInsertions([...EXAMPLES[name]]);
    setStep(0);
    setInputError("");
  }

  function appendValue() {
    if (newValue.trim() === "" || !Number.isFinite(Number(newValue))) {
      setInputError("Enter a finite numeric value.");
      return;
    }
    if (insertions.length >= 15) {
      setInputError("The red-black trace is limited to 15 insertion attempts.");
      return;
    }
    setInsertions((current) => [...current, Number(newValue)]);
    setStep(0);
    setInputError("");
    setNewValue("");
  }

  function reset() {
    setInsertions([10, 5, 15, 1]);
    setStep(0);
    setNewValue("7");
    setInputError("");
  }

  return (
    <div className="container lab-detail-page">
      <Link href="/labs" className="course-back-link"><ArrowLeft size={14} aria-hidden="true" /> All labs</Link>
      <header className="lab-detail-header">
        <p className="eyebrow">Interactive lab / Trees</p>
        <h1>Red-Black Tree</h1>
        <p>Trace red-black insertion repair. Inspect red-uncle recolouring, triangle conversion, line rotations, and the black-root rule while preserving BST order.</p>
        <div className="lab-complexity">
          <span><strong>Search</strong>O(log n)</span>
          <span><strong>Insert</strong>O(log n)</span>
          <span><strong>Rotations per insert</strong>At most 2</span>
        </div>
      </header>

      <section className="lab-workspace surface-card" aria-label="Red-black tree visualizer">
        <div className="lab-workspace-heading">
          <div><p className="eyebrow">Execution state</p><h2>{event?.type ? event.type.replaceAll("-", " ") : "Ready to run"}</h2></div>
          <span className="lab-step-count">Step {step} / {trace.events.length}</span>
        </div>
        <RedBlackTreeView model={model} focusedNodeIds={focusedNodeIds} />
        <p className="lab-event-message" aria-live="polite">{event?.message ?? "Choose an insertion case or step forward to inspect red-black repair."}</p>

        <div className="tree-input-controls">
          <label>Insert another value
            <input aria-label="Red-black value to insert" type="number" step="any" value={newValue} onChange={(event) => setNewValue(event.target.value)} />
          </label>
          <button className="button-secondary" type="button" onClick={appendValue}>Insert value</button>
          <button className="button-secondary" type="button" onClick={() => loadExample("red-uncle")}>Load red-uncle case</button>
          <button className="button-secondary" type="button" onClick={() => loadExample("left-line")}>Load left-line case</button>
          <button className="button-secondary" type="button" onClick={() => loadExample("right-line")}>Load right-line case</button>
          <button className="button-secondary" type="button" onClick={() => loadExample("left-triangle")}>Load left-triangle case</button>
          <button className="button-secondary" type="button" onClick={() => loadExample("right-triangle")}>Load right-triangle case</button>
          <button className="button-secondary" type="button" onClick={reset}>Reset example</button>
        </div>
        {inputError ? <p className="lab-generation-error" role="alert">{inputError}</p> : null}
        <p className="tree-insertion-order">Insertion order: {insertions.join(" → ")}</p>

        <div className="lab-controls">
          <button className="button-secondary" type="button" onClick={() => setStep((current) => Math.max(0, current - 1))} disabled={step === 0}>
            <ChevronLeft size={15} /> Previous
          </button>
          <button className="button-primary" type="button" onClick={() => setStep((current) => Math.min(trace.events.length, current + 1))} disabled={complete}>
            Next <ChevronRight size={15} />
          </button>
          <button className="button-secondary" type="button" onClick={() => setStep(0)}><RotateCcw size={14} /> Replay</button>
        </div>

        <div className="lab-progress-track" role="progressbar" aria-label="Red-black insertion progress" aria-valuemin={0} aria-valuemax={trace.events.length} aria-valuenow={step}>
          <span style={{ width: (trace.events.length ? (step / trace.events.length) * 100 : 0) + "%" }} />
        </div>
        <div className="lab-metrics">
          <span><strong>{model.nodes.length}</strong> nodes in tree</span>
          <span><strong>{model.nodes.filter((node) => node.color === "black").length}</strong> black nodes</span>
          <span><strong>{model.nodes.filter((node) => node.color === "red").length}</strong> red nodes</span>
          <span><strong>{rootColor.toUpperCase()}</strong> root colour</span>
          <span><strong>{event?.comparisons ?? 0}</strong> comparisons</span>
          <span><strong>{event?.writes ?? 0}</strong> pointer/colour writes</span>
          {complete ? <span className="lab-result-found">Red-black insertion complete · {model.nodes.length} nodes</span> : null}
        </div>
      </section>

      <section className="lab-explanation">
        <div><p className="eyebrow">What to observe</p><h2>Colour invariants</h2></div>
        <p>Every missing child is a conceptual black NIL leaf. The root is black, red nodes have black children, and every path from a node to a descendant NIL leaf has equal black-height. Recolouring may propagate upward; rotations repair the local shape while preserving inorder order.</p>
      </section>
    </div>
  );
}
