import type { HeapVisualizationModel, VisualizationEvent, VisualizationTrace } from "./types";

export type HeapMode = "min" | "max";
export type HeapOperation =
  | { type: "insert"; value: number }
  | { type: "extract" }
  | { type: "peek" }
  | { type: "build"; values: number[] };

function validateValues(values: number[]): void {
  if (!Array.isArray(values) || values.length > 31) throw new Error("Heap input must contain at most 31 values.");
  if (values.some((value) => !Number.isFinite(value))) throw new Error("Heap values must be finite numbers.");
}

function clone(model: HeapVisualizationModel): HeapVisualizationModel {
  return { ...model, values: [...model.values], activeIndices: [...model.activeIndices], sortedIndices: [...model.sortedIndices] };
}

export function createHeapTrace(mode: HeapMode, operations: HeapOperation[]): VisualizationTrace<HeapVisualizationModel> {
  if (mode !== "min" && mode !== "max") throw new Error("Heap mode must be min or max.");
  if (!Array.isArray(operations) || operations.length === 0 || operations.length > 40) throw new Error("Provide between 1 and 40 heap operations.");
  const values: number[] = [];
  const model: HeapVisualizationModel = { kind: "heap", mode, values: [], activeIndices: [], sortedIndices: [], lastOperation: "none", extractedValue: null };
  const initialModel = clone(model);
  const events: VisualizationEvent<HeapVisualizationModel>[] = [];
  let comparisons = 0;
  let writes = 0;
  const higherPriority = (a: number, b: number) => mode === "min" ? a < b : a > b;
  const record = (type: VisualizationEvent<HeapVisualizationModel>["type"], indices: number[], message: string) => {
    model.values = [...values];
    events.push({ sequence: events.length, type, model: clone(model), focus: { indices: [...indices] }, message, comparisons, writes });
  };
  const swap = (a: number, b: number) => {
    [values[a], values[b]] = [values[b], values[a]];
    writes += 2;
    model.activeIndices = [a, b];
    record("swap", [a, b], "Swap the two values to restore the heap invariant.");
  };
  const siftUp = (start: number) => {
    let index = start;
    while (index > 0) {
      const parent = Math.floor((index - 1) / 2);
      comparisons += 1;
      record("heapify-up", [parent, index], "Compare child " + values[index] + " with parent " + values[parent] + ".");
      if (!higherPriority(values[index], values[parent])) break;
      swap(parent, index);
      index = parent;
    }
  };
  const siftDown = (start: number) => {
    let index = start;
    while (true) {
      const left = index * 2 + 1;
      const right = left + 1;
      let best = index;
      if (left < values.length) {
        comparisons += 1;
        record("heapify-down", [index, left], "Compare node " + values[index] + " with left child " + values[left] + ".");
        if (higherPriority(values[left], values[best])) best = left;
      }
      if (right < values.length) {
        comparisons += 1;
        record("heapify-down", [best, right], "Compare current candidate " + values[best] + " with right child " + values[right] + ".");
        if (higherPriority(values[right], values[best])) best = right;
      }
      if (best === index) break;
      swap(index, best);
      index = best;
    }
  };

  record("initialize-heap", [], "Start with an empty " + mode + "-heap. Every parent must have priority over its children.");
  for (const operation of operations) {
    model.activeIndices = [];
    model.extractedValue = null;
    if (operation.type === "insert") {
      if (!Number.isFinite(operation.value)) throw new Error("Inserted heap values must be finite numbers.");
      if (values.length >= 31) throw new Error("Heap cannot contain more than 31 values.");
      values.push(operation.value);
      model.lastOperation = "insert";
      writes += 1;
      model.activeIndices = [values.length - 1];
      record("insert-node", [values.length - 1], "Insert " + operation.value + " at the next available leaf position.");
      siftUp(values.length - 1);
    } else if (operation.type === "extract") {
      model.lastOperation = "extract";
      if (values.length === 0) {
        record("complete", [], "Extract on an empty heap returns no value.");
        continue;
      }
      const extracted = values[0];
      model.extractedValue = extracted;
      const last = values.pop();
      writes += 1;
      if (values.length > 0 && last !== undefined) {
        values[0] = last;
        writes += 1;
        record("extract-node", [0], "Remove root " + extracted + " and move the last value " + last + " to the root.");
        siftDown(0);
      } else {
        record("extract-node", [], "Remove the only heap element " + extracted + ".");
      }
    } else if (operation.type === "peek") {
      model.lastOperation = "peek";
      model.extractedValue = values[0] ?? null;
      record("peek", values.length ? [0] : [], values.length ? "Peek returns root " + values[0] + " without modifying the heap." : "Peek on an empty heap returns no value.");
    } else {
      validateValues(operation.values);
      values.splice(0, values.length, ...operation.values);
      model.lastOperation = "build";
      writes += values.length;
      record("build-heap", values.map((_, index) => index), "Load the input array. Bottom-up heap construction begins at the last non-leaf node.");
      for (let index = Math.floor(values.length / 2) - 1; index >= 0; index -= 1) siftDown(index);
    }
    model.activeIndices = [];
    record("complete", [], "Operation complete. The heap property is restored.");
  }
  model.values = [...values];
  model.activeIndices = [];
  return { algorithm: mode + "-heap", initialModel, events, finalModel: clone(model), comparisons, writes };
}

export const DEFAULT_HEAP_OPERATIONS: HeapOperation[] = [
  { type: "insert", value: 42 }, { type: "insert", value: 18 },
  { type: "insert", value: 35 }, { type: "insert", value: 7 },
  { type: "insert", value: 26 }, { type: "insert", value: 12 },
  { type: "peek" }, { type: "extract" },
];
