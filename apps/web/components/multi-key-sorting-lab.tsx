"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from "lucide-react";
import {
  createMultiKeySortTrace,
  DEFAULT_MULTI_KEY_RECORDS,
  DEFAULT_MULTI_KEY_ORDER,
  type MultiKeyOrder,
} from "../../../packages/algorithm-engine/src";

const PROFILES: Record<string, MultiKeyOrder[]> = {
  department: DEFAULT_MULTI_KEY_ORDER,
  score: [{ field: "score", direction: "desc" }, { field: "department", direction: "asc" }],
  name: [{ field: "name", direction: "asc" }, { field: "score", direction: "desc" }],
};

export function MultiKeySortingLab() {
  const [profile, setProfile] = useState("department");
  const [step, setStep] = useState(0);
  const [speed, setSpeed] = useState(650);
  const [playing, setPlaying] = useState(false);
  const trace = useMemo(() => createMultiKeySortTrace(DEFAULT_MULTI_KEY_RECORDS, PROFILES[profile]), [profile]);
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
        <p className="eyebrow">Interactive lab / Sorting</p>
        <h1>Stable Multi-Key Sorting</h1>
        <p>Sort records lexicographically across multiple fields. The merge operation is stable: when every selected key compares equal, the left record keeps its earlier input position.</p>
        <div className="lab-complexity">
          <span><strong>Time</strong>O(n log n)</span>
          <span><strong>Auxiliary space</strong>O(n)</span>
          <span><strong>Property</strong>Stable</span>
        </div>
      </header>

      <section className="lab-workspace surface-card" aria-label="Multi-key sorting visualizer">
        <div className="lab-workspace-heading">
          <div><p className="eyebrow">Comparator profile</p><h2>Sort records by ordered keys</h2></div>
          <span className="lab-step-count">Step {step} / {trace.events.length}</span>
        </div>
        <label className="lab-config-control">Key order
          <select aria-label="Sort-key profile" value={profile} onChange={(event) => { setPlaying(false); setStep(0); setProfile(event.target.value); }}>
            <option value="department">Department ↑, Score ↓</option>
            <option value="score">Score ↓, Department ↑</option>
            <option value="name">Name ↑, Score ↓</option>
          </select>
        </label>
        <div className="multi-key-table-wrap">
          <table className="multi-key-table">
            <thead><tr><th>Record</th><th>Name</th><th>Department</th><th>Score</th></tr></thead>
            <tbody>
              {model.records.map((record) => (
                <tr key={record.id} className={event?.focus.recordIds.includes(record.id) ? "is-active" : ""}>
                  <td>{record.id}</td><td>{record.name}</td><td>{record.department}</td><td>{record.score}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="lab-event-message" aria-live="polite">{event?.message ?? "Choose a key order, then step through stable merge sort."}</p>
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
        <div className="lab-progress-track" role="progressbar" aria-label="Multi-key sort progress" aria-valuemin={0} aria-valuemax={trace.events.length} aria-valuenow={step}>
          <span style={{ width: (trace.events.length ? (step / trace.events.length) * 100 : 0) + "%" }} />
        </div>
        <div className="lab-metrics">
          <span><strong>{event?.comparisons ?? 0}</strong> record comparisons</span>
          <span><strong>{event?.writes ?? 0}</strong> record writes</span>
          {complete ? <span className="lab-result-found">Stable ordering complete</span> : null}
        </div>
      </section>

      <section className="lab-explanation">
        <div><p className="eyebrow">What to observe</p><h2>Comparator order and stability</h2></div>
        <p>The first key decides most comparisons. Later keys break ties only when earlier keys are equal. If all keys tie, stable merge sort chooses the left-side record first, preserving the original order of equal-key records.</p>
      </section>
    </div>
  );
}
