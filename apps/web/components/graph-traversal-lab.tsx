"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from "lucide-react";
import { createGraphTraversalTrace } from "../../../packages/algorithm-engine/src";
import type { GraphTraversalStrategy, GraphVisualizationModel } from "../../../packages/algorithm-engine/src";

const EXAMPLE_GRAPH: GraphVisualizationModel = {
  kind: "graph",
  directed: false,
  nodes: ["A", "B", "C", "D", "E", "F", "G"].map((id) => ({ id, label: id })),
  edges: [
    { id: "AB", source: "A", target: "B" }, { id: "AC", source: "A", target: "C" },
    { id: "BD", source: "B", target: "D" }, { id: "BE", source: "B", target: "E" },
    { id: "CF", source: "C", target: "F" }, { id: "EG", source: "E", target: "G" },
  ],
};
const POSITIONS: Record<string, { x: number; y: number }> = {
  A: { x: 300, y: 45 }, B: { x: 165, y: 145 }, C: { x: 435, y: 145 },
  D: { x: 85, y: 260 }, E: { x: 245, y: 260 }, F: { x: 435, y: 260 }, G: { x: 300, y: 365 },
};

export function GraphTraversalLab({ strategy }: { strategy: GraphTraversalStrategy }) {
  const trace = useMemo(() => createGraphTraversalTrace(EXAMPLE_GRAPH, "A", strategy), [strategy]);
  const [step, setStep] = useState(0);
  const [speed, setSpeed] = useState(650);
  const [playing, setPlaying] = useState(false);
  const event = trace.events[step - 1];
  const visited = new Set(trace.events.slice(0, step).filter((item) => item.type === "visit-node").flatMap((item) => item.focus.nodeIds ?? []));
  const focusedNodes = event?.focus.nodeIds ?? [];
  const focusedEdges = event?.focus.edgeIds ?? [];
  const complete = step >= trace.events.length;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      const next = Math.min(step + 1, trace.events.length);
      setStep(next);
      if (next >= trace.events.length) setPlaying(false);
    }, speed);
    return () => window.clearTimeout(timer);
  }, [playing, step, speed, trace.events.length]);

  function reset() { setPlaying(false); setStep(0); }

  return (
    <div className="container lab-detail-page">
      <Link href="/labs" className="course-back-link"><ArrowLeft size={14} aria-hidden="true" /> All labs</Link>
      <header className="lab-detail-header">
        <p className="eyebrow">Interactive lab / Graphs</p>
        <h1>{strategy === "bfs" ? "Breadth-First Search" : "Depth-First Search"}</h1>
        <p>{strategy === "bfs"
          ? "BFS explores neighbours level by level. A FIFO queue ensures nodes discovered earlier are processed first."
          : "DFS follows one branch as far as possible before backtracking. An explicit LIFO stack makes the traversal order visible."}</p>
        <div className="lab-complexity">
          <span><strong>Time</strong>O(V + E)</span><span><strong>Space</strong>O(V)</span>
          <span><strong>Structure</strong>{strategy === "bfs" ? "FIFO queue" : "LIFO stack"}</span>
        </div>
      </header>
      <section className="lab-workspace surface-card" aria-label="Graph traversal visualizer">
        <div className="lab-workspace-heading">
          <div><p className="eyebrow">Execution state</p><h2>{event?.type ? event.type.replaceAll("-", " ") : "Ready to run"}</h2></div>
          <span className="lab-step-count">Step {step} / {trace.events.length}</span>
        </div>
        <div className="graph-canvas">
          <svg viewBox="0 0 600 410" role="img" aria-label="Undirected graph with seven nodes">
            {EXAMPLE_GRAPH.edges.map((edge) => {
              const from = POSITIONS[edge.source]; const to = POSITIONS[edge.target];
              const focused = focusedEdges.includes(edge.id);
              return <line key={edge.id} className={focused ? "graph-edge is-focused" : "graph-edge"} x1={from.x} y1={from.y} x2={to.x} y2={to.y} />;
            })}
            {EXAMPLE_GRAPH.nodes.map((node) => {
              const position = POSITIONS[node.id];
              const state = focusedNodes.includes(node.id) ? "is-current" : visited.has(node.id) ? "is-visited" : "";
              return <g key={node.id} className={"graph-node " + state} data-node-id={node.id}>
                <circle cx={position.x} cy={position.y} r="23" />
                <text x={position.x} y={position.y + 5} textAnchor="middle">{node.label}</text>
              </g>;
            })}
          </svg>
        </div>
        <p className="lab-event-message" aria-live="polite">{event?.message ?? "Start playback or step forward to traverse the graph from node A."}</p>
        <div className="lab-controls">
          <button className="button-primary" type="button" onClick={() => complete ? reset() : setPlaying((current) => !current)}>
            {playing ? <Pause size={15} /> : <Play size={15} />}{playing ? "Pause" : complete ? "Replay" : "Play"}
          </button>
          <button className="button-secondary" type="button" onClick={() => { setPlaying(false); setStep((current) => Math.max(0, current - 1)); }} disabled={step === 0}><ChevronLeft size={15} /> Previous</button>
          <button className="button-secondary" type="button" onClick={() => { setPlaying(false); setStep((current) => Math.min(trace.events.length, current + 1)); }} disabled={complete}>Next <ChevronRight size={15} /></button>
          <button className="button-secondary" type="button" onClick={reset}><RotateCcw size={14} /> Reset</button>
          <label className="lab-speed-control">Speed
            <select aria-label="Playback speed" value={speed} onChange={(event) => setSpeed(Number(event.target.value))}>
              <option value={1200}>0.5×</option><option value={650}>1×</option><option value={300}>2×</option>
            </select>
          </label>
        </div>
        <div className="lab-progress-track" role="progressbar" aria-label="Graph traversal progress" aria-valuemin={0} aria-valuemax={trace.events.length} aria-valuenow={step}>
          <span style={{ width: (step / trace.events.length) * 100 + "%" }} />
        </div>
        <div className="lab-metrics">
          <span><strong>{visited.size}</strong> nodes visited</span>
          <span><strong>{event?.comparisons ?? 0}</strong> edges explored</span>
          <span><strong>{event?.writes ?? 0}</strong> visited-state writes</span>
          {complete ? <span className="lab-result-found">Traversal complete</span> : null}
        </div>
        <p className="tree-insertion-order">Deterministic neighbour order: edges are considered in declaration order. Start node: A.</p>
      </section>
      <section className="lab-explanation">
        <div><p className="eyebrow">What to observe</p><h2>{strategy === "bfs" ? "Queue discipline" : "Stack discipline"}</h2></div>
        <p>{strategy === "bfs"
          ? "BFS marks nodes discovered when they enter the queue, preventing duplicate enqueues. It visits all nodes at distance k before nodes at distance k + 1. In an unweighted graph, this gives shortest-path distances from the start node."
          : "DFS uses a stack and marks nodes when popped for processing. Neighbours are pushed in reverse declaration order so the first declared neighbour is visited first. DFS does not guarantee shortest paths."}</p>
      </section>
    </div>
  );
}
