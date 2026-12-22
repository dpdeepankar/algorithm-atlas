"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { createTrieTrace, type TrieOperation } from "../../../packages/algorithm-engine/src";
import type { TrieVisualizationModel, TrieVisualizationNode } from "../../../packages/algorithm-engine/src";

const EXAMPLE: TrieOperation[] = [
  { type: "insert", word: "car" },
  { type: "insert", word: "cat" },
  { type: "insert", word: "care" },
  { type: "insert", word: "dog" },
  { type: "search", word: "car" },
  { type: "search", word: "ca" },
  { type: "search", word: "can" },
  { type: "prefix", word: "ca" },
  { type: "delete", word: "car" },
];

type Point = { x: number; y: number };

function getTrieLayout(model: TrieVisualizationModel) {
  const positions = new Map<string, Point>();
  const byId = new Map(model.nodes.map((node) => [node.id, node]));
  let cursor = 0;
  let depth = 0;

  function visit(id: string, level: number) {
    const node = byId.get(id);
    if (!node) return;
    depth = Math.max(depth, level);
    const children = [...node.children].sort((a, b) => (byId.get(a)?.character ?? "").localeCompare(byId.get(b)?.character ?? ""));
    if (children.length === 0) {
      positions.set(id, { x: 54 + cursor * 92, y: 48 + level * 100 });
      cursor += 1;
      return;
    }
    for (const childId of children) visit(childId, level + 1);
    const childPoints = children.map((childId) => positions.get(childId)).filter((point): point is Point => Boolean(point));
    const x = childPoints.length ? (childPoints[0]!.x + childPoints[childPoints.length - 1]!.x) / 2 : 54 + cursor * 92;
    positions.set(id, { x, y: 48 + level * 100 });
  }

  visit(model.rootId, 0);
  return { positions, width: Math.max(300, cursor * 92 + 108), height: Math.max(150, (depth + 1) * 100 + 36) };
}

function countWords(model: TrieVisualizationModel, nodeId = model.rootId): number {
  const node = model.nodes.find((item) => item.id === nodeId);
  if (!node) return 0;
  const byId = new Map(model.nodes.map((item) => [item.id, item]));
  return (node.terminal ? 1 : 0) + node.children.reduce((total, childId) => {
    const child = byId.get(childId);
    return total + (child ? countWords(model, child.id) : 0);
  }, 0);
}

function TrieView({ model, focusedNodeIds }: { model: TrieVisualizationModel; focusedNodeIds: string[] }) {
  const layout = getTrieLayout(model);
  const byId = new Map(model.nodes.map((node) => [node.id, node]));
  return (
    <div className="tree-canvas trie-canvas" role="group" aria-label="Trie visualization">
      <svg className="tree-svg" viewBox={"0 0 " + layout.width + " " + layout.height} role="img"
        aria-label={"Trie with " + model.nodes.length + " nodes"} preserveAspectRatio="xMidYMin meet">
        {model.nodes.map((node) => {
          const parent = node.parentId ? layout.positions.get(node.parentId) : undefined;
          const child = layout.positions.get(node.id);
          if (!parent || !child) return null;
          return <line key={node.id + "-edge"} className="tree-edge trie-edge" x1={parent.x} y1={parent.y} x2={child.x} y2={child.y} />;
        })}
        {model.nodes.map((node: TrieVisualizationNode) => {
          const point = layout.positions.get(node.id);
          if (!point) return null;
          const focused = focusedNodeIds.includes(node.id);
          const isRoot = node.id === model.rootId;
          return (
            <g key={node.id} className={"tree-node trie-node" + (node.terminal ? " is-terminal" : "") + (focused ? " is-focused" : "")}>
              <circle cx={point.x} cy={point.y} r={isRoot ? 25 : 22} />
              <text x={point.x} y={point.y + 5} textAnchor="middle">{isRoot ? "∅" : node.character}</text>
              {node.terminal ? <text className="trie-terminal-mark" x={point.x} y={point.y + 39} textAnchor="middle">END</text> : null}
            </g>
          );
        })}
      </svg>
      <div className="trie-legend"><span><i className="trie-legend-node" /> Prefix node</span><span><i className="trie-legend-node is-terminal" /> Stored word ends here</span></div>
    </div>
  );
}

export function TrieLab() {
  const [operations, setOperations] = useState<TrieOperation[]>(EXAMPLE);
  const [step, setStep] = useState(0);
  const [word, setWord] = useState("car");
  const [operation, setOperation] = useState<TrieOperation["type"]>("insert");
  const [inputError, setInputError] = useState("");
  const trace = useMemo(() => createTrieTrace(operations), [operations]);
  const model = step === 0 ? trace.initialModel : trace.events[Math.min(step, trace.events.length) - 1]?.model ?? trace.finalModel;
  const event = step > 0 ? trace.events[step - 1] : undefined;
  const complete = step >= trace.events.length;
  const focusedNodeIds = event?.focus.nodeIds ?? [];

  function appendOperation() {
    const normalized = word.trim().toLowerCase();
    if (!/^[a-z]{1,24}$/.test(normalized)) {
      setInputError("Enter 1–24 letters using a-z only.");
      return;
    }
    if (operations.length >= 40) {
      setInputError("A trace is limited to 40 operations. Reset before adding more.");
      return;
    }
    setOperations((current) => [...current, { type: operation, word: normalized }]);
    setStep(0);
    setInputError("");
  }

  function reset() {
    setOperations(EXAMPLE);
    setStep(0);
    setWord("car");
    setOperation("insert");
    setInputError("");
  }

  return (
    <div className="container lab-detail-page">
      <Link href="/labs" className="course-back-link"><ArrowLeft size={14} aria-hidden="true" /> All labs</Link>
      <header className="lab-detail-header">
        <p className="eyebrow">Interactive lab / Trees and prefix structures</p>
        <h1>Trie &amp; Prefix Search</h1>
        <p>Trace how words share prefixes, how terminal markers distinguish complete words from prefixes, and why search cost depends on word length rather than the number of stored words.</p>
        <div className="lab-complexity">
          <span><strong>Insert</strong>O(L)</span><span><strong>Exact search</strong>O(L)</span><span><strong>Prefix search</strong>O(P)</span><span><strong>Delete</strong>O(L)</span>
        </div>
      </header>

      <section className="lab-workspace surface-card" aria-label="Trie visualizer">
        <div className="lab-workspace-heading">
          <div><p className="eyebrow">Execution state</p><h2>{event?.type ? event.type.replaceAll("-", " ") : "Ready to run"}</h2></div>
          <span className="lab-step-count">Step {step} / {trace.events.length}</span>
        </div>
        <TrieView model={model} focusedNodeIds={focusedNodeIds} />
        <p className="lab-event-message" aria-live="polite">{event?.message ?? "Step through the example to see shared prefixes and terminal markers."}</p>

        <div className="tree-input-controls">
          <label>Word<input aria-label="Trie word" type="text" maxLength={24} value={word} onChange={(e) => setWord(e.target.value)} /></label>
          <label>Operation<select aria-label="Trie operation" value={operation} onChange={(e) => setOperation(e.target.value as TrieOperation["type"])}><option value="insert">Insert</option><option value="search">Exact search</option><option value="prefix">Prefix search</option><option value="delete">Delete</option></select></label>
          <button className="button-secondary" type="button" onClick={appendOperation}>Add operation</button>
          <button className="button-secondary" type="button" onClick={reset}>Reset example</button>
        </div>
        {inputError ? <p className="lab-generation-error" role="alert">{inputError}</p> : null}
        <p className="tree-insertion-order">Operation sequence: {operations.map((item) => item.type + "(" + item.word + ")").join(" · ")}</p>

        <div className="lab-controls">
          <button className="button-secondary" type="button" onClick={() => setStep((current) => Math.max(0, current - 1))} disabled={step === 0}><ChevronLeft size={15} /> Previous</button>
          <button className="button-primary" type="button" onClick={() => setStep((current) => Math.min(trace.events.length, current + 1))} disabled={complete}>Next <ChevronRight size={15} /></button>
          <button className="button-secondary" type="button" onClick={() => setStep(0)}><RotateCcw size={14} /> Replay</button>
        </div>
        <div className="lab-progress-track" role="progressbar" aria-label="Trie operation progress" aria-valuemin={0} aria-valuemax={trace.events.length} aria-valuenow={step}>
          <span style={{ width: (trace.events.length ? (step / trace.events.length) * 100 : 0) + "%" }} />
        </div>
        <div className="lab-metrics">
          <span><strong>{model.nodes.length}</strong> nodes</span>
          <span><strong>{countWords(model)}</strong> stored words</span>
          <span><strong>{event?.comparisons ?? 0}</strong> character comparisons</span>
          <span><strong>{event?.writes ?? 0}</strong> writes</span>
          {model.result !== null ? <span className={model.result ? "lab-result-found" : ""}>{model.result ? "Operation matched" : "No match"}</span> : null}
          {model.operation === "prefix" && model.result ? <span><strong>{model.matchedWordCount}</strong> words with this prefix</span> : null}
        </div>
      </section>

      <section className="lab-explanation">
        <div><p className="eyebrow">Core invariant</p><h2>One edge per character</h2></div>
        <p>Every root-to-node path spells a prefix. A terminal marker means the path is also a complete stored word. A node can be both terminal and have children, as with car and care. Deletion clears the terminal marker first, then prunes only nodes that are no longer needed by another word.</p>
      </section>
    </div>
  );
}
