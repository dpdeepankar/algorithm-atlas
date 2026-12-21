export type SortingAlgorithm = "bubble-sort" | "selection-sort" | "insertion-sort";
export type SearchingAlgorithm = "linear-search" | "binary-search";
export type AlgorithmId = SortingAlgorithm | SearchingAlgorithm;
export type LabId = AlgorithmId | "binary-search-tree";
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
  id: LabId;
  name: string;
  category: "Sorting" | "Searching" | "Trees";
  description: string;
  timeComplexity: string;
  spaceComplexity: string;
  requiresSortedInput: boolean;
};

export type ArrayVisualizationModel = {
  kind: "array";
  values: number[];
};

export type TreeVisualizationNode = {
  id: string;
  value: number;
  parentId: string | null;
  leftId: string | null;
  rightId: string | null;
};

export type TreeVisualizationModel = {
  kind: "tree";
  rootId: string | null;
  nodes: TreeVisualizationNode[];
};

export type GraphVisualizationNode = {
  id: string;
  label: string;
};

export type GraphVisualizationEdge = {
  id: string;
  source: string;
  target: string;
  weight?: number;
};

export type GraphVisualizationModel = {
  kind: "graph";
  directed: boolean;
  nodes: GraphVisualizationNode[];
  edges: GraphVisualizationEdge[];
};

export type DPCell = {
  value: number | string | null;
  status: "unvisited" | "active" | "computed";
};

export type DPTableVisualizationModel = {
  kind: "dp-table";
  rows: number;
  columns: number;
  cells: DPCell[][];
};

export type VisualizationModel =
  | ArrayVisualizationModel
  | TreeVisualizationModel
  | GraphVisualizationModel
  | DPTableVisualizationModel;

export type VisualizationEventType =
  | TraceEventType
  | "compare-node"
  | "insert-node"
  | "duplicate-value"
  | "visit-node"
  | "explore-edge"
  | "enqueue"
  | "dequeue"
  | "relax-edge"
  | "evaluate-cell"
  | "read-dependency"
  | "memo-hit"
  | "memo-miss"
  | "choose-transition";

export type VisualizationFocus = {
  indices?: number[];
  nodeIds?: string[];
  edgeIds?: string[];
  cells?: Array<{ row: number; column: number }>;
};

export type VisualizationEvent<Model extends VisualizationModel = VisualizationModel> = {
  sequence: number;
  type: VisualizationEventType;
  model: Model;
  focus: VisualizationFocus;
  message: string;
  comparisons: number;
  writes: number;
};

export type VisualizationTrace<Model extends VisualizationModel = VisualizationModel> = {
  algorithm: string;
  initialModel: Model;
  events: VisualizationEvent<Model>[];
  finalModel: Model;
  comparisons: number;
  writes: number;
};
