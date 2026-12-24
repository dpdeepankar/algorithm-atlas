export type SortingAlgorithm = "bubble-sort" | "selection-sort" | "insertion-sort" | "merge-sort" | "quick-sort" | "heap-sort";
export type SearchingAlgorithm = "linear-search" | "binary-search";
export type AlgorithmId = SortingAlgorithm | SearchingAlgorithm;
export type GraphTraversalAlgorithm = "breadth-first-search" | "depth-first-search";
export type LabId = AlgorithmId | "linked-list" | "string-search" | "binary-search-tree" | "avl-tree" | "red-black-tree" | GraphTraversalAlgorithm | "dijkstra" | "bellman-ford" | "floyd-warshall" | "minimum-spanning-tree" | "topological-sort" | "binary-heap" | "hash-table" | "trie" | "ignou-array-memory" | "ignou-complexity-analysis" | "ignou-linked-lists" | "ignou-skip-list" | "ignou-stacks" | "ignou-queues" | "ignou-tree-traversals" | "strongly-connected-components" | "multi-key-sorting" | "external-sorting" | "scapegoat-tree" | "binary-trie" | "file-organization" | "array-memory" | "complexity-analysis" | "list-representations" | "skip-list" | "stack-implementations" | "queue-implementations" | "tree-traversals" | "bit-manipulation" | "dynamic-programming";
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
  category: "Sorting" | "Searching" | "Strings" | "Trees" | "Graphs" | "Data Structures" | "Algorithms";
  description: string;
  timeComplexity: string;
  spaceComplexity: string;
  requiresSortedInput: boolean;
};

export type ArrayVisualizationModel = { kind: "array"; values: number[] };
export type TreeVisualizationNode = { id: string; value: number; parentId: string | null; leftId: string | null; rightId: string | null; color?: "red" | "black" };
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
  finishingOrder?: string[];
  phase?: "finishing-order" | "component-assignment";
  currentComponentId?: string | null;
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
export type HeapVisualizationModel = { kind: "heap"; mode: "min" | "max"; values: number[]; activeIndices: number[]; sortedIndices: number[]; lastOperation: "none" | "insert" | "extract" | "peek" | "build"; extractedValue: number | null };
export type HashEntry = { key: string; value: string };
export type HashTableSlot = HashEntry | null | "deleted";
export type HashTableVisualizationModel = { kind: "hash-table"; strategy: "chaining" | "linear-probing" | "double-hashing"; capacity: number; buckets: HashEntry[][]; slots: HashTableSlot[]; size: number; tombstones: number; loadFactor: number; usedLoadFactor: number; activeIndices: number[]; lastResult: string | null };
export type TrieVisualizationNode = { id: string; character: string; parentId: string | null; children: string[]; terminal: boolean };
export type TrieVisualizationModel = { kind: "trie"; rootId: string; nodes: TrieVisualizationNode[]; activeNodeIds: string[]; currentWord: string; operation: "none" | "insert" | "search" | "prefix" | "delete"; result: boolean | null; matchedWordCount: number };
export type LinkedListVisualizationNode = { id: string; value: number; nextId: string | null };
export type LinkedListVisualizationModel = { kind: "linked-list"; headId: string | null; tailId: string | null; size: number; nodes: LinkedListVisualizationNode[] };
export type VisualizationModel = ArrayVisualizationModel | TreeVisualizationModel | GraphVisualizationModel | DPTableVisualizationModel | HeapVisualizationModel | LinkedListVisualizationModel | HashTableVisualizationModel | TrieVisualizationModel;

export type VisualizationEventType =
  | TraceEventType
  | "compare-node" | "delete-node" | "replace-node-value" | "check-balance" | "identify-case" | "recolor-node" | "rotate-left" | "rotate-right" | "rebalance"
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
  | "build-heap"
  | "initialize-table" | "hash-index" | "compare-key" | "probe-slot" | "insert-entry" | "update-entry" | "read-entry" | "delete-entry" | "miss-key" | "resize-table" | "cleanup-tombstones" | "shrink-table" | "trie-follow" | "trie-create" | "trie-terminal" | "trie-match" | "trie-miss" | "trie-delete" | "trie-prune";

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
