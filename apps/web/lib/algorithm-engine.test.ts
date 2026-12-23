import { describe, expect, it } from "vitest";
import { createSearchingTrace, createSortingTrace, generateArrayInput, createBinarySearchTreeTrace, createAVLTreeTrace, createRedBlackTreeTrace, getTreeHeight, getMinimumPossibleTreeHeight, toArrayVisualizationTrace, createGraphTraversalTrace, createTrieTrace, calculateColumnMajorAddress, calculateRowMajorAddress, evaluatePolynomial, formatPolynomial, toSparseTriplets, analyzeOperationCount, createListStructureTrace, createSkipListTrace, createStackTrace, createQueueTrace, createTreeTraversalTrace, createStronglyConnectedComponentsTrace, DEFAULT_SCC_GRAPH, createMultiKeySortTrace, DEFAULT_MULTI_KEY_RECORDS, DEFAULT_MULTI_KEY_ORDER, createExternalSortTrace, DEFAULT_EXTERNAL_SORT_INPUT, createScapegoatTreeTrace, createBinaryTrieTrace } from "../../../packages/algorithm-engine/src";

const input = [7, 3, 9, 1, 5];

function permutations(values: number[]): number[][] {
  if (values.length <= 1) return [values];
  return values.flatMap((value, index) =>
    permutations([...values.slice(0, index), ...values.slice(index + 1)]).map((rest) => [value, ...rest]),
  );
}

describe("sorting trace engine", () => {
  it.each(["bubble-sort", "selection-sort", "insertion-sort", "merge-sort", "quick-sort", "heap-sort"] as const)(
    "%s sorts values without mutating the caller input",
    (algorithm) => {
      const original = [...input];
      const trace = createSortingTrace(algorithm, input);
      expect(trace.result).toEqual([1, 3, 5, 7, 9]);
      expect(input).toEqual(original);
      expect(trace.events.at(-1)?.type).toBe("complete");
      expect(trace.events.map((event) => event.sequence)).toEqual(
        trace.events.map((_, index) => index),
      );
    },
  );

  it.each(["bubble-sort", "selection-sort", "insertion-sort", "merge-sort", "quick-sort", "heap-sort"] as const)(
    "%s sorts every permutation of five distinct values",
    (algorithm) => {
      for (const permutation of permutations([1, 2, 3, 4, 5])) {
        expect(createSortingTrace(algorithm, permutation).result).toEqual([1, 2, 3, 4, 5]);
      }
    },
  );

  it.each(["merge-sort", "quick-sort", "heap-sort"] as const)("%s handles duplicate, sorted, reverse-sorted, and negative values", (algorithm) => {
    const cases = [
      [4, 1, 4, -2, 0, 1],
      [1, 2, 3, 4, 5, 6],
      [6, 5, 4, 3, 2, 1],
      [7, 7, 7, 7, 7],
    ];
    for (const values of cases) {
      const original = [...values];
      const trace = createSortingTrace(algorithm, values);
      expect(trace.result).toEqual([...values].sort((a, b) => a - b));
      expect(values).toEqual(original);
      expect(trace.events.at(-1)?.type).toBe("complete");
    }
  });

  it("produces deterministic event sequences", () => {
    expect(createSortingTrace("insertion-sort", input)).toEqual(
      createSortingTrace("insertion-sort", input),
    );
  });

  it("keeps event snapshots independent from later state changes", () => {
    const trace = createSortingTrace("bubble-sort", [3, 1, 2]);
    expect(trace.events[0].values).toEqual([3, 1, 2]);
    expect(trace.events[1].values).not.toBe(trace.events[0].values);
  });

  it("handles duplicates and already sorted input", () => {
    expect(createSortingTrace("bubble-sort", [2, 2, 1, 1]).result).toEqual([1, 1, 2, 2]);
    expect(createSortingTrace("bubble-sort", [1, 2, 3]).result).toEqual([1, 2, 3]);
  });

  it("rejects empty, oversized, and non-finite inputs", () => {
    expect(() => createSortingTrace("bubble-sort", [])).toThrow(/at least one/);
    expect(() => createSortingTrace("bubble-sort", Array.from({ length: 41 }, (_, index) => index))).toThrow(/40 values/);
    expect(() => createSortingTrace("bubble-sort", [1, Number.NaN])).toThrow(/finite/);
  });
});

describe("search trace engine", () => {
  it("finds a value using linear search", () => {
    const trace = createSearchingTrace("linear-search", input, 9);
    expect(trace.events.some((event) => event.type === "found" && event.indices[0] === 2)).toBe(true);
    expect(trace.comparisons).toBe(3);
  });

  it("finds a value using binary search on sorted input", () => {
    const trace = createSearchingTrace("binary-search", [1, 3, 5, 7, 9], 7);
    expect(trace.events.some((event) => event.type === "found" && event.indices[0] === 3)).toBe(true);
  });

  it("reports missing values without counting a mutation", () => {
    const trace = createSearchingTrace("linear-search", input, 100);
    expect(trace.events.some((event) => event.type === "not-found")).toBe(true);
    expect(trace.writes).toBe(0);
  });

  it("rejects unsorted binary-search input and non-finite targets", () => {
    expect(() => createSearchingTrace("binary-search", input, 7)).toThrow(/sorted in ascending order/);
    expect(() => createSearchingTrace("linear-search", input, Number.NaN)).toThrow(/finite number/);
  });
});

describe("seeded array input generation", () => {
  it("generates the same values for the same seed and configuration", () => {
    const config = { seed: 12345, size: 12, min: -20, max: 80 };
    expect(generateArrayInput(config)).toEqual(generateArrayInput(config));
  });

  it("changes the generated sequence when the seed changes", () => {
    const config = { seed: 12345, size: 12, min: 1, max: 99 };
    expect(generateArrayInput(config).values).not.toEqual(
      generateArrayInput({ ...config, seed: 12346 }).values,
    );
  });

  it("supports zero and the maximum unsigned 32-bit seed", () => {
    expect(generateArrayInput({ seed: 0, size: 3, min: 1, max: 9 }).values).toHaveLength(3);
    expect(generateArrayInput({ seed: 0xffff_ffff, size: 3, min: 1, max: 9 }).values).toHaveLength(3);
  });

  it("respects size and inclusive integer bounds", () => {
    const generated = generateArrayInput({ seed: 7, size: 40, min: -3, max: 4 });
    expect(generated.values).toHaveLength(40);
    expect(generated.values.every((value) => Number.isInteger(value) && value >= -3 && value <= 4)).toBe(true);
    expect(generated.generator).toBe("mulberry32-v1");
  });

  it.each([
    [{ seed: -1, size: 8, min: 1, max: 9 }, /Seed/],
    [{ seed: 1.5, size: 8, min: 1, max: 9 }, /Seed/],
    [{ seed: 1, size: 0, min: 1, max: 9 }, /Array size/],
    [{ seed: 1, size: 41, min: 1, max: 9 }, /Array size/],
    [{ seed: 1, size: 8, min: 10, max: 9 }, /Minimum/],
    [{ seed: 1, size: 8, min: 0, max: Number.MAX_SAFE_INTEGER }, /range/],
  ])("rejects invalid configuration %#", (config, error) => {
    expect(() => generateArrayInput(config)).toThrow(error);
  });
});


describe("generic visualization trace adapter", () => {
  it("converts array traces into the shared discriminated visualization model", () => {
    const source = createSortingTrace("bubble-sort", [3, 1, 2]);
    const trace = toArrayVisualizationTrace(source);
    expect(trace.initialModel).toEqual({ kind: "array", values: [3, 1, 2] });
    expect(trace.events[0].model.kind).toBe("array");
    expect(trace.events[0].focus.indices).toEqual(source.events[0].indices);
    expect(trace.finalModel).toEqual({ kind: "array", values: [1, 2, 3] });
  });
});

describe("Binary Search Tree trace engine", () => {
  it("builds the expected ordering and stable parent-child references", () => {
    const trace = createBinarySearchTreeTrace([50, 30, 70, 20, 40, 60, 80]);
    const nodes = trace.finalModel.nodes;
    const byValue = new Map(nodes.map((node) => [node.value, node]));
    expect(trace.finalModel.kind).toBe("tree");
    expect(trace.finalModel.rootId).toBe("node-0");
    expect(byValue.get(50)?.leftId).toBe(byValue.get(30)?.id);
    expect(byValue.get(50)?.rightId).toBe(byValue.get(70)?.id);
    expect(byValue.get(30)?.leftId).toBe(byValue.get(20)?.id);
    expect(byValue.get(30)?.rightId).toBe(byValue.get(40)?.id);
    expect(byValue.get(70)?.leftId).toBe(byValue.get(60)?.id);
    expect(byValue.get(70)?.rightId).toBe(byValue.get(80)?.id);
  });

  it("records semantic comparisons and insertions with independent snapshots", () => {
    const trace = createBinarySearchTreeTrace([10, 5, 15]);
    expect(trace.events.map((event) => event.type)).toContain("compare-node");
    expect(trace.events.map((event) => event.type)).toContain("insert-node");
    expect(trace.events.at(-1)?.type).toBe("complete");
    expect(trace.events[0].model.nodes).toHaveLength(1);
    expect(trace.events[0].model.nodes).not.toBe(trace.events[1].model.nodes);
  });

  it("ignores duplicate values and records the decision", () => {
    const trace = createBinarySearchTreeTrace([10, 5, 10]);
    expect(trace.finalModel.nodes.map((node) => node.value)).toEqual([10, 5]);
    expect(trace.events.some((event) => event.type === "duplicate-value")).toBe(true);
  });

  it("does not mutate the caller input and rejects invalid or oversized inputs", () => {
    const values = [8, 4, 12];
    createBinarySearchTreeTrace(values);
    expect(values).toEqual([8, 4, 12]);
    expect(() => createBinarySearchTreeTrace([])).toThrow(/at least one/);
    expect(() => createBinarySearchTreeTrace(Array.from({ length: 16 }, (_, index) => index))).toThrow(/15/);
    expect(() => createBinarySearchTreeTrace([1, Number.POSITIVE_INFINITY])).toThrow(/finite/);
  });
});



describe("AVL insertion trace engine", () => {
  function assertBSTAndParents(model: ReturnType<typeof createAVLTreeTrace>["finalModel"]) {
    const byId = new Map(model.nodes.map((node) => [node.id, node]));
    const seen = new Set<string>();
    function visit(id: string | null, lower: number, upper: number, parentId: string | null): number {
      if (id === null) return -1;
      const node = byId.get(id);
      expect(node).toBeDefined();
      if (!node) return -1;
      expect(seen.has(id)).toBe(false);
      seen.add(id);
      expect(node.parentId).toBe(parentId);
      expect(node.value).toBeGreaterThan(lower);
      expect(node.value).toBeLessThan(upper);
      const leftHeight = visit(node.leftId, lower, node.value, node.id);
      const rightHeight = visit(node.rightId, node.value, upper, node.id);
      expect(Math.abs(leftHeight - rightHeight)).toBeLessThanOrEqual(1);
      return 1 + Math.max(leftHeight, rightHeight);
    }
    visit(model.rootId, Number.NEGATIVE_INFINITY, Number.POSITIVE_INFINITY, null);
    expect(seen.size).toBe(model.nodes.length);
  }

  it.each([
    ["LL", [30, 20, 10], "rotate-right"],
    ["RR", [10, 20, 30], "rotate-left"],
    ["LR", [30, 10, 20], "rotate-left"],
    ["RL", [10, 30, 20], "rotate-right"],
  ] as const)("repairs the %s insertion case with the expected primitive rotation", (_name, values, rotation) => {
    const trace = createAVLTreeTrace([...values]);
    expect(trace.events.some((event) => event.type === rotation)).toBe(true);
    expect(trace.events.some((event) => event.type === "identify-case")).toBe(true);
    expect(trace.finalModel.nodes.find((node) => node.id === trace.finalModel.rootId)?.value).toBe(20);
    assertBSTAndParents(trace.finalModel);
  });

  it("maintains ordering and AVL balance for every permutation of five distinct keys", () => {
    for (const permutation of permutations([1, 2, 3, 4, 5])) {
      const trace = createAVLTreeTrace(permutation);
      expect(trace.finalModel.nodes.map((node) => node.value).sort((a, b) => a - b)).toEqual([1, 2, 3, 4, 5]);
      assertBSTAndParents(trace.finalModel);
      expect(trace.events.at(-1)?.type).toBe("complete");
    }
  });

  it("ignores duplicate keys and records balance checks without mutating input", () => {
    const values = [10, 5, 10, 15];
    const trace = createAVLTreeTrace(values);
    expect(values).toEqual([10, 5, 10, 15]);
    expect(trace.finalModel.nodes.map((node) => node.value).sort((a, b) => a - b)).toEqual([5, 10, 15]);
    expect(trace.events.some((event) => event.type === "duplicate-value")).toBe(true);
    expect(trace.events.some((event) => event.type === "check-balance")).toBe(true);
    assertBSTAndParents(trace.finalModel);
  });

  it("rejects empty, oversized, and non-finite input", () => {
    expect(() => createAVLTreeTrace([])).toThrow(/at least one/);
    expect(() => createAVLTreeTrace(Array.from({ length: 16 }, (_, index) => index))).toThrow(/15/);
    expect(() => createAVLTreeTrace([1, Number.NaN])).toThrow(/finite/);
  });
});


describe("Red-black tree insertion trace engine", () => {
  function assertRedBlackInvariants(model: ReturnType<typeof createRedBlackTreeTrace>["finalModel"]) {
    const byId = new Map(model.nodes.map((node) => [node.id, node]));
    const seen = new Set<string>();
    const root = model.rootId ? byId.get(model.rootId) : undefined;
    expect(root?.color).toBe("black");

    function visit(id: string | null, lower: number, upper: number, parentId: string | null): number {
      if (id === null) return 1; // Every absent child is a conceptual black NIL leaf.
      const node = byId.get(id);
      expect(node).toBeDefined();
      if (!node) return 1;
      expect(seen.has(id)).toBe(false);
      seen.add(id);
      expect(node.parentId).toBe(parentId);
      expect(node.value).toBeGreaterThan(lower);
      expect(node.value).toBeLessThan(upper);
      if (node.color === "red") {
        expect(byId.get(node.leftId ?? "")?.color ?? "black").toBe("black");
        expect(byId.get(node.rightId ?? "")?.color ?? "black").toBe("black");
      }
      const leftBlackHeight = visit(node.leftId, lower, node.value, node.id);
      const rightBlackHeight = visit(node.rightId, node.value, upper, node.id);
      expect(leftBlackHeight).toBe(rightBlackHeight);
      return leftBlackHeight + (node.color === "black" ? 1 : 0);
    }

    if (model.rootId) visit(model.rootId, Number.NEGATIVE_INFINITY, Number.POSITIVE_INFINITY, null);
    expect(seen.size).toBe(model.nodes.length);
  }

  it("repairs red-uncle, triangle, and line insertion configurations", () => {
    const redUncle = createRedBlackTreeTrace([10, 5, 15, 1]);
    expect(redUncle.events.some((event) => event.message.includes("red uncle"))).toBe(true);
    expect(redUncle.events.some((event) => event.type === "recolor-node")).toBe(true);

    const triangle = createRedBlackTreeTrace([10, 5, 7]);
    expect(triangle.events.some((event) => event.type === "rotate-left")).toBe(true);
    expect(triangle.events.some((event) => event.type === "rotate-right")).toBe(true);

    const line = createRedBlackTreeTrace([10, 20, 30]);
    expect(line.events.some((event) => event.type === "rotate-left")).toBe(true);
    for (const trace of [redUncle, triangle, line]) assertRedBlackInvariants(trace.finalModel);
  });

  it("maintains red-black invariants for every permutation of five distinct keys", () => {
    for (const permutation of permutations([1, 2, 3, 4, 5])) {
      const trace = createRedBlackTreeTrace(permutation);
      expect(trace.finalModel.nodes.map((node) => node.value).sort((a, b) => a - b)).toEqual([1, 2, 3, 4, 5]);
      assertRedBlackInvariants(trace.finalModel);
      expect(trace.events.at(-1)?.type).toBe("complete");
    }
  });

  it("ignores duplicate keys and does not mutate caller input", () => {
    const values = [10, 5, 15, 10];
    const trace = createRedBlackTreeTrace(values);
    expect(values).toEqual([10, 5, 15, 10]);
    expect(trace.finalModel.nodes.map((node) => node.value).sort((a, b) => a - b)).toEqual([5, 10, 15]);
    expect(trace.events.some((event) => event.type === "duplicate-value")).toBe(true);
    assertRedBlackInvariants(trace.finalModel);
  });

  it("rejects empty, oversized, and non-finite input", () => {
    expect(() => createRedBlackTreeTrace([])).toThrow(/at least one/);
    expect(() => createRedBlackTreeTrace(Array.from({ length: 16 }, (_, index) => index))).toThrow(/15/);
    expect(() => createRedBlackTreeTrace([1, Number.POSITIVE_INFINITY])).toThrow(/finite/);
  });
});

describe("graph traversal trace engine", () => {
  const graph = {
    directed: false,
    nodes: ["A", "B", "C", "D", "E", "F", "G"].map((id) => ({ id, label: id })),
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

  it("BFS visits nodes level by level using a queue", () => {
    const trace = createGraphTraversalTrace("breadth-first-search", graph, "A");
    const visited = trace.events
      .filter((event) => event.type === "visit-node")
      .map((event) => event.focus.nodeIds?.[0]);
    expect(visited).toEqual(["A", "B", "C", "D", "E", "F", "G"]);
    expect(trace.initialModel.frontierMode).toBe("queue");
    expect(trace.finalModel.visitedOrder).toEqual(["A", "B", "C", "D", "E", "F", "G"]);
    expect(trace.finalModel.frontier).toEqual([]);
  });

  it("DFS follows a deterministic depth-first order using a stack", () => {
    const trace = createGraphTraversalTrace("depth-first-search", graph, "A");
    const visited = trace.events
      .filter((event) => event.type === "visit-node")
      .map((event) => event.focus.nodeIds?.[0]);
    expect(visited).toEqual(["A", "B", "D", "E", "F", "C", "G"]);
    expect(trace.initialModel.frontierMode).toBe("stack");
    expect(trace.finalModel.visitedOrder).toEqual(["A", "B", "D", "E", "F", "C", "G"]);
  });

  it("handles disconnected components and directed edges", () => {
    const disconnected = {
      directed: true,
      nodes: [{ id: "A", label: "A" }, { id: "B", label: "B" }, { id: "Z", label: "Z" }],
      edges: [{ id: "AB", source: "A", target: "B" }],
    };
    const trace = createGraphTraversalTrace("breadth-first-search", disconnected, "A");
    expect(trace.finalModel.nodes.filter((node) => node.status === "visited").map((node) => node.id)).toEqual(["A", "B"]);
    expect(trace.finalModel.nodes.find((node) => node.id === "Z")?.status).toBe("unvisited");
    expect(trace.finalModel.visitedOrder).toEqual(["A", "B"]);
    const fromB = createGraphTraversalTrace("depth-first-search", disconnected, "B");
    expect(fromB.finalModel.nodes.filter((node) => node.status === "visited").map((node) => node.id)).toEqual(["B"]);
  });

  it("does not mutate the input and creates independent snapshots", () => {
    const before = JSON.stringify(graph);
    const trace = createGraphTraversalTrace("breadth-first-search", graph, "A");
    expect(JSON.stringify(graph)).toBe(before);
    expect(trace.events[0].model).not.toBe(trace.events[1].model);
    expect(trace.events[0].model.nodes).not.toBe(trace.events[1].model.nodes);
  });

  it("rejects invalid start nodes, duplicate IDs, and broken edge references", () => {
    expect(() => createGraphTraversalTrace("breadth-first-search", graph, "X")).toThrow(/Start node/);
    expect(() => createGraphTraversalTrace("breadth-first-search", {
      directed: false,
      nodes: [{ id: "A", label: "A" }, { id: "A", label: "Duplicate" }],
      edges: [],
    }, "A")).toThrow(/unique/);
    expect(() => createGraphTraversalTrace("depth-first-search", {
      directed: true,
      nodes: [{ id: "A", label: "A" }],
      edges: [{ id: "bad", source: "A", target: "X" }],
    }, "A")).toThrow(/existing nodes/);
  });
});


describe("Dijkstra shortest-path trace engine", () => {
  const weightedGraph = {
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

  it("finds canonical shortest distances and predecessors", async () => {
    const { createDijkstraTrace } = await import("../../../packages/algorithm-engine/src");
    const trace = createDijkstraTrace(weightedGraph, "A");
    expect(trace.finalModel.distances).toEqual({ A: 0, B: 3, C: 2, D: 8, E: 10, F: 13 });
    expect(trace.finalModel.predecessors).toEqual({ A: null, B: "C", C: "A", D: "B", E: "D", F: "E" });
    expect(trace.events.at(-1)?.type).toBe("complete");
    expect(trace.finalModel.settledNodeIds).toHaveLength(6);
  });

  it("handles directed edges, disconnected nodes, and zero-weight edges", async () => {
    const { createDijkstraTrace } = await import("../../../packages/algorithm-engine/src");
    const graph = {
      directed: true,
      nodes: ["S", "A", "B", "Z"].map((id) => ({ id, label: id })),
      edges: [
        { id: "SA", source: "S", target: "A", weight: 0 },
        { id: "AB", source: "A", target: "B", weight: 2 },
      ],
    };
    const trace = createDijkstraTrace(graph, "S");
    expect(trace.finalModel.distances).toEqual({ S: 0, A: 0, B: 2, Z: null });
    expect(trace.finalModel.predecessors?.B).toBe("A");
    expect(trace.finalModel.nodes.find((node) => node.id === "Z")?.status).toBe("unvisited");
  });

  it("keeps deterministic predecessors for equal-cost alternatives", async () => {
    const { createDijkstraTrace } = await import("../../../packages/algorithm-engine/src");
    const graph = {
      directed: true,
      nodes: ["S", "A", "B", "T"].map((id) => ({ id, label: id })),
      edges: [
        { id: "SA", source: "S", target: "A", weight: 1 },
        { id: "SB", source: "S", target: "B", weight: 1 },
        { id: "AT", source: "A", target: "T", weight: 2 },
        { id: "BT", source: "B", target: "T", weight: 2 },
      ],
    };
    expect(createDijkstraTrace(graph, "S").finalModel.predecessors?.T).toBe("A");
  });

  it("does not mutate inputs and records independent snapshots", async () => {
    const { createDijkstraTrace } = await import("../../../packages/algorithm-engine/src");
    const before = JSON.stringify(weightedGraph);
    const trace = createDijkstraTrace(weightedGraph, "A");
    expect(JSON.stringify(weightedGraph)).toBe(before);
    expect(trace.events[0].model).not.toBe(trace.events[1].model);
    expect(trace.events[0].model.distances).not.toBe(trace.events[1].model.distances);
    expect(trace.events.some((event) => event.type === "relax-edge")).toBe(true);
    expect(trace.events.some((event) => event.type === "settle-node")).toBe(true);
  });

  it("rejects missing, negative, non-finite weights and invalid graph references", async () => {
    const { createDijkstraTrace } = await import("../../../packages/algorithm-engine/src");
    expect(() => createDijkstraTrace({ ...weightedGraph, edges: [{ id: "x", source: "A", target: "B" }] }, "A")).toThrow(/non-negative/);
    expect(() => createDijkstraTrace({ ...weightedGraph, edges: [{ id: "x", source: "A", target: "B", weight: -1 }] }, "A")).toThrow(/non-negative/);
    expect(() => createDijkstraTrace({ ...weightedGraph, edges: [{ id: "x", source: "A", target: "B", weight: Number.NaN }] }, "A")).toThrow(/non-negative/);
    expect(() => createDijkstraTrace(weightedGraph, "missing")).toThrow(/Start node/);
    expect(() => createDijkstraTrace({ ...weightedGraph, edges: [{ id: "x", source: "A", target: "missing", weight: 1 }] }, "A")).toThrow(/existing nodes/);
  });
});

describe("Bellman-Ford shortest-path trace engine", () => {
  const graph = {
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

  it("computes canonical shortest paths with negative edges but no negative cycle", async () => {
    const { createBellmanFordTrace } = await import("../../../packages/algorithm-engine/src");
    const trace = createBellmanFordTrace(graph, "A");
    expect(trace.finalModel.distances).toEqual({ A: 0, B: 2, C: 7, D: 4, E: -2 });
    expect(trace.finalModel.predecessors).toEqual({ A: null, B: "D", C: "A", D: "C", E: "B" });
    expect(trace.finalModel.negativeCycleDetected).toBe(false);
    expect(trace.events.at(-1)?.type).toBe("complete");
  });

  it("detects a reachable negative cycle and marks all downstream nodes", async () => {
    const { createBellmanFordTrace } = await import("../../../packages/algorithm-engine/src");
    const cycleGraph = {
      directed: true,
      nodes: ["S", "A", "B", "T", "Z"].map((id) => ({ id, label: id })),
      edges: [
        { id: "SA", source: "S", target: "A", weight: 1 },
        { id: "AB", source: "A", target: "B", weight: -2 },
        { id: "BA", source: "B", target: "A", weight: 1 },
        { id: "BT", source: "B", target: "T", weight: 4 },
      ],
    };
    const trace = createBellmanFordTrace(cycleGraph, "S");
    expect(trace.finalModel.negativeCycleDetected).toBe(true);
    expect(trace.finalModel.negativeCycleNodeIds).toEqual(["A", "B", "T"]);
    expect(trace.finalModel.negativeCycleNodeIds).not.toContain("Z");
    expect(trace.events.some((event) => event.type === "detect-negative-cycle")).toBe(true);
  });

  it("does not report a negative cycle that is unreachable from the source", async () => {
    const { createBellmanFordTrace } = await import("../../../packages/algorithm-engine/src");
    const disconnectedCycle = {
      directed: true,
      nodes: ["S", "A", "X", "Y"].map((id) => ({ id, label: id })),
      edges: [
        { id: "SA", source: "S", target: "A", weight: 3 },
        { id: "XY", source: "X", target: "Y", weight: -2 },
        { id: "YX", source: "Y", target: "X", weight: -2 },
      ],
    };
    const trace = createBellmanFordTrace(disconnectedCycle, "S");
    expect(trace.finalModel.negativeCycleDetected).toBe(false);
    expect(trace.finalModel.distances).toEqual({ S: 0, A: 3, X: null, Y: null });
  });

  it("handles unreachable nodes and undirected negative edges", async () => {
    const { createBellmanFordTrace } = await import("../../../packages/algorithm-engine/src");
    const disconnected = {
      directed: true,
      nodes: ["S", "A", "Z"].map((id) => ({ id, label: id })),
      edges: [{ id: "SA", source: "S", target: "A", weight: 0 }],
    };
    const trace = createBellmanFordTrace(disconnected, "S");
    expect(trace.finalModel.distances).toEqual({ S: 0, A: 0, Z: null });
    const undirectedNegative = {
      directed: false,
      nodes: [{ id: "S", label: "S" }, { id: "A", label: "A" }],
      edges: [{ id: "SA", source: "S", target: "A", weight: -1 }],
    };
    expect(createBellmanFordTrace(undirectedNegative, "S").finalModel.negativeCycleDetected).toBe(true);
  });

  it("preserves input and independent snapshots and stops early on convergence", async () => {
    const { createBellmanFordTrace } = await import("../../../packages/algorithm-engine/src");
    const source = { directed: true, nodes: [{ id: "S", label: "S" }, { id: "A", label: "A" }, { id: "Z", label: "Z" }], edges: [{ id: "SA", source: "S", target: "A", weight: 2 }] };
    const before = JSON.stringify(source);
    const trace = createBellmanFordTrace(source, "S");
    expect(JSON.stringify(source)).toBe(before);
    expect(trace.events[0].model).not.toBe(trace.events[1].model);
    expect(trace.events[0].model.distances).not.toBe(trace.events[1].model.distances);
    expect(trace.events.some((event) => event.type === "finish-pass" && event.message.includes("no changes"))).toBe(true);
  });

  it("rejects invalid graph references, duplicate IDs, missing and non-finite weights", async () => {
    const { createBellmanFordTrace } = await import("../../../packages/algorithm-engine/src");
    expect(() => createBellmanFordTrace(graph, "missing")).toThrow(/Start node/);
    expect(() => createBellmanFordTrace({ ...graph, nodes: [{ id: "A", label: "A" }, { id: "A", label: "again" }] }, "A")).toThrow(/unique/);
    expect(() => createBellmanFordTrace({ ...graph, edges: [{ id: "x", source: "A", target: "B" }] }, "A")).toThrow(/finite number/);
    expect(() => createBellmanFordTrace({ ...graph, edges: [{ id: "x", source: "A", target: "B", weight: Number.POSITIVE_INFINITY }] }, "A")).toThrow(/finite number/);
    expect(() => createBellmanFordTrace({ ...graph, edges: [{ id: "x", source: "A", target: "Z", weight: 1 }] }, "A")).toThrow(/existing nodes/);
  });
});


describe("Floyd-Warshall all-pairs shortest-path trace engine", () => {
  it("computes all-pairs shortest distances and next hops", async () => {
    const { createFloydWarshallTrace, DEFAULT_FLOYD_WARSHALL_GRAPH } = await import("../../../packages/algorithm-engine/src");
    const trace = createFloydWarshallTrace(DEFAULT_FLOYD_WARSHALL_GRAPH);
    const labels = trace.finalModel.labels;
    const row = (label: string) => labels.indexOf(label);
    expect(trace.finalModel.cells[row("A")].map((cell) => cell.value)).toEqual([0, 3, 1, 3]);
    expect(trace.finalModel.cells[row("B")].map((cell) => cell.value)).toEqual([null, 0, -2, 0]);
    expect(trace.finalModel.cells[row("C")].map((cell) => cell.value)).toEqual([null, null, 0, 2]);
    expect(trace.finalModel.nextHops[row("A")][row("D")]).toBe("B");
    expect(trace.events.at(-1)?.type).toBe("complete");
    expect(trace.finalModel.negativeCyclePairs.flat().every((value) => !value)).toBe(true);
  });

  it("detects negative cycles and marks only source-destination pairs that can pass through them", async () => {
    const { createFloydWarshallTrace } = await import("../../../packages/algorithm-engine/src");
    const graph = {
      directed: true,
      nodes: ["S", "A", "B", "T", "Z"].map((id) => ({ id, label: id })),
      edges: [
        { id: "SA", source: "S", target: "A", weight: 1 },
        { id: "AB", source: "A", target: "B", weight: -3 },
        { id: "BA", source: "B", target: "A", weight: 1 },
        { id: "BT", source: "B", target: "T", weight: 4 },
      ],
    };
    const trace = createFloydWarshallTrace(graph);
    const labels = trace.finalModel.labels;
    const index = (label: string) => labels.indexOf(label);
    expect(trace.finalModel.negativeCyclePairs[index("S")][index("T")]).toBe(true);
    expect(trace.finalModel.cells[index("S")][index("T")].value).toBe("−∞");
    expect(trace.finalModel.negativeCyclePairs[index("Z")][index("T")]).toBe(false);
    expect(trace.finalModel.negativeCyclePairs[index("T")][index("S")]).toBe(false);
  });

  it("handles disconnected pairs and treats an undirected negative edge as a negative cycle", async () => {
    const { createFloydWarshallTrace } = await import("../../../packages/algorithm-engine/src");
    const graph = {
      directed: false,
      nodes: ["A", "B", "C"].map((id) => ({ id, label: id })),
      edges: [
        { id: "AB", source: "A", target: "B", weight: -2 },
      ],
    };
    const trace = createFloydWarshallTrace(graph);
    expect(trace.finalModel.cells[0][1].value).toBe("−∞");
    expect(trace.finalModel.negativeCyclePairs[0][1]).toBe(true);
    expect(trace.finalModel.cells[0][2].value).toBe(null);
  });

  it("does not mutate input and records independent matrix snapshots", async () => {
    const { createFloydWarshallTrace, DEFAULT_FLOYD_WARSHALL_GRAPH } = await import("../../../packages/algorithm-engine/src");
    const before = JSON.stringify(DEFAULT_FLOYD_WARSHALL_GRAPH);
    const trace = createFloydWarshallTrace(DEFAULT_FLOYD_WARSHALL_GRAPH);
    expect(JSON.stringify(DEFAULT_FLOYD_WARSHALL_GRAPH)).toBe(before);
    expect(trace.events[0].model).not.toBe(trace.events[1].model);
    expect(trace.events[0].model.cells).not.toBe(trace.events[1].model.cells);
    expect(trace.events[0].model.cells[0]).not.toBe(trace.events[1].model.cells[0]);
  });

  it("rejects duplicate nodes, broken edge references, missing weights, and oversized graphs", async () => {
    const { createFloydWarshallTrace } = await import("../../../packages/algorithm-engine/src");
    expect(() => createFloydWarshallTrace({ directed: true, nodes: [{ id: "A", label: "A" }, { id: "A", label: "again" }], edges: [] })).toThrow(/unique/);
    expect(() => createFloydWarshallTrace({ directed: true, nodes: [{ id: "A", label: "A" }], edges: [{ id: "x", source: "A", target: "B", weight: 1 }] })).toThrow(/existing nodes/);
    expect(() => createFloydWarshallTrace({ directed: true, nodes: [{ id: "A", label: "A" }], edges: [{ id: "x", source: "A", target: "A" }] })).toThrow(/finite number/);
    expect(() => createFloydWarshallTrace({ directed: true, nodes: Array.from({ length: 9 }, (_, index) => ({ id: String(index), label: String(index) })), edges: [] })).toThrow(/8 nodes/);
  });
});


describe("Minimum spanning tree trace engine", () => {
  it.each(["prim", "kruskal"] as const)("computes the canonical minimum spanning tree using %s", async (algorithm) => {
    const { createMinimumSpanningTreeTrace, DEFAULT_MST_GRAPH } = await import("../../../packages/algorithm-engine/src");
    const trace = createMinimumSpanningTreeTrace(algorithm, DEFAULT_MST_GRAPH, "A");
    expect(trace.finalModel.totalWeight).toBe(11);
    expect(trace.finalModel.selectedEdgeIds).toHaveLength(5);
    expect(trace.finalModel.componentCount).toBe(1);
    expect(trace.finalModel.nodes.every((node) => node.status === "visited")).toBe(true);
    expect(trace.events.at(-1)?.type).toBe("complete");
  });

  it("produces the same MST weight from a different Prim start vertex", async () => {
    const { createMinimumSpanningTreeTrace, DEFAULT_MST_GRAPH } = await import("../../../packages/algorithm-engine/src");
    const trace = createMinimumSpanningTreeTrace("prim", DEFAULT_MST_GRAPH, "F");
    expect(trace.finalModel.totalWeight).toBe(11);
    expect(trace.finalModel.selectedEdgeIds).toHaveLength(5);
  });

  it("returns a minimum spanning forest for disconnected graphs", async () => {
    const { createMinimumSpanningTreeTrace } = await import("../../../packages/algorithm-engine/src");
    const graph = {
      directed: false,
      nodes: ["A", "B", "C", "D"].map((id) => ({ id, label: id })),
      edges: [
        { id: "AB", source: "A", target: "B", weight: 1 },
        { id: "CD", source: "C", target: "D", weight: 2 },
      ],
    };
    for (const algorithm of ["prim", "kruskal"] as const) {
      const trace = createMinimumSpanningTreeTrace(algorithm, graph, "A");
      expect(trace.finalModel.totalWeight).toBe(3);
      expect(trace.finalModel.selectedEdgeIds).toHaveLength(2);
      expect(trace.finalModel.componentCount).toBe(2);
    }
  });

  it("handles negative weights and rejects cycle-forming edges deterministically", async () => {
    const { createMinimumSpanningTreeTrace } = await import("../../../packages/algorithm-engine/src");
    const graph = {
      directed: false,
      nodes: ["A", "B", "C"].map((id) => ({ id, label: id })),
      edges: [
        { id: "AB", source: "A", target: "B", weight: -5 },
        { id: "BC", source: "B", target: "C", weight: 0 },
        { id: "AC", source: "A", target: "C", weight: 2 },
      ],
    };
    const trace = createMinimumSpanningTreeTrace("kruskal", graph);
    expect(trace.finalModel.totalWeight).toBe(-5);
    expect(trace.finalModel.selectedEdgeIds).toEqual(["AB", "BC"]);
    expect(trace.finalModel.rejectedEdgeIds).toContain("AC");
  });

  it("does not mutate the graph and stores independent snapshots", async () => {
    const { createMinimumSpanningTreeTrace, DEFAULT_MST_GRAPH } = await import("../../../packages/algorithm-engine/src");
    const before = JSON.stringify(DEFAULT_MST_GRAPH);
    const trace = createMinimumSpanningTreeTrace("prim", DEFAULT_MST_GRAPH, "A");
    expect(JSON.stringify(DEFAULT_MST_GRAPH)).toBe(before);
    expect(trace.events[0].model).not.toBe(trace.events[1].model);
    expect(trace.events[0].model.edges).not.toBe(trace.events[1].model.edges);
    expect(trace.events[0].model.selectedEdgeIds).not.toBe(trace.events[1].model.selectedEdgeIds);
  });

  it("rejects directed graphs, invalid starts, duplicate IDs, missing weights and broken references", async () => {
    const { createMinimumSpanningTreeTrace, DEFAULT_MST_GRAPH } = await import("../../../packages/algorithm-engine/src");
    expect(() => createMinimumSpanningTreeTrace("prim", DEFAULT_MST_GRAPH, "missing")).toThrow(/Start node/);
    expect(() => createMinimumSpanningTreeTrace("prim", { ...DEFAULT_MST_GRAPH, directed: true }, "A")).toThrow(/undirected/);
    expect(() => createMinimumSpanningTreeTrace("kruskal", {
      directed: false,
      nodes: [{ id: "A", label: "A" }, { id: "A", label: "duplicate" }],
      edges: [],
    })).toThrow(/unique/);
    expect(() => createMinimumSpanningTreeTrace("kruskal", {
      directed: false,
      nodes: [{ id: "A", label: "A" }],
      edges: [{ id: "x", source: "A", target: "B", weight: 1 }],
    })).toThrow(/existing nodes/);
    expect(() => createMinimumSpanningTreeTrace("kruskal", {
      directed: false,
      nodes: [{ id: "A", label: "A" }],
      edges: [{ id: "x", source: "A", target: "A" }],
    })).toThrow(/finite number/);
  });
});


describe("Topological sort trace engine", () => {
  it("Kahn's algorithm emits a valid deterministic ordering", async () => {
    const { createTopologicalSortTrace, DEFAULT_TOPOLOGICAL_GRAPH } = await import("../../../packages/algorithm-engine/src");
    const trace = createTopologicalSortTrace("kahn", DEFAULT_TOPOLOGICAL_GRAPH);
    expect(trace.finalModel.topologicalOrder).toEqual(["A", "B", "C", "D", "E", "F"]);
    expect(trace.finalModel.cycleDetected).toBe(false);
    const position = new Map(trace.finalModel.topologicalOrder?.map((id, index) => [id, index]));
    for (const edge of DEFAULT_TOPOLOGICAL_GRAPH.edges) {
      expect(position.get(edge.source)!).toBeLessThan(position.get(edge.target)!);
    }
    expect(trace.finalModel.indegree).toEqual({ A: 0, B: 0, C: 0, D: 0, E: 0, F: 0 });
  });

  it("DFS reverse finishing order is a valid topological ordering", async () => {
    const { createTopologicalSortTrace, DEFAULT_TOPOLOGICAL_GRAPH } = await import("../../../packages/algorithm-engine/src");
    const trace = createTopologicalSortTrace("dfs", DEFAULT_TOPOLOGICAL_GRAPH);
    expect(trace.finalModel.topologicalOrder).toEqual(["B", "D", "A", "C", "E", "F"]);
    expect(trace.finalModel.cycleDetected).toBe(false);
    const position = new Map(trace.finalModel.topologicalOrder?.map((id, index) => [id, index]));
    for (const edge of DEFAULT_TOPOLOGICAL_GRAPH.edges) {
      expect(position.get(edge.source)!).toBeLessThan(position.get(edge.target)!);
    }
  });

  it("detects directed cycles and distinguishes cycle members from blocked downstream nodes", async () => {
    const { createTopologicalSortTrace } = await import("../../../packages/algorithm-engine/src");
    const graph = {
      directed: true,
      nodes: ["A", "B", "C", "D"].map((id) => ({ id, label: id })),
      edges: [
        { id: "AB", source: "A", target: "B" },
        { id: "BC", source: "B", target: "C" },
        { id: "CA", source: "C", target: "A" },
        { id: "CD", source: "C", target: "D" },
      ],
    };
    const kahn = createTopologicalSortTrace("kahn", graph);
    expect(kahn.finalModel.cycleDetected).toBe(true);
    expect(kahn.finalModel.topologicalOrder).toEqual([]);
    expect(kahn.finalModel.blockedNodeIds).toEqual(["A", "B", "C", "D"]);
    const dfs = createTopologicalSortTrace("dfs", graph);
    expect(dfs.finalModel.cycleDetected).toBe(true);
    expect(dfs.finalModel.topologicalOrder).toEqual([]);
    expect(dfs.finalModel.cycleNodeIds).toEqual(["A", "B", "C"]);
  });

  it("handles disconnected DAG components and self-loop cycles", async () => {
    const { createTopologicalSortTrace } = await import("../../../packages/algorithm-engine/src");
    const disconnected = {
      directed: true,
      nodes: ["A", "B", "C", "D"].map((id) => ({ id, label: id })),
      edges: [
        { id: "AB", source: "A", target: "B" },
        { id: "CD", source: "C", target: "D" },
      ],
    };
    const trace = createTopologicalSortTrace("kahn", disconnected);
    expect(trace.finalModel.topologicalOrder).toHaveLength(4);
    const selfLoop = {
      directed: true,
      nodes: [{ id: "X", label: "X" }],
      edges: [{ id: "XX", source: "X", target: "X" }],
    };
    expect(createTopologicalSortTrace("dfs", selfLoop).finalModel.cycleDetected).toBe(true);
  });

  it("does not mutate inputs and stores independent graph snapshots", async () => {
    const { createTopologicalSortTrace, DEFAULT_TOPOLOGICAL_GRAPH } = await import("../../../packages/algorithm-engine/src");
    const before = JSON.stringify(DEFAULT_TOPOLOGICAL_GRAPH);
    const trace = createTopologicalSortTrace("kahn", DEFAULT_TOPOLOGICAL_GRAPH);
    expect(JSON.stringify(DEFAULT_TOPOLOGICAL_GRAPH)).toBe(before);
    expect(trace.events[0].model).not.toBe(trace.events[1].model);
    expect(trace.events[0].model.edges).not.toBe(trace.events[1].model.edges);
    expect(trace.events[0].model.indegree).not.toBe(trace.events[1].model.indegree);
  });

  it("rejects undirected graphs, duplicate IDs, and invalid edge references", async () => {
    const { createTopologicalSortTrace, DEFAULT_TOPOLOGICAL_GRAPH } = await import("../../../packages/algorithm-engine/src");
    expect(() => createTopologicalSortTrace("kahn", { ...DEFAULT_TOPOLOGICAL_GRAPH, directed: false })).toThrow(/directed graph/);
    expect(() => createTopologicalSortTrace("dfs", {
      directed: true,
      nodes: [{ id: "A", label: "A" }, { id: "A", label: "again" }],
      edges: [],
    })).toThrow(/unique/);
    expect(() => createTopologicalSortTrace("kahn", {
      directed: true,
      nodes: [{ id: "A", label: "A" }],
      edges: [{ id: "AB", source: "A", target: "B" }],
    })).toThrow(/existing nodes/);
  });
});


describe("binary heap trace engine", () => {
  it("maintains min-heap and max-heap invariants after every completed operation", async () => {
    const { createHeapTrace, DEFAULT_HEAP_OPERATIONS } = await import("../../../packages/algorithm-engine/src");
    for (const mode of ["min", "max"] as const) {
      const trace = createHeapTrace(mode, DEFAULT_HEAP_OPERATIONS);
      for (const event of trace.events.filter((item) => item.type === "complete")) {
        const values = event.model.values;
        for (let index = 1; index < values.length; index += 1) {
          const parent = Math.floor((index - 1) / 2);
          if (mode === "min") expect(values[parent]).toBeLessThanOrEqual(values[index]);
          else expect(values[parent]).toBeGreaterThanOrEqual(values[index]);
        }
      }
      const finalValues = trace.finalModel.values;
      for (let index = 1; index < finalValues.length; index += 1) {
        const parent = Math.floor((index - 1) / 2);
        if (mode === "min") expect(finalValues[parent]).toBeLessThanOrEqual(finalValues[index]);
        else expect(finalValues[parent]).toBeGreaterThanOrEqual(finalValues[index]);
      }
    }
  });

  it("builds a heap bottom-up and extracts values in priority order", async () => {
    const { createHeapTrace } = await import("../../../packages/algorithm-engine/src");
    const trace = createHeapTrace("min", [
      { type: "build", values: [9, 4, 7, 1, 6, 2] },
      { type: "extract" }, { type: "extract" }, { type: "extract" },
    ]);
    expect(trace.finalModel.values[0]).toBe(6);
    expect(trace.events.filter((event) => event.type === "extract-node").map((event) => event.model.extractedValue)).toEqual([1, 2, 4]);
  });

  it("builds a 31-element heap within a linear comparison budget", async () => {
    const { createHeapTrace } = await import("../../../packages/algorithm-engine/src");
    const values = Array.from({ length: 31 }, (_, index) => 31 - index);
    const trace = createHeapTrace("min", [{ type: "build", values }]);
    expect(trace.comparisons).toBeLessThan(3 * values.length);
    for (let index = 1; index < trace.finalModel.values.length; index += 1) {
      const parent = Math.floor((index - 1) / 2);
      expect(trace.finalModel.values[parent]).toBeLessThanOrEqual(trace.finalModel.values[index]);
    }
    expect(values).toEqual(Array.from({ length: 31 }, (_, index) => 31 - index));
  });

  it("implements the priority-queue insert, peek, and extract contract", async () => {
    const { createHeapTrace } = await import("../../../packages/algorithm-engine/src");
    const trace = createHeapTrace("min", [
      { type: "insert", value: 40 },
      { type: "insert", value: 10 },
      { type: "insert", value: 30 },
      { type: "peek" },
      { type: "extract" },
      { type: "insert", value: 5 },
      { type: "peek" },
      { type: "extract" },
    ]);
    const peeks = trace.events.filter((event) => event.type === "peek");
    const extracts = trace.events.filter((event) => event.type === "extract-node");
    expect(peeks.map((event) => event.model.extractedValue)).toEqual([10, 5]);
    expect(peeks[0].model.values).toEqual([10, 40, 30]);
    expect(extracts.map((event) => event.model.extractedValue)).toEqual([10, 5]);
    expect(trace.finalModel.values).toEqual([30, 40]);
  });

  it("supports duplicate and negative values deterministically", async () => {
    const { createHeapTrace } = await import("../../../packages/algorithm-engine/src");
    const trace = createHeapTrace("max", [
      { type: "insert", value: -4 }, { type: "insert", value: 8 },
      { type: "insert", value: 8 }, { type: "insert", value: -10 },
    ]);
    expect(trace.finalModel.values[0]).toBe(8);
    expect(trace.finalModel.values).toHaveLength(4);
  });

  it("does not mutate operation inputs and keeps snapshots independent", async () => {
    const { createHeapTrace } = await import("../../../packages/algorithm-engine/src");
    const values = [5, 2, 9, 1];
    const operations = [{ type: "build" as const, values }];
    const trace = createHeapTrace("min", operations);
    expect(values).toEqual([5, 2, 9, 1]);
    expect(trace.events[0].model).not.toBe(trace.events[1].model);
    expect(trace.events[0].model.values).not.toBe(trace.events[1].model.values);
  });

  it("rejects invalid values, modes, and oversized input", async () => {
    const { createHeapTrace } = await import("../../../packages/algorithm-engine/src");
    expect(() => createHeapTrace("min", [{ type: "insert", value: Number.NaN }])).toThrow(/finite/);
    expect(() => createHeapTrace("min", [{ type: "build", values: Array(32).fill(1) }])).toThrow(/31/);
    expect(() => createHeapTrace("min", [])).toThrow(/operations/);
  });
});


describe("balanced search tree height analysis", () => {
  it("measures edge height for empty, singleton, balanced, and degenerate BSTs", () => {
    expect(getTreeHeight(createBinarySearchTreeTrace([1]).finalModel)).toBe(0);
    expect(getTreeHeight(createBinarySearchTreeTrace([4, 2, 6, 1, 3, 5, 7]).finalModel)).toBe(2);
    expect(getTreeHeight(createBinarySearchTreeTrace([1, 2, 3, 4, 5, 6, 7]).finalModel)).toBe(6);
    expect(getTreeHeight(createBinarySearchTreeTrace([1]).initialModel)).toBe(-1);
  });

  it("derives the minimum possible binary-tree height from the node-count bound", () => {
    expect(getMinimumPossibleTreeHeight(0)).toBe(-1);
    expect(getMinimumPossibleTreeHeight(1)).toBe(0);
    expect(getMinimumPossibleTreeHeight(3)).toBe(1);
    expect(getMinimumPossibleTreeHeight(7)).toBe(2);
    expect(getMinimumPossibleTreeHeight(8)).toBe(3);
    expect(() => getMinimumPossibleTreeHeight(-1)).toThrow(/non-negative integer/);
    expect(() => getMinimumPossibleTreeHeight(1.5)).toThrow(/non-negative integer/);
  });
});

describe("M6 BST trace invariants", () => {
  it("preserves global lower and upper bounds", () => {
    const trace=createBinarySearchTreeTrace([50,30,70,20,40,60,80,65,75,-5]);
    const byId=new Map(trace.finalModel.nodes.map(node=>[node.id,node]));
    function verify(id: string|null, lower: number, upper: number): void {
      if(id===null)return;
      const node=byId.get(id); if(!node)throw new Error("missing node");
      expect(node.value).toBeGreaterThan(lower); expect(node.value).toBeLessThan(upper);
      verify(node.leftId,lower,node.value); verify(node.rightId,node.value,upper);
    }
    verify(trace.finalModel.rootId,Number.NEGATIVE_INFINITY,Number.POSITIVE_INFINITY);
  });
  it("deletes leaf, one-child, and two-child nodes while preserving ordering", () => {
    const trace = createBinarySearchTreeTrace([50, 30, 70, 20, 40, 60, 80], [20, 30, 50]);
    const values = trace.finalModel.nodes.map(node => node.value).sort((a, b) => a - b);
    expect(values).toEqual([40, 60, 70, 80]);
    expect(trace.events.filter(event => event.type === "delete-node")).toHaveLength(3);
    expect(trace.events.some(event => event.type === "replace-node-value")).toBe(true);
    expect(trace.finalModel.rootId).not.toBeNull();
  });

  it("handles direct and deep inorder successors, including a successor right child", () => {
    const direct = createBinarySearchTreeTrace([50, 30, 70, 60, 80], [50]);
    expect(direct.finalModel.nodes.map(node => node.value).sort((a, b) => a - b)).toEqual([30, 60, 70, 80]);
    const deep = createBinarySearchTreeTrace([50, 30, 80, 60, 90, 55, 57], [50]);
    expect(deep.finalModel.nodes.map(node => node.value).sort((a, b) => a - b)).toEqual([30, 55, 57, 60, 80, 90]);
  });

  it("reports missing and repeated deletion without changing the tree", () => {
    const trace = createBinarySearchTreeTrace([8, 4, 12], [99, 4, 4]);
    expect(trace.finalModel.nodes.map(node => node.value).sort((a, b) => a - b)).toEqual([8, 12]);
    expect(trace.events.filter(event => event.type === "not-found")).toHaveLength(2);
  });

  it("preserves parent links and the global ordering invariant in every deletion snapshot", () => {
    const trace = createBinarySearchTreeTrace([50, 30, 70, 20, 40, 60, 80, 65], [20, 70, 50]);
    for (const event of trace.events) {
      const model = event.model;
      const byId = new Map(model.nodes.map(node => [node.id, node]));
      if (model.rootId !== null) expect(byId.get(model.rootId)?.parentId).toBeNull();
      function verify(id: string | null, parentId: string | null, lower: number, upper: number): void {
        if (id === null) return;
        const node = byId.get(id);
        if (!node) throw new Error("missing node reference");
        expect(node.parentId).toBe(parentId);
        expect(node.value).toBeGreaterThan(lower);
        expect(node.value).toBeLessThan(upper);
        verify(node.leftId, node.id, lower, node.value);
        verify(node.rightId, node.id, node.value, upper);
      }
      verify(model.rootId, null, Number.NEGATIVE_INFINITY, Number.POSITIVE_INFINITY);
      expect(byId.size).toBe(model.nodes.length);
    }
  });

  it("rejects invalid deletion operations", () => {
    expect(() => createBinarySearchTreeTrace([1], [Number.NaN])).toThrow(/finite/);
    expect(() => createBinarySearchTreeTrace([1], Array.from({ length: 16 }, (_, index) => index))).toThrow(/15 deletion/);
  });

  it("shows the linear worst case for sorted insertion", () => {
    const trace=createBinarySearchTreeTrace([10,20,30,40,50]);
    expect(trace.comparisons).toBe(10); expect(trace.finalModel.nodes).toHaveLength(5);
  });
  it("does not count duplicate attempts as writes", () => {
    const trace=createBinarySearchTreeTrace([8,4,12,8,4]);
    expect(trace.finalModel.nodes.map(node=>node.value)).toEqual([8,4,12]);
    expect(trace.writes).toBe(3);
    expect(trace.events.filter(event=>event.type==="duplicate-value")).toHaveLength(2);
  });
});


describe("naive string-search trace engine", () => {
  it("finds the first occurrence and records every comparison", async () => {
    const { createNaiveStringSearchTrace } = await import("../../../packages/algorithm-engine/src");
    const trace = createNaiveStringSearchTrace("ABABAB", "ABAB");
    expect(trace.matchIndex).toBe(0);
    expect(trace.comparisons).toBe(4);
    expect(trace.events.at(-1)?.matched).toBe(true);
  });

  it("shifts by one after a mismatch and still finds overlapping candidates", async () => {
    const { createNaiveStringSearchTrace } = await import("../../../packages/algorithm-engine/src");
    const trace = createNaiveStringSearchTrace("AAAAAB", "AAAB");
    expect(trace.matchIndex).toBe(2);
    expect(trace.events.some((event) => !event.matched && event.alignment === 0)).toBe(true);
    expect(trace.events.at(-1)?.alignment).toBe(2);
  });

  it("reports no match and handles a pattern longer than the text", async () => {
    const { createNaiveStringSearchTrace } = await import("../../../packages/algorithm-engine/src");
    expect(createNaiveStringSearchTrace("ABCDE", "XYZ").matchIndex).toBe(null);
    expect(createNaiveStringSearchTrace("AB", "ABC").events).toEqual([]);
  });

  it("indexes Unicode code points rather than UTF-16 code units", async () => {
    const { createNaiveStringSearchTrace } = await import("../../../packages/algorithm-engine/src");
    const trace = createNaiveStringSearchTrace("A😀BC", "BC");
    expect(trace.matchIndex).toBe(2);
    expect(trace.text).toEqual(["A", "😀", "B", "C"]);
  });

  it("rejects empty and oversized inputs", async () => {
    const { createNaiveStringSearchTrace } = await import("../../../packages/algorithm-engine/src");
    expect(() => createNaiveStringSearchTrace("", "A")).toThrow(/Text must contain/);
    expect(() => createNaiveStringSearchTrace("ABC", "")).toThrow(/Pattern must contain/);
    expect(() => createNaiveStringSearchTrace("A".repeat(61), "A")).toThrow(/60/);
    expect(() => createNaiveStringSearchTrace("ABC", "A".repeat(21))).toThrow(/20/);
  });
});


describe("singly linked-list trace engine", () => {
  it("maintains head, tail, size, and reachability across mixed operations", async () => {
    const { createLinkedListTrace } = await import("../../../packages/algorithm-engine/src");
    const trace = createLinkedListTrace([
      { type: "append", value: 10 }, { type: "append", value: 20 },
      { type: "prepend", value: 5 }, { type: "insert-after", after: 10, value: 15 },
      { type: "delete", value: 20 }, { type: "reverse" },
    ]);
    const values: number[] = [];
    const byId = new Map(trace.finalModel.nodes.map((node) => [node.id, node]));
    let cursor = trace.finalModel.headId;
    while (cursor) { const current = byId.get(cursor); if (!current) throw new Error("missing node"); values.push(current.value); cursor = current.nextId; }
    expect(values).toEqual([15, 10, 5]);
    expect(trace.finalModel.size).toBe(3);
    expect(trace.finalModel.tailId).toBe(trace.finalModel.nodes.find((node) => node.value === 5)?.id);
  });

  it("handles empty transitions, missing values, and singleton deletion", async () => {
    const { createLinkedListTrace } = await import("../../../packages/algorithm-engine/src");
    const trace = createLinkedListTrace([{ type: "append", value: 7 }, { type: "delete", value: 7 }, { type: "search", value: 7 }]);
    expect(trace.finalModel).toEqual({ kind: "linked-list", headId: null, tailId: null, size: 0, nodes: [] });
    expect(trace.events.some((event) => event.type === "not-found")).toBe(true);
  });

  it("does not mutate operation input and preserves deterministic snapshots", async () => {
    const { createLinkedListTrace } = await import("../../../packages/algorithm-engine/src");
    const operations = [{ type: "append" as const, value: 3 }, { type: "append" as const, value: 1 }];
    const before = JSON.stringify(operations);
    const trace = createLinkedListTrace(operations);
    expect(JSON.stringify(operations)).toBe(before);
    expect(trace).toEqual(createLinkedListTrace(operations));
    expect(trace.events[0].model).not.toBe(trace.events[1].model);
  });

  it("rejects invalid and oversized operation sequences", async () => {
    const { createLinkedListTrace } = await import("../../../packages/algorithm-engine/src");
    expect(() => createLinkedListTrace([])).toThrow(/at least one/);
    expect(() => createLinkedListTrace(Array.from({ length: 13 }, () => ({ type: "append" as const, value: 1 })))).toThrow(/12 operations/);
    expect(() => createLinkedListTrace([{ type: "append", value: Number.NaN }])).toThrow(/finite/);
  });
});


describe("hash table lifecycle trace engine", () => {
  it("tracks live occupancy separately from tombstone-inclusive used occupancy", async () => {
    const { createHashTableTrace, hashString } = await import("../../../packages/algorithm-engine/src");
    const first = "collision-a";
    let second = "collision-b";
    for (let suffix = 0; hashString(first, 7) !== hashString(second, 7) && suffix < 500; suffix += 1) second = "collision-" + suffix;
    const trace = createHashTableTrace("linear-probing", [
      { type: "set", key: first, value: "one" }, { type: "set", key: second, value: "two" },
      { type: "delete", key: first }, { type: "get", key: second },
    ], 7);
    expect(trace.finalModel.size).toBe(1);
    expect(trace.finalModel.tombstones).toBe(1);
    expect(trace.finalModel.loadFactor).toBe(1 / 7);
    expect(trace.finalModel.usedLoadFactor).toBe(2 / 7);
    expect(trace.finalModel.lastResult).toBe("two");
  });

  it("cleans tombstones at the same capacity and preserves live entries", async () => {
    const { createHashTableTrace } = await import("../../../packages/algorithm-engine/src");
    const trace = createHashTableTrace("linear-probing", [
      { type: "set", key: "a", value: "1" }, { type: "set", key: "b", value: "2" },
      { type: "set", key: "c", value: "3" }, { type: "delete", key: "a" },
      { type: "delete", key: "b" }, { type: "get", key: "c" },
    ], 7);
    const cleanup = trace.events.find(event => event.type === "cleanup-tombstones");
    expect(cleanup).toBeDefined();
    expect(cleanup?.model.capacity).toBe(7);
    expect(trace.finalModel.tombstones).toBe(0);
    expect(trace.finalModel.size).toBe(1);
    expect(trace.finalModel.lastResult).toBe("3");
  });

  it("grows geometrically and rehashes every live entry", async () => {
    const { createHashTableTrace } = await import("../../../packages/algorithm-engine/src");
    const operations = Array.from({ length: 6 }, (_, index) => ({ type: "set" as const, key: "key-" + index, value: "value-" + index }));
    const trace = createHashTableTrace("linear-probing", operations, 7);
    expect(trace.events.some(event => event.type === "resize-table")).toBe(true);
    expect(trace.finalModel.capacity).toBeGreaterThan(7);
    expect(trace.finalModel.size).toBe(6);
    for (let index = 0; index < 6; index += 1) {
      const lookup = createHashTableTrace("linear-probing", [...operations, { type: "get" as const, key: "key-" + index }], 7);
      expect(lookup.finalModel.lastResult).toBe("value-" + index);
    }
  });

  it("shrinks below a separate low-water mark rather than at the growth threshold", async () => {
    const { createHashTableTrace } = await import("../../../packages/algorithm-engine/src");
    const inserts = Array.from({ length: 5 }, (_, index) => ({ type: "set" as const, key: "k" + index, value: "v" + index }));
    const deletes = Array.from({ length: 2 }, (_, index) => ({ type: "delete" as const, key: "k" + index }));
    const trace = createHashTableTrace("chaining", [...inserts, ...deletes], 7);
    expect(trace.events.some(event => event.type === "resize-table")).toBe(true);
    expect(trace.events.some(event => event.type === "shrink-table")).toBe(true);
    expect(trace.finalModel.capacity).toBe(7);
    expect(trace.finalModel.size).toBe(3);
  });

  it("does not mutate operations and rejects invalid capacity and oversized input", async () => {
    const { createHashTableTrace } = await import("../../../packages/algorithm-engine/src");
    const operations = [{ type: "set" as const, key: "immutable", value: "safe" }];
    const before = JSON.stringify(operations);
    const trace = createHashTableTrace("chaining", operations, 7);
    expect(JSON.stringify(operations)).toBe(before);
    expect(trace.initialModel.buckets).not.toBe(trace.finalModel.buckets);
    expect(() => createHashTableTrace("chaining", operations, 8)).toThrow(/prime/);
    expect(() => createHashTableTrace("linear-probing", Array(41).fill(operations[0]), 7)).toThrow(/1 and 40/);
  });

  it("uses a key-specific coprime step and preserves lookup through tombstones", async () => {
    const { createHashTableTrace, hashString, hashStringSecondary } = await import("../../../packages/algorithm-engine/src");
    expect(() => hashStringSecondary("key", 8)).toThrow(/prime/);
    const first = "collision-a";
    let second = "collision-b";
    for (let suffix = 0; hashString(first, 7) !== hashString(second, 7) && suffix < 500; suffix += 1) second = "collision-" + suffix;
    const stepA = hashStringSecondary(first, 7);
    const stepB = hashStringSecondary(second, 7);
    const gcd = (a: number, b: number): number => b === 0 ? a : gcd(b, a % b);
    expect(stepA).toBeGreaterThanOrEqual(1);
    expect(stepA).toBeLessThan(7);
    expect(gcd(stepA, 7)).toBe(1);
    expect(gcd(stepB, 7)).toBe(1);
    expect(stepA).not.toBe(stepB);
    const trace = createHashTableTrace("double-hashing", [
      { type: "set", key: first, value: "one" },
      { type: "set", key: second, value: "two" },
      { type: "delete", key: first },
      { type: "get", key: second },
    ], 7);
    expect(trace.events.some((event) => event.type === "hash-index" && event.message.includes("secondary step"))).toBe(true);
    expect(trace.finalModel.strategy).toBe("double-hashing");
    expect(trace.finalModel.lastResult).toBe("two");
    expect(trace.finalModel.size).toBe(1);
    expect(trace.finalModel.tombstones).toBe(1);
  });

  it("rehashes with double-hash probe sequences and preserves every live entry", async () => {
    const { createHashTableTrace } = await import("../../../packages/algorithm-engine/src");
    const operations = Array.from({ length: 6 }, (_, index) => ({ type: "set" as const, key: "double-" + index, value: "value-" + index }));
    const trace = createHashTableTrace("double-hashing", operations, 7);
    expect(trace.events.some((event) => event.type === "resize-table")).toBe(true);
    expect(trace.finalModel.capacity).toBeGreaterThan(7);
    expect(trace.finalModel.size).toBe(6);
    for (let index = 0; index < 6; index += 1) {
      const lookup = createHashTableTrace("double-hashing", [...operations, { type: "get" as const, key: "double-" + index }], 7);
      expect(lookup.finalModel.lastResult).toBe("value-" + index);
    }
  });

  it("preserves slot and occupancy invariants in every emitted snapshot", async () => {
    const { createHashTableTrace } = await import("../../../packages/algorithm-engine/src");
    const operations = [
      { type: "set" as const, key: "a", value: "1" },
      { type: "set" as const, key: "b", value: "2" },
      { type: "set" as const, key: "c", value: "3" },
      { type: "delete" as const, key: "a" },
      { type: "delete" as const, key: "b" },
      { type: "set" as const, key: "d", value: "4" },
    ];
    for (const strategy of ["chaining", "linear-probing", "double-hashing"] as const) {
      const trace = createHashTableTrace(strategy, operations, 7);
      for (const event of trace.events) {
        const model = event.model;
        const live = strategy === "chaining"
          ? model.buckets.reduce((total, bucket) => total + bucket.length, 0)
          : model.slots.filter(slot => slot !== null && slot !== "deleted").length;
        const deleted = strategy === "chaining" ? 0 : model.slots.filter(slot => slot === "deleted").length;
        expect(live).toBe(model.size);
        expect(deleted).toBe(model.tombstones);
        expect(model.loadFactor).toBeCloseTo(model.size / model.capacity);
        expect(model.usedLoadFactor).toBeCloseTo((model.size + model.tombstones) / model.capacity);
      }
    }
  });

});


describe("Trie operation trace engine", () => {
  it("shares prefixes and distinguishes terminal words from prefix nodes", () => {
    const trace = createTrieTrace([
      { type: "insert", word: "car" },
      { type: "insert", word: "care" },
      { type: "insert", word: "cat" },
    ]);
    const nodes = trace.finalModel.nodes;
    const byId = new Map(nodes.map((node) => [node.id, node]));
    const root = byId.get(trace.finalModel.rootId)!;
    const c = byId.get(root.children.find((id) => byId.get(id)?.character === "c")!)!;
    const a = byId.get(c.children.find((id) => byId.get(id)?.character === "a")!)!;
    const r = byId.get(a.children.find((id) => byId.get(id)?.character === "r")!)!;
    expect(root.children).toHaveLength(1);
    expect(c.character).toBe("c");
    expect(a.character).toBe("a");
    expect(r.terminal).toBe(true);
    expect(r.children.map((id) => byId.get(id)?.character).sort()).toEqual(["e"]);
    expect(trace.finalModel.nodes.filter((node) => node.terminal)).toHaveLength(3);
  });

  it("separates exact search from prefix search", () => {
    const trace = createTrieTrace([
      { type: "insert", word: "car" },
      { type: "insert", word: "care" },
      { type: "insert", word: "cat" },
      { type: "search", word: "ca" },
      { type: "prefix", word: "ca" },
      { type: "search", word: "car" },
      { type: "search", word: "can" },
    ]);
    const results = trace.events.filter((event) => event.type === "trie-match" || event.type === "trie-miss");
    expect(results.some((event) => event.message.includes("only a prefix"))).toBe(true);
    expect(results.some((event) => event.message.includes("matches 3 stored word(s)"))).toBe(true);
    expect(trace.finalModel.result).toBe(false);
  });

  it("deletes a key without pruning nodes shared by another key", () => {
    const trace = createTrieTrace([
      { type: "insert", word: "car" },
      { type: "insert", word: "care" },
      { type: "delete", word: "car" },
      { type: "search", word: "care" },
      { type: "search", word: "car" },
    ]);
    expect(trace.events.some((event) => event.type === "trie-delete")).toBe(true);
    expect(trace.finalModel.result).toBe(false);
    expect(trace.finalModel.nodes.some((node) => node.terminal && node.character === "e")).toBe(true);
  });

  it("prunes an unused suffix and preserves deterministic snapshots", () => {
    const trace = createTrieTrace([
      { type: "insert", word: "dog" },
      { type: "delete", word: "dog" },
    ]);
    expect(trace.events.some((event) => event.type === "trie-prune")).toBe(true);
    expect(trace.finalModel.nodes).toHaveLength(1);
    expect(trace.events[0].model.nodes).toHaveLength(1);
    expect(trace.events[0].model.nodes).not.toBe(trace.events[1].model.nodes);
    expect(createTrieTrace([{ type: "insert", word: "dog" }])).toEqual(createTrieTrace([{ type: "insert", word: "dog" }]));
  });

  it("rejects empty words, unsupported symbols, oversized words, and invalid operation counts", () => {
    expect(() => createTrieTrace([{ type: "insert", word: "" }])).toThrow(/must not be empty/);
    expect(() => createTrieTrace([{ type: "insert", word: "hello-1" }])).toThrow(/a-z only/);
    expect(() => createTrieTrace([{ type: "search", word: "a".repeat(25) }])).toThrow(/24 characters/);
    expect(() => createTrieTrace([])).toThrow(/between 1 and 40/);
  });
});

describe("array memory and sparse representation primitives", () => {
  it("calculates row-major and column-major addresses for the same matrix cell", () => {
    expect(calculateRowMajorAddress(1000, 4, 3, 4, 1, 2)).toBe(1024);
    expect(calculateColumnMajorAddress(1000, 4, 3, 4, 1, 2)).toBe(1028);
  });

  it("rejects invalid dimensions, widths and coordinates", () => {
    expect(() => calculateRowMajorAddress(1000, 4, 0, 4, 0, 0)).toThrow(/Row count/);
    expect(() => calculateRowMajorAddress(1000, 0, 3, 4, 0, 0)).toThrow(/Element width/);
    expect(() => calculateColumnMajorAddress(1000, 4, 3, 4, 3, 0)).toThrow(/Row index/);
    expect(() => calculateColumnMajorAddress(1000, 4, 3, 4, 0, 4)).toThrow(/Column index/);
  });

  it("converts dense matrices to ordered zero-based sparse triplets", () => {
    expect(toSparseTriplets([[0, 0, 7], [0, 5, 0], [9, 0, 0]])).toEqual({
      rows: 3,
      columns: 3,
      nonZeroCount: 3,
      entries: [
        { row: 0, column: 2, value: 7 },
        { row: 1, column: 1, value: 5 },
        { row: 2, column: 0, value: 9 },
      ],
    });
  });

  it("handles all-zero matrices and rejects ragged or non-finite matrices", () => {
    expect(toSparseTriplets([[0, 0], [0, 0]]).entries).toEqual([]);
    expect(() => toSparseTriplets([[1, 2], [3]])).toThrow(/rectangular/);
    expect(() => toSparseTriplets([[1, Number.NaN]])).toThrow(/finite/);
  });

  it("evaluates and formats polynomial coefficient arrays in ascending exponent order", () => {
    const coefficients = [5, 0, 3, 0, -2];
    expect(evaluatePolynomial(coefficients, 2)).toBe(-15);
    expect(formatPolynomial(coefficients)).toBe("5 + 3x^2 - 2x^4");
    expect(formatPolynomial([0, 0, 0])).toBe("0");
    expect(() => evaluatePolynomial([], 2)).toThrow(/finite/);
  });
});


describe("algorithm complexity analysis primitive", () => {
  it("calculates exact constant, linear, quadratic, triangular and logarithmic counts", () => {
    expect(analyzeOperationCount("constant", 8).operationCount).toBe(1);
    expect(analyzeOperationCount("linear", 8).operationCount).toBe(8);
    expect(analyzeOperationCount("quadratic", 8).operationCount).toBe(64);
    expect(analyzeOperationCount("triangular", 8)).toMatchObject({ operationCount: 36, doubledOperationCount: 136, growthClass: "Θ(n²)" });
    expect(analyzeOperationCount("logarithmic", 8)).toMatchObject({ operationCount: 4, doubledOperationCount: 5, growthClass: "Θ(log n)" });
  });

  it("rejects invalid and excessively large input sizes", () => {
    expect(() => analyzeOperationCount("linear", 0)).toThrow(/between 1 and 1,000,000/);
    expect(() => analyzeOperationCount("quadratic", 1_000_001)).toThrow(/between 1 and 1,000,000/);
    expect(() => analyzeOperationCount("linear", 1.5)).toThrow(/between 1 and 1,000,000/);
  });
});


describe("IGNOU list representation trace engine", () => {
  it.each(["array-list", "singly-linked", "doubly-linked", "circular-singly", "circular-doubly"] as const)(
    "%s preserves order, size, endpoints and applicable pointer invariants",
    (kind) => {
      const trace = createListStructureTrace(kind, [10, 20, 30], [
        { type: "insert-at", index: 1, value: 15 },
        { type: "append", value: 40 },
        { type: "delete", value: 20 },
        { type: "reverse" },
        { type: "search", value: 15 },
      ]);
      expect(trace.finalModel.size).toBe(4);
      if (kind === "array-list") expect(trace.finalModel.nodes.map((node) => node.value)).toEqual([40, 30, 15, 10]);
      const byId = new Map(trace.finalModel.nodes.map((node) => [node.id, node]));
      const order: string[] = kind === "array-list" ? trace.finalModel.nodes.map((node) => node.id) : [];
      let cursor = kind === "array-list" ? null : trace.finalModel.headId;
      while (cursor && !order.includes(cursor)) { order.push(cursor); cursor = byId.get(cursor)?.nextId ?? null; }
      expect(order.map((id) => byId.get(id)?.value)).toEqual([40, 30, 15, 10]);
      expect(order.at(-1)).toBe(trace.finalModel.tailId);
      if (kind === "circular-singly" || kind === "circular-doubly") expect(byId.get(trace.finalModel.tailId!)?.nextId).toBe(trace.finalModel.headId);
      if (kind === "doubly-linked" || kind === "circular-doubly") {
        expect(byId.get(trace.finalModel.headId!)?.prevId).toBe(kind === "circular-doubly" ? trace.finalModel.tailId : null);
        expect(byId.get(trace.finalModel.tailId!)?.nextId).toBe(kind === "circular-doubly" ? trace.finalModel.headId : null);
      }
      expect(trace.events.at(-1)?.type).toBe("complete");
    },
  );

  it("handles empty and singleton lists, including circular self-links", () => {
    for (const kind of ["singly-linked", "doubly-linked", "circular-singly", "circular-doubly"] as const) {
      const empty = createListStructureTrace(kind, [], [{ type: "append", value: 7 }, { type: "delete", value: 7 }]);
      expect(empty.finalModel).toMatchObject({ headId: null, tailId: null, size: 0, nodes: [] });
      const single = createListStructureTrace(kind, [9], [{ type: "reverse" }]).finalModel;
      if (kind.startsWith("circular")) expect(single.nodes[0].nextId).toBe(single.nodes[0].id);
      if (kind === "circular-doubly") expect(single.nodes[0].prevId).toBe(single.nodes[0].id);
    }
  });

  it("rejects invalid values, indices and oversized traces", () => {
    const outOfRange = createListStructureTrace("array-list", [1], [{ type: "insert-at", index: 3, value: 2 }]);
    expect(outOfRange.finalModel.size).toBe(1);
    expect(outOfRange.events.some((event) => event.message.includes("outside the current list size"))).toBe(true);
    expect(() => createListStructureTrace("array-list", [1], [{ type: "insert-at", index: -1, value: 2 }])).toThrow(/index/);
    expect(() => createListStructureTrace("array-list", [1], [{ type: "append", value: Number.NaN }])).toThrow(/finite/);
    expect(() => createListStructureTrace("array-list", [], [])).toThrow(/between 1 and 12/);
  });
});

describe("IGNOU skip-list trace engine", () => {
  it("produces reproducible level promotion and sorted nested levels", () => {
    const first = createSkipListTrace([5, 12, 19, 27, 37, 44, 51], [{ type: "search", value: 37 }], 208);
    const second = createSkipListTrace([5, 12, 19, 27, 37, 44, 51], [{ type: "search", value: 37 }], 208);
    expect(first.initialModel).toEqual(second.initialModel);
    for (let level = 0; level < first.finalModel.maxLevel; level += 1) {
      expect(first.finalModel.levels[level]).toEqual([...first.finalModel.levels[level]].sort((a, b) => a - b));
      if (level > 0) for (const value of first.finalModel.levels[level]) expect(first.finalModel.levels[level - 1]).toContain(value);
    }
    expect(first.events.some((event) => event.type === "found" && event.value === 37)).toBe(true);
  });

  it("inserts and deletes keys while preserving level membership", () => {
    const trace = createSkipListTrace([5, 12, 19], [{ type: "insert", value: 17 }, { type: "delete", value: 12 }, { type: "search", value: 17 }], 7);
    expect(trace.finalModel.nodes.map((node) => node.value)).toEqual([5, 17, 19]);
    expect(trace.events.some((event) => event.type === "found" && event.value === 17)).toBe(true);
    expect(trace.finalModel.levels[0]).toEqual([5, 17, 19]);
  });

  it("ignores duplicates and missing deletes without corrupting the structure", () => {
    const trace = createSkipListTrace([1, 2], [{ type: "insert", value: 2 }, { type: "delete", value: 9 }]);
    expect(trace.finalModel.nodes.map((node) => node.value)).toEqual([1, 2]);
    expect(trace.events.some((event) => event.type === "not-found" && event.value === 9)).toBe(true);
  });

  it("rejects duplicate initial keys and invalid seed values", () => {
    expect(() => createSkipListTrace([1, 1], [{ type: "search", value: 1 }])).toThrow(/unique/);
    expect(() => createSkipListTrace([1], [{ type: "search", value: 1 }], -1)).toThrow(/unsigned/);
  });
});


describe("IGNOU stack ADT trace engine", () => {
  it("preserves LIFO order and distinguishes peek from pop", () => {
    const trace = createStackTrace("array-stack", 3, [
      { type: "push", value: 10 }, { type: "push", value: 20 }, { type: "peek" }, { type: "pop" },
    ]);
    expect(trace.finalModel.items).toEqual([10]);
    expect(trace.events.find((event) => event.type === "peek")?.value).toBe(20);
    expect(trace.events.find((event) => event.type === "pop")?.value).toBe(20);
  });

  it("reports array overflow and empty underflow without mutating state", () => {
    const trace = createStackTrace("array-stack", 1, [
      { type: "push", value: 1 }, { type: "push", value: 2 }, { type: "pop" }, { type: "pop" },
    ]);
    expect(trace.events.some((event) => event.type === "overflow")).toBe(true);
    expect(trace.events.some((event) => event.type === "underflow")).toBe(true);
    expect(trace.finalModel.items).toEqual([]);
  });

  it("allows two stacks to use shared capacity and detects collision", () => {
    const trace = createStackTrace("two-stacks-one-array", 4, [
      { type: "push-left", value: 1 }, { type: "push-right", value: 9 },
      { type: "push-left", value: 2 }, { type: "push-right", value: 8 },
      { type: "push-left", value: 3 }, { type: "pop-right" },
    ]);
    expect(trace.events.some((event) => event.type === "overflow")).toBe(true);
    expect(trace.finalModel.left).toEqual([1, 2]);
    expect(trace.finalModel.right).toEqual([9]);
    expect(trace.finalModel.size).toBe(3);
  });

  it("rejects operations from a different stack representation", () => {
    expect(() => createStackTrace("two-stacks-one-array", 4, [{ type: "push", value: 1 }])).toThrow(/selected stack/);
    expect(() => createStackTrace("array-stack", 4, [{ type: "push-left", value: 1 }])).toThrow(/selected stack/);
  });
});

describe("IGNOU queue, deque and priority queue trace engine", () => {
  it("demonstrates false overflow in a linear array queue", () => {
    const trace = createQueueTrace("linear-array-queue", 3, [], [
      { type: "enqueue", value: 1 }, { type: "enqueue", value: 2 }, { type: "enqueue", value: 3 },
      { type: "dequeue" }, { type: "dequeue" }, { type: "enqueue", value: 4 },
    ]);
    expect(trace.events.at(-2)?.type).toBe("overflow");
    expect(trace.finalModel.items.map((item) => item.value)).toEqual([3]);
    expect(trace.finalModel.frontIndex).toBe(2);
    expect(trace.finalModel.rearIndex).toBe(2);
  });

  it("wraps a circular array queue and reuses freed slots", () => {
    const trace = createQueueTrace("circular-array-queue", 3, [], [
      { type: "enqueue", value: 1 }, { type: "enqueue", value: 2 }, { type: "enqueue", value: 3 },
      { type: "dequeue" }, { type: "dequeue" }, { type: "enqueue", value: 4 }, { type: "enqueue", value: 5 },
    ]);
    expect(trace.finalModel.items.map((item) => item.value)).toEqual([3, 4, 5]);
    expect(trace.finalModel.frontIndex).toBe(2);
    expect(trace.finalModel.rearIndex).toBe(1);
    expect(trace.finalModel.size).toBe(3);
  });

  it("maintains tail-to-head closure for a circular linked queue", () => {
    const trace = createQueueTrace("circular-linked-queue", 4, [], [
      { type: "enqueue", value: 7 }, { type: "enqueue", value: 8 }, { type: "dequeue" },
    ]);
    expect(trace.finalModel.items.map((item) => item.value)).toEqual([8]);
    expect(trace.finalModel.nodes[0].nextId).toBe(trace.finalModel.headId);
    expect(trace.finalModel.tailId).toBe(trace.finalModel.headId);
  });

  it("supports deque operations at both ends", () => {
    const trace = createQueueTrace("deque", 5, [], [
      { type: "push-back", value: 2 }, { type: "push-front", value: 1 },
      { type: "push-back", value: 3 }, { type: "pop-back" }, { type: "pop-front" },
    ]);
    expect(trace.finalModel.items.map((item) => item.value)).toEqual([2]);
  });

  it("removes highest priority first and preserves FIFO order for ties", () => {
    const trace = createQueueTrace("priority-queue", 5, [], [
      { type: "enqueue", value: 10, priority: 2 },
      { type: "enqueue", value: 11, priority: 2 },
      { type: "enqueue", value: 20, priority: 5 },
      { type: "dequeue" },
    ]);
    expect(trace.events.filter((event) => event.type === "dequeue").map((event) => event.value)).toEqual([20]);
    expect(trace.finalModel.items.map((item) => item.value)).toEqual([10, 11]);
  });

  it("supports two queues sharing one bounded storage pool", () => {
    const trace = createQueueTrace("multiple-queues", 3, [], [
      { type: "enqueue", value: 1, queueId: 0 },
      { type: "enqueue", value: 9, queueId: 1 },
      { type: "enqueue", value: 2, queueId: 0 },
      { type: "enqueue", value: 8, queueId: 1 },
      { type: "dequeue", queueId: 1 },
    ]);
    expect(trace.events.some((event) => event.type === "overflow")).toBe(true);
    expect(trace.finalModel.queues[0].map((item) => item.value)).toEqual([1, 2]);
    expect(trace.finalModel.queues[1].map((item) => item.value)).toEqual([]);
    expect(trace.finalModel.size).toBe(2);
  });

  it("rejects deque operations on a FIFO queue and invalid queue identifiers", () => {
    expect(() => createQueueTrace("linear-array-queue", 4, [], [{ type: "pop-back" }])).toThrow(/selected queue/);
    expect(() => createQueueTrace("multiple-queues", 4, [], [{ type: "enqueue", value: 1, queueId: 2 }])).toThrow(/identifier/);
  });
});


describe("IGNOU binary tree traversal engine", () => {
  const tree = createBinarySearchTreeTrace([40, 20, 60, 10, 30, 50, 70]).finalModel;
  const visited = (order: "preorder" | "inorder" | "postorder" | "level-order", strategy: "recursive" | "iterative") =>
    createTreeTraversalTrace(tree, order, strategy).events
      .filter((event) => event.type === "visit-node")
      .map((event) => tree.nodes.find((node) => node.id === event.focus.nodeIds?.[0])?.value);

  it("produces the correct recursive depth-first traversal orders", () => {
    expect(visited("preorder", "recursive")).toEqual([40, 20, 10, 30, 60, 50, 70]);
    expect(visited("inorder", "recursive")).toEqual([10, 20, 30, 40, 50, 60, 70]);
    expect(visited("postorder", "recursive")).toEqual([10, 30, 20, 50, 70, 60, 40]);
  });

  it("matches iterative DFS with recursive traversal for all DFS orders", () => {
    for (const order of ["preorder", "inorder", "postorder"] as const) {
      expect(visited(order, "iterative")).toEqual(visited(order, "recursive"));
    }
  });

  it("uses FIFO level order and rejects recursive level order", () => {
    expect(visited("level-order", "iterative")).toEqual([40, 20, 60, 10, 30, 50, 70]);
    expect(() => createTreeTraversalTrace(tree, "level-order", "recursive")).toThrow(/FIFO queue/);
  });

  it("handles an empty tree and validates broken parent/child references", () => {
    const empty = createTreeTraversalTrace({ kind: "tree", rootId: null, nodes: [] }, "preorder", "recursive");
    expect(empty.events.filter((event) => event.type === "visit-node")).toHaveLength(0);
    expect(empty.events.at(-1)?.type).toBe("complete");
    expect(() => createTreeTraversalTrace({ kind: "tree", rootId: "root", nodes: [{ id: "root", value: 1, parentId: null, leftId: "missing", rightId: null }] }, "inorder")).toThrow(/missing left child/);
  });
});



describe("Strongly connected components trace engine", () => {
  it("finds maximal SCCs with Kosaraju's two passes", () => {
    const trace = createStronglyConnectedComponentsTrace(DEFAULT_SCC_GRAPH);
    const groups = new Map<string, string[]>();
    for (const [nodeId, componentId] of Object.entries(trace.finalModel.componentIds ?? {})) {
      const members = groups.get(componentId) ?? [];
      members.push(nodeId);
      groups.set(componentId, members);
    }
    expect([...groups.values()]).toEqual([["A", "C", "B"], ["D", "E"], ["F", "G"]]);
    expect(trace.finalModel.componentCount).toBe(3);
    expect(trace.finalModel.nodes.every((node) => node.status === "visited")).toBe(true);
    expect(trace.events.some((event) => event.type === "dfs-exit")).toBe(true);
    expect(trace.events.some((event) => event.type === "start-component")).toBe(true);
    const secondPass = trace.events.find((event) => event.type === "start-pass");
    expect(secondPass?.model.edges.find((edge) => edge.id === "AB")).toMatchObject({ source: "B", target: "A" });
    expect(trace.events.at(-1)?.type).toBe("complete");
  });

  it("handles isolated vertices, self-loops and disconnected directed regions", () => {
    const graph = {
      directed: true,
      nodes: ["A", "B", "C", "Z"].map((id) => ({ id, label: id })),
      edges: [
        { id: "AB", source: "A", target: "B" },
        { id: "BA", source: "B", target: "A" },
        { id: "CC", source: "C", target: "C" },
      ],
    };
    const trace = createStronglyConnectedComponentsTrace(graph);
    const groups = new Map<string, string[]>();
    for (const [nodeId, componentId] of Object.entries(trace.finalModel.componentIds ?? {})) {
      const members = groups.get(componentId) ?? [];
      members.push(nodeId);
      groups.set(componentId, members);
    }
    const normalized = [...groups.values()].map((members) => [...members].sort()).sort((a, b) => a.join(",").localeCompare(b.join(",")));
    expect(normalized).toEqual([["A", "B"], ["C"], ["Z"]]);
    expect(trace.finalModel.componentCount).toBe(3);
  });

  it("does not mutate inputs and stores independent event snapshots", () => {
    const graph = JSON.parse(JSON.stringify(DEFAULT_SCC_GRAPH)) as typeof DEFAULT_SCC_GRAPH;
    const before = JSON.stringify(graph);
    const trace = createStronglyConnectedComponentsTrace(graph);
    expect(JSON.stringify(graph)).toBe(before);
    expect(trace.events[0].model).not.toBe(trace.events[1].model);
    expect(trace.events[0].model.nodes).not.toBe(trace.events[1].model.nodes);
    expect(trace.finalModel.finishingOrder).toHaveLength(graph.nodes.length);
  });

  it("rejects undirected graphs, duplicate IDs, invalid references and oversized inputs", () => {
    expect(() => createStronglyConnectedComponentsTrace({ ...DEFAULT_SCC_GRAPH, directed: false })).toThrow(/directed graph/);
    expect(() => createStronglyConnectedComponentsTrace({
      directed: true,
      nodes: [{ id: "A", label: "A" }, { id: "A", label: "duplicate" }],
      edges: [],
    })).toThrow(/unique/);
    expect(() => createStronglyConnectedComponentsTrace({
      directed: true,
      nodes: [{ id: "A", label: "A" }],
      edges: [{ id: "AX", source: "A", target: "X" }],
    })).toThrow(/existing nodes/);
    expect(() => createStronglyConnectedComponentsTrace({
      directed: true,
      nodes: Array.from({ length: 21 }, (_, index) => ({ id: String(index), label: String(index) })),
      edges: [],
    })).toThrow(/20 nodes/);
  });
});



describe("Multi-key sorting trace engine", () => {
  it("sorts lexicographically and preserves stability for equal keys", () => {
    const trace = createMultiKeySortTrace(DEFAULT_MULTI_KEY_RECORDS, DEFAULT_MULTI_KEY_ORDER);
    expect(trace.finalModel.records.map((record) => record.id)).toEqual(["R1", "R3", "R7", "R4", "R2", "R5", "R6", "R8"]);
    expect(trace.finalModel.phase).toBe("complete");
    expect(trace.events.some((event) => event.type === "compare-records")).toBe(true);
    expect(trace.events.at(-1)?.type).toBe("complete");
  });

  it("does not mutate the caller's records or key order", () => {
    const records = DEFAULT_MULTI_KEY_RECORDS.map((record) => ({ ...record }));
    const keys = DEFAULT_MULTI_KEY_ORDER.map((key) => ({ ...key }));
    const beforeRecords = JSON.stringify(records);
    const beforeKeys = JSON.stringify(keys);
    const trace = createMultiKeySortTrace(records, keys);
    expect(JSON.stringify(records)).toBe(beforeRecords);
    expect(JSON.stringify(keys)).toBe(beforeKeys);
    expect(trace.events[0].model.records).not.toBe(trace.events[1].model.records);
  });

  it("rejects duplicate record IDs and duplicate sort fields", () => {
    expect(() => createMultiKeySortTrace([{ ...DEFAULT_MULTI_KEY_RECORDS[0]! }, { ...DEFAULT_MULTI_KEY_RECORDS[0] }])).toThrow(/unique/);
    expect(() => createMultiKeySortTrace(DEFAULT_MULTI_KEY_RECORDS, [
      { field: "score", direction: "asc" },
      { field: "score", direction: "desc" },
    ])).toThrow(/unique/);
  });
});

describe("External merge sort trace engine", () => {
  it("creates bounded sorted runs and merges them in multiple passes", () => {
    const trace = createExternalSortTrace(DEFAULT_EXTERNAL_SORT_INPUT, 4, 2);
    expect(trace.finalModel.output).toEqual([...DEFAULT_EXTERNAL_SORT_INPUT].sort((a, b) => a - b));
    expect(trace.finalModel.runs).toHaveLength(1);
    expect(trace.finalModel.pass).toBe(2);
    const generated = trace.events.filter((event) => event.type === "generate-run");
    expect(generated).toHaveLength(4);
    expect(generated.every((event) => event.model.runs.at(-1)!.values.length <= 4)).toBe(true);
    expect(trace.events.some((event) => event.type === "compare-heads")).toBe(true);
    expect(trace.events.at(-1)?.type).toBe("complete");
  });

  it("handles an input that fits in one memory run", () => {
    const trace = createExternalSortTrace([9, 1, 4], 4, 2);
    expect(trace.finalModel.output).toEqual([1, 4, 9]);
    expect(trace.finalModel.pass).toBe(0);
    expect(trace.finalModel.runs).toHaveLength(1);
  });

  it("rejects invalid memory, fan-in and input bounds", () => {
    expect(() => createExternalSortTrace([3, 1], 1, 2)).toThrow(/capacity/);
    expect(() => createExternalSortTrace([3, 1], 2, 1)).toThrow(/fan-in/);
    expect(() => createExternalSortTrace([3, Number.NaN], 2, 2)).toThrow(/finite/);
    expect(() => createExternalSortTrace(Array.from({ length: 65 }, (_, index) => index), 4, 2)).toThrow(/64 values/);
  });
});


describe("Scapegoat tree trace engine", () => {
  it("rebuilds a violating subtree after sorted insertion and rebuilds the root after enough deletions", () => {
    const operations = [
      ...[1, 2, 3, 4, 5, 6, 7].map((key) => ({ type: "insert" as const, key })),
      { type: "delete" as const, key: 2 },
      { type: "delete" as const, key: 3 },
      { type: "delete" as const, key: 4 },
    ];
    const trace = createScapegoatTreeTrace(operations);
    expect(trace.events.some((event) => event.type === "find-scapegoat")).toBe(true);
    expect(trace.events.some((event) => event.type === "rebuild-subtree")).toBe(true);
    expect(trace.events.some((event) => event.type === "rebuild-root")).toBe(true);
    expect(trace.finalModel.size).toBe(4);
    expect(trace.finalModel.maxSize).toBe(4);
    expect(trace.events.at(-1)?.type).toBe("complete");
  });

  it("preserves BST ordering, parent links and node counts after rebuilding", () => {
    const trace = createScapegoatTreeTrace([9, 8, 7, 6, 5, 4, 3, 2, 1].map((key) => ({ type: "insert" as const, key })));
    const byId = new Map(trace.finalModel.nodes.map((node) => [node.id, node]));
    const visited = new Set<string>();
    function validate(id: string | null, minimum: number, maximum: number, parentId: string | null): number {
      if (!id) return 0;
      const node = byId.get(id);
      expect(node).toBeDefined();
      expect(visited.has(id)).toBe(false);
      visited.add(id);
      expect(node!.key).toBeGreaterThan(minimum);
      expect(node!.key).toBeLessThan(maximum);
      expect(node!.parentId).toBe(parentId);
      return 1 + validate(node!.leftId, minimum, node!.key, id) + validate(node!.rightId, node!.key, maximum, id);
    }
    expect(validate(trace.finalModel.rootId, Number.NEGATIVE_INFINITY, Number.POSITIVE_INFINITY, null)).toBe(trace.finalModel.size);
    expect(visited.size).toBe(trace.finalModel.nodes.length);
  });

  it("keeps duplicate and missing-key operations from changing tree size", () => {
    const trace = createScapegoatTreeTrace([
      { type: "insert", key: 4 }, { type: "insert", key: 4 },
      { type: "delete", key: 99 }, { type: "search", key: 4 },
    ]);
    expect(trace.finalModel.size).toBe(1);
    expect(trace.events.some((event) => event.type === "duplicate-key")).toBe(true);
    expect(trace.events.some((event) => event.type === "not-found")).toBe(true);
    expect(trace.events.some((event) => event.type === "found")).toBe(true);
  });

  it("is deterministic, preserves event snapshots and rejects invalid parameters", () => {
    const operations = [1, 2, 3, 4, 5].map((key) => ({ type: "insert" as const, key }));
    const first = createScapegoatTreeTrace(operations);
    expect(createScapegoatTreeTrace(operations)).toEqual(first);
    expect(first.events[0]!.model.nodes).not.toBe(first.events[1]!.model.nodes);
    expect(() => createScapegoatTreeTrace(operations, 0.5)).toThrow(/Alpha/);
    expect(() => createScapegoatTreeTrace(operations, 1)).toThrow(/Alpha/);
    expect(() => createScapegoatTreeTrace([{ type: "insert", key: 1000 }])).toThrow(/integers/);
    expect(() => createScapegoatTreeTrace(Array.from({ length: 41 }, (_, key) => ({ type: "insert" as const, key })))).toThrow(/40/);
  });
});

describe("Binary trie trace engine", () => {
  it("stores fixed-width keys, distinguishes terminal leaves and safely prunes deleted branches", () => {
    const trace = createBinaryTrieTrace([
      { type: "insert", value: 13 }, { type: "insert", value: 14 },
      { type: "insert", value: 45 }, { type: "search", value: 13 },
      { type: "search", value: 12 }, { type: "delete", value: 14 },
    ]);
    expect(trace.events.some((event) => event.type === "found" && event.message.includes("13"))).toBe(true);
    expect(trace.events.some((event) => event.type === "not-found")).toBe(true);
    expect(trace.events.some((event) => event.type === "prune-node")).toBe(true);
    expect(trace.finalModel.size).toBe(2);
    expect(trace.finalModel.currentBits).toBe("00001110");
    expect(trace.finalModel.nodes.some((node) => node.terminal && node.value === 13)).toBe(true);
    expect(trace.finalModel.nodes.some((node) => node.terminal && node.value === 14)).toBe(false);
  });

  it("keeps a shared prefix path when one of its keys is deleted", () => {
    const trace = createBinaryTrieTrace([
      { type: "insert", value: 13 }, { type: "insert", value: 14 }, { type: "delete", value: 13 },
    ]);
    expect(trace.finalModel.size).toBe(1);
    expect(trace.finalModel.nodes.some((node) => node.terminal && node.value === 14)).toBe(true);
    expect(trace.finalModel.nodes.some((node) => node.prefix === "0000111")).toBe(true);
  });

  it("is deterministic and rejects invalid widths, keys and operation counts", () => {
    const operations = [{ type: "insert" as const, value: 13 }, { type: "search" as const, value: 13 }];
    const first = createBinaryTrieTrace(operations);
    expect(createBinaryTrieTrace(operations)).toEqual(first);
    expect(first.finalModel.currentBits).toBe("00001101");
    expect(() => createBinaryTrieTrace(operations, 3)).toThrow(/4 to 12/);
    expect(() => createBinaryTrieTrace([{ type: "insert", value: 256 }])).toThrow(/0 to 255/);
    expect(() => createBinaryTrieTrace(Array.from({ length: 41 }, (_, value) => ({ type: "insert" as const, value })))).toThrow(/40/);
  });
});
