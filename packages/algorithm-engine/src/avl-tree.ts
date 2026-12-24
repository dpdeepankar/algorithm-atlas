import type {
  TreeVisualizationModel,
  TreeVisualizationNode,
  VisualizationEvent,
  VisualizationTrace,
} from "./types";

const MAX_AVL_NODES = 15;

function cloneModel(model: TreeVisualizationModel): TreeVisualizationModel {
  return { kind: "tree", rootId: model.rootId, nodes: model.nodes.map((node) => ({ ...node })) };
}

/**
 * Builds an AVL insertion trace. Each insertion first follows ordinary BST
 * ordering, then walks ancestors upward until the first unbalanced node is
 * repaired with the LL, RR, LR, or RL rotation case.
 *
 * This teaching trace intentionally covers insertion only. AVL deletion has
 * additional upward-rebalancing cases and is not implied by this API.
 */
export function createAVLTreeTrace(values: number[]): VisualizationTrace<TreeVisualizationModel> {
  if (!Array.isArray(values) || values.length === 0) throw new Error("Provide at least one value to build an AVL tree.");
  if (values.length > MAX_AVL_NODES) throw new Error("An AVL trace can contain at most 15 inserted values.");
  if (values.some((value) => !Number.isFinite(value))) throw new Error("All AVL values must be finite numbers.");

  const initialModel: TreeVisualizationModel = { kind: "tree", rootId: null, nodes: [] };
  const model = cloneModel(initialModel);
  const events: VisualizationEvent<TreeVisualizationModel>[] = [];
  let comparisons = 0;
  let writes = 0;
  let nextId = 0;

  function findNode(id: string | null): TreeVisualizationNode | undefined {
    return id === null ? undefined : model.nodes.find((node) => node.id === id);
  }

  function record(type: VisualizationEvent<TreeVisualizationModel>["type"], nodeIds: string[], message: string) {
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

  function height(id: string | null): number {
    if (id === null) return -1;
    const node = findNode(id);
    if (!node) throw new Error("AVL invariant violated: referenced node is missing.");
    return 1 + Math.max(height(node.leftId), height(node.rightId));
  }

  function balance(node: TreeVisualizationNode): number {
    return height(node.leftId) - height(node.rightId);
  }

  function attachToParent(oldRoot: TreeVisualizationNode, newRoot: TreeVisualizationNode) {
    const parent = findNode(oldRoot.parentId);
    newRoot.parentId = oldRoot.parentId;
    if (!parent) model.rootId = newRoot.id;
    else if (parent.leftId === oldRoot.id) parent.leftId = newRoot.id;
    else if (parent.rightId === oldRoot.id) parent.rightId = newRoot.id;
    else throw new Error("AVL invariant violated: parent does not reference rotated subtree.");
    writes += 1;
  }

  function rotateRight(pivot: TreeVisualizationNode): TreeVisualizationNode {
    const promoted = findNode(pivot.leftId);
    if (!promoted) throw new Error("Cannot right-rotate without a left child.");
    const middle = findNode(promoted.rightId);
    attachToParent(pivot, promoted);
    promoted.rightId = pivot.id;
    pivot.parentId = promoted.id;
    pivot.leftId = middle?.id ?? null;
    if (middle) middle.parentId = pivot.id;
    writes += 3;
    record("rotate-right", [promoted.id, pivot.id, ...(middle ? [middle.id] : [])],
      "Right rotation at " + pivot.value + ": promote " + promoted.value + " and move its right subtree to the pivot's left.");
    return promoted;
  }

  function rotateLeft(pivot: TreeVisualizationNode): TreeVisualizationNode {
    const promoted = findNode(pivot.rightId);
    if (!promoted) throw new Error("Cannot left-rotate without a right child.");
    const middle = findNode(promoted.leftId);
    attachToParent(pivot, promoted);
    promoted.leftId = pivot.id;
    pivot.parentId = promoted.id;
    pivot.rightId = middle?.id ?? null;
    if (middle) middle.parentId = pivot.id;
    writes += 3;
    record("rotate-left", [pivot.id, promoted.id, ...(middle ? [middle.id] : [])],
      "Left rotation at " + pivot.value + ": promote " + promoted.value + " and move its left subtree to the pivot's right.");
    return promoted;
  }

  for (const value of values) {
    if (model.rootId === null) {
      const root: TreeVisualizationNode = { id: "avl-" + nextId++, value, parentId: null, leftId: null, rightId: null };
      model.nodes.push(root);
      model.rootId = root.id;
      writes += 1;
      record("insert-node", [root.id], "Insert " + value + " as the AVL root.");
      continue;
    }

    let current = findNode(model.rootId);
    if (!current) throw new Error("AVL invariant violated: root node is missing.");
    let parent: TreeVisualizationNode | undefined;
    let duplicate = false;
    while (current) {
      comparisons += 1;
      record("compare-node", [current.id], "Compare " + value + " with " + current.value + " using BST ordering.");
      if (value === current.value) {
        record("duplicate-value", [current.id], "Value " + value + " already exists. Duplicate insertion is ignored.");
        duplicate = true;
        break;
      }
      parent = current;
      current = findNode(value < current.value ? current.leftId : current.rightId);
    }
    if (duplicate || !parent) continue;

    const inserted: TreeVisualizationNode = {
      id: "avl-" + nextId++, value, parentId: parent.id, leftId: null, rightId: null,
    };
    if (value < parent.value) parent.leftId = inserted.id;
    else parent.rightId = inserted.id;
    model.nodes.push(inserted);
    writes += 1;
    record("insert-node", [parent.id, inserted.id], "Insert " + value + " as the " + (value < parent.value ? "left" : "right") + " child of " + parent.value + ".");

    let ancestorId: string | null = parent.id;
    while (ancestorId !== null) {
      const ancestor = findNode(ancestorId);
      if (!ancestor) throw new Error("AVL invariant violated: ancestor path is broken.");
      const factor = balance(ancestor);
      record("check-balance", [ancestor.id], "At " + ancestor.value + ", balance factor = height(left) − height(right) = " + factor + ".");
      if (factor > 1 || factor < -1) {
        let newSubtreeRoot: TreeVisualizationNode;
        if (factor > 1) {
          const left = findNode(ancestor.leftId);
          if (!left) throw new Error("AVL invariant violated: left-heavy node has no left child.");
          if (balance(left) < 0) {
            record("identify-case", [ancestor.id, left.id], "Left-Right (LR) case: the left child is right-heavy. Rotate left at " + left.value + ", then right at " + ancestor.value + ".");
            rotateLeft(left);
            const refreshed = findNode(ancestor.id);
            if (!refreshed) throw new Error("AVL invariant violated after first LR rotation.");
            newSubtreeRoot = rotateRight(refreshed);
          } else {
            record("identify-case", [ancestor.id, left.id], "Left-Left (LL) case: the left child is left-heavy or balanced. Apply one right rotation.");
            newSubtreeRoot = rotateRight(ancestor);
          }
        } else {
          const right = findNode(ancestor.rightId);
          if (!right) throw new Error("AVL invariant violated: right-heavy node has no right child.");
          if (balance(right) > 0) {
            record("identify-case", [ancestor.id, right.id], "Right-Left (RL) case: the right child is left-heavy. Rotate right at " + right.value + ", then left at " + ancestor.value + ".");
            rotateRight(right);
            const refreshed = findNode(ancestor.id);
            if (!refreshed) throw new Error("AVL invariant violated after first RL rotation.");
            newSubtreeRoot = rotateLeft(refreshed);
          } else {
            record("identify-case", [ancestor.id, right.id], "Right-Right (RR) case: the right child is right-heavy or balanced. Apply one left rotation.");
            newSubtreeRoot = rotateLeft(ancestor);
          }
        }
        record("rebalance", [newSubtreeRoot.id], "The first unbalanced ancestor is repaired. The AVL balance invariant is restored for this insertion.");
        break;
      }
      ancestorId = ancestor.parentId;
    }
  }

  record("complete", [], "AVL insertion trace complete. BST ordering and the AVL balance-factor bound were maintained.");
  return {
    algorithm: "avl-tree-insert",
    initialModel,
    events,
    finalModel: cloneModel(model),
    comparisons,
    writes,
  };
}
