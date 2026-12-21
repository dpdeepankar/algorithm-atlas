import type {
  AlgorithmTrace,
  ArrayVisualizationModel,
  VisualizationEvent,
  VisualizationTrace,
} from "./types";

export function toArrayVisualizationTrace(trace: AlgorithmTrace): VisualizationTrace<ArrayVisualizationModel> {
  return {
    algorithm: trace.algorithm,
    initialModel: { kind: "array", values: [...trace.initialValues] },
    events: trace.events.map((event): VisualizationEvent<ArrayVisualizationModel> => ({
      sequence: event.sequence,
      type: event.type,
      model: { kind: "array", values: [...event.values] },
      focus: { indices: [...event.indices] },
      message: event.message,
      comparisons: event.comparisons,
      writes: event.writes,
    })),
    finalModel: { kind: "array", values: [...trace.result] },
    comparisons: trace.comparisons,
    writes: trace.writes,
  };
}
