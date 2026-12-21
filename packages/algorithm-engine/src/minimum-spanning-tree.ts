import type {
  GraphVisualizationModel,
  VisualizationEvent,
  VisualizationTrace,
} from "./types";
import type { GraphInput } from "./graph-traversal";

export type MSTAlgorithm = "prim" | "kruskal";
type WeightedEdge = GraphInput["edges"][number];
type HeapEntry = { edge: WeightedEdge; order: number };

class EdgeMinHeap {
  private values: HeapEntry[] = [];
  get size(): number { return this.values.length; }
  push(entry: HeapEntry): void {
    this.values.push(entry);
    let index = this.values.length - 1;
    while (index > 0) {
      const parent = Math.floor((index - 1) / 2);
      if (this.compare(this.values[parent], this.values[index]) <= 0) break;
      [this.values[parent], this.values[index]] = [this.values[index], this.values[parent]];
      index = parent;
    }
  }
  pop(): HeapEntry | undefined {
    if (this.values.length === 0) return undefined;
    const minimum = this.values[0];
    const last = this.values.pop();
    if (this.values.length > 0 && last) {
      this.values[0] = last;
      let index = 0;
      while (true) {
        const left = index * 2 + 1;
        const right = left + 1;
        let smallest = index;
        if (left < this.values.length && this.compare(this.values[left], this.values[smallest]) < 0) smallest = left;
        if (right < this.values.length && this.compare(this.values[right], this.values[smallest]) < 0) smallest = right;
        if (smallest === index) break;
        [this.values[index], this.values[smallest]] = [this.values[smallest], this.values[index]];
        index = smallest;
      }
    }
    return minimum;
  }
  entries(): HeapEntry[] { return [...this.values].sort(this.compare); }
  private compare = (a: HeapEntry, b: HeapEntry): number =>
    (a.edge.weight as number) - (b.edge.weight as number) ||
    a.edge.id.localeCompare(b.edge.id) ||
    a.order - b.order;
}

function validate(graph: GraphInput): void {
  if (!graph || !Array.isArray(graph.nodes) || !Array.isArray(graph.edges)) throw new Error("Graph must contain node and edge arrays.");
  if (graph.directed) throw new Error("Minimum spanning trees require an undirected graph.");
  if (graph.nodes.length === 0 || graph.nodes.length > 20) throw new Error("Graph must contain between 1 and 20 nodes.");
  if (graph.edges.length > 40) throw new Error("Graph can contain at most 40 edges.");
  const nodeIds = new Set<string>();
  for (const node of graph.nodes) {
    if (typeof node.id !== "string" || !node.id.trim() || nodeIds.has(node.id)) throw new Error("Graph node IDs must be non-empty and unique.");
    if (typeof node.label !== "string" || !node.label.trim()) throw new Error("Graph node labels must be non-empty.");
    nodeIds.add(node.id);
  }
  const edgeIds = new Set<string>();
  for (const edge of graph.edges) {
    if (typeof edge.id !== "string" || !edge.id.trim() || edgeIds.has(edge.id)) throw new Error("Graph edge IDs must be non-empty and unique.");
    if (!nodeIds.has(edge.source) || !nodeIds.has(edge.target)) throw new Error("Every graph edge must reference existing nodes.");
    if (edge.weight === undefined || !Number.isFinite(edge.weight)) throw new Error("MST requires every edge weight to be a finite number.");
    edgeIds.add(edge.id);
  }
}

function clone(model: GraphVisualizationModel): GraphVisualizationModel {
  return {
    ...model,
    nodes: model.nodes.map((node) => ({ ...node })),
    edges: model.edges.map((edge) => ({ ...edge })),
    frontier: [...model.frontier],
    visitedOrder: [...model.visitedOrder],
    distances: model.distances ? { ...model.distances } : undefined,
    predecessors: model.predecessors ? { ...model.predecessors } : undefined,
    settledNodeIds: model.settledNodeIds ? [...model.settledNodeIds] : undefined,
    negativeCycleNodeIds: model.negativeCycleNodeIds ? [...model.negativeCycleNodeIds] : undefined,
    selectedEdgeIds: model.selectedEdgeIds ? [...model.selectedEdgeIds] : undefined,
    rejectedEdgeIds: model.rejectedEdgeIds ? [...model.rejectedEdgeIds] : undefined,
    candidateEdgeIds: model.candidateEdgeIds ? [...model.candidateEdgeIds] : undefined,
    componentIds: model.componentIds ? { ...model.componentIds } : undefined,
  };
}

export function createMinimumSpanningTreeTrace(
  algorithm: MSTAlgorithm,
  graph: GraphInput,
  startNodeId?: string,
): VisualizationTrace<GraphVisualizationModel> {
  if (algorithm !== "prim" && algorithm !== "kruskal") throw new Error("Unsupported minimum spanning tree algorithm.");
  validate(graph);
  const ids = graph.nodes.map((node) => node.id);
  const resolvedStart = startNodeId ?? ids[0];
  if (algorithm === "prim" && !ids.includes(resolvedStart)) throw new Error("Start node does not exist in the graph.");

  const model: GraphVisualizationModel = {
    kind: "graph",
    directed: false,
    nodes: graph.nodes.map((node) => ({ ...node, status: "unvisited" })),
    edges: graph.edges.map((edge) => ({ ...edge, status: "unexplored" })),
    frontier: [],
    frontierMode: algorithm === "prim" ? "priority-queue" : "edge-list",
    visitedOrder: [],
    selectedEdgeIds: [],
    rejectedEdgeIds: [],
    candidateEdgeIds: [],
    componentIds: {},
    totalWeight: 0,
    componentCount: 0,
    currentEdgeId: null,
  };
  const initialModel = clone(model);
  const events: VisualizationEvent<GraphVisualizationModel>[] = [];
  const nodeById = new Map(model.nodes.map((node) => [node.id, node]));
  const edgeById = new Map(model.edges.map((edge) => [edge.id, edge]));
  const adjacency = new Map(ids.map((id) => [id, [] as WeightedEdge[]]));
  for (const edge of graph.edges) {
    adjacency.get(edge.source)?.push(edge);
    adjacency.get(edge.target)?.push(edge);
  }
  let comparisons = 0;
  let writes = 0;
  let insertionOrder = 0;

  const record = (
    type: VisualizationEvent<GraphVisualizationModel>["type"],
    nodeIds: string[],
    edgeIds: string[],
    message: string,
  ) => events.push({
    sequence: events.length,
    type,
    model: clone(model),
    focus: { nodeIds: [...nodeIds], edgeIds: [...edgeIds] },
    message,
    comparisons,
    writes,
  });

  if (algorithm === "prim") {
    const visited = new Set<string>();
    const queued = new Set<string>();
    const heap = new EdgeMinHeap();
    const addFrontierEdges = (nodeId: string) => {
      for (const edge of adjacency.get(nodeId) ?? []) {
        const neighbor = edge.source === nodeId ? edge.target : edge.source;
        if (!visited.has(neighbor) && !queued.has(edge.id)) {
          heap.push({ edge, order: insertionOrder++ });
          queued.add(edge.id);
        }
      }
      model.candidateEdgeIds = heap.entries().map((entry) => entry.edge.id);
    };
    const startComponent = (rootId: string) => {
      model.componentCount = (model.componentCount ?? 0) + 1;
      model.componentIds![rootId] = rootId;
      visited.add(rootId);
      const root = nodeById.get(rootId);
      if (!root) throw new Error("Graph invariant violated: component root is missing.");
      root.status = "visited";
      model.visitedOrder.push(rootId);
      writes += 1;
      record("start-component", [rootId], [], "Start a new component at " + root.label + ".");
      addFrontierEdges(rootId);
    };

    startComponent(resolvedStart);
    while (visited.size < graph.nodes.length) {
      if (heap.size === 0) {
        const nextRoot = ids.find((id) => !visited.has(id));
        if (!nextRoot) break;
        startComponent(nextRoot);
        continue;
      }
      const entry = heap.pop();
      if (!entry) break;
      const edge = edgeById.get(entry.edge.id);
      if (!edge) throw new Error("Graph invariant violated: candidate edge is missing.");
      queued.delete(edge.id);
      model.candidateEdgeIds = heap.entries().map((candidate) => candidate.edge.id);
      comparisons += 1;
      model.currentEdgeId = edge.id;
      const sourceVisited = visited.has(edge.source);
      const targetVisited = visited.has(edge.target);
      if (sourceVisited && targetVisited) {
        edge.status = "rejected";
        model.rejectedEdgeIds?.push(edge.id);
        record("reject-cycle", [edge.source, edge.target], [edge.id], "Reject " + edge.id + ": both endpoints are already in the tree, so it would create a cycle.");
        continue;
      }
      if (!sourceVisited && !targetVisited) {
        edge.status = "rejected";
        model.rejectedEdgeIds?.push(edge.id);
        record("reject-cycle", [edge.source, edge.target], [edge.id], "Discard stale edge " + edge.id + ": it no longer crosses the current cut.");
        continue;
      }
      const nextNodeId = sourceVisited ? edge.target : edge.source;
      const previousNodeId = sourceVisited ? edge.source : edge.target;
      const nextNode = nodeById.get(nextNodeId);
      if (!nextNode) throw new Error("Graph invariant violated: edge endpoint is missing.");
      edge.status = "selected";
      model.selectedEdgeIds?.push(edge.id);
      model.totalWeight = (model.totalWeight ?? 0) + (edge.weight as number);
      model.componentIds![nextNodeId] = model.componentIds?.[previousNodeId] ?? previousNodeId;
      visited.add(nextNodeId);
      nextNode.status = "visited";
      model.visitedOrder.push(nextNodeId);
      writes += 1;
      record("choose-edge", [edge.source, edge.target], [edge.id],
        "Choose " + edge.id + " with weight " + edge.weight + ". It adds " + nextNode.label + " without creating a cycle.");
      addFrontierEdges(nextNodeId);
    }
    while (heap.size > 0) {
      const entry = heap.pop();
      if (!entry) break;
      const edge = edgeById.get(entry.edge.id);
      if (!edge) throw new Error("Graph invariant violated: remaining candidate edge is missing.");
      comparisons += 1;
      model.currentEdgeId = edge.id;
      edge.status = "rejected";
      model.rejectedEdgeIds?.push(edge.id);
      record("reject-cycle", [edge.source, edge.target], [edge.id],
        "Reject " + edge.id + ": the tree already contains both endpoints, so adding this edge would create a cycle.");
    }
    model.candidateEdgeIds = [];
  } else {
    const parent = new Map(ids.map((id) => [id, id]));
    const rank = new Map(ids.map((id) => [id, 0]));
    const find = (id: string): string => {
      const current = parent.get(id);
      if (!current) throw new Error("Disjoint-set invariant violated: node is missing.");
      if (current !== id) parent.set(id, find(current));
      return parent.get(id) as string;
    };
    const union = (left: string, right: string): boolean => {
      let rootLeft = find(left);
      let rootRight = find(right);
      if (rootLeft === rootRight) return false;
      const rankLeft = rank.get(rootLeft) ?? 0;
      const rankRight = rank.get(rootRight) ?? 0;
      if (rankLeft < rankRight) [rootLeft, rootRight] = [rootRight, rootLeft];
      parent.set(rootRight, rootLeft);
      if (rankLeft === rankRight) rank.set(rootLeft, rankLeft + 1);
      return true;
    };
    const sorted = [...graph.edges].sort((a, b) => (a.weight as number) - (b.weight as number) || a.id.localeCompare(b.id));
    model.candidateEdgeIds = sorted.map((edge) => edge.id);
    for (const edgeInput of sorted) {
      const edge = edgeById.get(edgeInput.id);
      if (!edge) throw new Error("Graph invariant violated: sorted edge is missing.");
      model.candidateEdgeIds = model.candidateEdgeIds?.filter((id) => id !== edge.id);
      model.currentEdgeId = edge.id;
      comparisons += 1;
      const rootSource = find(edge.source);
      const rootTarget = find(edge.target);
      if (rootSource === rootTarget) {
        edge.status = "rejected";
        model.rejectedEdgeIds?.push(edge.id);
        record("reject-cycle", [edge.source, edge.target], [edge.id], "Reject " + edge.id + " with weight " + edge.weight + ": both endpoints are already connected.");
        continue;
      }
      union(edge.source, edge.target);
      edge.status = "selected";
      model.selectedEdgeIds?.push(edge.id);
      model.totalWeight = (model.totalWeight ?? 0) + (edge.weight as number);
      for (const id of ids) {
        model.componentIds![id] = find(id);
        const node = nodeById.get(id);
        if (node) node.status = "visited";
      }
      writes += 1;
      record("merge-components", [edge.source, edge.target], [edge.id],
        "Select " + edge.id + " with weight " + edge.weight + " and merge the two components.");
    }
    model.componentCount = new Set(ids.map((id) => find(id))).size;
    model.visitedOrder = [...ids];
    model.candidateEdgeIds = [];
  }

  model.frontier = [];
  model.currentEdgeId = null;
  record("complete", [], [], "Minimum spanning forest complete. Selected " + (model.selectedEdgeIds?.length ?? 0) + " edges across " + (model.componentCount ?? 0) + " component(s).");
  return { algorithm: algorithm + "-minimum-spanning-tree", initialModel, events, finalModel: clone(model), comparisons, writes };
}

export const DEFAULT_MST_GRAPH: GraphInput = {
  directed: false,
  nodes: ["A", "B", "C", "D", "E", "F"].map((id) => ({ id, label: id })),
  edges: [
    { id: "AB", source: "A", target: "B", weight: 4 },
    { id: "AC", source: "A", target: "C", weight: 3 },
    { id: "BC", source: "B", target: "C", weight: 1 },
    { id: "BD", source: "B", target: "D", weight: 2 },
    { id: "CD", source: "C", target: "D", weight: 4 },
    { id: "CE", source: "C", target: "E", weight: 5 },
    { id: "DE", source: "D", target: "E", weight: 2 },
    { id: "DF", source: "D", target: "F", weight: 3 },
    { id: "EF", source: "E", target: "F", weight: 4 },
  ],
};
