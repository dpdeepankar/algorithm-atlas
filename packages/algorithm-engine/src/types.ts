export type SortingAlgorithm = "bubble-sort" | "selection-sort" | "insertion-sort";
export type SearchingAlgorithm = "linear-search" | "binary-search";
export type AlgorithmId = SortingAlgorithm | SearchingAlgorithm;
export type GraphTraversalAlgorithm = "breadth-first-search" | "depth-first-search";
export type LabId = AlgorithmId | "binary-search-tree" | GraphTraversalAlgorithm | "dijkstra" | "bellman-ford" | "floyd-warshall" | "minimum-spanning-tree" | "topological-sort" | "binary-heap" | "hash-table";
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
  category: "Sorting" | "Searching" | "Trees" | "Graphs" | "Data Structures";
  description: string;
  timeComplexity: string;
  spaceComplexity: string;
  requiresSortedInput: boolean;
};

export type ArrayVisualizationModel = { kind: "array"; values: number[] };
export type TreeVisualizationNode = { id: string; value: number; parentId: string | null; leftId: string | null; rightId: string | null };
export type TreeVisualizationModel = { kind: "tree"; rootId: string | null; nodes: TreeVisualizationNode[] };

export type GraphVisualizationNode = {
  id: string;
  label: string;
  status?: "unvisited" | "frontier" | "visited";
};

export type GraphVisualizationEdge = {
  id: string;
  source: string;
  target: string;
  weight?: number;
  status?: "unexplored" | "explored" | "selected" | "rejected";
};

export type GraphVisualizationModel = {
  kind: "graph";
  directed: boolean;
  nodes: GraphVisualizationNode[];
  edges: GraphVisualizationEdge[];
  frontier: string[];
  frontierMode: "queue" | "stack" | "priority-queue" | "edge-list";
  visitedOrder: string[];
  distances?: Record<string, number | null>;
  predecessors?: Record<string, string | null>;
  settledNodeIds?: string[];
  currentPass?: number;
  negativeCycleDetected?: boolean;
  negativeCycleNodeIds?: string[];
  selectedEdgeIds?: string[];
  rejectedEdgeIds?: string[];
  candidateEdgeIds?: string[];
  componentIds?: Record<string, string>;
  totalWeight?: number;
  componentCount?: number;
  currentEdgeId?: string | null;
  currentNodeId?: string | null;
  indegree?: Record<string, number>;
  topologicalOrder?: string[];
  cycleDetected?: boolean;
  cycleNodeIds?: string[];
  blockedNodeIds?: string[];
};

export type DPCell = { value: number | string | null; status: "unvisited" | "active" | "computed" };
export type DPTableVisualizationModel = {
  kind: "dp-table";
  rows: number;
  columns: number;
  labels: string[];
  nodeIds: string[];
  cells: DPCell[][];
  nextHops: Array<Array<string | null>>;
  negativeCyclePairs: boolean[][];
  currentIntermediate: number | null;
};
export type HeapVisualizationModel = { kind: "heap"; mode: "min" | "max"; values: number[]; activeIndices: number[]; sortedIndices: number[]; lastOperation: "none" | "insert" | "extract" | "peek" | "build"; extractedValue: number | null };\nexport type HashEntry = { key: string; value: string };\nexport type HashTableSlot = HashEntry | null | "deleted";\nexport type HashTableVisualizationModel = { kind: "hash-table"; strategy: "chaining" | "linear-probing"; capacity: number; buckets: HashEntry[][]; slots: HashTableSlot[]; size: number; loadFactor: number; activeIndices: number[]; lastResult: string | null };
export type VisualizationModel = ArrayVisualizationModel | TreeVisualizationModel | GraphVisualizationModel | DPTableVisualizationModel | HeapVisualizationModel | HashTableVisualizationModel;

export type VisualizationEventType =
  | TraceEventType
  | "compare-node"
  | "insert-node"
  | "duplicate-value"
  | "discover-node"
  | "push-stack"
  | "pop-stack"
  | "skip-visited"
  | "visit-node"
  | "explore-edge"
  | "enqueue"
  | "dequeue"
  | "relax-edge"
  | "settle-node"
  | "skip-stale-entry"
  | "initialize-distance"
  | "evaluate-cell"
  | "read-dependency"
  | "memo-hit"
  | "memo-miss"
  | "choose-transition"
  | "start-pass"
  | "finish-pass"
  | "detect-negative-cycle"
  | "choose-edge"
  | "reject-cycle"
  | "merge-components"
  | "start-component"
  | "dfs-enter"
  | "dfs-exit"
  | "decrement-indegree"
  | "detect-cycle"
  | "initialize-heap"
  | "heapify-up"
  | "heapify-down"
  | "insert-node"
  | "extract-node"
  | "peek"
  | "build-heap"\n  | "initialize-table"\n  | "compare-key"\n  | "probe-slot"\n  | "insert-entry"\n  | "update-entry"\n  | "read-entry"\n  | "delete-entry"\n  | "miss-key"\n  | "resize-table";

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
