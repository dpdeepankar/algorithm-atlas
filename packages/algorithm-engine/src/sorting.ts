import { createEventRecorder, validateInput } from "./trace";
import type { AlgorithmTrace, SortingAlgorithm } from "./types";

function mergeSort(values: number[], recorder: ReturnType<typeof createEventRecorder>, low: number, high: number): void {
  if (low >= high) return;
  const middle = Math.floor((low + high) / 2);
  mergeSort(values, recorder, low, middle);
  mergeSort(values, recorder, middle + 1, high);

  const merged: number[] = [];
  let left = low;
  let right = middle + 1;
  while (left <= middle && right <= high) {
    recorder.record("compare", values, [left, right], "Compare " + values[left] + " and " + values[right] + " while merging.");
    if (values[left] <= values[right]) merged.push(values[left++]);
    else merged.push(values[right++]);
  }
  while (left <= middle) merged.push(values[left++]);
  while (right <= high) merged.push(values[right++]);

  for (let offset = 0; offset < merged.length; offset += 1) {
    values[low + offset] = merged[offset];
    recorder.record("write", values, [low + offset], "Write " + merged[offset] + " into merged position " + (low + offset) + ".");
  }
}

function quickSort(values: number[], recorder: ReturnType<typeof createEventRecorder>, initialLow: number, initialHigh: number): void {
  let low = initialLow;
  let high = initialHigh;
  while (low < high) {
    const pivot = values[Math.floor((low + high) / 2)];
    let less = low;
    let scan = low;
    let greater = high;

    while (scan <= greater) {
      recorder.record("compare", values, [scan], "Compare " + values[scan] + " with pivot " + pivot + ".");
      if (values[scan] < pivot) {
        if (less !== scan) {
          [values[less], values[scan]] = [values[scan], values[less]];
          recorder.record("swap", values, [less, scan], "Move a value smaller than the pivot into the left partition.");
        }
        less += 1;
        scan += 1;
      } else if (values[scan] > pivot) {
        if (scan !== greater) {
          [values[scan], values[greater]] = [values[greater], values[scan]];
          recorder.record("swap", values, [scan, greater], "Move a value greater than the pivot into the right partition.");
        }
        greater -= 1;
      } else {
        scan += 1;
      }
    }

    // Recurse only into the smaller side; iterate over the larger side to bound stack depth.
    if (less - low < high - greater) {
      if (low < less - 1) quickSort(values, recorder, low, less - 1);
      low = greater + 1;
    } else {
      if (greater + 1 < high) quickSort(values, recorder, greater + 1, high);
      high = less - 1;
    }
  }
}

function heapSort(values: number[], recorder: ReturnType<typeof createEventRecorder>): void {
  const siftDown = (start: number, end: number): void => {
    let root = start;
    while (root * 2 + 1 <= end) {
      let child = root * 2 + 1;
      const right = child + 1;
      if (right <= end) {
        recorder.record("compare", values, [child, right], "Compare the left and right children to select the larger heap child.");
        if (values[right] > values[child]) child = right;
      }
      recorder.record("compare", values, [root, child], "Compare the parent with the larger child to restore max-heap order.");
      if (values[root] >= values[child]) return;
      [values[root], values[child]] = [values[child], values[root]];
      recorder.record("swap", values, [root, child], "Move the larger child above its parent.");
      root = child;
    }
  };

  for (let start = Math.floor(values.length / 2) - 1; start >= 0; start -= 1) {
    siftDown(start, values.length - 1);
  }
  recorder.record("write", values, [], "Max heap built. Repeatedly move its root into the sorted suffix.");
  for (let end = values.length - 1; end > 0; end -= 1) {
    [values[0], values[end]] = [values[end], values[0]];
    recorder.record("swap", values, [0, end], "Move the maximum value to its final position at the end of the active heap.");
    siftDown(0, end - 1);
  }
}

export function createSortingTrace(algorithm: SortingAlgorithm, input: number[]): AlgorithmTrace {
  const values = validateInput(input);
  const initialValues = [...values];
  const recorder = createEventRecorder();

  if (algorithm === "bubble-sort") {
    for (let end = values.length - 1; end > 0; end -= 1) {
      let swapped = false;
      for (let index = 0; index < end; index += 1) {
        recorder.record("compare", values, [index, index + 1], "Compare " + values[index] + " and " + values[index + 1] + ".");
        if (values[index] > values[index + 1]) {
          [values[index], values[index + 1]] = [values[index + 1], values[index]];
          swapped = true;
          recorder.record("swap", values, [index, index + 1], "Swap " + values[index + 1] + " and " + values[index] + ".");
        }
      }
      if (!swapped) break;
    }
  } else if (algorithm === "selection-sort") {
    for (let start = 0; start < values.length - 1; start += 1) {
      let minimum = start;
      for (let index = start + 1; index < values.length; index += 1) {
        recorder.record("compare", values, [minimum, index], "Compare candidate " + values[minimum] + " with " + values[index] + ".");
        if (values[index] < values[minimum]) minimum = index;
      }
      if (minimum !== start) {
        [values[start], values[minimum]] = [values[minimum], values[start]];
        recorder.record("swap", values, [start, minimum], "Place minimum value " + values[start] + " at position " + start + ".");
      }
    }
  } else if (algorithm === "insertion-sort") {
    for (let index = 1; index < values.length; index += 1) {
      const current = values[index];
      let cursor = index - 1;
      while (cursor >= 0) {
        recorder.record("compare", values, [cursor, cursor + 1], "Compare " + values[cursor] + " with key " + current + ".");
        if (values[cursor] <= current) break;
        values[cursor + 1] = values[cursor];
        recorder.record("write", values, [cursor + 1], "Shift " + values[cursor] + " one position right.");
        cursor -= 1;
      }
      values[cursor + 1] = current;
      recorder.record("write", values, [cursor + 1], "Insert key " + current + " at position " + (cursor + 1) + ".");
    }
  } else if (algorithm === "merge-sort") {
    mergeSort(values, recorder, 0, values.length - 1);
  } else if (algorithm === "heap-sort") {
    heapSort(values, recorder);
  } else {
    quickSort(values, recorder, 0, values.length - 1);
  }

  return { algorithm, initialValues, ...recorder.finish(values) };
}
