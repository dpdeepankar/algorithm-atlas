"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from "lucide-react";
import { createTopologicalSortTrace, DEFAULT_TOPOLOGICAL_GRAPH } from "../../../packages/algorithm-engine/src";

export function TopologicalSortLab() {
  const [algorithm, setAlgorithm] = useState<"kahn" | "dfs">("kahn");
  const [step, setStep] = useState(0);
  const [speed, setSpeed] = useState(650);
  const [playing, setPlaying] = useState(false);
  const trace = useMemo(() => createTopologicalSortTrace(algorithm, DEFAULT_TOPOLOGICAL_GRAPH), [algorithm]);
  const event = trace.events[step - 1];
  const model = event?.model ?? trace.initialModel;
  const complete = step >= trace.events.length;
  const labels = new Map(model.nodes.map((node) => [node.id, node.label]));
  const order = model.topologicalOrder ?? [];
  const blocked = model.blockedNodeIds ?? [];
  const cycleNodes = model.cycleNodeIds ?? [];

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
        <p className="eyebrow">Interactive lab / Directed acyclic graphs</p>
        <h1>Topological Sort</h1>
        <p>Order vertices so every directed edge points from an earlier vertex to a later one. Compare Kahn&apos;s indegree-and-queue method with DFS reverse finishing order, and detect when a cycle makes ordering impossible.</p>
        <div className="lab-complexity">
          <span><strong>Kahn</strong>O(V + E)</span>
          <span><strong>DFS</strong>O(V + E)</span>
          <span><strong>Requirement</strong>Directed acyclic graph</span>
        </div>
      </header>

      <section className="lab-workspace surface-card" aria-label="Topological sort visualizer">
        <div className="lab-workspace-heading">
          <div><p className="eyebrow">Execution state</p><h2>{event?.type ? event.type.replaceAll("-", " ") : "Ready to run"}</h2></div>
          <span className="lab-step-count">Step {step} / {trace.events.length}</span>
        </div>

        <div className="mst-algorithm-control">
          <label htmlFor="topology-algorithm">Algorithm
            <select id="topology-algorithm" value={algorithm} onChange={(e) => { setPlaying(false); setStep(0); setAlgorithm(e.target.value as "kahn" | "dfs"); }}>
              <option value="kahn">Kahn&apos;s algorithm (queue)</option>
              <option value="dfs">DFS reverse finishing order</option>
            </select>
          </label>
        </div>

        <div className="graph-canvas" role="group" aria-label="Directed dependency graph">
          <svg className="graph-svg" viewBox="0 0 380 350" role="img" aria-label="Directed acyclic graph with six vertices">
            <defs><marker id="topology-arrow" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6" className="graph-arrowhead" /></marker></defs>
            {model.edges.map((edge) => {
              const points = new Map(DEFAULT_TOPOLOGICAL_GRAPH.nodes.map((node, index) => {
                const angle = -Math.PI / 2 + (2 * Math.PI * index) / DEFAULT_TOPOLOGICAL_GRAPH.nodes.length;
                return [node.id, { x: 190 + 140 * Math.cos(angle), y: 170 + 125 * Math.sin(angle) }];
              }));
              const a = points.get(edge.source); const b = points.get(edge.target);
              if (!a || !b) return null;
              const dx = b.x - a.x; const dy = b.y - a.y;
              const length = Math.hypot(dx, dy) || 1;
              const ux = dx / length; const uy = dy / length;
              return <line key={edge.id} className={"graph-edge " + (edge.status === "explored" ? "is-topology-explored " : "") + ((event?.focus.edgeIds ?? []).includes(edge.id) ? "is-focused" : "")} x1={a.x + ux * 24} y1={a.y + uy * 24} x2={b.x - ux * 27} y2={b.y - uy * 27} markerEnd="url(#topology-arrow)" />;
            })}
            {model.nodes.map((node, index) => {
              const angle = -Math.PI / 2 + (2 * Math.PI * index) / model.nodes.length;
              const x = 190 + 140 * Math.cos(angle); const y = 170 + 125 * Math.sin(angle);
              const isCycle = cycleNodes.includes(node.id);
              return <g key={node.id} className={"graph-node is-" + (isCycle ? "visited" : node.status ?? "unvisited") + ((event?.focus.nodeIds ?? []).includes(node.id) ? " is-focused" : "")} transform={"translate(" + x + " " + y + ")"}>
                <circle r="23" /><text textAnchor="middle" y="5">{node.label}</text>
              </g>;
            })}
          </svg>
        </div>

        <p className="lab-event-message" aria-live="polite">{event?.message ?? "Choose Play or Next to begin constructing a topological order."}</p>

        <div className="graph-state-panels">
          <section className="graph-state-panel" aria-label="Ready queue or DFS stack"><h3>{algorithm === "kahn" ? "Ready queue" : "DFS stack"}</h3>
            <div className="topology-order-list">{model.frontier.length ? model.frontier.map((id) => <span className="mst-edge-chip" key={id}>{labels.get(id) ?? id}</span>) : <p>Empty</p>}</div>
          </section>
          <section className="graph-state-panel" aria-label="Current vertex"><h3>Current vertex</h3>
            <p>{model.currentNodeId ? labels.get(model.currentNodeId) : "None"}</p>
            <p>{model.cycleDetected ? "Cycle detected" : complete ? "Acyclic ordering confirmed" : "Cycle check in progress"}</p>
          </section>
        </div>

        {algorithm === "kahn" ? <div className="graph-state-panel floyd-stage-panel">
          <h3>Remaining indegree</h3>
          <div className="topology-indegree-grid">
            {model.nodes.map((node) => <span key={node.id}>{node.label}: {model.indegree?.[node.id] ?? 0}</span>)}
          </div>
          <p>Only vertices with indegree 0 can enter the ready queue.</p>
        </div> : null}

        <div className="graph-state-panel floyd-stage-panel">
          <h3>{model.cycleDetected ? "Partial order before cycle detection" : "Topological order"}</h3>
          <div className="topology-order-list">{order.length ? order.map((id, index) => <span className="topology-order-node" key={id}>{index + 1}. {labels.get(id) ?? id}</span>) : <p>Not started</p>}</div>
        </div>

        <div className="lab-controls">
          <button className="button-primary" type="button" onClick={() => complete ? reset() : setPlaying((current) => !current)}>{playing ? <Pause size={15} /> : <Play size={15} />}{playing ? "Pause" : complete ? "Replay" : "Play"}</button>
          <button className="button-secondary" type="button" onClick={() => { setPlaying(false); setStep((current) => Math.max(0, current - 1)); }} disabled={step === 0}><ChevronLeft size={15} /> Previous</button>
          <button className="button-secondary" type="button" onClick={() => { setPlaying(false); setStep((current) => Math.min(trace.events.length, current + 1)); }} disabled={complete}>Next <ChevronRight size={15} /></button>
          <button className="button-secondary" type="button" onClick={reset}><RotateCcw size={14} /> Reset</button>
          <label className="lab-speed-control">Speed<select aria-label="Playback speed" value={speed} onChange={(e) => setSpeed(Number(e.target.value))}><option value={1200}>0.5×</option><option value={650}>1×</option><option value={300}>2×</option><option value={100}>3×</option></select></label>
        </div>
        <div className="lab-progress-track" role="progressbar" aria-label="Topological sort progress" aria-valuemin={0} aria-valuemax={trace.events.length} aria-valuenow={step}><span style={{ width: (step / trace.events.length) * 100 + "%" }} /></div>
        <div className="lab-metrics"><span><strong>{order.length}</strong> ordered vertices</span><span><strong>{event?.comparisons ?? 0}</strong> edge inspections</span><span><strong>{blocked.length}</strong> blocked vertices</span></div>
        {complete ? <p className={model.cycleDetected ? "topology-cycle-warning" : "lab-result-found"}>{model.cycleDetected ? "No topological ordering exists. " + (cycleNodes.length ? "Cycle members: " + cycleNodes.map((id) => labels.get(id)).join(", ") + ". " : "") + (blocked.length ? "Unprocessed: " + blocked.map((id) => labels.get(id)).join(", ") + "." : "") : "Valid topological order: " + (model.topologicalOrder ?? []).map((id) => labels.get(id)).join(" → ")}</p> : <p className="lab-event-message">The final ordering is confirmed when every vertex has been processed.</p>}
      </section>

      <section className="lab-explanation"><div><p className="eyebrow">What to observe</p><h2>{algorithm === "kahn" ? "Remove prerequisites first" : "Reverse DFS finishing order"}</h2></div>
        <p>{algorithm === "kahn"
          ? "Kahn's algorithm repeatedly removes a zero-indegree vertex and decreases the indegree of its outgoing neighbors. If vertices remain after the queue empties, a directed cycle blocks a complete ordering."
          : "DFS explores outgoing edges before finishing a vertex. Reversing finishing order gives a topological ordering when no back edge reaches a gray vertex on the recursion stack. A back edge proves a directed cycle."}</p>
      </section>
    </div>
  );
}
