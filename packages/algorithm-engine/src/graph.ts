import type { GraphVisualizationModel, VisualizationEvent, VisualizationTrace } from "./types";
export type GraphTraversalStrategy = "bfs" | "dfs";
const MAX_GRAPH_NODES = 20;
const MAX_GRAPH_EDGES = 40;
function cloneGraph(model: GraphVisualizationModel): GraphVisualizationModel {
  return { kind: "graph", directed: model.directed, nodes: model.nodes.map((node) => ({ ...node })), edges: model.edges.map((edge) => ({ ...edge })) };
}
function validateGraph(model: GraphVisualizationModel, startNodeId: string): void {
  if (model.kind !== "graph") throw new Error("A graph visualization model is required.");
  if (model.nodes.length === 0 || model.nodes.length > MAX_GRAPH_NODES) throw new Error("A graph must contain between 1 and 20 nodes.");
  if (model.edges.length > MAX_GRAPH_EDGES) throw new Error("A graph can contain at most 40 edges.");
  const ids = new Set(model.nodes.map((node) => node.id));
  if (ids.size !== model.nodes.length || model.nodes.some((node) => !node.id || !node.label)) throw new Error("Graph node IDs must be unique and labels must be non-empty.");
  const edgeIds = new Set(model.edges.map((edge) => edge.id));
  if (edgeIds.size !== model.edges.length || model.edges.some((edge) => !edge.id || !ids.has(edge.source) || !ids.has(edge.target) || (edge.weight !== undefined && !Number.isFinite(edge.weight)))) {
    throw new Error("Graph edges must have unique IDs, valid endpoints, and finite weights.");
  }
  if (!ids.has(startNodeId)) throw new Error("The start node does not exist in the graph.");
}
/** Deterministic BFS/DFS. Neighbours follow edge declaration order; DFS reverses pushes to visit the first declared neighbour first. */
export function createGraphTraversalTrace(graph: GraphVisualizationModel, startNodeId: string, strategy: GraphTraversalStrategy): VisualizationTrace<GraphVisualizationModel> {
  validateGraph(graph, startNodeId);
  if (strategy !== "bfs" && strategy !== "dfs") throw new Error("Traversal strategy must be bfs or dfs.");
  const model = cloneGraph(graph);
  const adjacency = new Map<string, Array<{ nodeId: string; edgeId: string }>>();
  for (const node of model.nodes) adjacency.set(node.id, []);
  for (const edge of model.edges) {
    adjacency.get(edge.source)?.push({ nodeId: edge.target, edgeId: edge.id });
    if (!model.directed) adjacency.get(edge.target)?.push({ nodeId: edge.source, edgeId: edge.id });
  }
  const events: VisualizationEvent<GraphVisualizationModel>[] = [];
  const visited = new Set<string>();
  let comparisons = 0;
  function record(type: VisualizationEvent<GraphVisualizationModel>["type"], nodeIds: string[], edgeIds: string[], message: string) {
    events.push({ sequence: events.length, type, model: cloneGraph(model), focus: { nodeIds: [...nodeIds], edgeIds: [...edgeIds] }, message, comparisons, writes: visited.size });
  }
  const neighbours = (nodeId: string) => adjacency.get(nodeId) ?? [];
  if (strategy === "bfs") {
    const queue = [startNodeId];
    const discovered = new Set([startNodeId]);
    let queueHead = 0;
    record("enqueue", [startNodeId], [], "Enqueue the start node " + startNodeId + ".");
    while (queueHead < queue.length) {
      const current = queue[queueHead];
      queueHead += 1;
      record("dequeue", [current], [], "Dequeue " + current + " from the front of the FIFO queue.");
      visited.add(current);
      record("visit-node", [current], [], "Visit node " + current + ".");
      for (const neighbour of neighbours(current)) {
        comparisons += 1;
        record("explore-edge", [current, neighbour.nodeId], [neighbour.edgeId], "Explore edge " + neighbour.edgeId + " from " + current + " to " + neighbour.nodeId + ".");
        if (!discovered.has(neighbour.nodeId)) {
          discovered.add(neighbour.nodeId);
          queue.push(neighbour.nodeId);
          record("enqueue", [neighbour.nodeId], [neighbour.edgeId], "Mark " + neighbour.nodeId + " discovered and enqueue it.");
        }
      }
    }
  } else {
    const stack = [startNodeId];
    const scheduled = new Set([startNodeId]);
    while (stack.length) {
      const current = stack.pop();
      if (!current || visited.has(current)) continue;
      visited.add(current);
      record("visit-node", [current], [], "Visit node " + current + " from the top of the LIFO stack.");
      const adjacent = neighbours(current);
      for (const neighbour of adjacent) {
        comparisons += 1;
        record("explore-edge", [current, neighbour.nodeId], [neighbour.edgeId], "Explore edge " + neighbour.edgeId + " from " + current + " to " + neighbour.nodeId + ".");
      }
      for (const neighbour of [...adjacent].reverse()) {
        if (!visited.has(neighbour.nodeId) && !scheduled.has(neighbour.nodeId)) {
          scheduled.add(neighbour.nodeId);
          stack.push(neighbour.nodeId);
        }
      }
    }
  }
  record("complete", [], [], strategy.toUpperCase() + " traversal complete. Visited " + visited.size + " of " + model.nodes.length + " nodes.");
  return { algorithm: strategy === "bfs" ? "breadth-first-search" : "depth-first-search", initialModel: cloneGraph(model), events, finalModel: cloneGraph(model), comparisons, writes: visited.size };
}
