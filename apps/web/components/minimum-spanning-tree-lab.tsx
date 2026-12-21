"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from "lucide-react";
import { createMinimumSpanningTreeTrace, DEFAULT_MST_GRAPH } from "../../../packages/algorithm-engine/src";

export function MinimumSpanningTreeLab() {
  const [algorithm, setAlgorithm] = useState<"prim" | "kruskal">("prim");
  const [start, setStart] = useState("A");
  const [step, setStep] = useState(0);
  const [speed, setSpeed] = useState(650);
  const [playing, setPlaying] = useState(false);
  const trace = useMemo(
    () => createMinimumSpanningTreeTrace(algorithm, DEFAULT_MST_GRAPH, start),
    [algorithm, start],
  );
  const event = trace.events[step - 1];
  const model = event?.model ?? trace.initialModel;
  const complete = step >= trace.events.length;
  const labels = new Map(model.nodes.map((node) => [node.id, node.label]));
  const edges = new Map(model.edges.map((edge) => [edge.id, edge]));
  const selected = model.selectedEdgeIds ?? [];
  const candidates = model.candidateEdgeIds ?? [];
  const groups = new Map<string, string[]>();
  for (const [nodeId, componentId] of Object.entries(model.componentIds ?? {})) {
    const group = groups.get(componentId) ?? [];
    group.push(labels.get(nodeId) ?? nodeId);
    groups.set(componentId, group);
  }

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
        <p className="eyebrow">Interactive lab / Graph optimization</p>
        <h1>Minimum Spanning Tree</h1>
        <p>Connect every vertex in an undirected weighted graph using the minimum possible total edge weight, without creating cycles. Compare Prim&apos;s growing-tree strategy with Kruskal&apos;s edge-first strategy.</p>
        <div className="lab-complexity">
          <span><strong>Prim</strong>O(E log V)</span>
          <span><strong>Kruskal</strong>O(E log E)</span>
          <span><strong>Output</strong>Minimum spanning forest</span>
        </div>
      </header>

      <section className="lab-workspace surface-card" aria-label="Minimum spanning tree visualizer">
        <div className="lab-workspace-heading">
          <div><p className="eyebrow">Execution state</p><h2>{event?.type ? event.type.replaceAll("-", " ") : "Ready to run"}</h2></div>
          <span className="lab-step-count">Step {step} / {trace.events.length}</span>
        </div>

        <div className="mst-algorithm-control">
          <label htmlFor="mst-algorithm">Algorithm
            <select id="mst-algorithm" value={algorithm} onChange={(e) => { setPlaying(false); setStep(0); setAlgorithm(e.target.value as "prim" | "kruskal"); }}>
              <option value="prim">Prim&apos;s algorithm</option>
              <option value="kruskal">Kruskal&apos;s algorithm</option>
            </select>
          </label>
          {algorithm === "prim" ? <label htmlFor="mst-start">Start node
            <select id="mst-start" value={start} onChange={(e) => { setPlaying(false); setStep(0); setStart(e.target.value); }}>
              {DEFAULT_MST_GRAPH.nodes.map((node) => <option key={node.id} value={node.id}>{node.label}</option>)}
            </select>
          </label> : <p className="lab-event-message">Kruskal processes all edges in ascending weight order; no start node is required.</p>}
        </div>

        <div className="graph-canvas" role="group" aria-label="Weighted undirected graph">
          <svg className="graph-svg" viewBox="0 0 380 350" role="img" aria-label="Weighted graph with six vertices">
            {model.edges.map((edge) => {
              const points = new Map(DEFAULT_MST_GRAPH.nodes.map((node, index) => {
                const angle = -Math.PI / 2 + (2 * Math.PI * index) / DEFAULT_MST_GRAPH.nodes.length;
                return [node.id, { x: 190 + 140 * Math.cos(angle), y: 170 + 125 * Math.sin(angle) }];
              }));
              const a = points.get(edge.source); const b = points.get(edge.target);
              if (!a || !b) return null;
              return <g key={edge.id}>
                <line className={"graph-edge " + (edge.status === "selected" ? "is-selected " : "") + (edge.status === "rejected" ? "is-rejected " : "") + ((event?.focus.edgeIds ?? []).includes(edge.id) ? "is-focused" : "")} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />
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

        <p className="lab-event-message" aria-live="polite">{event?.message ?? "Choose Play or Next to inspect the candidate edges."}</p>

        <div className="graph-state-panels">
          <section className="graph-state-panel" aria-label="Selected MST edges"><h3>Selected edges ({selected.length})</h3>
            <div className="mst-edge-list">{selected.length ? selected.map((id) => {
              const edge = edges.get(id);
              return <span className="mst-edge-chip" key={id}>{labels.get(edge?.source ?? "")}–{labels.get(edge?.target ?? "")} ({edge?.weight})</span>;
            }) : <p>None yet</p>}</div>
          </section>
          <section className="graph-state-panel" aria-label="Candidate edges"><h3>{algorithm === "prim" ? "Priority queue" : "Remaining sorted edges"}</h3>
            <div className="mst-edge-list">{candidates.length ? candidates.slice(0, 12).map((id) => {
              const edge = edges.get(id);
              return <span className="mst-edge-chip" key={id}>{id} ({edge?.weight})</span>;
            }) : <p>Empty</p>}</div>
          </section>
        </div>

        <div className="graph-state-panels">
          <section className="graph-state-panel" aria-label="Connected components"><h3>Components ({model.componentCount ?? 0})</h3>
            {groups.size ? Array.from(groups.entries()).map(([root, members]) => <p key={root}>{members.join(", ")}</p>) : <p>Not started</p>}
          </section>
          <section className="graph-state-panel" aria-label="Total spanning forest weight"><h3>Total weight</h3>
            <p className="mst-total-weight">{model.totalWeight ?? 0}</p>
            <p>{model.rejectedEdgeIds?.length ?? 0} edges rejected to avoid cycles</p>
          </section>
        </div>

        <div className="lab-controls">
          <button className="button-primary" type="button" onClick={() => complete ? reset() : setPlaying((current) => !current)}>{playing ? <Pause size={15} /> : <Play size={15} />}{playing ? "Pause" : complete ? "Replay" : "Play"}</button>
          <button className="button-secondary" type="button" onClick={() => { setPlaying(false); setStep((current) => Math.max(0, current - 1)); }} disabled={step === 0}><ChevronLeft size={15} /> Previous</button>
          <button className="button-secondary" type="button" onClick={() => { setPlaying(false); setStep((current) => Math.min(trace.events.length, current + 1)); }} disabled={complete}>Next <ChevronRight size={15} /></button>
          <button className="button-secondary" type="button" onClick={reset}><RotateCcw size={14} /> Reset</button>
          <label className="lab-speed-control">Speed<select aria-label="Playback speed" value={speed} onChange={(e) => setSpeed(Number(e.target.value))}><option value={1200}>0.5×</option><option value={650}>1×</option><option value={300}>2×</option><option value={100}>3×</option></select></label>
        </div>
        <div className="lab-progress-track" role="progressbar" aria-label="MST progress" aria-valuemin={0} aria-valuemax={trace.events.length} aria-valuenow={step}><span style={{ width: (step / trace.events.length) * 100 + "%" }} /></div>
        <div className="lab-metrics"><span><strong>{selected.length}</strong> selected edges</span><span><strong>{event?.comparisons ?? 0}</strong> edge decisions</span><span><strong>{model.componentCount ?? 0}</strong> components</span></div>
        {complete ? <p className="lab-result-found">Minimum spanning forest: {selected.length} edges · total weight {trace.finalModel.totalWeight} · {trace.finalModel.componentCount} component(s)</p> : <p className="lab-event-message">The final minimum spanning forest is confirmed when the algorithm completes.</p>}
      </section>

      <section className="lab-explanation"><div><p className="eyebrow">What to observe</p><h2>{algorithm === "prim" ? "Grow one tree from a start vertex" : "Sort edges, then avoid cycles"}</h2></div>
        <p>{algorithm === "prim"
          ? "Prim keeps a cut between vertices already in the tree and vertices outside it. It repeatedly chooses the cheapest edge crossing that cut. If the graph is disconnected, it starts another component and builds a minimum spanning forest."
          : "Kruskal sorts all edges by weight and accepts an edge only when its endpoints belong to different disjoint sets. Union-Find makes cycle checks efficient. The result is a minimum spanning forest, including isolated components when the graph is disconnected."}</p>
      </section>
    </div>
  );
}
