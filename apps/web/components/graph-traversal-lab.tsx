"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from "lucide-react";
import { createGraphTraversalTrace, DEFAULT_GRAPH } from "../../../packages/algorithm-engine/src";
import type { GraphTraversalAlgorithm, GraphVisualizationModel } from "../../../packages/algorithm-engine/src";

type Point = { x: number; y: number };

function graphLayout(model: GraphVisualizationModel): Map<string, Point> {
  const positions = new Map<string, Point>();
  const count = model.nodes.length;
  const radius = 145;
  const centerX = 190;
  const centerY = 170;
  model.nodes.forEach((node, index) => {
    const angle = -Math.PI / 2 + (2 * Math.PI * index) / count;
    positions.set(node.id, {
      x: centerX + radius * Math.cos(angle),
      y: centerY + radius * Math.sin(angle),
    });
  });
  return positions;
}

export function GraphRenderer({
  model,
  focusedNodeIds,
  focusedEdgeIds,
}: {
  model: GraphVisualizationModel;
  focusedNodeIds: string[];
  focusedEdgeIds: string[];
}) {
  const positions = graphLayout(model);
  const byId = new Map(model.nodes.map((node) => [node.id, node]));
  return (
    <div className="graph-canvas" role="group" aria-label="Graph visualization">
      <svg className="graph-svg" viewBox="0 0 380 350" role="img" aria-label={"Graph with " + model.nodes.length + " nodes"}>
        <defs>
          <marker id="graph-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6" className="graph-arrowhead" />
          </marker>
        </defs>
        {model.edges.map((edge) => {
          const source = positions.get(edge.source);
          const target = positions.get(edge.target);
          if (!source || !target) return null;
          const dx = target.x - source.x;
          const dy = target.y - source.y;
          const length = Math.max(1, Math.hypot(dx, dy));
          const offset = 24;
          return (
            <line
              key={edge.id}
              className={"graph-edge " + (edge.status === "explored" ? "is-explored " : "") + (focusedEdgeIds.includes(edge.id) ? "is-focused" : "")}
              x1={source.x + (dx / length) * offset}
              y1={source.y + (dy / length) * offset}
              x2={target.x - (dx / length) * offset}
              y2={target.y - (dy / length) * offset}
              markerEnd={model.directed ? "url(#graph-arrow)" : undefined}
              data-edge-id={edge.id}
            />
          );
        })}
        {model.nodes.map((node) => {
          const point = positions.get(node.id);
          if (!point) return null;
          const focused = focusedNodeIds.includes(node.id);
          return (
            <g
              key={node.id}
              className={"graph-node is-" + (node.status ?? "unvisited") + (focused ? " is-focused" : "")}
              transform={"translate(" + point.x + " " + point.y + ")"}
              data-node-id={node.id}
            >
              <circle r="22" />
              <text textAnchor="middle" y="5">{node.label}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function GraphTraversalLab({ algorithm }: { algorithm: GraphTraversalAlgorithm }) {
  const [startNodeId, setStartNodeId] = useState(DEFAULT_GRAPH.nodes[0].id);
  const [step, setStep] = useState(0);
  const [speed, setSpeed] = useState(650);
  const [playing, setPlaying] = useState(false);
  const trace = useMemo(() => createGraphTraversalTrace(algorithm, DEFAULT_GRAPH, startNodeId), [algorithm, startNodeId]);
  const event = trace.events[step - 1];
  const model = event?.model ?? trace.initialModel;
  const focusedNodeIds = event?.focus.nodeIds ?? [];
  const focusedEdgeIds = event?.focus.edgeIds ?? [];
  const complete = step >= trace.events.length;
  const visitedOrder = model.visitedOrder.map((id) => model.nodes.find((node) => node.id === id)?.label ?? id);
  const frontierLabels = model.frontier.map((id) => model.nodes.find((node) => node.id === id)?.label ?? id);
  const title = algorithm === "breadth-first-search" ? "Breadth-First Search" : "Depth-First Search";
  const structureName = algorithm === "breadth-first-search" ? "Queue (FIFO)" : "Stack (LIFO)";

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      const next = Math.min(step + 1, trace.events.length);
      setStep(next);
      if (next >= trace.events.length) setPlaying(false);
    }, speed);
    return () => window.clearTimeout(timer);
  }, [playing, step, speed, trace.events.length]);

  function reset() {
    setPlaying(false);
    setStep(0);
  }

  return (
    <div className="container lab-detail-page">
      <Link href="/labs" className="course-back-link"><ArrowLeft size={14} aria-hidden="true" /> All labs</Link>
      <header className="lab-detail-header">
        <p className="eyebrow">Interactive lab / Graphs</p>
        <h1>{title}</h1>
        <p>{algorithm === "breadth-first-search"
          ? "Visit the closest unvisited nodes first. BFS uses a FIFO queue and discovers nodes in increasing distance from the start."
          : "Explore one branch deeply before backtracking. DFS uses a LIFO stack to control which discovered node is visited next."}</p>
        <div className="lab-complexity">
          <span><strong>Time</strong>O(V + E)</span>
          <span><strong>Auxiliary space</strong>O(V)</span>
          <span><strong>Graph</strong>Undirected, unweighted</span>
        </div>
      </header>

      <section className="lab-workspace surface-card" aria-label="Graph traversal visualizer">
        <div className="lab-workspace-heading">
          <div><p className="eyebrow">Execution state</p><h2>{event?.type ? event.type.replaceAll("-", " ") : "Ready to run"}</h2></div>
          <span className="lab-step-count">Step {step} / {trace.events.length}</span>
        </div>

        <div className="graph-start-control">
          <label htmlFor="graph-start-node">Start node</label>
          <select id="graph-start-node" aria-label="Start node" value={startNodeId} onChange={(e) => { setPlaying(false); setStep(0); setStartNodeId(e.target.value); }}>
            {DEFAULT_GRAPH.nodes.map((node) => <option key={node.id} value={node.id}>{node.label}</option>)}
          </select>
        </div>

        <GraphRenderer model={model} focusedNodeIds={focusedNodeIds} focusedEdgeIds={focusedEdgeIds} />
        <p className="lab-event-message" aria-live="polite">{event?.message ?? "Choose Play or Next to begin traversing the graph."}</p>

        <div className="graph-state-panels">
          <section className="graph-state-panel" aria-label="Visited nodes">
            <h3>Visited order</h3>
            <p>{visitedOrder.length ? visitedOrder.join(" → ") : "None yet"}</p>
          </section>
          <section className="graph-state-panel" aria-label={structureName}>
            <h3>{structureName}</h3>
            <p>{frontierLabels.length ? frontierLabels.join(" → ") : "Empty"}</p>
          </section>
        </div>

        <div className="lab-controls">
          <button className="button-primary" type="button" onClick={() => complete ? reset() : setPlaying((current) => !current)}>
            {playing ? <Pause size={15} /> : <Play size={15} />}{playing ? "Pause" : complete ? "Replay" : "Play"}
          </button>
          <button className="button-secondary" type="button" onClick={() => { setPlaying(false); setStep((current) => Math.max(0, current - 1)); }} disabled={step === 0}>
            <ChevronLeft size={15} /> Previous
          </button>
          <button className="button-secondary" type="button" onClick={() => { setPlaying(false); setStep((current) => Math.min(trace.events.length, current + 1)); }} disabled={complete}>
            Next <ChevronRight size={15} />
          </button>
          <button className="button-secondary" type="button" onClick={reset}><RotateCcw size={14} /> Reset</button>
          <label className="lab-speed-control">Speed
            <select aria-label="Playback speed" value={speed} onChange={(e) => setSpeed(Number(e.target.value))}>
              <option value={1200}>0.5×</option><option value={650}>1×</option><option value={300}>2×</option>
            </select>
          </label>
        </div>

        <div className="lab-progress-track" role="progressbar" aria-label="Traversal progress" aria-valuemin={0} aria-valuemax={trace.events.length} aria-valuenow={step}>
          <span style={{ width: (trace.events.length ? (step / trace.events.length) * 100 : 0) + "%" }} />
        </div>

        <div className="lab-metrics">
          <span><strong>{visitedOrder.length}</strong> visited nodes</span>
          <span><strong>{event?.comparisons ?? 0}</strong> edges examined</span>
          <span><strong>{event?.writes ?? 0}</strong> discoveries / visits</span>
          {complete ? <span className="lab-result-found">Visited {visitedOrder.length} of {model.nodes.length} nodes</span> : null}
        </div>
      </section>

      <section className="lab-explanation">
        <div><p className="eyebrow">What to observe</p><h2>{algorithm === "breadth-first-search" ? "FIFO changes traversal order" : "LIFO changes traversal order"}</h2></div>
        <p>{algorithm === "breadth-first-search"
          ? "BFS removes the oldest discovered node from the queue. On an unweighted graph, this explores nodes in nondecreasing distance from the start node. It can therefore find shortest paths by edge count."
          : "DFS removes the most recently discovered node from the stack. It follows a branch deeply before returning to earlier alternatives. DFS traversal order depends on neighbor ordering and does not guarantee shortest paths."}</p>
      </section>
    </div>
  );
}
