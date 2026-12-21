"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from "lucide-react";
import { createBellmanFordTrace, DEFAULT_BELLMAN_FORD_GRAPH } from "../../../packages/algorithm-engine/src";

function reconstructPath(predecessors: Record<string, string | null>, target: string): string[] {
  const path: string[] = [];
  const seen = new Set<string>();
  let current: string | null = target;
  while (current && !seen.has(current)) {
    seen.add(current);
    path.unshift(current);
    current = predecessors[current] ?? null;
  }
  return path;
}

export function BellmanFordLab() {
  const [start, setStart] = useState("A");
  const [target, setTarget] = useState("E");
  const [step, setStep] = useState(0);
  const [speed, setSpeed] = useState(650);
  const [playing, setPlaying] = useState(false);
  const trace = useMemo(() => createBellmanFordTrace(DEFAULT_BELLMAN_FORD_GRAPH, start), [start]);
  const event = trace.events[step - 1];
  const model = event?.model ?? trace.initialModel;
  const complete = step >= trace.events.length;
  const labels = new Map(model.nodes.map((node) => [node.id, node.label]));
  const distances = model.distances ?? {};
  const predecessors = model.predecessors ?? {};
  const affected = new Set(trace.finalModel.negativeCycleNodeIds ?? []);
  const targetAffected = affected.has(target);
  const targetReachable = trace.finalModel.distances?.[target] !== null && trace.finalModel.distances?.[target] !== undefined;
  const path = reconstructPath(trace.finalModel.predecessors ?? {}, target);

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
        <p className="eyebrow">Interactive lab / Weighted graphs</p>
        <h1>Bellman-Ford shortest paths</h1>
        <p>Relax every edge repeatedly to find shortest paths, even when some weights are negative. A final scan detects negative-weight cycles reachable from the source.</p>
        <div className="lab-complexity">
          <span><strong>Time</strong>O(V × E)</span>
          <span><strong>Auxiliary space</strong>O(V)</span>
          <span><strong>Supports</strong>Negative edge weights</span>
        </div>
      </header>

      <section className="lab-workspace surface-card" aria-label="Bellman-Ford shortest path visualizer">
        <div className="lab-workspace-heading">
          <div><p className="eyebrow">Execution state</p><h2>{event?.type ? event.type.replaceAll("-", " ") : "Ready to run"}</h2></div>
          <span className="lab-step-count">Step {step} / {trace.events.length}</span>
        </div>
        <div className="graph-start-control">
          <label htmlFor="bellman-source">Source</label>
          <select id="bellman-source" value={start} onChange={(e) => { setPlaying(false); setStep(0); setStart(e.target.value); }}>
            {DEFAULT_BELLMAN_FORD_GRAPH.nodes.map((node) => <option key={node.id} value={node.id}>{node.label}</option>)}
          </select>
          <label htmlFor="bellman-target">Destination</label>
          <select id="bellman-target" value={target} onChange={(e) => setTarget(e.target.value)}>
            {DEFAULT_BELLMAN_FORD_GRAPH.nodes.map((node) => <option key={node.id} value={node.id}>{node.label}</option>)}
          </select>
        </div>

        <div className="graph-canvas" role="group" aria-label="Directed weighted graph visualization">
          <svg className="graph-svg" viewBox="0 0 380 350" role="img" aria-label="Directed weighted graph with five nodes">\n            <defs><marker id="bellman-arrow" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6" className="graph-arrowhead" /></marker></defs>
            {model.edges.map((edge) => {
              const points = new Map(DEFAULT_BELLMAN_FORD_GRAPH.nodes.map((node, index) => {
                const angle = -Math.PI / 2 + (2 * Math.PI * index) / DEFAULT_BELLMAN_FORD_GRAPH.nodes.length;
                return [node.id, { x: 190 + 135 * Math.cos(angle), y: 170 + 120 * Math.sin(angle) }];
              }));
              const a = points.get(edge.source); const b = points.get(edge.target);
              if (!a || !b) return null;
              const dx = b.x - a.x; const dy = b.y - a.y;
              const length = Math.hypot(dx, dy) || 1;
              const ux = dx / length; const uy = dy / length;
              const x1 = a.x + ux * 24; const y1 = a.y + uy * 24;
              const x2 = b.x - ux * 27; const y2 = b.y - uy * 27;
              const midpointX = (x1 + x2) / 2; const midpointY = (y1 + y2) / 2;
              return <g key={edge.id}>
                <line className={"graph-edge " + (edge.status === "explored" ? "is-explored" : "") + ((event?.focus.edgeIds ?? []).includes(edge.id) ? " is-focused" : "")} x1={x1} y1={y1} x2={x2} y2={y2} markerEnd="url(#bellman-arrow)" />
                <text className="graph-edge-weight" x={midpointX} y={midpointY - 7}>{edge.weight}</text>
              </g>;
            })}
            {model.nodes.map((node, index) => {
              const angle = -Math.PI / 2 + (2 * Math.PI * index) / model.nodes.length;
              const x = 190 + 135 * Math.cos(angle); const y = 170 + 120 * Math.sin(angle);
              const isAffected = affected.has(node.id);
              return <g key={node.id} className={"graph-node is-" + (isAffected ? "visited" : node.status ?? "unvisited") + ((event?.focus.nodeIds ?? []).includes(node.id) ? " is-focused" : "")} transform={"translate(" + x + " " + y + ")"}>
                <circle r="23" /><text textAnchor="middle" y="5">{node.label}</text>
              </g>;
            })}
          </svg>
        </div>
        <p className="lab-event-message" aria-live="polite">{event?.message ?? "Choose Play or Next to begin the first edge-relaxation pass."}</p>

        <div className="graph-state-panels">
          <section className="graph-state-panel" aria-label="Pass and current edge"><h3>Relaxation pass</h3>
            <p>{model.currentPass ? "Pass " + model.currentPass + " of at most " + (model.nodes.length - 1) : "Not started"}</p>
            <p>{model.frontier.length ? "Current edge: " + model.frontier.map((id) => labels.get(id)).join(" → ") : "No edge currently selected"}</p>
          </section>
          <section className="graph-state-panel" aria-label="Negative cycle status"><h3>Negative-cycle check</h3>
            <p>{model.negativeCycleDetected ? "Reachable negative cycle detected" : complete ? "No reachable negative cycle" : "Checked after the relaxation passes"}</p>
            <p>{model.negativeCycleNodeIds?.length ? "Affected: " + model.negativeCycleNodeIds.map((id) => labels.get(id)).join(", ") : "No affected nodes"}</p>
          </section>
        </div>

        <div className="graph-state-panel bellman-pass-panel">
          <h3>Distance and predecessor table</h3>
          <div className="bellman-distance-grid">
            {model.nodes.map((node) => {
              const isAffected = affected.has(node.id);
              const value = isAffected ? "−∞" : distances[node.id] === null || distances[node.id] === undefined ? "∞" : String(distances[node.id]);
              return <div key={node.id}><strong>{node.label}</strong><span>{value}</span><small>{predecessors[node.id] ? "via " + labels.get(predecessors[node.id] as string) : node.id === start ? "source" : "no predecessor"}</small></div>;
            })}
          </div>
        </div>

        <div className="lab-controls">
          <button className="button-primary" type="button" onClick={() => complete ? reset() : setPlaying((current) => !current)}>{playing ? <Pause size={15} /> : <Play size={15} />}{playing ? "Pause" : complete ? "Replay" : "Play"}</button>
          <button className="button-secondary" type="button" onClick={() => { setPlaying(false); setStep((current) => Math.max(0, current - 1)); }} disabled={step === 0}><ChevronLeft size={15} /> Previous</button>
          <button className="button-secondary" type="button" onClick={() => { setPlaying(false); setStep((current) => Math.min(trace.events.length, current + 1)); }} disabled={complete}>Next <ChevronRight size={15} /></button>
          <button className="button-secondary" type="button" onClick={reset}><RotateCcw size={14} /> Reset</button>
          <label className="lab-speed-control">Speed<select aria-label="Playback speed" value={speed} onChange={(e) => setSpeed(Number(e.target.value))}><option value={1200}>0.5×</option><option value={650}>1×</option><option value={300}>2×</option></select></label>
        </div>
        <div className="lab-progress-track" role="progressbar" aria-label="Bellman-Ford progress" aria-valuemin={0} aria-valuemax={trace.events.length} aria-valuenow={step}><span style={{ width: (step / trace.events.length) * 100 + "%" }} /></div>
        <div className="lab-metrics"><span><strong>{model.currentPass ?? 0}</strong> passes</span><span><strong>{event?.comparisons ?? 0}</strong> edge scans</span><span><strong>{event?.writes ?? 0}</strong> distance updates</span></div>
        {complete ? <p className={targetAffected ? "bellman-cycle-warning" : "lab-result-found"}>{targetAffected ? "No finite shortest path to " + target + ": it is reachable from a negative-weight cycle." : targetReachable ? "Shortest path: " + path.join(" → ") + " · total cost " + trace.finalModel.distances?.[target] : "No path exists from " + start + " to " + target + "."}</p> : <p className="lab-event-message">Final shortest paths and negative-cycle status are confirmed after the final scan.</p>}
      </section>
      <section className="lab-explanation"><div><p className="eyebrow">What to observe</p><h2>Repeated relaxation, then a proof check</h2></div>
        <p>Each pass scans every edge and improves a destination when the route through the source is cheaper. After at most V−1 passes, every simple shortest path has had enough edges to propagate. If another relaxation is still possible, a reachable negative-weight cycle exists. Nodes downstream of that cycle have no finite shortest-path distance. Unlike Dijkstra, Bellman-Ford can handle negative edges, but costs O(VE).</p>
      </section>
    </div>
  );
}
