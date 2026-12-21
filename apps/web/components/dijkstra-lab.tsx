"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from "lucide-react";
import { createDijkstraTrace, DEFAULT_WEIGHTED_GRAPH } from "../../../packages/algorithm-engine/src";

function shortestPath(predecessors: Record<string, string | null>, target: string): string[] {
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

export function DijkstraLab() {
  const [start, setStart] = useState("A");
  const [target, setTarget] = useState("F");
  const [step, setStep] = useState(0);
  const [speed, setSpeed] = useState(650);
  const [playing, setPlaying] = useState(false);
  const trace = useMemo(() => createDijkstraTrace(DEFAULT_WEIGHTED_GRAPH, start), [start]);
  const event = trace.events[step - 1];
  const model = event?.model ?? trace.initialModel;
  const complete = step >= trace.events.length;
  const labels = new Map(model.nodes.map((node) => [node.id, node.label]));
  const distances = model.distances ?? {};
  const predecessors = model.predecessors ?? {};
  const path = shortestPath(trace.finalModel.predecessors ?? {}, target);
  const reachable = trace.finalModel.distances?.[target] !== null && trace.finalModel.distances?.[target] !== undefined;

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
        <h1>Dijkstra&apos;s shortest path</h1>
        <p>Find minimum-cost paths from a source node in a graph with non-negative edge weights. Watch tentative distances improve before nodes become settled.</p>
        <div className="lab-complexity">
          <span><strong>Time</strong>O((V + E) log V)</span>
          <span><strong>Auxiliary space</strong>O(V + E)</span>
          <span><strong>Requirement</strong>Non-negative weights</span>
        </div>
      </header>

      <section className="lab-workspace surface-card" aria-label="Dijkstra shortest path visualizer">
        <div className="lab-workspace-heading">
          <div><p className="eyebrow">Execution state</p><h2>{event?.type ? event.type.replaceAll("-", " ") : "Ready to run"}</h2></div>
          <span className="lab-step-count">Step {step} / {trace.events.length}</span>
        </div>
        <div className="graph-start-control">
          <label htmlFor="dijkstra-source">Source</label>
          <select id="dijkstra-source" value={start} onChange={(e) => { setPlaying(false); setStep(0); setStart(e.target.value); }}>
            {DEFAULT_WEIGHTED_GRAPH.nodes.map((node) => <option key={node.id} value={node.id}>{node.label}</option>)}
          </select>
          <label htmlFor="dijkstra-target">Destination</label>
          <select id="dijkstra-target" value={target} onChange={(e) => setTarget(e.target.value)}>
            {DEFAULT_WEIGHTED_GRAPH.nodes.map((node) => <option key={node.id} value={node.id}>{node.label}</option>)}
          </select>
        </div>

        <div className="graph-canvas" role="group" aria-label="Weighted graph visualization">
          <svg className="graph-svg" viewBox="0 0 380 350" role="img" aria-label="Weighted graph with six nodes">
            {model.edges.map((edge) => {
              const points = new Map(DEFAULT_WEIGHTED_GRAPH.nodes.map((node, index) => {
                const angle = -Math.PI / 2 + (2 * Math.PI * index) / DEFAULT_WEIGHTED_GRAPH.nodes.length;
                return [node.id, { x: 190 + 140 * Math.cos(angle), y: 170 + 125 * Math.sin(angle) }];
              }));
              const a = points.get(edge.source); const b = points.get(edge.target);
              if (!a || !b) return null;
              return <g key={edge.id}>
                <line className={"graph-edge " + (edge.status === "explored" ? "is-explored" : "") + ((event?.focus.edgeIds ?? []).includes(edge.id) ? " is-focused" : "")} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />
                <text className="graph-edge-weight" x={(a.x + b.x) / 2} y={(a.y + b.y) / 2 - 7}>{edge.weight}</text>
              </g>;
            })}
            {model.nodes.map((node, index) => {
              const angle = -Math.PI / 2 + (2 * Math.PI * index) / model.nodes.length;
              const x = 190 + 140 * Math.cos(angle); const y = 170 + 125 * Math.sin(angle);
              return <g key={node.id} className={"graph-node is-" + (node.status ?? "unvisited") + ((event?.focus.nodeIds ?? []).includes(node.id) ? " is-focused" : "")} transform={"translate(" + x + " " + y + ")"}>
                <circle r="23" /><text textAnchor="middle" y="5">{node.label}</text>
              </g>;
            })}
          </svg>
        </div>
        <p className="lab-event-message" aria-live="polite">{event?.message ?? "Choose Play or Next to begin relaxing weighted edges."}</p>

        <div className="graph-state-panels">
          <section className="graph-state-panel" aria-label="Priority queue"><h3>Priority queue (min-first)</h3>
            <p>{model.frontier.length ? model.frontier.map((id) => labels.get(id) + " (" + distances[id] + ")").join(" · ") : "Empty"}</p>
          </section>
          <section className="graph-state-panel" aria-label="Settled nodes"><h3>Settled nodes</h3>
            <p>{model.settledNodeIds?.map((id) => labels.get(id)).join(" → ") || "None yet"}</p>
          </section>
        </div>

        <div className="graph-state-panel dijkstra-distance-panel">
          <h3>Distance table</h3>
          <div className="dijkstra-distance-grid">
            {model.nodes.map((node) => <div key={node.id}><strong>{node.label}</strong><span>{distances[node.id] === null || distances[node.id] === undefined ? "∞" : distances[node.id]}</span><small>{predecessors[node.id] ? "via " + labels.get(predecessors[node.id] as string) : node.id === start ? "source" : "no predecessor"}</small></div>)}
          </div>
        </div>

        <div className="lab-controls">
          <button className="button-primary" type="button" onClick={() => complete ? reset() : setPlaying((current) => !current)}>{playing ? <Pause size={15} /> : <Play size={15} />}{playing ? "Pause" : complete ? "Replay" : "Play"}</button>
          <button className="button-secondary" type="button" onClick={() => { setPlaying(false); setStep((current) => Math.max(0, current - 1)); }} disabled={step === 0}><ChevronLeft size={15} /> Previous</button>
          <button className="button-secondary" type="button" onClick={() => { setPlaying(false); setStep((current) => Math.min(trace.events.length, current + 1)); }} disabled={complete}>Next <ChevronRight size={15} /></button>
          <button className="button-secondary" type="button" onClick={reset}><RotateCcw size={14} /> Reset</button>
          <label className="lab-speed-control">Speed<select aria-label="Playback speed" value={speed} onChange={(e) => setSpeed(Number(e.target.value))}><option value={1200}>0.5×</option><option value={650}>1×</option><option value={300}>2×</option></select></label>
        </div>
        <div className="lab-progress-track" role="progressbar" aria-label="Shortest path progress" aria-valuemin={0} aria-valuemax={trace.events.length} aria-valuenow={step}><span style={{ width: (step / trace.events.length) * 100 + "%" }} /></div>
        <div className="lab-metrics"><span><strong>{model.settledNodeIds?.length ?? 0}</strong> settled nodes</span><span><strong>{event?.comparisons ?? 0}</strong> edge relaxations</span><span><strong>{event?.writes ?? 0}</strong> distance updates</span></div>
        {complete ? <p className="lab-result-found">{reachable ? "Shortest path: " + path.join(" → ") + " · total cost " + trace.finalModel.distances?.[target] : "No path exists from " + start + " to " + target + "."}</p> : <p className="lab-event-message">Final route is revealed when the algorithm completes.</p>}
      </section>
      <section className="lab-explanation"><div><p className="eyebrow">What to observe</p><h2>Relax, then settle</h2></div>
        <p>Relaxing an edge asks whether reaching its neighbor through the current node improves the best-known distance. A min-priority queue selects the next node with the smallest tentative distance. Once extracted with its current minimum key, a node is settled. This greedy choice is correct only when all edge weights are non-negative.</p>
      </section>
    </div>
  );
}
