import type { GraphVisualizationModel, VisualizationEvent, VisualizationTrace } from "./types";
import type { GraphInput } from "./graph-traversal";

type HeapEntry = { nodeId: string; distance: number; order: number };

class MinHeap {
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

  private compare = (a: HeapEntry, b: HeapEntry): number => a.distance - b.distance || a.order - b.order;
}

function validate(graph: GraphInput, startNodeId: string): void {
  if (!graph || !Array.isArray(graph.nodes) || !Array.isArray(graph.edges)) throw new Error("Graph must contain node and edge arrays.");
  if (graph.nodes.length === 0 || graph.nodes.length > 20) throw new Error("Graph must contain between 1 and 20 nodes.");
  if (graph.edges.length > 40) throw new Error("Graph can contain at most 40 edges.");
  const nodeIds = new Set<string>();
  for (const node of graph.nodes) {
    if (!node.id.trim() || nodeIds.has(node.id)) throw new Error("Graph node IDs must be non-empty and unique.");
    if (!node.label.trim()) throw new Error("Graph node labels must be non-empty.");
    nodeIds.add(node.id);
  }
  if (!nodeIds.has(startNodeId)) throw new Error("Start node does not exist in the graph.");
  const edgeIds = new Set<string>();
  for (const edge of graph.edges) {
    if (!edge.id.trim() || edgeIds.has(edge.id)) throw new Error("Graph edge IDs must be non-empty and unique.");
    if (!nodeIds.has(edge.source) || !nodeIds.has(edge.target)) throw new Error("Every graph edge must reference existing nodes.");
    if (edge.weight === undefined || !Number.isFinite(edge.weight) || edge.weight < 0) {
      throw new Error("Dijkstra requires every edge weight to be a finite, non-negative number.");
    }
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
  };
}

/**
 * Dijkstra's algorithm using a binary min-heap with lazy duplicate entries.
 * The graph is bounded for educational trace snapshots, not for production-scale routing.
 */
export function createDijkstraTrace(graph: GraphInput, startNodeId: string): VisualizationTrace<GraphVisualizationModel> {
  validate(graph, startNodeId);
  const distances: Record<string, number | null> = Object.fromEntries(graph.nodes.map((node) => [node.id, null]));
  const predecessors: Record<string, string | null> = Object.fromEntries(graph.nodes.map((node) => [node.id, null]));
  distances[startNodeId] = 0;
  const model: GraphVisualizationModel = {
    kind: "graph",
    directed: graph.directed,
    nodes: graph.nodes.map((node) => ({ ...node, status: node.id === startNodeId ? "frontier" : "unvisited" })),
    edges: graph.edges.map((edge) => ({ ...edge, status: "unexplored" })),
    frontier: [startNodeId],
    frontierMode: "priority-queue",
    visitedOrder: [],
    distances,
    predecessors,
    settledNodeIds: [],
  };
  const initialModel = clone(model);
  const events: VisualizationEvent<GraphVisualizationModel>[] = [];
  const nodeById = new Map(model.nodes.map((node) => [node.id, node]));
  const edgeById = new Map(model.edges.map((edge) => [edge.id, edge]));
  const adjacency = new Map(graph.nodes.map((node) => [node.id, [] as Array<{ nodeId: string; edgeId: string; weight: number }>]));
  for (const edge of graph.edges) {
    const weight = edge.weight as number;
    adjacency.get(edge.source)?.push({ nodeId: edge.target, edgeId: edge.id, weight });
    if (!graph.directed) adjacency.get(edge.target)?.push({ nodeId: edge.source, edgeId: edge.id, weight });
  }

  const heap = new MinHeap();
  let insertionOrder = 0;
  heap.push({ nodeId: startNodeId, distance: 0, order: insertionOrder++ });
  let comparisons = 0;
  let writes = 1;

  const syncFrontier = () => {
    model.frontier = heap.entries()
      .filter((entry) => distances[entry.nodeId] === entry.distance && !model.settledNodeIds?.includes(entry.nodeId))
      .map((entry) => entry.nodeId);
  };
  const record = (type: VisualizationEvent<GraphVisualizationModel>["type"], nodeIds: string[], edgeIds: string[], message: string) => {
    events.push({
      sequence: events.length,
      type,
      model: clone(model),
      focus: { nodeIds: [...nodeIds], edgeIds: [...edgeIds] },
      message,
      comparisons,
      writes,
    });
  };

  record("initialize-distance", [startNodeId], [], "Set the source distance to 0. Every other node starts at infinity (shown as ∞).");
  while (heap.size > 0) {
    const current = heap.pop();
    if (!current) break;
    syncFrontier();
    if (distances[current.nodeId] !== current.distance || model.settledNodeIds?.includes(current.nodeId)) {
      record("skip-stale-entry", [current.nodeId], [], "Ignore this stale priority-queue entry; a shorter route was already found.");
      continue;
    }

    const currentNode = nodeById.get(current.nodeId);
    if (!currentNode) throw new Error("Graph invariant violated: priority-queue node is missing.");
    model.settledNodeIds?.push(current.nodeId);
    model.visitedOrder.push(current.nodeId);
    currentNode.status = "visited";
    writes += 1;
    syncFrontier();
    record("settle-node", [current.nodeId], [], "Settle " + currentNode.label + " at its minimum known distance of " + current.distance + ".");

    for (const neighbor of adjacency.get(current.nodeId) ?? []) {
      comparisons += 1;
      const edge = edgeById.get(neighbor.edgeId);
      const neighborNode = nodeById.get(neighbor.nodeId);
      if (!edge || !neighborNode) throw new Error("Graph invariant violated: adjacency reference is missing.");
      edge.status = "explored";
      const candidate = current.distance + neighbor.weight;
      const previous = distances[neighbor.nodeId];
      record("relax-edge", [current.nodeId, neighbor.nodeId], [edge.id],
        "Test " + currentNode.label + " → " + neighborNode.label + ": " + current.distance + " + " + neighbor.weight + " = " + candidate + ".");
      if (model.settledNodeIds?.includes(neighbor.nodeId) || (previous !== null && candidate >= previous)) {
        record("skip-visited", [neighbor.nodeId], [edge.id],
          "Keep the existing distance " + (previous === null ? "∞" : previous) + "; this route is not shorter.");
        continue;
      }
      distances[neighbor.nodeId] = candidate;
      predecessors[neighbor.nodeId] = current.nodeId;
      neighborNode.status = "frontier";
      heap.push({ nodeId: neighbor.nodeId, distance: candidate, order: insertionOrder++ });
      writes += 1;
      syncFrontier();
      record("discover-node", [neighbor.nodeId], [edge.id],
        "Update " + neighborNode.label + " to distance " + candidate + " via " + currentNode.label + " and add it to the priority queue.");
    }
  }
  model.frontier = [];
  record("complete", [], [], "Shortest-path search complete. Nodes with ∞ are unreachable from the source.");
  return { algorithm: "dijkstra", initialModel, events, finalModel: clone(model), comparisons, writes };
}

export const DEFAULT_WEIGHTED_GRAPH: GraphInput = {
  directed: false,
  nodes: ["A", "B", "C", "D", "E", "F"].map((id) => ({ id, label: id })),
  edges: [
    { id: "AB", source: "A", target: "B", weight: 4 },
    { id: "AC", source: "A", target: "C", weight: 2 },
    { id: "BC", source: "B", target: "C", weight: 1 },
    { id: "BD", source: "B", target: "D", weight: 5 },
    { id: "CD", source: "C", target: "D", weight: 8 },
    { id: "CE", source: "C", target: "E", weight: 10 },
    { id: "DE", source: "D", target: "E", weight: 2 },
    { id: "DF", source: "D", target: "F", weight: 6 },
    { id: "EF", source: "E", target: "F", weight: 3 },
  ],
};
