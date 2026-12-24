import type { GraphVisualizationModel, VisualizationEvent, VisualizationTrace } from "./types";
import type { GraphInput } from "./graph-traversal";

export type TopologicalAlgorithm = "kahn" | "dfs";

function validate(graph: GraphInput): void {
  if (!graph || !Array.isArray(graph.nodes) || !Array.isArray(graph.edges)) throw new Error("Graph must contain node and edge arrays.");
  if (!graph.directed) throw new Error("Topological sorting requires a directed graph.");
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
    indegree: model.indegree ? { ...model.indegree } : undefined,
    topologicalOrder: model.topologicalOrder ? [...model.topologicalOrder] : undefined,
    cycleNodeIds: model.cycleNodeIds ? [...model.cycleNodeIds] : undefined,
    blockedNodeIds: model.blockedNodeIds ? [...model.blockedNodeIds] : undefined,
  };
}

export function createTopologicalSortTrace(
  algorithm: TopologicalAlgorithm,
  graph: GraphInput,
): VisualizationTrace<GraphVisualizationModel> {
  if (algorithm !== "kahn" && algorithm !== "dfs") throw new Error("Unsupported topological sorting algorithm.");
  validate(graph);
  const ids = graph.nodes.map((node) => node.id);
  const adjacency = new Map(ids.map((id) => [id, [] as GraphInput["edges"]]));
  const indegree: Record<string, number> = Object.fromEntries(ids.map((id) => [id, 0]));
  for (const edge of graph.edges) {
    adjacency.get(edge.source)?.push(edge);
    indegree[edge.target] += 1;
  }

  const model: GraphVisualizationModel = {
    kind: "graph",
    directed: true,
    nodes: graph.nodes.map((node) => ({ ...node, status: "unvisited" })),
    edges: graph.edges.map((edge) => ({ ...edge, status: "unexplored" })),
    frontier: [],
    frontierMode: algorithm === "kahn" ? "queue" : "stack",
    visitedOrder: [],
    indegree: { ...indegree },
    topologicalOrder: [],
    cycleDetected: false,
    cycleNodeIds: [],
    blockedNodeIds: [],
    currentNodeId: null,
  };
  const nodeById = new Map(model.nodes.map((node) => [node.id, node]));
  const edgeById = new Map(model.edges.map((edge) => [edge.id, edge]));
  const initialModel = clone(model);
  const events: VisualizationEvent<GraphVisualizationModel>[] = [];
  let comparisons = 0;
  let writes = 0;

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

  record("initialize-distance", [], [], "Build the directed adjacency list and count each node's incoming edges (indegree).");
  if (algorithm === "kahn") {
    const queue = ids.filter((id) => indegree[id] === 0);
    model.frontier = [...queue];
    queue.forEach((id) => {
      const node = nodeById.get(id);
      if (node) node.status = "frontier";
    });
    record("enqueue", queue, [], "Enqueue every node with indegree 0. These nodes have no remaining prerequisites.");
    while (queue.length > 0) {
      const current = queue.shift();
      if (!current) break;
      model.frontier = [...queue];
      model.currentNodeId = current;
      model.topologicalOrder?.push(current);
      model.visitedOrder.push(current);
      const currentNode = nodeById.get(current);
      if (currentNode) currentNode.status = "visited";
      writes += 1;
      record("dequeue", [current], [], "Remove " + (currentNode?.label ?? current) + " from the ready queue and append it to the topological order.");
      for (const edgeInput of adjacency.get(current) ?? []) {
        const edge = edgeById.get(edgeInput.id);
        if (!edge) throw new Error("Graph invariant violated: outgoing edge is missing.");
        edge.status = "explored";
        indegree[edge.target] -= 1;
        model.indegree![edge.target] = indegree[edge.target];
        comparisons += 1;
        writes += 1;
        const targetNode = nodeById.get(edge.target);
        record("decrement-indegree", [edge.source, edge.target], [edge.id],
          "Remove dependency " + (currentNode?.label ?? current) + " → " + (targetNode?.label ?? edge.target) + ". Indegree of " + (targetNode?.label ?? edge.target) + " becomes " + indegree[edge.target] + ".");
        if (indegree[edge.target] === 0) {
          queue.push(edge.target);
          model.frontier = [...queue];
          if (targetNode) targetNode.status = "frontier";
          record("enqueue", [edge.target], [edge.id], (targetNode?.label ?? edge.target) + " now has indegree 0 and is ready.");
        }
      }
    }
    if (model.topologicalOrder?.length !== graph.nodes.length) {
      model.cycleDetected = true;
      model.blockedNodeIds = ids.filter((id) => indegree[id] > 0);
      record("detect-cycle", model.blockedNodeIds, [], "A directed cycle prevents all nodes from reaching indegree 0. Remaining nodes are blocked by the cycle.");
    }
  } else {
    const state = new Map(ids.map((id) => [id, 0]));
    const finishOrder: string[] = [];
    const cycleNodes = new Set<string>();
    type Frame = { nodeId: string; nextEdgeIndex: number };
    const stack: Frame[] = [];
    for (const rootId of ids) {
      if (state.get(rootId) !== 0) continue;
      state.set(rootId, 1);
      const root = nodeById.get(rootId);
      if (root) root.status = "frontier";
      stack.push({ nodeId: rootId, nextEdgeIndex: 0 });
      model.frontier = stack.map((frame) => frame.nodeId);
      model.currentNodeId = rootId;
      record("dfs-enter", [rootId], [], "Enter " + (root?.label ?? rootId) + " and begin exploring its outgoing edges.");
      while (stack.length > 0) {
        const frame = stack[stack.length - 1];
        const outgoing = adjacency.get(frame.nodeId) ?? [];
        if (frame.nextEdgeIndex < outgoing.length) {
          const edgeInput = outgoing[frame.nextEdgeIndex];
          frame.nextEdgeIndex += 1;
          const edge = edgeById.get(edgeInput.id);
          if (!edge) throw new Error("Graph invariant violated: DFS edge is missing.");
          edge.status = "explored";
          comparisons += 1;
          const targetState = state.get(edge.target) ?? 0;
          if (targetState === 0) {
            const targetNode = nodeById.get(edge.target);
            state.set(edge.target, 1);
            if (targetNode) targetNode.status = "frontier";
            stack.push({ nodeId: edge.target, nextEdgeIndex: 0 });
            model.frontier = stack.map((entry) => entry.nodeId);
            model.currentNodeId = edge.target;
            record("dfs-enter", [edge.source, edge.target], [edge.id], "Follow " + edge.id + " and enter " + (targetNode?.label ?? edge.target) + ".");
          } else if (targetState === 1) {
            model.cycleDetected = true;
            const cycleStart = stack.findIndex((entry) => entry.nodeId === edge.target);
            if (cycleStart >= 0) stack.slice(cycleStart).forEach((entry) => cycleNodes.add(entry.nodeId));
            cycleNodes.add(edge.target);
            model.cycleNodeIds = ids.filter((id) => cycleNodes.has(id));
            record("detect-cycle", [edge.source, edge.target], [edge.id], "Back edge " + edge.id + " reaches a node still on the DFS stack. A directed cycle exists.");
          } else {
            record("explore-edge", [edge.source, edge.target], [edge.id], "The target of " + edge.id + " has already been fully explored.");
          }
        } else {
          const finished = stack.pop();
          if (!finished) break;
          state.set(finished.nodeId, 2);
          const finishedNode = nodeById.get(finished.nodeId);
          if (finishedNode) finishedNode.status = "visited";
          finishOrder.push(finished.nodeId);
          model.visitedOrder.push(finished.nodeId);
          model.frontier = stack.map((entry) => entry.nodeId);
          model.currentNodeId = finished.nodeId;
          model.topologicalOrder = [...finishOrder].reverse();
          writes += 1;
          record("dfs-exit", [finished.nodeId], [], "Finish " + (finishedNode?.label ?? finished.nodeId) + ". Reverse finishing order is the candidate topological order.");
        }
      }
    }
    model.topologicalOrder = model.cycleDetected ? [] : [...finishOrder].reverse();
    model.cycleNodeIds = ids.filter((id) => cycleNodes.has(id));
    if (model.cycleDetected) {
      record("detect-cycle", model.cycleNodeIds, [], "DFS found a directed cycle. A valid topological ordering does not exist.");
    }
  }

  model.frontier = [];
  model.currentNodeId = null;
  record("complete", [], [], model.cycleDetected
    ? "Topological sort complete: the graph contains a directed cycle, so no valid ordering exists."
    : "Topological sort complete. Every directed edge points from an earlier node to a later node in the order.");
  return { algorithm: algorithm + "-topological-sort", initialModel, events, finalModel: clone(model), comparisons, writes };
}

export const DEFAULT_TOPOLOGICAL_GRAPH: GraphInput = {
  directed: true,
  nodes: ["A", "B", "C", "D", "E", "F"].map((id) => ({ id, label: id })),
  edges: [
    { id: "AC", source: "A", target: "C" },
    { id: "BC", source: "B", target: "C" },
    { id: "BD", source: "B", target: "D" },
    { id: "CE", source: "C", target: "E" },
    { id: "DE", source: "D", target: "E" },
    { id: "EF", source: "E", target: "F" },
  ],
};
