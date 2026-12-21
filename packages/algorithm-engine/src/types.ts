export type SortingAlgorithm = "bubble-sort" | "selection-sort" | "insertion-sort";
export type SearchingAlgorithm = "linear-search" | "binary-search";
export type AlgorithmId = SortingAlgorithm | SearchingAlgorithm;
export type TraceEventType = "compare" | "swap" | "write" | "found" | "not-found" | "complete";

export type TraceEvent = {
  sequence: number;
  type: TraceEventType;
  values: number[];
  indices: number[];
  message: string;
  comparisons: number;
  writes: number;
};

export type AlgorithmTrace = {
  algorithm: AlgorithmId;
  initialValues: number[];
  target?: number;
  events: TraceEvent[];
  result: number[];
  comparisons: number;
  writes: number;
};

export type AlgorithmDefinition = {
  id: AlgorithmId;
  name: string;
  category: "Sorting" | "Searching";
  description: string;
  timeComplexity: string;
  spaceComplexity: string;
  requiresSortedInput: boolean;
};
