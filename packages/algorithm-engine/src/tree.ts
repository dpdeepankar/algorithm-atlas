import type {
  TreeVisualizationModel,
  TreeVisualizationNode,
  VisualizationEvent,
  VisualizationTrace,
} from "./types";

const MAX_TREE_NODES = 15;

function cloneModel(model: TreeVisualizationModel): TreeVisualizationModel {
  return {
    kind: "tree",
    rootId: model.rootId,
    nodes: model.nodes.map((node) => ({ ...node })),
  };
}

function validateValues(values: number[]): number[] {
  if (!Array.isArray(values) || values.length === 0) {
    throw new Error("Provide at least one value to build a tree.");
  }
  if (values.length > MAX_TREE_NODES) {
    throw new Error("A tree trace can contain at most 15 inserted values.");
  }
  if (values.some((value) => !Number.isFinite(value))) {
    throw new Error("All tree values must be finite numbers.");
  }
  return [...values];
}

/**
 * Builds a Binary Search Tree by inserting values in the supplied order.
 * Duplicate values are ignored and represented by an explicit trace event.
 * Node IDs are stable within a trace and assigned in insertion order.
 */
export function createBinarySearchTreeTrace(values: number[]): VisualizationTrace<TreeVisualizationModel> {
  const insertions = validateValues(values);
  const initialModel: TreeVisualizationModel = { kind: "tree", rootId: null, nodes: [] };
  const model = cloneModel(initialModel);
  const events: VisualizationEvent<TreeVisualizationModel>[] = [];
  let comparisons = 0;
  let writes = 0;

  function record(
    type: VisualizationEvent<TreeVisualizationModel>["type"],
    nodeIds: string[],
    message: string,
  ) {
    events.push({
      sequence: events.length,
      type,
      model: cloneModel(model),
      focus: { nodeIds: [...nodeIds] },
      message,
      comparisons,
      writes,
    });
  }

  for (const value of insertions) {
    if (model.rootId === null) {
      const root: TreeVisualizationNode = {
        id: "node-0",
        value,
        parentId: null,
        leftId: null,
        rightId: null,
      };
      model.nodes.push(root);
      model.rootId = root.id;
      writes += 1;
      record("insert-node", [root.id], "Insert " + value + " as the root node.");
      continue;
    }

    let current: TreeVisualizationNode | undefined = model.nodes.find((node) => node.id === model.rootId);
    if (!current) throw new Error("Tree invariant violated: root node is missing.");

    while (current) {
      comparisons += 1;
      record("compare-node", [current.id], "Compare " + value + " with node " + current.value + ".");

      if (value === current.value) {
        record("duplicate-value", [current.id], "Value " + value + " already exists. Duplicate insertion is ignored.");
        break;
      }

      const direction: "left" | "right" = value < current.value ? "left" : "right";
      const childId: string | null = direction === "left" ? current.leftId : current.rightId;

      if (childId === null) {
        const inserted: TreeVisualizationNode = {
          id: "node-" + model.nodes.length,
          value,
          parentId: current.id,
          leftId: null,
          rightId: null,
        };
        model.nodes.push(inserted);
        if (direction === "left") current.leftId = inserted.id;
        else current.rightId = inserted.id;
        writes += 1;
        record(
          "insert-node",
          [current.id, inserted.id],
          "Insert " + value + " as the " + direction + " child of " + current.value + ".",
        );
        break;
      }

      current = model.nodes.find((node) => node.id === childId);
      if (!current) throw new Error("Tree invariant violated: child node is missing.");
    }
  }

  record("complete", [], "Tree construction complete.");
  return {
    algorithm: "binary-search-tree-insert",
    initialModel,
    events,
    finalModel: cloneModel(model),
    comparisons,
    writes,
  };
}
