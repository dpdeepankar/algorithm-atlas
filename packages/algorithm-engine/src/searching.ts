import { createEventRecorder, validateInput } from "./trace";
import type { AlgorithmTrace, SearchingAlgorithm } from "./types";

export function createSearchingTrace(
  algorithm: SearchingAlgorithm,
  input: number[],
  target: number,
): AlgorithmTrace {
  const values = validateInput(input);
  if (!Number.isFinite(target)) throw new Error("Target must be a finite number.");
  if (algorithm === "binary-search" && values.some((value, index) => index > 0 && values[index - 1] > value)) {
    throw new Error("Binary search requires input sorted in ascending order.");
  }

  const initialValues = [...values];
  const recorder = createEventRecorder(initialValues);
  let found = false;

  if (algorithm === "linear-search") {
    for (let index = 0; index < values.length; index += 1) {
      recorder.record("compare", values, [index], `Compare index ${index}: ${values[index]} with target ${target}.`);
      if (values[index] === target) {
        found = true;
        recorder.record("found", values, [index], `Target ${target} found at index ${index}.`);
        break;
      }
    }
  } else {
    let low = 0;
    let high = values.length - 1;
    while (low <= high) {
      const middle = low + Math.floor((high - low) / 2);
      recorder.record("compare", values, [middle], `Check middle index ${middle}: ${values[middle]} against target ${target} (range ${low}–${high}).`);
      if (values[middle] === target) {
        found = true;
        recorder.record("found", values, [middle], `Target ${target} found at index ${middle}.`);
        break;
      }
      if (values[middle] < target) low = middle + 1;
      else high = middle - 1;
    }
  }

  if (!found) recorder.record("not-found", values, [], `Target ${target} was not found.`);
  const completed = recorder.finish(values);
  return {
    algorithm,
    initialValues,
    target,
    ...completed,
  };
}
