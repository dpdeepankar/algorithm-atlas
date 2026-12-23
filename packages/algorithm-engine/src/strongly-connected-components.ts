import type {
  GraphVisualizationModel,
  VisualizationEvent,
  VisualizationTrace,
} from "./types";
import type { GraphInput } from "./graph-traversal";

const MAX_NODES = 20;
const MAX_EDGES = 40;

export const DEFAULT_SCC_GRAPH: GraphInput = {
  directed: true,
  nodes: ["A", "B", "C", "D", "E", "F", "G"].map((id) => ({ id, label: id })),
  edges: [
    { id: "AB", source: "A", target: "B" },
    { id: "BC", source: "B", target: "C" },
    { id: "CA", source: "C", target: "A" },
    { id: "CD", source: "C", target: "D" },
    { id: "DE", source: "D", target: "E" },
    { id: "ED", source: "E", target: "D" },
    { id: "EF", source: "E", target: "F" },
    { id: "FG", source: "F", target: "G" },
    { id: "GF", source: "G", target: "F" },
  ],
};

function validateGraph(input: GraphInput): GraphInput {
  if (!input || !Array.isArray(input.nodes) || !Array.isArray(input.edges)) {
    throw new Error("Graph must contain node and edge arrays.");
  }
  if (!input.directed) throw new Error("Strongly connected components require a directed graph.");
  if (input.nodes.length === 0 || input.nodes.length > MAX_NODES) {
    throw new Error("Graph must contain between 1 and 20 nodes.");
  }
  if (input.edges.length > MAX_EDGES) throw new Error("Graph can contain at most 40 edges.");

  const nodeIds = new Set<string>();
  for (const node of input.nodes) {
    if (typeof node.id !== "string" || !node.id.trim() || nodeIds.has(node.id)) {
      throw new Error("Graph node IDs must be non-empty and unique.");
    }
    if (typeof node.label !== "string" || !node.label.trim()) {
      throw new Error("Graph node labels must be non-empty.");
    }
    nodeIds.add(node.id);
  }

  const edgeIds = new Set<string>();
  for (const edge of input.edges) {
    if (typeof edge.id !== "string" || !edge.id.trim() || edgeIds.has(edge.id)) {
      throw new Error("Graph edge IDs must be non-empty and unique.");
    }
    if (!nodeIds.has(edge.source) || !nodeIds.has(edge.target)) {
      throw new Error("Every graph edge must reference existing nodes.");
    }
    edgeIds.add(edge.id);
  }

  return {
    directed: true,
    nodes: input.nodes.map((node) => ({ ...node })),
    edges: input.edges.map((edge) => ({ ...edge })),
  };
}

function cloneModel(model: GraphVisualizationModel): GraphVisualizationModel {
  return {
    ...model,
    nodes: model.nodes.map((node) => ({ ...node })),
    edges: model.edges.map((edge) => ({ ...edge })),
    frontier: [...model.frontier],
    visitedOrder: [...model.visitedOrder],
    finishingOrder: [...(model.finishingOrder ?? [])],
    componentIds: { ...(model.componentIds ?? {}) },
  };
}

/**
 * Kosaraju's two-pass algorithm. The first DFS records finish order in G;
 * the second visits the transpose in decreasing finish order. Each second-pass
 * tree is exactly one strongly connected component.
 */
export function createStronglyConnectedComponentsTrace(input: GraphInput): VisualizationTrace<GraphVisualizationModel> {
  const graph = validateGraph(input);
  const model: GraphVisualizationModel = {
    kind: "graph",
    directed: true,
    nodes: graph.nodes.map((node) => ({ ...node, status: "unvisited" })),
    edges: graph.edges.map((edge) => ({ ...edge, status: "unexplored" })),
    frontier: [],
    frontierMode: "stack",
    visitedOrder: [],
    finishingOrder: [],
    componentIds: {},
    componentCount: 0,
    phase: "finishing-order",
    currentComponentId: null,
  };
  const events: VisualizationEvent<GraphVisualizationModel>[] = [];
  const outgoing = new Map<string, string[]>();
  const incoming = new Map<string, string[]>();
  const outgoingEdges = new Map<string, string[]>();
  const incomingEdges = new Map<string, string[]>();
  for (const node of graph.nodes) {
    outgoing.set(node.id, []);
    incoming.set(node.id, []);
    outgoingEdges.set(node.id, []);
    incomingEdges.set(node.id, []);
  }
  for (const edge of graph.edges) {
    outgoing.get(edge.source)!.push(edge.target);
    incoming.get(edge.target)!.push(edge.source);
    outgoingEdges.get(edge.source)!.push(edge.id);
    incomingEdges.get(edge.target)!.push(edge.id);
  }

  let comparisons = 0;
  let writes = 0;
  const emit = (
    type: VisualizationEvent<GraphVisualizationModel>["type"],
    message: string,
    focus: VisualizationEvent<GraphVisualizationModel>["focus"] = {},
  ) => {
    events.push({
      sequence: events.length,
      type,
      model: cloneModel(model),
      focus,
      message,
      comparisons,
      writes,
    });
  };

  const firstVisited = new Set<string>();
  const finishOrder: string[] = [];
  const edgeById = new Map(graph.edges.map((edge) => [edge.id, edge]));

  const firstPass = (nodeId: string): void => {
    firstVisited.add(nodeId);
    model.frontier.push(nodeId);
    model.nodes.find((node) => node.id === nodeId)!.status = "frontier";
    writes += 1;
    emit("dfs-enter", `First pass: enter ${nodeId}; explore its outgoing edges.`, { nodeIds: [nodeId] });

    for (let index = 0; index < outgoing.get(nodeId)!.length; index += 1) {
      const nextId = outgoing.get(nodeId)![index];
      const edgeId = outgoingEdges.get(nodeId)![index];
      comparisons += 1;
      model.edges.find((edge) => edge.id === edgeId)!.status = "explored";
      emit("explore-edge", `Inspect directed edge ${nodeId} → ${nextId}.`, { nodeIds: [nodeId, nextId], edgeIds: [edgeId] });
      if (!firstVisited.has(nextId)) firstPass(nextId);
    }

    model.frontier = model.frontier.filter((id) => id !== nodeId);
    model.nodes.find((node) => node.id === nodeId)!.status = "visited";
    finishOrder.push(nodeId);
    model.finishingOrder = [...finishOrder];
    model.visitedOrder = [...finishOrder];
    writes += 1;
    emit("dfs-exit", `Finish ${nodeId}; append it to the finishing order.`, { nodeIds: [nodeId] });
  };

  for (const node of graph.nodes) {
    if (!firstVisited.has(node.id)) firstPass(node.id);
  }

  model.phase = "component-assignment";
  model.nodes.forEach((node) => { node.status = "unvisited"; });
  model.edges.forEach((edge) => { const source = edge.source; edge.source = edge.target; edge.target = source; edge.status = "unexplored"; });
  model.frontier = [];
  model.visitedOrder = [];
  model.currentComponentId = null;
  emit("start-pass", "First pass complete. Reverse every edge and process vertices in decreasing finishing order.");

  const assigned = new Set<string>();
  const components: string[][] = [];
  const reversePass = (nodeId: string, componentId: string, members: string[]): void => {
    assigned.add(nodeId);
    model.componentIds![nodeId] = componentId;
    members.push(nodeId);
    model.frontier.push(nodeId);
    model.nodes.find((node) => node.id === nodeId)!.status = "frontier";
    writes += 1;
    emit("dfs-enter", `Assign ${nodeId} to ${componentId}; follow incoming edges in the transposed graph.`, { nodeIds: [nodeId] });

    for (let index = 0; index < incoming.get(nodeId)!.length; index += 1) {
      const nextId = incoming.get(nodeId)![index];
      const edgeId = incomingEdges.get(nodeId)![index];
      comparisons += 1;
      model.edges.find((edge) => edge.id === edgeId)!.status = "explored";
      const original = edgeById.get(edgeId)!;
      emit("explore-edge", `Transpose edge ${nodeId} ← ${nextId} (original ${original.source} → ${original.target}).`, { nodeIds: [nodeId, nextId], edgeIds: [edgeId] });
      if (!assigned.has(nextId)) reversePass(nextId, componentId, members);
    }

    model.frontier = model.frontier.filter((id) => id !== nodeId);
    model.nodes.find((node) => node.id === nodeId)!.status = "visited";
    model.visitedOrder.push(nodeId);
    writes += 1;
    emit("visit-node", `Complete ${nodeId} in ${componentId}.`, { nodeIds: [nodeId] });
  };

  for (const nodeId of [...finishOrder].reverse()) {
    if (assigned.has(nodeId)) continue;
    const componentId = `SCC-${components.length + 1}`;
    const members: string[] = [];
    model.currentComponentId = componentId;
    model.componentCount = components.length + 1;
    emit("start-component", `Start ${componentId} from ${nodeId}.`, { nodeIds: [nodeId] });
    reversePass(nodeId, componentId, members);
    components.push(members);
  }

  model.currentComponentId = null;
  model.frontier = [];
  model.componentCount = components.length;
  emit("complete", `Kosaraju complete: found ${components.length} strongly connected components.`);

  return {
    algorithm: "strongly-connected-components",
    initialModel: {
      kind: "graph",
      directed: true,
      nodes: graph.nodes.map((node) => ({ ...node, status: "unvisited" })),
      edges: graph.edges.map((edge) => ({ ...edge, status: "unexplored" })),
      frontier: [],
      frontierMode: "stack",
      visitedOrder: [],
      finishingOrder: [],
      componentIds: {},
      componentCount: 0,
      phase: "finishing-order",
      currentComponentId: null,
    },
    events,
    finalModel: cloneModel(model),
    comparisons,
    writes,
  };
}
