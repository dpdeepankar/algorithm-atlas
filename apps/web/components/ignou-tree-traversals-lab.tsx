"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from "lucide-react";
import { createBinarySearchTreeTrace, createTreeTraversalTrace, type TreeTraversalOrder, type TreeTraversalStrategy } from "../../../packages/algorithm-engine/src";

export function IgnouTreeTraversalsLab() {
  const [values, setValues] = useState("40,20,60,10,30,50,70");
  const [order, setOrder] = useState<TreeTraversalOrder>("inorder");
  const [strategy, setStrategy] = useState<TreeTraversalStrategy>("recursive");
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(650);
  const result = useMemo(() => {
    try {
      if (!values.trim()) throw new Error("Enter at least one comma-separated tree key.");
      const parts = values.split(",");
      if (parts.some((value) => !value.trim())) throw new Error("Remove empty entries from the comma-separated tree keys.");
      const keys = parts.map((value) => Number(value.trim()));
      if (keys.some((value) => !Number.isFinite(value))) throw new Error("Every tree key must be a finite number.");
      const tree = createBinarySearchTreeTrace(keys).finalModel;
      return { trace: createTreeTraversalTrace(tree, order, strategy), error: "" };
    } catch (e) { return { trace: null, error: e instanceof Error ? e.message : "Unable to build tree traversal." }; }
  }, [values, order, strategy]);
  const trace = result.trace;
  const event = trace?.events[step - 1];
  const model = event?.model ?? trace?.initialModel;
  const complete = Boolean(trace && step >= trace.events.length);
  const byId = new Map((model?.nodes ?? []).map((node) => [node.id, node]));
  const visited = (trace?.events.slice(0, step) ?? []).filter((item) => item.type === "visit-node").map((item) => {
    const id = item.focus.nodeIds?.[0];
    return id ? trace?.finalModel.nodes.find((node) => node.id === id)?.value : undefined;
  }).filter((value): value is number => value !== undefined);

  useEffect(() => {
    if (!playing || !trace) return;
    const timer = window.setTimeout(() => {
      const next = Math.min(step + 1, trace.events.length);
      setStep(next);
      if (next >= trace.events.length) setPlaying(false);
    }, speed);
    return () => window.clearTimeout(timer);
  }, [playing, step, speed, trace]);

  function reset() { setPlaying(false); setStep(0); }

  return (
    <div className="container lab-detail-page">
      <Link href="/labs" className="course-back-link"><ArrowLeft size={14} aria-hidden="true" /> All labs</Link>
      <header className="lab-detail-header">
        <p className="eyebrow">IGNOU MCSL-209 / Data Structures Programming</p>
        <h1>Binary tree recursive and iterative traversals</h1>
        <p>Build a binary search tree, then traverse the same node structure using recursive DFS, explicit-stack DFS or a FIFO queue for level order. Watch the visit order emerge rather than memorising four strings.</p>
        <div className="lab-complexity"><span><strong>Traversal time</strong>Θ(n)</span><span><strong>Recursive DFS space</strong>O(h)</span><span><strong>Level-order space</strong>O(w), O(n) worst</span></div>
      </header>
      <section className="lab-workspace surface-card" aria-label="Binary tree traversal simulator">
        <div className="lab-workspace-heading"><div><p className="eyebrow">Traversal experiment</p><h2>Choose order and execution strategy</h2></div><span className="lab-step-count">Step {step} / {trace?.events.length ?? 0}</span></div>
        <div className="ignou-lab-control-grid">
          <label>BST insertion values<input aria-label="Tree insertion values" value={values} onChange={(e) => { setValues(e.target.value); reset(); }} /></label>
          <label>Traversal order<select aria-label="Traversal order" value={order} onChange={(e) => { const next = e.target.value as TreeTraversalOrder; setOrder(next); if (next === "level-order") setStrategy("iterative"); reset(); }}><option value="preorder">Preorder</option><option value="inorder">Inorder</option><option value="postorder">Postorder</option><option value="level-order">Level order</option></select></label>
          <label>Execution strategy<select aria-label="Traversal strategy" value={strategy} onChange={(e) => { setStrategy(e.target.value as TreeTraversalStrategy); reset(); }}><option value="recursive" disabled={order === "level-order"}>Recursive</option><option value="iterative">Iterative (explicit stack/queue)</option></select></label>
        </div>
        {result.error ? <p className="lab-generation-error" role="alert">{result.error}</p> : null}
        <div className="ignou-tree-node-grid" role="group" aria-label="Binary tree nodes">
          {model?.nodes.map((node) => <div className={"ignou-tree-node-card" + (event?.focus.nodeIds?.includes(node.id) ? " is-focused" : "")} key={node.id}>
            <strong>{node.value}</strong>
            <small>parent: {node.parentId ? byId.get(node.parentId)?.value : "root"}</small>
            <small>left: {node.leftId ? byId.get(node.leftId)?.value : "null"}</small>
            <small>right: {node.rightId ? byId.get(node.rightId)?.value : "null"}</small>
          </div>)}
        </div>
        <div className="ignou-tree-visit-order" role="group" aria-label="Visited node order">
          <strong>Visit order</strong>
          <div>{visited.length ? visited.map((value, index) => <span key={index}>{value}</span>) : <em>No node visited yet.</em>}</div>
        </div>
        <p className="lab-event-message" aria-live="polite">{event?.message ?? "Press Next or Play to inspect the traversal."}</p>
        <div className="lab-controls">
          <button className="button-primary" type="button" onClick={() => complete ? reset() : setPlaying((v) => !v)} disabled={!trace}><span>{playing ? <Pause size={15} /> : <Play size={15} />}</span>{playing ? "Pause" : complete ? "Replay" : "Play"}</button>
          <button className="button-secondary" type="button" onClick={() => { setPlaying(false); setStep((v) => Math.max(0, v - 1)); }} disabled={step === 0}><ChevronLeft size={15} /> Previous</button>
          <button className="button-secondary" type="button" onClick={() => { setPlaying(false); setStep((v) => Math.min(trace?.events.length ?? 0, v + 1)); }} disabled={!trace || complete}>Next <ChevronRight size={15} /></button>
          <button className="button-secondary" type="button" onClick={reset}><RotateCcw size={14} /> Reset</button>
          <label className="lab-speed-control">Speed<select aria-label="Playback speed" value={speed} onChange={(e) => setSpeed(Number(e.target.value))}><option value={1200}>0.5×</option><option value={650}>1×</option><option value={300}>2×</option></select></label>
        </div>
        <div className="lab-metrics"><span><strong>{model?.nodes.length ?? 0}</strong> nodes</span><span><strong>{visited.length}</strong> visited</span><span><strong>{trace?.writes ?? 0}</strong> auxiliary writes</span></div>
        {complete ? <p className="lab-result-found">Traversal complete. Every node was visited exactly once.</p> : null}
      </section>
      <section className="lab-workspace surface-card">
        <p className="eyebrow">MCSL-209 / C implementation</p><h2>Implement and compare</h2>
        <ol className="ignou-practical-tasks">
          <li>Implement recursive preorder, inorder and postorder using a linked binary-tree node.</li>
          <li>Implement iterative preorder and inorder using an explicit stack.</li>
          <li>Implement level-order traversal using a FIFO queue.</li>
          <li>Test empty, singleton, skewed and complete trees. Compare recursive call-stack depth with explicit stack/queue storage.</li>
          <li>Continue to the <Link href="/labs/binary-search-tree">Binary Search Tree lab</Link> for insertion and deletion cases.</li>
        </ol>
      </section>
    </div>
  );
}
