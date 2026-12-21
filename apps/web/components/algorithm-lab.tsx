"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight, Pause, Play, RotateCcw, Shuffle } from "lucide-react";
import { createSearchingTrace, createSortingTrace, generateArrayInput, ARRAY_GENERATOR_VERSION } from "../../../packages/algorithm-engine/src";
import type { AlgorithmId, AlgorithmTrace, ArrayGenerationConfig, SearchingAlgorithm, SortingAlgorithm } from "../../../packages/algorithm-engine/src";
import { getAlgorithmDefinition } from "@/lib/lab-catalog";

const DEFAULT_CONFIG: ArrayGenerationConfig = { seed: 20261221, size: 8, min: 10, max: 99 };
const DEFAULT_VALUES = [68, 34, 82, 19, 53, 91, 27, 46];
const SORTED_VALUES = [12, 19, 27, 34, 46, 53, 68, 82, 91];

function valuesForAlgorithm(algorithm: AlgorithmId, values: number[]): number[] {
  return algorithm === "binary-search" ? [...values].sort((a, b) => a - b) : values;
}

function buildTrace(algorithm: AlgorithmId, values: number[], target: number): AlgorithmTrace {
  if (algorithm === "linear-search" || algorithm === "binary-search") {
    return createSearchingTrace(algorithm as SearchingAlgorithm, values, target);
  }
  return createSortingTrace(algorithm as SortingAlgorithm, values);
}

function readConfigFromUrl(): ArrayGenerationConfig | null {
  const params = new URLSearchParams(window.location.search);
  if (!["seed", "size", "min", "max", "generator"].some((key) => params.has(key))) return null;

  const generator = params.get("generator");
  if (generator && generator !== ARRAY_GENERATOR_VERSION) {
    throw new Error("This experiment uses an unsupported generator version.");
  }

  const config = {
    seed: Number(params.get("seed")),
    size: Number(params.get("size")),
    min: Number(params.get("min")),
    max: Number(params.get("max")),
  };
  if (["seed", "size", "min", "max"].some((key) => !params.has(key))) {
    throw new Error("Experiment URL is incomplete. It must include seed, size, min, and max.");
  }
  generateArrayInput(config);
  return config;
}

function writeConfigToUrl(config: ArrayGenerationConfig): void {
  const params = new URLSearchParams(window.location.search);
  params.set("seed", String(config.seed));
  params.set("size", String(config.size));
  params.set("min", String(config.min));
  params.set("max", String(config.max));
  params.set("generator", ARRAY_GENERATOR_VERSION);
  window.history.replaceState(null, "", window.location.pathname + "?" + params.toString());
}

export function AlgorithmLab({ algorithm }: { algorithm: AlgorithmId }) {
  const definition = getAlgorithmDefinition(algorithm);
  const initialValues = algorithm === "binary-search" ? SORTED_VALUES : DEFAULT_VALUES;
  const [values, setValues] = useState(initialValues);
  const [config, setConfig] = useState(DEFAULT_CONFIG);
  const [seedDraft, setSeedDraft] = useState(String(DEFAULT_CONFIG.seed));
  const [sizeDraft, setSizeDraft] = useState(String(DEFAULT_CONFIG.size));
  const [minDraft, setMinDraft] = useState(String(DEFAULT_CONFIG.min));
  const [maxDraft, setMaxDraft] = useState(String(DEFAULT_CONFIG.max));
  const [generationError, setGenerationError] = useState("");
  const [target, setTarget] = useState("46");
  const [step, setStep] = useState(0);
  const [speed, setSpeed] = useState(650);
  const [playing, setPlaying] = useState(false);
  const trace = useMemo(() => buildTrace(algorithm, values, Number(target)), [algorithm, values, target]);
  const event = trace.events[step - 1];
  const visibleValues = event?.values ?? trace.initialValues;
  const activeIndices = event?.indices ?? [];
  const isSearching = algorithm === "linear-search" || algorithm === "binary-search";
  const complete = step >= trace.events.length;
  const targetFound = trace.events.some((item, index) => item.type === "found" && index < step);
  const maxMagnitude = Math.max(1, ...visibleValues.map((value) => Math.abs(value)));

  useEffect(() => {
    try {
      const urlConfig = readConfigFromUrl();
      if (!urlConfig) return;
      const generated = generateArrayInput(urlConfig);
      setConfig(urlConfig);
      setSeedDraft(String(urlConfig.seed));
      setSizeDraft(String(urlConfig.size));
      setMinDraft(String(urlConfig.min));
      setMaxDraft(String(urlConfig.max));
      setValues(valuesForAlgorithm(algorithm, generated.values));
      setGenerationError("");
    } catch (error) {
      setGenerationError(error instanceof Error ? error.message : "Unable to restore this experiment.");
    }
  }, [algorithm]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      const nextStep = Math.min(step + 1, trace.events.length);
      setStep(nextStep);
      if (nextStep >= trace.events.length) setPlaying(false);
    }, speed);
    return () => window.clearTimeout(timer);
  }, [playing, step, speed, trace.events.length]);

  function applyGeneration(nextConfig: ArrayGenerationConfig) {
    try {
      const generated = generateArrayInput(nextConfig);
      setPlaying(false);
      setStep(0);
      setConfig(nextConfig);
      setSeedDraft(String(nextConfig.seed));
      setSizeDraft(String(nextConfig.size));
      setMinDraft(String(nextConfig.min));
      setMaxDraft(String(nextConfig.max));
      setValues(valuesForAlgorithm(algorithm, generated.values));
      setGenerationError("");
      writeConfigToUrl(nextConfig);
    } catch (error) {
      setGenerationError(error instanceof Error ? error.message : "Unable to generate input.");
    }
  }

  function generateFromDrafts() {
    applyGeneration({
      seed: Number(seedDraft),
      size: Number(sizeDraft),
      min: Number(minDraft),
      max: Number(maxDraft),
    });
  }

  function randomize() {
    const nextSeed = config.seed === 0xffff_ffff ? 0 : config.seed + 1;
    applyGeneration({ ...config, seed: nextSeed });
  }

  function reset() {
    setPlaying(false);
    setStep(0);
  }

  if (!definition) return null;

  return (
    <div className="container lab-detail-page">
      <Link href="/labs" className="course-back-link"><ArrowLeft size={14} aria-hidden="true" /> All labs</Link>
      <header className="lab-detail-header">
        <p className="eyebrow">Interactive lab / {definition.category}</p>
        <h1>{definition.name}</h1>
        <p>{definition.description}</p>
        <div className="lab-complexity">
          <span><strong>Time</strong>{definition.timeComplexity}</span>
          <span><strong>Auxiliary space</strong>{definition.spaceComplexity}</span>
          {definition.requiresSortedInput ? <span><strong>Precondition</strong>Ascending input</span> : null}
        </div>
      </header>

      <section className="lab-workspace surface-card" aria-label="Algorithm visualizer">
        <div className="lab-workspace-heading">
          <div><p className="eyebrow">Execution state</p><h2>{event?.type ? event.type[0].toUpperCase() + event.type.slice(1) : "Ready to run"}</h2></div>
          <span className="lab-step-count">Step {step} / {trace.events.length}</span>
        </div>

        <div className="lab-array" role="group" aria-label="Array values">
          {visibleValues.map((value, index) => (
            <div
              className={"lab-array-item " + (activeIndices.includes(index) ? "is-" + (event?.type ?? "active") : "")}
              key={index}
              style={{ height: Math.max(52, (Math.abs(value) / maxMagnitude) * 145) + "px" }}
            >
              <strong>{value}</strong><span>{index}</span>
            </div>
          ))}
        </div>

        <p className="lab-event-message" aria-live="polite">{event?.message ?? "Choose Play or Step to inspect the algorithm one operation at a time."}</p>

        {isSearching ? (
          <label className="lab-target-control">Target value
            <input aria-label="Target value" type="number" value={target} onChange={(e) => { setPlaying(false); setStep(0); setTarget(e.target.value); }} />
          </label>
        ) : null}

        <section className="lab-generation-controls" aria-label="Reproducible input configuration">
          <div className="lab-generation-fields">
            <label>Seed<input aria-label="Seed" type="number" min="0" max="4294967295" step="1" value={seedDraft} onChange={(e) => setSeedDraft(e.target.value)} /></label>
            <label>Array size<input aria-label="Array size" type="number" min="1" max="40" step="1" value={sizeDraft} onChange={(e) => setSizeDraft(e.target.value)} /></label>
            <label>Minimum<input aria-label="Minimum value" type="number" step="1" value={minDraft} onChange={(e) => setMinDraft(e.target.value)} /></label>
            <label>Maximum<input aria-label="Maximum value" type="number" step="1" value={maxDraft} onChange={(e) => setMaxDraft(e.target.value)} /></label>
          </div>
          <div className="lab-generation-actions">
            <button className="button-secondary" type="button" onClick={generateFromDrafts}>Generate from seed</button>
            <button className="button-secondary" type="button" onClick={randomize}><Shuffle size={14} /> New seed</button>
          </div>
          <p className="lab-generation-note">Generator: {ARRAY_GENERATOR_VERSION}. Same seed and bounds reproduce the same input.</p>
          {generationError ? <p className="lab-generation-error" role="alert">{generationError}</p> : null}
        </section>

        <div className="lab-controls">
          <button className="button-primary" type="button" onClick={() => complete ? reset() : setPlaying((value) => !value)} disabled={trace.events.length === 0}>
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

        <div className="lab-progress-track" role="progressbar" aria-label="Execution progress" aria-valuemin={0} aria-valuemax={trace.events.length} aria-valuenow={step}>
          <span style={{ width: (trace.events.length ? (step / trace.events.length) * 100 : 0) + "%" }} />
        </div>

        <div className="lab-metrics">
          <span><strong>{event?.comparisons ?? 0}</strong> comparisons</span>
          <span><strong>{event?.writes ?? 0}</strong> writes / swaps</span>
          {targetFound ? <span className="lab-result-found">Target found</span> : null}
          {complete && algorithm.endsWith("sort") ? <span className="lab-result-found">Sorted correctly</span> : null}
          {complete && isSearching && !trace.events.some((item) => item.type === "found") ? <span>Target not found</span> : null}
        </div>
      </section>

      <section className="lab-explanation">
        <div><p className="eyebrow">What to observe</p><h2>Reason about each operation</h2></div>
        <p>Each step is a deterministic event containing a complete state snapshot. Move backward or forward without re-running the algorithm. The counters describe work performed up to the selected event, not an estimate based on animation time.</p>
      </section>
    </div>
  );
}
