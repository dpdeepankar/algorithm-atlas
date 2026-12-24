import type {
  TreeVisualizationModel,
  TreeVisualizationNode,
  VisualizationEvent,
  VisualizationTrace,
} from "./types";

const MAX_TREE_NODES = 15;
const MAX_DELETE_OPERATIONS = 15;

function cloneModel(model: TreeVisualizationModel): TreeVisualizationModel {
  return {
    kind: "tree",
    rootId: model.rootId,
    nodes: model.nodes.map((node) => ({ ...node })),
  };
}

function validateValues(values: number[], label: string, maximum: number): number[] {
  if (!Array.isArray(values) || values.length === 0) {
    throw new Error("Provide at least one value to build a tree.");
  }
  if (values.length > maximum) {
    throw new Error("A tree trace can contain at most " + maximum + " " + label + ".");
  }
  if (values.some((value) => !Number.isFinite(value))) {
    throw new Error("All tree values must be finite numbers.");
  }
  return [...values];
}

/**
 * Builds a BST from insertion values, then optionally applies deletion operations.
 * Duplicate insertions are ignored. Deletion handles leaf, one-child, and
 * two-child nodes using the inorder successor. Node IDs remain stable except
 * for nodes that are physically removed.
 */
export function createBinarySearchTreeTrace(
  values: number[],
  deleteValues: number[] = [],
): VisualizationTrace<TreeVisualizationModel> {
  const insertions = validateValues(values, "inserted values", MAX_TREE_NODES);
  if (!Array.isArray(deleteValues) || deleteValues.length > MAX_DELETE_OPERATIONS) {
    throw new Error("A tree trace can contain at most 15 deletion operations.");
  }
  if (deleteValues.some((value) => !Number.isFinite(value))) {
    throw new Error("All deletion values must be finite numbers.");
  }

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

  function findNode(id: string | null): TreeVisualizationNode | undefined {
    return id === null ? undefined : model.nodes.find((node) => node.id === id);
  }

  function setChild(parent: TreeVisualizationNode | undefined, side: "left" | "right", childId: string | null) {
    if (parent) parent[side === "left" ? "leftId" : "rightId"] = childId;
    else model.rootId = childId;
    writes += 1;
  }

  for (const value of insertions) {
    if (model.rootId === null) {
      const root: TreeVisualizationNode = { id: "node-0", value, parentId: null, leftId: null, rightId: null };
      model.nodes.push(root);
      model.rootId = root.id;
      writes += 1;
      record("insert-node", [root.id], "Insert " + value + " as the root node.");
      continue;
    }

    let current: TreeVisualizationNode | undefined = findNode(model.rootId);
    if (!current) throw new Error("Tree invariant violated: root node is missing.");

    while (current) {
      comparisons += 1;
      record("compare-node", [current.id], "Compare " + value + " with node " + current.value + ".");

      if (value === current.value) {
        record("duplicate-value", [current.id], "Value " + value + " already exists. Duplicate insertion is ignored.");
        break;
      }

      const direction: "left" | "right" = value < current.value ? "left" : "right";
      const childId = direction === "left" ? current.leftId : current.rightId;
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
        record("insert-node", [current.id, inserted.id], "Insert " + value + " as the " + direction + " child of " + current.value + ".");
        break;
      }
      current = findNode(childId);
      if (!current) throw new Error("Tree invariant violated: child node is missing.");
    }
  }

  for (const value of deleteValues) {
    let target = findNode(model.rootId);
    while (target) {
      comparisons += 1;
      record("compare-node", [target.id], "Find " + value + " for deletion: compare with " + target.value + ".");
      if (value === target.value) break;
      target = findNode(value < target.value ? target.leftId : target.rightId);
    }

    if (!target) {
      record("not-found", [], "Value " + value + " is not in the tree; no node is deleted.");
      continue;
    }

    if (target.leftId === null || target.rightId === null) {
      const childId = target.leftId ?? target.rightId;
      const parent = findNode(target.parentId);
      if (childId !== null) {
        const child = findNode(childId);
        if (!child) throw new Error("Tree invariant violated: replacement child is missing.");
        child.parentId = target.parentId;
        writes += 1;
      }
      if (parent) {
        if (parent.leftId === target.id) setChild(parent, "left", childId);
        else if (parent.rightId === target.id) setChild(parent, "right", childId);
        else throw new Error("Tree invariant violated: parent does not reference target.");
      } else {
        setChild(undefined, "left", childId);
      }
      model.nodes = model.nodes.filter((node) => node.id !== target?.id);
      writes += 1;
      record("delete-node", [target.id, ...(childId ? [childId] : [])], "Delete " + value + " (leaf or one-child case); reconnect its parent to the replacement child.");
      continue;
    }

    let successor = findNode(target.rightId);
    if (!successor) throw new Error("Tree invariant violated: right subtree is missing.");
    while (successor.leftId !== null) {
      successor = findNode(successor.leftId);
      if (!successor) throw new Error("Tree invariant violated: successor path is broken.");
      comparisons += 1;
      record("compare-node", [successor.id], "Continue left to find the inorder successor.");
    }

    const successorId = successor.id;
    const successorValue = successor.value;
    target.value = successorValue;
    writes += 1;

    const successorParent = findNode(successor.parentId);
    const successorChildId = successor.rightId;
    if (successorChildId !== null) {
      const successorChild = findNode(successorChildId);
      if (!successorChild) throw new Error("Tree invariant violated: successor child is missing.");
      successorChild.parentId = successor.parentId;
      writes += 1;
    }
    if (successorParent) {
      if (successorParent.leftId === successorId) setChild(successorParent, "left", successorChildId);
      else if (successorParent.rightId === successorId) setChild(successorParent, "right", successorChildId);
      else throw new Error("Tree invariant violated: successor parent does not reference successor.");
    } else {
      setChild(undefined, "left", successorChildId);
    }
    model.nodes = model.nodes.filter((node) => node.id !== successorId);
    writes += 1;
    record("replace-node-value", [target.id, successorId], "Replace " + value + " with inorder successor " + successorValue + ", then remove its original node.");
    record("delete-node", [target.id, successorId, ...(successorChildId ? [successorChildId] : [])], "Remove the successor node from its old position; its right child, if any, takes its place.");
  }

  record("complete", [], deleteValues.length ? "BST construction and deletion operations complete." : "Tree construction complete.");
  return {
    algorithm: deleteValues.length ? "binary-search-tree-insert-delete" : "binary-search-tree-insert",
    initialModel,
    events,
    finalModel: cloneModel(model),
    comparisons,
    writes,
  };
}


/**
 * Returns the height of a tree in edges. The empty tree has height -1,
 * and a leaf has height 0. The input is expected to be a valid tree model.
 */
export function getTreeHeight(model: TreeVisualizationModel): number {
  const byId = new Map(model.nodes.map((node) => [node.id, node]));
  function height(id: string | null): number {
    if (id === null) return -1;
    const node = byId.get(id);
    if (!node) throw new Error("Tree invariant violated: referenced node is missing.");
    return 1 + Math.max(height(node.leftId), height(node.rightId));
  }
  return height(model.rootId);
}

/**
 * Minimum possible edge-height for any binary tree containing nodeCount nodes.
 * Uses the maximum-node bound 2^(h+1)-1. Empty tree height is -1.
 */
export function getMinimumPossibleTreeHeight(nodeCount: number): number {
  if (!Number.isInteger(nodeCount) || nodeCount < 0) {
    throw new Error("Node count must be a non-negative integer.");
  }
  return nodeCount === 0 ? -1 : Math.ceil(Math.log2(nodeCount + 1)) - 1;
}
