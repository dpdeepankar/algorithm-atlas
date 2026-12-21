import type { DPCell, DPTableVisualizationModel, VisualizationEvent, VisualizationTrace } from "./types";
import type { GraphInput } from "./graph-traversal";

function validate(graph: GraphInput): void {
  if (!graph || !Array.isArray(graph.nodes) || !Array.isArray(graph.edges)) throw new Error("Graph must contain node and edge arrays.");
  if (graph.nodes.length === 0 || graph.nodes.length > 8) throw new Error("Floyd-Warshall visualization supports between 1 and 8 nodes.");
  if (graph.edges.length > 24) throw new Error("Floyd-Warshall visualization supports at most 24 edges.");
  const ids = new Set<string>();
  for (const node of graph.nodes) {
    if (typeof node.id !== "string" || !node.id.trim() || ids.has(node.id)) throw new Error("Graph node IDs must be non-empty and unique.");
    if (typeof node.label !== "string" || !node.label.trim()) throw new Error("Graph node labels must be non-empty.");
    ids.add(node.id);
  }
  const edgeIds = new Set<string>();
  for (const edge of graph.edges) {
    if (typeof edge.id !== "string" || !edge.id.trim() || edgeIds.has(edge.id)) throw new Error("Graph edge IDs must be non-empty and unique.");
    if (!ids.has(edge.source) || !ids.has(edge.target)) throw new Error("Every graph edge must reference existing nodes.");
    if (edge.weight === undefined || !Number.isFinite(edge.weight)) throw new Error("Floyd-Warshall requires every edge weight to be a finite number.");
    edgeIds.add(edge.id);
  }
}

function clone(model: DPTableVisualizationModel): DPTableVisualizationModel {
  return {
    ...model,
    labels: [...model.labels],
    nodeIds: [...model.nodeIds],
    cells: model.cells.map((row) => row.map((cell) => ({ ...cell }))),
    nextHops: model.nextHops.map((row) => [...row]),
    negativeCyclePairs: model.negativeCyclePairs.map((row) => [...row]),
  };
}

/**
 * Computes all-pairs shortest paths by allowing vertices as intermediates
 * one at a time. A pair is marked -infinity when it can pass through a
 * negative cycle reachable from its source and able to reach its destination.
 */
export function createFloydWarshallTrace(graph: GraphInput): VisualizationTrace<DPTableVisualizationModel> {
  validate(graph);
  const labels = graph.nodes.map((node) => node.label);
  const ids = graph.nodes.map((node) => node.id);
  const indexById = new Map(ids.map((id, index) => [id, index]));
  const n = graph.nodes.length;
  const distances: Array<Array<number | null>> = Array.from({ length: n }, () => Array(n).fill(null));
  const nextHops: Array<Array<string | null>> = Array.from({ length: n }, () => Array(n).fill(null));
  let writes = 0;
  for (let i = 0; i < n; i += 1) {
    distances[i][i] = 0;
    nextHops[i][i] = ids[i];
    writes += 1;
  }
  for (const edge of graph.edges) {
    const from = indexById.get(edge.source);
    const to = indexById.get(edge.target);
    if (from === undefined || to === undefined) throw new Error("Graph invariant violated: edge endpoint is missing.");
    const weight = edge.weight as number;
    if (distances[from][to] === null || weight < (distances[from][to] as number)) {
      distances[from][to] = weight;
      nextHops[from][to] = ids[to];
      writes += 1;
    }
    if (!graph.directed && (distances[to][from] === null || weight < (distances[to][from] as number))) {
      distances[to][from] = weight;
      nextHops[to][from] = ids[from];
      writes += 1;
    }
  }

  const makeCells = (): DPCell[][] => distances.map((row) => row.map((value) => ({ value, status: "computed" })));
  const model: DPTableVisualizationModel = {
    kind: "dp-table",
    rows: n,
    columns: n,
    labels,
    nodeIds: [...ids],
    cells: makeCells(),
    nextHops: nextHops.map((row) => [...row]),
    negativeCyclePairs: Array.from({ length: n }, () => Array(n).fill(false)),
    currentIntermediate: null,
  };
  const initialModel = clone(model);
  const events: VisualizationEvent<DPTableVisualizationModel>[] = [];
  let comparisons = 0;

  const record = (
    type: VisualizationEvent<DPTableVisualizationModel>["type"],
    cells: Array<{ row: number; column: number }>,
    message: string,
  ) => {
    events.push({
      sequence: events.length,
      type,
      model: clone(model),
      focus: { cells: cells.map((cell) => ({ ...cell })) },
      message,
      comparisons,
      writes,
    });
  };

  record("initialize-distance", [], "Initialize D[i][i] = 0, direct edges to their weights, and all missing routes to ∞.");
  for (let k = 0; k < n; k += 1) {
    model.currentIntermediate = k;
    record("start-pass", [], "Allow " + labels[k] + " as a new intermediate vertex. Evaluate every source/destination pair.");
    for (let i = 0; i < n; i += 1) {
      for (let j = 0; j < n; j += 1) {
        comparisons += 1;
        model.cells[i][j].status = "active";
        const dependencyCells = [{ row: i, column: k }, { row: k, column: j }];
        const left = distances[i][k];
        const right = distances[k][j];
        if (left === null || right === null) {
          model.cells[i][j].status = "computed";
          record("evaluate-cell", [...dependencyCells, { row: i, column: j }],
            "D[" + labels[i] + "," + labels[j] + "] cannot use " + labels[k] + " because one subpath is unreachable.");
          continue;
        }
        const candidate = left + right;
        const previous = distances[i][j];
        record("read-dependency", dependencyCells,
          "Read D[" + labels[i] + "," + labels[k] + "] = " + left + " and D[" + labels[k] + "," + labels[j] + "] = " + right + ".");
        if (previous === null || candidate < previous) {
          distances[i][j] = candidate;
          nextHops[i][j] = nextHops[i][k] ?? nextHops[k][j];
          model.cells[i][j].value = candidate;
          model.cells[i][j].status = "computed";
          model.nextHops[i][j] = nextHops[i][j];
          writes += 1;
          record("choose-transition", [{ row: i, column: j }],
            "Improve D[" + labels[i] + "," + labels[j] + "] from " + (previous === null ? "∞" : previous) + " to " + candidate + " through " + labels[k] + ".");
        } else {
          model.cells[i][j].status = "computed";
          record("evaluate-cell", [{ row: i, column: j }],
            "Keep " + (previous === null ? "∞" : previous) + ": the route through " + labels[k] + " costs " + candidate + " and is not shorter.");
        }
      }
    }
    record("finish-pass", [], "Intermediate vertex " + labels[k] + " has been considered for every pair.");
  }

  const negativeCycleIndices: number[] = [];
  for (let k = 0; k < n; k += 1) {
    if (distances[k][k] !== null && distances[k][k]! < 0) {
      negativeCycleIndices.push(k);
      record("detect-negative-cycle", [{ row: k, column: k }],
        "D[" + labels[k] + "," + labels[k] + "] is negative. A negative-weight cycle includes or reaches this vertex.");
    }
  }

  for (let i = 0; i < n; i += 1) {
    for (let j = 0; j < n; j += 1) {
      const cycle = negativeCycleIndices.find((k) => distances[i][k] !== null && distances[k][j] !== null);
      if (cycle !== undefined) {
        model.negativeCyclePairs[i][j] = true;
        model.cells[i][j].value = "−∞";
        model.cells[i][j].status = "computed";
        record("detect-negative-cycle", [{ row: i, column: j }],
          "No finite shortest path exists from " + labels[i] + " to " + labels[j] + ": the route can pass through a negative cycle at " + labels[cycle] + ".");
      }
    }
  }

  record("complete", [], negativeCycleIndices.length > 0
    ? "All-pairs computation complete. Pairs affected by negative cycles are marked −∞."
    : "All-pairs computation complete. No negative-weight cycles were found.");
  return {
    algorithm: "floyd-warshall",
    initialModel,
    events,
    finalModel: clone(model),
    comparisons,
    writes,
  };
}

export const DEFAULT_FLOYD_WARSHALL_GRAPH: GraphInput = {
  directed: true,
  nodes: ["A", "B", "C", "D"].map((id) => ({ id, label: id })),
  edges: [
    { id: "AB", source: "A", target: "B", weight: 3 },
    { id: "AC", source: "A", target: "C", weight: 10 },
    { id: "BC", source: "B", target: "C", weight: -2 },
    { id: "BD", source: "B", target: "D", weight: 7 },
    { id: "CD", source: "C", target: "D", weight: 2 },
  ],
};
