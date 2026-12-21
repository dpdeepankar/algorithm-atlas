import type { GraphVisualizationModel, VisualizationEvent, VisualizationTrace } from "./types";
import type { GraphInput } from "./graph-traversal";

type Arc = { from: string; to: string; edgeId: string; weight: number };

function validate(graph: GraphInput, startNodeId: string): void {
  if (!graph || !Array.isArray(graph.nodes) || !Array.isArray(graph.edges)) throw new Error("Graph must contain node and edge arrays.");
  if (graph.nodes.length === 0 || graph.nodes.length > 20) throw new Error("Graph must contain between 1 and 20 nodes.");
  if (graph.edges.length > 40) throw new Error("Graph can contain at most 40 edges.");
  const nodeIds = new Set<string>();
  for (const node of graph.nodes) {
    if (typeof node.id !== "string" || !node.id.trim() || nodeIds.has(node.id)) throw new Error("Graph node IDs must be non-empty and unique.");
    if (typeof node.label !== "string" || !node.label.trim()) throw new Error("Graph node labels must be non-empty.");
    nodeIds.add(node.id);
  }
  if (!nodeIds.has(startNodeId)) throw new Error("Start node does not exist in the graph.");
  const edgeIds = new Set<string>();
  for (const edge of graph.edges) {
    if (typeof edge.id !== "string" || !edge.id.trim() || edgeIds.has(edge.id)) throw new Error("Graph edge IDs must be non-empty and unique.");
    if (!nodeIds.has(edge.source) || !nodeIds.has(edge.target)) throw new Error("Every graph edge must reference existing nodes.");
    if (edge.weight === undefined || !Number.isFinite(edge.weight)) throw new Error("Bellman-Ford requires every edge weight to be a finite number.");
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
  };
}

/**
 * Bellman-Ford shortest paths. Edges are relaxed in deterministic input order
 * for at most |V|-1 passes, followed by a reachable negative-cycle check.
 */
export function createBellmanFordTrace(graph: GraphInput, startNodeId: string): VisualizationTrace<GraphVisualizationModel> {
  validate(graph, startNodeId);
  const arcs: Arc[] = [];
  for (const edge of graph.edges) {
    const weight = edge.weight as number;
    arcs.push({ from: edge.source, to: edge.target, edgeId: edge.id, weight });
    if (!graph.directed) arcs.push({ from: edge.target, to: edge.source, edgeId: edge.id, weight });
  }

  const distances: Record<string, number | null> = Object.fromEntries(graph.nodes.map((node) => [node.id, null]));
  const predecessors: Record<string, string | null> = Object.fromEntries(graph.nodes.map((node) => [node.id, null]));
  distances[startNodeId] = 0;
  const model: GraphVisualizationModel = {
    kind: "graph",
    directed: graph.directed,
    nodes: graph.nodes.map((node) => ({ ...node, status: node.id === startNodeId ? "frontier" : "unvisited" })),
    edges: graph.edges.map((edge) => ({ ...edge, status: "unexplored" })),
    frontier: [],
    frontierMode: "edge-list",
    visitedOrder: [],
    distances,
    predecessors,
    currentPass: 0,
    negativeCycleDetected: false,
    negativeCycleNodeIds: [],
  };
  const initialModel = clone(model);
  const events: VisualizationEvent<GraphVisualizationModel>[] = [];
  const nodeById = new Map(model.nodes.map((node) => [node.id, node]));
  const edgeById = new Map(model.edges.map((edge) => [edge.id, edge]));
  let comparisons = 0;
  let writes = 1;

  const record = (
    type: VisualizationEvent<GraphVisualizationModel>["type"],
    nodeIds: string[],
    edgeIds: string[],
    message: string,
  ) => {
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

  record("initialize-distance", [startNodeId], [], "Set the source distance to 0. Every other node starts at infinity (∞).");
  for (let pass = 1; pass < graph.nodes.length; pass += 1) {
    model.currentPass = pass;
    let updated = false;
    record("start-pass", [], [], "Pass " + pass + ": scan every directed edge and try to improve its destination distance.");
    for (const arc of arcs) {
      comparisons += 1;
      const edge = edgeById.get(arc.edgeId);
      const fromNode = nodeById.get(arc.from);
      const toNode = nodeById.get(arc.to);
      if (!edge || !fromNode || !toNode) throw new Error("Graph invariant violated: edge endpoint is missing.");
      edge.status = "explored";
      model.frontier = [arc.from, arc.to];
      const fromDistance = distances[arc.from];
      if (fromDistance === null) {
        record("relax-edge", [arc.from, arc.to], [arc.edgeId], "Skip " + fromNode.label + " → " + toNode.label + ": the source node is still unreachable.");
        continue;
      }
      const candidate = fromDistance + arc.weight;
      const previous = distances[arc.to];
      record("relax-edge", [arc.from, arc.to], [arc.edgeId],
        "Test " + fromNode.label + " → " + toNode.label + ": " + fromDistance + " + (" + arc.weight + ") = " + candidate + ".");
      if (previous === null || candidate < previous) {
        distances[arc.to] = candidate;
        predecessors[arc.to] = arc.from;
        toNode.status = "frontier";
        model.frontier = [arc.from, arc.to];
        updated = true;
        writes += 1;
        record("discover-node", [arc.to], [arc.edgeId],
          "Improve " + toNode.label + " to " + candidate + " via " + fromNode.label + ".");
      }
    }
    model.frontier = [];
    record("finish-pass", [], [], updated
      ? "Pass " + pass + " complete. At least one distance improved."
      : "Pass " + pass + " made no changes. The algorithm can stop early.");
    if (!updated) break;
  }

  const cycleSeeds = new Set<string>();
  for (const arc of arcs) {
    const fromDistance = distances[arc.from];
    const toDistance = distances[arc.to];
    if (fromDistance === null) continue;
    const candidate = fromDistance + arc.weight;
    if (toDistance === null || candidate < toDistance) {
      cycleSeeds.add(arc.to);
      record("detect-negative-cycle", [arc.from, arc.to], [arc.edgeId],
        "This edge can still improve its destination after |V|-1 passes. A reachable negative-weight cycle exists.");
    }
  }

  if (cycleSeeds.size > 0) {
    const adjacency = new Map(graph.nodes.map((node) => [node.id, [] as string[]]));
    for (const arc of arcs) adjacency.get(arc.from)?.push(arc.to);
    const affected = new Set(cycleSeeds);
    const queue = [...cycleSeeds];
    while (queue.length > 0) {
      const current = queue.shift();
      if (!current) continue;
      for (const neighbor of adjacency.get(current) ?? []) {
        if (!affected.has(neighbor)) {
          affected.add(neighbor);
          queue.push(neighbor);
        }
      }
    }
    model.negativeCycleDetected = true;
    model.negativeCycleNodeIds = graph.nodes.map((node) => node.id).filter((id) => affected.has(id));
    model.negativeCycleNodeIds.forEach((id) => {
      const node = nodeById.get(id);
      if (node) node.status = "visited";
    });
    model.visitedOrder = [...model.negativeCycleNodeIds];
    record("detect-negative-cycle", model.negativeCycleNodeIds, [],
      "A reachable negative-weight cycle was detected. Distances for every node reachable from that cycle are undefined (−∞).");
  }

  record("complete", [], [], model.negativeCycleDetected
    ? "Bellman-Ford complete with a reachable negative-weight cycle."
    : "Bellman-Ford complete. No reachable negative-weight cycle exists; unreachable nodes remain at ∞.");
  return { algorithm: "bellman-ford", initialModel, events, finalModel: clone(model), comparisons, writes };
}

export const DEFAULT_BELLMAN_FORD_GRAPH: GraphInput = {
  directed: true,
  nodes: ["A", "B", "C", "D", "E"].map((id) => ({ id, label: id })),
  edges: [
    { id: "AB", source: "A", target: "B", weight: 6 },
    { id: "AC", source: "A", target: "C", weight: 7 },
    { id: "BC", source: "B", target: "C", weight: 8 },
    { id: "BD", source: "B", target: "D", weight: 5 },
    { id: "BE", source: "B", target: "E", weight: -4 },
    { id: "CD", source: "C", target: "D", weight: -3 },
    { id: "CE", source: "C", target: "E", weight: 9 },
    { id: "DB", source: "D", target: "B", weight: -2 },
    { id: "ED", source: "E", target: "D", weight: 7 },
  ],
};
