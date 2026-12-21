import { createEventRecorder, validateInput } from "./trace";
import type { AlgorithmTrace, SortingAlgorithm } from "./types";

export function createSortingTrace(
  algorithm: SortingAlgorithm,
  input: number[],
): AlgorithmTrace {
  const values = validateInput(input);
  const initialValues = [...values];
  const recorder = createEventRecorder(initialValues);

  if (algorithm === "bubble-sort") {
    for (let end = values.length - 1; end > 0; end -= 1) {
      let swapped = false;
      for (let index = 0; index < end; index += 1) {
        recorder.record("compare", values, [index, index + 1], `Compare ${values[index]} and ${values[index + 1]}.`);
        if (values[index] > values[index + 1]) {
          [values[index], values[index + 1]] = [values[index + 1], values[index]];
          swapped = true;
          recorder.record("swap", values, [index, index + 1], `Swap ${values[index + 1]} and ${values[index]}.`);
        }
      }
      if (!swapped) break;
    }
  } else if (algorithm === "selection-sort") {
    for (let start = 0; start < values.length - 1; start += 1) {
      let minimum = start;
      for (let index = start + 1; index < values.length; index += 1) {
        recorder.record("compare", values, [minimum, index], `Compare candidate ${values[minimum]} with ${values[index]}.`);
        if (values[index] < values[minimum]) minimum = index;
      }
      if (minimum !== start) {
        [values[start], values[minimum]] = [values[minimum], values[start]];
        recorder.record("swap", values, [start, minimum], `Place minimum value ${values[start]} at position ${start}.`);
      }
    }
  } else {
    for (let index = 1; index < values.length; index += 1) {
      const current = values[index];
      let cursor = index - 1;
      while (cursor >= 0) {
        recorder.record("compare", values, [cursor, cursor + 1], `Compare ${values[cursor]} with key ${current}.`);
        if (values[cursor] <= current) break;
        values[cursor + 1] = values[cursor];
        recorder.record("write", values, [cursor + 1], `Shift ${values[cursor]} one position right.`);
        cursor -= 1;
      }
      values[cursor + 1] = current;
      recorder.record("write", values, [cursor + 1], `Insert key ${current} at position ${cursor + 1}.`);
    }
  }

  const completed = recorder.finish(values);
  return {
    algorithm,
    initialValues,
    ...completed,
  };
}
