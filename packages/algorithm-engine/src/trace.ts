import type { TraceEvent, TraceEventType } from "./types";

export function createEventRecorder(initialValues: number[]) {
  let comparisons = 0;
  let writes = 0;
  const events: TraceEvent[] = [];

  function record(
    type: TraceEventType,
    values: number[],
    indices: number[],
    message: string,
  ) {
    if (type === "compare") comparisons += 1;
    if (type === "swap" || type === "write") writes += type === "swap" ? 2 : 1;
    events.push({
      sequence: events.length,
      type,
      values: [...values],
      indices: [...indices],
      message,
      comparisons,
      writes,
    });
  }

  return {
    record,
    finish(values: number[]) {
      record("complete", values, [], "Execution complete.");
      return {
        events,
        result: [...values],
        comparisons,
        writes,
      };
    },
  };
}

export function validateInput(values: number[]): number[] {
  if (!Array.isArray(values) || values.length === 0) {
    throw new Error("Provide at least one value.");
  }
  if (values.length > 40) {
    throw new Error("A trace can contain at most 40 values.");
  }
  if (values.some((value) => !Number.isFinite(value))) {
    throw new Error("All values must be finite numbers.");
  }
  return [...values];
}
