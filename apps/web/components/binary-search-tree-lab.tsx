"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from "lucide-react";
import { createBinarySearchTreeTrace, getMinimumPossibleTreeHeight, getTreeHeight } from "../../../packages/algorithm-engine/src";
import type { TreeVisualizationModel, TreeVisualizationNode } from "../../../packages/algorithm-engine/src";

const EXAMPLE_VALUES = [50, 30, 70, 20, 40, 60, 80];

type Position = { x: number; y: number };
type TreeLayout = { positions: Map<string, Position>; width: number; height: number };

function layoutTree(model: TreeVisualizationModel): TreeLayout {
  const positions = new Map<string, Position>();
  const byId = new Map(model.nodes.map((node) => [node.id, node]));
  let cursor = 0;
  let maxDepth = 0;

  function visit(id: string | null, depth: number): void {
    if (!id) return;
    const node = byId.get(id);
    if (!node) return;
    maxDepth = Math.max(maxDepth, depth);
    visit(node.leftId, depth + 1);
    positions.set(node.id, { x: 58 + cursor * 92, y: 52 + depth * 92 });
    cursor += 1;
    visit(node.rightId, depth + 1);
  }

  visit(model.rootId, 0);
  return {
    positions,
    width: Math.max(420, cursor * 92 + 24),
    height: Math.max(180, (maxDepth + 1) * 92 + 24),
  };
}

function TreeRenderer({ model, focusedNodeIds }: { model: TreeVisualizationModel; focusedNodeIds: string[] }) {
  const layout = layoutTree(model);
  const byId = new Map(model.nodes.map((node) => [node.id, node]));

  if (model.nodes.length === 0) {
    return <div className="tree-empty-state">The tree is empty. Start playback to insert the root node.</div>;
  }

  return (
    <div className="tree-canvas" role="group" aria-label="Binary search tree visualization">
      <svg
        className="tree-svg"
        viewBox={"0 0 " + layout.width + " " + layout.height}
        role="img"
        aria-label={"Binary Search Tree with " + model.nodes.length + " nodes"}
        preserveAspectRatio="xMidYMin meet"
      >
        {model.nodes.map((node: TreeVisualizationNode) => {
          const parent = node.parentId ? layout.positions.get(node.parentId) : undefined;
          const child = layout.positions.get(node.id);
          if (!parent || !child) return null;
          return <line key={node.id + "-edge"} className="tree-edge" x1={parent.x} y1={parent.y} x2={child.x} y2={child.y} />;
        })}
        {model.nodes.map((node) => {
          const position = layout.positions.get(node.id);
          if (!position) return null;
          const focused = focusedNodeIds.includes(node.id);
          return (
            <g key={node.id} className={focused ? "tree-node is-focused" : "tree-node"} data-node-id={node.id}>
              <circle cx={position.x} cy={position.y} r="23" />
              <text x={position.x} y={position.y + 5} textAnchor="middle">{node.value}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function BinarySearchTreeLab() {
  const [insertions, setInsertions] = useState(EXAMPLE_VALUES);
  const [newValue, setNewValue] = useState("55");
  const [deleteValue, setDeleteValue] = useState("30");
  const [deletions, setDeletions] = useState<number[]>([]);
  const [inputError, setInputError] = useState("");
  const [step, setStep] = useState(0);
  const [speed, setSpeed] = useState(650);
  const [playing, setPlaying] = useState(false);
  const trace = useMemo(() => createBinarySearchTreeTrace(insertions, deletions), [insertions, deletions]);
  const event = trace.events[step - 1];
  const model = event?.model ?? trace.initialModel;
  const focusedNodeIds = event?.focus.nodeIds ?? [];
  const complete = step >= trace.events.length;
  const treeHeight = getTreeHeight(model);
  const minimumHeight = getMinimumPossibleTreeHeight(model.nodes.length);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      const nextStep = Math.min(step + 1, trace.events.length);
      setStep(nextStep);
      if (nextStep >= trace.events.length) setPlaying(false);
    }, speed);
    return () => window.clearTimeout(timer);
  }, [playing, step, speed, trace.events.length]);

  function resetPlayback() {
    setPlaying(false);
    setStep(0);
  }

  function insertValue() {
    if (newValue.trim() === "" || !Number.isFinite(Number(newValue))) {
      setInputError("Enter a finite numeric value.");
      return;
    }
    if (insertions.length >= 15) {
      setInputError("The current tree lab is limited to 15 insertion attempts.");
      return;
    }
    setInsertions((current) => [...current, Number(newValue)]);
    setStep(0);
    setPlaying(false);
    setInputError("");
    setNewValue("");
  }

  function deleteExistingValue() {
    if (deleteValue.trim() === "" || !Number.isFinite(Number(deleteValue))) {
      setInputError("Enter a finite numeric value to delete.");
      return;
    }
    if (deletions.length >= 15) {
      setInputError("The current tree lab is limited to 15 deletion attempts.");
      return;
    }
    setDeletions((current) => [...current, Number(deleteValue)]);
    setStep(0);
    setPlaying(false);
    setInputError("");
    setDeleteValue("");
  }

  function resetExample() {
    setInsertions(EXAMPLE_VALUES);
    setDeletions([]);
    setNewValue("55");
    setDeleteValue("30");
    setInputError("");
    resetPlayback();
  }

  return (
    <div className="container lab-detail-page">
      <Link href="/labs" className="course-back-link"><ArrowLeft size={14} aria-hidden="true" /> All labs</Link>
      <header className="lab-detail-header">
        <p className="eyebrow">Interactive lab / Trees</p>
        <h1>Binary Search Tree</h1>
        <p>Compare how balanced-looking and sorted insertion orders produce different BST heights. Inspect the height lower bound and see why a plain BST can degrade to linear-time operations. Insertion, search, and deletion still preserve the BST ordering invariant.</p>
        <div className="lab-complexity">
          <span><strong>Balanced BST operations</strong>O(log n)</span>
          <span><strong>Plain BST worst case</strong>O(n)</span>
          <span><strong>Space</strong>O(n)</span>
        </div>
      </header>

      <section className="lab-workspace surface-card" aria-label="Binary Search Tree visualizer">
        <div className="lab-workspace-heading">
          <div><p className="eyebrow">Execution state</p><h2>{event?.type ? event.type.replaceAll("-", " ") : "Ready to run"}</h2></div>
          <span className="lab-step-count">Step {step} / {trace.events.length}</span>
        </div>

        <TreeRenderer model={model} focusedNodeIds={focusedNodeIds} />
        <p className="lab-event-message" aria-live="polite">{event?.message ?? "Start playback or step forward to build the tree from the insertion sequence."}</p>

        <div className="tree-input-controls">
          <label>Insert another value
            <input aria-label="Value to insert" type="number" step="any" value={newValue} onChange={(event) => setNewValue(event.target.value)} />
          </label>
          <button className="button-secondary" type="button" onClick={insertValue}>Insert value</button>
          <label>Delete a value
            <input aria-label="Value to delete" type="number" step="any" value={deleteValue} onChange={(event) => setDeleteValue(event.target.value)} />
          </label>
          <button className="button-secondary" type="button" onClick={deleteExistingValue}>Delete value</button>
          <button className="button-secondary" type="button" onClick={resetExample}>Reset example</button>
          <button className="button-secondary" type="button" onClick={() => { setInsertions(EXAMPLE_VALUES); setDeletions([]); setInputError(""); resetPlayback(); }}>Load balanced order</button>
          <button className="button-secondary" type="button" onClick={() => { setInsertions([10, 20, 30, 40, 50, 60, 70]); setDeletions([]); setInputError(""); resetPlayback(); }}>Load sorted order</button>
        </div>
        {inputError ? <p className="lab-generation-error" role="alert">{inputError}</p> : null}
        <p className="tree-insertion-order">Insertion order: {insertions.join(" → ")}</p>
        <p className="tree-insertion-order">Deletion order: {deletions.length ? deletions.join(" → ") : "None"}</p>

        <div className="lab-controls">
          <button className="button-primary" type="button" onClick={() => complete ? resetPlayback() : setPlaying((current) => !current)}>
            {playing ? <Pause size={15} /> : <Play size={15} />}{playing ? "Pause" : complete ? "Replay" : "Play"}
          </button>
          <button className="button-secondary" type="button" onClick={() => { setPlaying(false); setStep((current) => Math.max(0, current - 1)); }} disabled={step === 0}>
            <ChevronLeft size={15} /> Previous
          </button>
          <button className="button-secondary" type="button" onClick={() => { setPlaying(false); setStep((current) => Math.min(trace.events.length, current + 1)); }} disabled={complete}>
            Next <ChevronRight size={15} />
          </button>
          <button className="button-secondary" type="button" onClick={resetPlayback}><RotateCcw size={14} /> Reset playback</button>
          <label className="lab-speed-control">Speed
            <select aria-label="Playback speed" value={speed} onChange={(event) => setSpeed(Number(event.target.value))}>
              <option value={1200}>0.5×</option><option value={650}>1×</option><option value={300}>2×</option>
            </select>
          </label>
        </div>

        <div className="lab-progress-track" role="progressbar" aria-label="Tree construction progress" aria-valuemin={0} aria-valuemax={trace.events.length} aria-valuenow={step}>
          <span style={{ width: (trace.events.length ? (step / trace.events.length) * 100 : 0) + "%" }} />
        </div>

        <div className="lab-metrics">
          <span><strong>{model.nodes.length}</strong> nodes in tree</span>
          <span><strong>{treeHeight < 0 ? "—" : treeHeight}</strong> actual height (edges)</span>
          <span><strong>{minimumHeight < 0 ? "—" : minimumHeight}</strong> minimum possible height</span>
          <span><strong>{event?.comparisons ?? 0}</strong> comparisons</span>
          <span><strong>{event?.writes ?? 0}</strong> node insertions</span>
          {complete ? <span className="lab-result-found">Tree contains {model.nodes.length} nodes</span> : null}
        </div>
      </section>

      <section className="lab-explanation">
        <div><p className="eyebrow">What to observe</p><h2>Ordering invariant</h2></div>
        <p>Height is measured in edges: an empty tree is −1 and a leaf is 0. A binary tree with height h can contain at most 2^(h+1) − 1 nodes, so a tree with n nodes cannot be shorter than ceil(log₂(n + 1)) − 1. Compare the actual height with this lower bound. Sorted insertion creates a chain; a plain BST does not rebalance itself.</p>
      </section>
    </div>
  );
}
