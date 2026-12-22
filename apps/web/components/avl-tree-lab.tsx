"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { createAVLTreeTrace, getTreeHeight } from "../../../packages/algorithm-engine/src";
import type { TreeVisualizationModel, TreeVisualizationNode } from "../../../packages/algorithm-engine/src";

const EXAMPLES = {
  LL: [30, 20, 10],
  RR: [10, 20, 30],
  LR: [30, 10, 20],
  RL: [10, 30, 20],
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

  function height(id: string | null): number {
    if (!id) return -1;
    const node = byId.get(id);
    if (!node) return -1;
    return 1 + Math.max(height(node.leftId), height(node.rightId));
  }

  visit(model.rootId, 0);
  const balanceFactors = new Map<string, number>();
  for (const node of model.nodes) balanceFactors.set(node.id, height(node.leftId) - height(node.rightId));
  return { positions, balanceFactors, width: Math.max(300, cursor * 104 + 20), height: Math.max(160, (depth + 1) * 104 + 16) };
}

function AVLTreeView({ model, focusedNodeIds }: { model: TreeVisualizationModel; focusedNodeIds: string[] }) {
  const layout = getTreeLayout(model);
  const byId = new Map(model.nodes.map((node) => [node.id, node]));
  if (!model.nodes.length) return <div className="tree-empty-state">The AVL tree is empty. Step forward to insert the root.</div>;

  return (
    <div className="tree-canvas" role="group" aria-label="AVL tree visualization">
      <svg className="tree-svg" viewBox={"0 0 " + layout.width + " " + layout.height} role="img"
        aria-label={"AVL tree with " + model.nodes.length + " nodes"} preserveAspectRatio="xMidYMin meet">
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
          return (
            <g key={node.id} className={focused ? "tree-node tree-node-focused" : "tree-node"}>
              <circle cx={point.x} cy={point.y} r="23" />
              <text x={point.x} y={point.y + 5} textAnchor="middle">{node.value}</text>
              <text className="tree-node-meta" x={point.x} y={point.y + 42} textAnchor="middle">BF {layout.balanceFactors.get(node.id)}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function AVLTreeLab() {
  const [insertions, setInsertions] = useState<number[]>([30, 20, 10]);
  const [step, setStep] = useState(0);
  const [newValue, setNewValue] = useState("25");
  const [inputError, setInputError] = useState("");
  const trace = useMemo(() => createAVLTreeTrace(insertions), [insertions]);
  const model = step === 0 ? trace.initialModel : trace.events[Math.min(step, trace.events.length) - 1]?.model ?? trace.finalModel;
  const event = step > 0 ? trace.events[step - 1] : undefined;
  const complete = step >= trace.events.length;
  const height = getTreeHeight(model);
  const focusedNodeIds = event?.focus.nodeIds ?? [];

  function loadExample(caseName: keyof typeof EXAMPLES) {
    setInsertions([...EXAMPLES[caseName]]);
    setStep(0);
    setInputError("");
  }

  function appendValue() {
    if (newValue.trim() === "" || !Number.isFinite(Number(newValue))) {
      setInputError("Enter a finite numeric value.");
      return;
    }
    if (insertions.length >= 15) {
      setInputError("The AVL trace is limited to 15 insertion attempts.");
      return;
    }
    setInsertions((current) => [...current, Number(newValue)]);
    setStep(0);
    setInputError("");
    setNewValue("");
  }

  function reset() {
    setInsertions([30, 20, 10]);
    setStep(0);
    setNewValue("25");
    setInputError("");
  }

  return (
    <div className="container lab-detail-page">
      <Link href="/labs" className="course-back-link"><ArrowLeft size={14} aria-hidden="true" /> All labs</Link>
      <header className="lab-detail-header">
        <p className="eyebrow">Interactive lab / Trees</p>
        <h1>AVL Tree</h1>
        <p>Insert keys into a self-balancing binary search tree. Inspect balance factors, identify LL, RR, LR, and RL cases, and step through the rotations that restore the AVL invariant.</p>
        <div className="lab-complexity">
          <span><strong>Search</strong>O(log n)</span>
          <span><strong>Insert</strong>O(log n)</span>
          <span><strong>Space</strong>O(n)</span>
        </div>
      </header>

      <section className="lab-workspace surface-card" aria-label="AVL tree visualizer">
        <div className="lab-workspace-heading">
          <div><p className="eyebrow">Execution state</p><h2>{event?.type ? event.type.replaceAll("-", " ") : "Ready to run"}</h2></div>
          <span className="lab-step-count">Step {step} / {trace.events.length}</span>
        </div>
        <AVLTreeView model={model} focusedNodeIds={focusedNodeIds} />
        <p className="lab-event-message" aria-live="polite">{event?.message ?? "Choose a rotation case or step forward to observe AVL insertion."}</p>

        <div className="tree-input-controls">
          <label>Insert another value
            <input aria-label="AVL value to insert" type="number" step="any" value={newValue} onChange={(event) => setNewValue(event.target.value)} />
          </label>
          <button className="button-secondary" type="button" onClick={appendValue}>Insert value</button>
          <button className="button-secondary" type="button" onClick={() => loadExample("LL")}>Load LL case</button>
          <button className="button-secondary" type="button" onClick={() => loadExample("RR")}>Load RR case</button>
          <button className="button-secondary" type="button" onClick={() => loadExample("LR")}>Load LR case</button>
          <button className="button-secondary" type="button" onClick={() => loadExample("RL")}>Load RL case</button>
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

        <div className="lab-progress-track" role="progressbar" aria-label="AVL insertion progress" aria-valuemin={0} aria-valuemax={trace.events.length} aria-valuenow={step}>
          <span style={{ width: (trace.events.length ? (step / trace.events.length) * 100 : 0) + "%" }} />
        </div>
        <div className="lab-metrics">
          <span><strong>{model.nodes.length}</strong> nodes in tree</span>
          <span><strong>{height < 0 ? "—" : height}</strong> actual height (edges)</span>
          <span><strong>{event?.comparisons ?? 0}</strong> comparisons</span>
          <span><strong>{event?.writes ?? 0}</strong> pointer writes</span>
          {complete ? <span className="lab-result-found">AVL insertion complete · {model.nodes.length} nodes</span> : null}
        </div>
      </section>

      <section className="lab-explanation">
        <div><p className="eyebrow">What to observe</p><h2>Balance invariant</h2></div>
        <p>For every node, balance factor = height(left subtree) − height(right subtree). An AVL tree requires every balance factor to remain in −1, 0, or +1. A rotation changes local pointers while preserving inorder key order. The four insertion cases are LL (right rotation), RR (left rotation), LR (left then right), and RL (right then left).</p>
      </section>
    </div>
  );
}
