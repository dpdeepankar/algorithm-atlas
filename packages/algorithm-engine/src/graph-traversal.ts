import type {
  GraphTraversalAlgorithm,
  GraphVisualizationEdge,
  GraphVisualizationModel,
  GraphVisualizationNode,
  VisualizationEvent,
  VisualizationTrace,
} from "./types";

export type GraphInput = {
  directed: boolean;
  nodes: Array<{ id: string; label: string }>;
  edges: Array<{ id: string; source: string; target: string; weight?: number }>;
};

const MAX_GRAPH_NODES = 20;
const MAX_GRAPH_EDGES = 40;

function validateGraph(graph: GraphInput, startNodeId: string): GraphInput {
  if (!graph || !Array.isArray(graph.nodes) || !Array.isArray(graph.edges)) {
    throw new Error("Graph must contain node and edge arrays.");
  }
  if (graph.nodes.length === 0 || graph.nodes.length > MAX_GRAPH_NODES) {
    throw new Error("Graph must contain between 1 and 20 nodes.");
  }
  if (graph.edges.length > MAX_GRAPH_EDGES) {
    throw new Error("Graph can contain at most 40 edges.");
  }
  const ids = new Set<string>();
  for (const node of graph.nodes) {
    if (!node.id.trim() || ids.has(node.id)) throw new Error("Graph node IDs must be non-empty and unique.");
    if (typeof node.label !== "string" || !node.label.trim()) throw new Error("Graph node labels must be non-empty.");
    ids.add(node.id);
  }
  if (!ids.has(startNodeId)) throw new Error("Start node does not exist in the graph.");

  const edgeIds = new Set<string>();
  for (const edge of graph.edges) {
    if (!edge.id.trim() || edgeIds.has(edge.id)) throw new Error("Graph edge IDs must be non-empty and unique.");
    if (!ids.has(edge.source) || !ids.has(edge.target)) throw new Error("Every graph edge must reference existing nodes.");
    if (edge.weight !== undefined && !Number.isFinite(edge.weight)) throw new Error("Graph edge weights must be finite numbers.");
    edgeIds.add(edge.id);
  }
  return {
    directed: graph.directed,
    nodes: graph.nodes.map((node) => ({ ...node })),
    edges: graph.edges.map((edge) => ({ ...edge })),
  };
}

function cloneModel(model: GraphVisualizationModel): GraphVisualizationModel {
  return {
    kind: "graph",
    directed: model.directed,
    nodes: model.nodes.map((node) => ({ ...node })),
    edges: model.edges.map((edge) => ({ ...edge })),
    frontier: [...model.frontier],
    frontierMode: model.frontierMode,
    visitedOrder: [...model.visitedOrder],
  };
}

/**
 * Creates a deterministic BFS or DFS trace.
 * Neighbor order follows the supplied edge order. For undirected graphs,
 * each edge contributes adjacency in both directions. DFS pushes neighbors
 * in reverse order so visitation follows the original adjacency order.
 */
export function createGraphTraversalTrace(
  algorithm: GraphTraversalAlgorithm,
  input: GraphInput,
  startNodeId: string,
): VisualizationTrace<GraphVisualizationModel> {
  if (algorithm !== "breadth-first-search" && algorithm !== "depth-first-search") {
    throw new Error("Unsupported graph traversal algorithm.");
  }
  const graph = validateGraph(input, startNodeId);
  const frontierMode = algorithm === "breadth-first-search" ? "queue" : "stack";
  const model: GraphVisualizationModel = {
    kind: "graph",
    directed: graph.directed,
    nodes: graph.nodes.map((node) => ({ ...node, status: "unvisited" })),
    edges: graph.edges.map((edge) => ({ ...edge, status: "unexplored" })),
    frontier: [],
    frontierMode,
    visitedOrder: [],
  };
  const initialModel = cloneModel(model);
  const events: VisualizationEvent<GraphVisualizationModel>[] = [];
  const adjacency = new Map<string, Array<{ nodeId: string; edgeId: string }>>();
  for (const node of graph.nodes) adjacency.set(node.id, []);
  for (const edge of graph.edges) {
    adjacency.get(edge.source)?.push({ nodeId: edge.target, edgeId: edge.id });
    if (!graph.directed) adjacency.get(edge.target)?.push({ nodeId: edge.source, edgeId: edge.id });
  }

  let comparisons = 0;
  let writes = 0;
  const visited = new Set<string>();
  const discovered = new Set<string>();
  const nodeById = new Map(model.nodes.map((node) => [node.id, node]));
  const edgeById = new Map(model.edges.map((edge) => [edge.id, edge]));

  function record(
    type: VisualizationEvent<GraphVisualizationModel>["type"],
    nodeIds: string[],
    edgeIds: string[],
    message: string,
  ) {
    events.push({
      sequence: events.length,
      type,
      model: cloneModel(model),
      focus: { nodeIds: [...nodeIds], edgeIds: [...edgeIds] },
      message,
      comparisons,
      writes,
    });
  }

  const frontier = [startNodeId];
  discovered.add(startNodeId);
  const startNode = nodeById.get(startNodeId);
  if (!startNode) throw new Error("Graph invariant violated: start node is missing.");
  startNode.status = "frontier";
  model.frontier.push(startNodeId);
  writes += 1;
  record(
    algorithm === "breadth-first-search" ? "enqueue" : "push-stack",
    [startNodeId],
    [],
    (algorithm === "breadth-first-search" ? "Enqueue " : "Push ") + startNode.label + " into the " + frontierMode + ".",
  );

  while (frontier.length > 0) {
    const currentId = algorithm === "breadth-first-search" ? frontier.shift()! : frontier.pop()!;
    model.frontier = [...frontier];
    const currentNode = nodeById.get(currentId);
    if (!currentNode) throw new Error("Graph invariant violated: frontier node is missing.");

    record(
      algorithm === "breadth-first-search" ? "dequeue" : "pop-stack",
      [currentId],
      [],
      (algorithm === "breadth-first-search" ? "Dequeue " : "Pop ") + currentNode.label + " from the " + frontierMode + ".",
    );

    if (visited.has(currentId)) {
      record("skip-visited", [currentId], [], currentNode.label + " was already visited. Skip it.");
      continue;
    }

    visited.add(currentId);
    model.visitedOrder.push(currentId);
    currentNode.status = "visited";
    writes += 1;
    record("visit-node", [currentId], [], "Visit node " + currentNode.label + ".");

    const neighbors = adjacency.get(currentId) ?? [];
    const orderedNeighbors = algorithm === "depth-first-search" ? [...neighbors].reverse() : neighbors;
    for (const neighbor of orderedNeighbors) {
      comparisons += 1;
      const edge = edgeById.get(neighbor.edgeId);
      const neighborNode = nodeById.get(neighbor.nodeId);
      if (!edge || !neighborNode) throw new Error("Graph invariant violated: adjacency reference is missing.");
      edge.status = "explored";
      record("explore-edge", [currentId, neighbor.nodeId], [edge.id], "Explore edge " + currentNode.label + " → " + neighborNode.label + ".");

      const shouldSkip = algorithm === "breadth-first-search"
        ? discovered.has(neighbor.nodeId)
        : visited.has(neighbor.nodeId);
      if (shouldSkip) {
        record("skip-visited", [neighbor.nodeId], [edge.id], neighborNode.label + " is already discovered or visited. Do not add it again.");
        continue;
      }

      if (algorithm === "breadth-first-search") discovered.add(neighbor.nodeId);
      neighborNode.status = "frontier";
      frontier.push(neighbor.nodeId);
      model.frontier = [...frontier];
      writes += 1;
      record(
        algorithm === "breadth-first-search" ? "enqueue" : "push-stack",
        [neighbor.nodeId],
        [edge.id],
        (algorithm === "breadth-first-search" ? "Enqueue " : "Push ") + neighborNode.label + " into the " + frontierMode + ".",
      );
    }
  }

  record(
    "complete",
    [],
    [],
    "Traversal complete. Visited " + visited.size + " of " + graph.nodes.length + " nodes.",
  );
  return {
    algorithm,
    initialModel,
    events,
    finalModel: cloneModel(model),
    comparisons,
    writes,
  };
}

export const DEFAULT_GRAPH: GraphInput = {
  directed: false,
  nodes: [
    { id: "A", label: "A" },
    { id: "B", label: "B" },
    { id: "C", label: "C" },
    { id: "D", label: "D" },
    { id: "E", label: "E" },
    { id: "F", label: "F" },
    { id: "G", label: "G" },
  ],
  edges: [
    { id: "AB", source: "A", target: "B" },
    { id: "AC", source: "A", target: "C" },
    { id: "BD", source: "B", target: "D" },
    { id: "BE", source: "B", target: "E" },
    { id: "CF", source: "C", target: "F" },
    { id: "EF", source: "E", target: "F" },
    { id: "FG", source: "F", target: "G" },
  ],
};
