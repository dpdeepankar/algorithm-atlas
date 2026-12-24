export type ExternalSortRun = { id: string; values: number[] };
export type ExternalSortModel = {
  kind: "external-sort";
  input: number[];
  memoryCapacity: number;
  fanIn: number;
  phase: "run-generation" | "multiway-merge" | "complete";
  runs: ExternalSortRun[];
  currentChunk: number[];
  activeRunIds: string[];
  runPointers: Record<string, number>;
  output: number[];
  pass: number;
};
export type ExternalSortEvent = {
  sequence: number;
  type: "read-run" | "generate-run" | "compare-heads" | "write-output" | "merge-run" | "finish-pass" | "complete";
  model: ExternalSortModel;
  focus: { runIds: string[]; values: number[] };
  message: string;
  comparisons: number;
  writes: number;
};
export type ExternalSortTrace = {
  algorithm: "external-sorting";
  initialModel: ExternalSortModel;
  events: ExternalSortEvent[];
  finalModel: ExternalSortModel;
  comparisons: number;
  writes: number;
};

export const DEFAULT_EXTERNAL_SORT_INPUT = [42, 7, 19, 3, 31, 12, 25, 1, 38, 16, 29, 5, 22, 9, 34, 14];

function cloneModel(model: ExternalSortModel): ExternalSortModel {
  return {
    ...model,
    input: [...model.input],
    runs: model.runs.map((run) => ({ id: run.id, values: [...run.values] })),
    currentChunk: [...model.currentChunk],
    activeRunIds: [...model.activeRunIds],
    runPointers: { ...model.runPointers },
    output: [...model.output],
  };
}

function validate(input: number[], memoryCapacity: number, fanIn: number): void {
  if (!Array.isArray(input) || input.length === 0 || input.length > 64) {
    throw new Error("External sort input must contain between 1 and 64 values.");
  }
  if (input.some((value) => !Number.isFinite(value))) throw new Error("External sort values must be finite numbers.");
  if (!Number.isInteger(memoryCapacity) || memoryCapacity < 2 || memoryCapacity > 8) {
    throw new Error("Memory capacity must be an integer between 2 and 8 records.");
  }
  if (!Number.isInteger(fanIn) || fanIn < 2 || fanIn > 4) {
    throw new Error("Merge fan-in must be an integer between 2 and 4 runs.");
  }
}

/**
 * External merge sort simulation. It materialises bounded in-memory sorted
 * runs, then merges at most fanIn runs at a time. Events expose I/O boundaries
 * and every output selection from the current run heads.
 */
export function createExternalSortTrace(
  input: number[],
  memoryCapacity = 4,
  fanIn = 2,
): ExternalSortTrace {
  validate(input, memoryCapacity, fanIn);
  const model: ExternalSortModel = {
    kind: "external-sort",
    input: [...input],
    memoryCapacity,
    fanIn,
    phase: "run-generation",
    runs: [],
    currentChunk: [],
    activeRunIds: [],
    runPointers: {},
    output: [],
    pass: 0,
  };
  const initialModel = cloneModel(model);
  const events: ExternalSortEvent[] = [];
  let comparisons = 0;
  let writes = 0;

  const emit = (
    type: ExternalSortEvent["type"],
    message: string,
    runIds: string[] = [],
    values: number[] = [],
  ) => {
    events.push({
      sequence: events.length,
      type,
      model: cloneModel(model),
      focus: { runIds: [...runIds], values: [...values] },
      message,
      comparisons,
      writes,
    });
  };

  // Phase 1: read at most memoryCapacity records and sort each chunk in memory.
  for (let offset = 0; offset < input.length; offset += memoryCapacity) {
    const chunk = input.slice(offset, offset + memoryCapacity);
    model.currentChunk = [...chunk];
    emit("read-run", `Read records ${offset + 1}–${offset + chunk.length} into the memory buffer (capacity ${memoryCapacity}).`, [], chunk);
    const sorted = [...chunk].sort((left, right) => left - right);
    const run: ExternalSortRun = { id: `R${model.runs.length + 1}`, values: sorted };
    model.runs.push(run);
    writes += sorted.length;
    model.currentChunk = [];
    emit("generate-run", `Sort the in-memory chunk and write sorted run ${run.id} to external storage.`, [run.id], sorted);
  }

  // Phase 2: merge groups of at most fanIn runs until one sorted run remains.
  while (model.runs.length > 1) {
    model.phase = "multiway-merge";
    model.pass += 1;
    const passRuns = model.runs.map((run) => ({ id: run.id, values: [...run.values] }));
    const nextRuns: ExternalSortRun[] = [];

    for (let offset = 0; offset < passRuns.length; offset += fanIn) {
      const group = passRuns.slice(offset, offset + fanIn);
      if (group.length === 1) {
        nextRuns.push(group[0]);
        continue;
      }

      model.activeRunIds = group.map((run) => run.id);
      model.runPointers = Object.fromEntries(group.map((run) => [run.id, 0]));
      model.output = [];
      emit("merge-run", `Start pass ${model.pass}: merge ${group.map((run) => run.id).join(", ")} using a ${fanIn}-way merge.`, model.activeRunIds);

      while (true) {
        let candidate: ExternalSortRun | null = null;
        for (const run of group) {
          const pointer = model.runPointers[run.id];
          if (pointer >= run.values.length) continue;
          if (!candidate) {
            candidate = run;
            continue;
          }
          const candidateValue = candidate.values[model.runPointers[candidate.id]];
          const runValue = run.values[pointer];
          comparisons += 1;
          emit("compare-heads", `Compare head ${runValue} from ${run.id} with head ${candidateValue} from ${candidate.id}.`, [candidate.id, run.id], [candidateValue, runValue]);
          if (runValue < candidateValue) candidate = run;
        }
        if (!candidate) break;
        const value = candidate.values[model.runPointers[candidate.id]];
        model.output.push(value);
        model.runPointers[candidate.id] += 1;
        writes += 1;
        emit("write-output", `Write the smallest available head ${value} to the merged output.`, [candidate.id], [value]);
      }

      const merged: ExternalSortRun = { id: `P${model.pass}-R${nextRuns.length + 1}`, values: [...model.output] };
      nextRuns.push(merged);
      emit("merge-run", `Finish ${merged.id}; it contains ${merged.values.length} records.`, group.map((run) => run.id), merged.values);
    }

    model.runs = nextRuns;
    model.activeRunIds = [];
    model.runPointers = {};
    emit("finish-pass", `Pass ${model.pass} complete. ${model.runs.length} sorted run(s) remain.`, model.runs.map((run) => run.id));
  }

  model.phase = "complete";
  model.activeRunIds = [];
  model.output = [...(model.runs[0]?.values ?? [])];
  emit("complete", `External merge sort complete in ${model.pass} merge pass(es). The final file is sorted.`, model.runs.map((run) => run.id), model.output);
  return { algorithm: "external-sorting", initialModel, events, finalModel: cloneModel(model), comparisons, writes };
}
