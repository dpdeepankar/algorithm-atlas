"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from "lucide-react";
import { createExternalSortTrace, DEFAULT_EXTERNAL_SORT_INPUT } from "../../../packages/algorithm-engine/src";

export function ExternalSortingLab() {
  const [memoryCapacity, setMemoryCapacity] = useState(4);
  const [fanIn, setFanIn] = useState(2);
  const [step, setStep] = useState(0);
  const [speed, setSpeed] = useState(650);
  const [playing, setPlaying] = useState(false);
  const trace = useMemo(() => createExternalSortTrace(DEFAULT_EXTERNAL_SORT_INPUT, memoryCapacity, fanIn), [memoryCapacity, fanIn]);
  const event = trace.events[step - 1];
  const model = event?.model ?? trace.initialModel;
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

  function reset() {
    setPlaying(false);
    setStep(0);
  }

  return (
    <div className="container lab-detail-page">
      <Link href="/labs" className="course-back-link"><ArrowLeft size={14} aria-hidden="true" /> All labs</Link>
      <header className="lab-detail-header">
        <p className="eyebrow">Interactive lab / External sorting</p>
        <h1>External Merge Sort</h1>
        <p>Simulate a file too large to sort in memory. Read bounded chunks, write sorted runs, then merge a limited number of runs per pass. The visualizer exposes run generation and disk-style merge boundaries.</p>
        <div className="lab-complexity">
          <span><strong>Run generation</strong>O(N log M)</span>
          <span><strong>Merge passes</strong>ceil(log<sub>F</sub> R)</span>
          <span><strong>Memory</strong>O(M + F)</span>
        </div>
      </header>

      <section className="lab-workspace surface-card" aria-label="External merge sort visualizer">
        <div className="lab-workspace-heading">
          <div><p className="eyebrow">{model.phase === "run-generation" ? "Phase 1 / Run generation" : model.phase === "multiway-merge" ? "Phase 2 / Multiway merge" : "Complete"}</p><h2>External file organisation</h2></div>
          <span className="lab-step-count">Step {step} / {trace.events.length}</span>
        </div>

        <div className="external-sort-config">
          <label className="lab-config-control">Memory capacity
            <select aria-label="Memory capacity" value={memoryCapacity} onChange={(e) => { setPlaying(false); setStep(0); setMemoryCapacity(Number(e.target.value)); }}>
              <option value={2}>2 records</option><option value={4}>4 records</option><option value={6}>6 records</option><option value={8}>8 records</option>
            </select>
          </label>
          <label className="lab-config-control">Merge fan-in
            <select aria-label="Merge fan-in" value={fanIn} onChange={(e) => { setPlaying(false); setStep(0); setFanIn(Number(e.target.value)); }}>
              <option value={2}>2-way</option><option value={3}>3-way</option><option value={4}>4-way</option>
            </select>
          </label>
        </div>

        <section className="external-file-panel" aria-label="Input file">
          <h3>Input file</h3>
          <p>{model.input.join(" · ")}</p>
          {model.currentChunk.length ? <p className="external-active-chunk"><strong>In-memory buffer:</strong> {model.currentChunk.join(" · ")}</p> : null}
        </section>

        <section className="external-run-panel" aria-label="Sorted runs">
          <h3>Current sorted runs <span>{model.runs.length}</span></h3>
          <div className="external-run-grid">
            {model.runs.map((run) => (
              <article key={run.id} className={model.activeRunIds.includes(run.id) ? "external-run-card is-active" : "external-run-card"}>
                <strong>{run.id}</strong>
                <p>{run.values.join(" · ")}</p>
                {model.activeRunIds.includes(run.id) ? <small>Input to current merge</small> : null}
              </article>
            ))}
            {!model.runs.length ? <p>No runs written yet.</p> : null}
          </div>
        </section>

        {model.activeRunIds.length ? (
          <section className="external-merge-panel" aria-label="Current merge output">
            <h3>Merge pass {model.pass}</h3>
            <p>Run pointers: {model.activeRunIds.map((id) => id + " → " + (model.runPointers[id] ?? 0)).join(" · ")}</p>
            <p><strong>Output buffer:</strong> {model.output.join(" · ") || "Waiting for first selected value"}</p>
          </section>
        ) : null}

        <p className="lab-event-message" aria-live="polite">{event?.message ?? "Choose Play or Next to generate sorted runs."}</p>
        <div className="lab-controls">
          <button className="button-primary" type="button" onClick={() => complete ? reset() : setPlaying((current) => !current)}>
            {playing ? <Pause size={15} /> : <Play size={15} />}{playing ? "Pause" : complete ? "Replay" : "Play"}
          </button>
          <button className="button-secondary" type="button" onClick={() => { setPlaying(false); setStep((current) => Math.max(0, current - 1)); }} disabled={step === 0}><ChevronLeft size={15} /> Previous</button>
          <button className="button-secondary" type="button" onClick={() => { setPlaying(false); setStep((current) => Math.min(trace.events.length, current + 1)); }} disabled={complete}>Next <ChevronRight size={15} /></button>
          <button className="button-secondary" type="button" onClick={reset}><RotateCcw size={14} /> Reset</button>
          <label className="lab-speed-control">Speed
            <select aria-label="Playback speed" value={speed} onChange={(e) => setSpeed(Number(e.target.value))}>
              <option value={1200}>0.5×</option><option value={650}>1×</option><option value={300}>2×</option>
            </select>
          </label>
        </div>
        <div className="lab-progress-track" role="progressbar" aria-label="External sort progress" aria-valuemin={0} aria-valuemax={trace.events.length} aria-valuenow={step}>
          <span style={{ width: (trace.events.length ? (step / trace.events.length) * 100 : 0) + "%" }} />
        </div>
        <div className="lab-metrics">
          <span><strong>{model.pass}</strong> merge passes</span>
          <span><strong>{event?.comparisons ?? 0}</strong> run-head comparisons</span>
          <span><strong>{event?.writes ?? 0}</strong> record writes</span>
          {complete ? <span className="lab-result-found">Final output: {model.output.join(", ")}</span> : null}
        </div>
      </section>

      <section className="lab-explanation">
        <div><p className="eyebrow">I/O model</p><h2>Why external sorting is different</h2></div>
        <p>Internal sorting assumes the working data fits in RAM. External merge sort limits each initial run to the memory budget, writes runs to storage, and merges only the configured fan-in at once. For large files, reducing full-file read/write passes matters more than shaving a few CPU comparisons.</p>
      </section>
    </div>
  );
}
