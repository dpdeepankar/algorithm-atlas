import type {
  TreeVisualizationModel,
  TreeVisualizationNode,
  VisualizationEvent,
  VisualizationTrace,
} from "./types";

const MAX_RED_BLACK_NODES = 15;

function cloneModel(model: TreeVisualizationModel): TreeVisualizationModel {
  return { kind: "tree", rootId: model.rootId, nodes: model.nodes.map((node) => ({ ...node })) };
}

/**
 * Builds a red-black tree insertion trace using the CLRS insertion fix-up.
 * Missing child references represent conceptual black NIL leaves.
 */
export function createRedBlackTreeTrace(values: number[]): VisualizationTrace<TreeVisualizationModel> {
  if (!Array.isArray(values) || values.length === 0) throw new Error("Provide at least one value to build a red-black tree.");
  if (values.length > MAX_RED_BLACK_NODES) throw new Error("A red-black trace can contain at most 15 inserted values.");
  if (values.some((value) => !Number.isFinite(value))) throw new Error("All red-black values must be finite numbers.");

  const initialModel: TreeVisualizationModel = { kind: "tree", rootId: null, nodes: [] };
  const model = cloneModel(initialModel);
  const events: VisualizationEvent<TreeVisualizationModel>[] = [];
  let comparisons = 0;
  let writes = 0;
  let nextId = 0;

  function findNode(id: string | null): TreeVisualizationNode | undefined {
    return id === null ? undefined : model.nodes.find((node) => node.id === id);
  }

  function color(node: TreeVisualizationNode | undefined): "red" | "black" {
    return node?.color ?? "black";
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

  function recolor(node: TreeVisualizationNode | undefined, next: "red" | "black") {
    if (!node || node.color === next) return;
    node.color = next;
    writes += 1;
  }

  function attachToParent(oldRoot: TreeVisualizationNode, newRoot: TreeVisualizationNode) {
    const parent = findNode(oldRoot.parentId);
    newRoot.parentId = oldRoot.parentId;
    if (!parent) model.rootId = newRoot.id;
    else if (parent.leftId === oldRoot.id) parent.leftId = newRoot.id;
    else if (parent.rightId === oldRoot.id) parent.rightId = newRoot.id;
    else throw new Error("Red-black invariant violated: parent does not reference rotated subtree.");
    writes += 1;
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
      "Left rotation at " + pivot.value + ": promote " + promoted.value + " and transfer the middle subtree.");
    return promoted;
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
      "Right rotation at " + pivot.value + ": promote " + promoted.value + " and transfer the middle subtree.");
    return promoted;
  }

  for (const value of values) {
    if (model.rootId === null) {
      const root: TreeVisualizationNode = {
        id: "rb-" + nextId++, value, parentId: null, leftId: null, rightId: null, color: "black",
      };
      model.nodes.push(root);
      model.rootId = root.id;
      writes += 1;
      record("insert-node", [root.id], "Insert " + value + " as the root. The root is black.");
      continue;
    }

    let current = findNode(model.rootId);
    if (!current) throw new Error("Red-black invariant violated: root node is missing.");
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
      id: "rb-" + nextId++, value, parentId: parent.id, leftId: null, rightId: null, color: "red",
    };
    if (value < parent.value) parent.leftId = inserted.id;
    else parent.rightId = inserted.id;
    model.nodes.push(inserted);
    writes += 1;
    record("insert-node", [parent.id, inserted.id], "Insert " + value + " as a red " + (value < parent.value ? "left" : "right") + " child of " + parent.value + ".");

    let node = inserted;
    while (true) {
      const parentNode = findNode(node.parentId);
      if (!parentNode || color(parentNode) === "black") break;
      const grandparent = findNode(parentNode.parentId);
      if (!grandparent) throw new Error("Red-black invariant violated: red parent has no grandparent.");

      if (parentNode.id === grandparent.leftId) {
        const uncle = findNode(grandparent.rightId);
        if (color(uncle) === "red") {
          record("identify-case", [parentNode.id, ...(uncle ? [uncle.id] : []), grandparent.id], "Case 1: red uncle. Recolour the parent and uncle black, and the grandparent red; continue upward.");
          recolor(parentNode, "black");
          recolor(uncle, "black");
          recolor(grandparent, "red");
          record("recolor-node", [parentNode.id, ...(uncle ? [uncle.id] : []), grandparent.id], "Recolour parent and uncle black, grandparent red.");
          node = grandparent;
        } else {
          if (node.id === parentNode.rightId) {
            record("identify-case", [node.id, parentNode.id, grandparent.id], "Case 2: black uncle and inner triangle. Rotate left at the parent to convert this to Case 3.");
            node = parentNode;
            rotateLeft(node);
          } else {
            record("identify-case", [node.id, parentNode.id, grandparent.id], "Case 3: black uncle and outer line. Recolour parent black and grandparent red, then rotate right at the grandparent.");
          }
          const refreshedParent = findNode(node.parentId);
          const refreshedGrandparent = refreshedParent ? findNode(refreshedParent.parentId) : undefined;
          if (!refreshedParent || !refreshedGrandparent) throw new Error("Red-black invariant violated during left-side insertion repair.");
          recolor(refreshedParent, "black");
          recolor(refreshedGrandparent, "red");
          record("recolor-node", [refreshedParent.id, refreshedGrandparent.id], "Recolour the promoted parent black and the grandparent red.");
          rotateRight(refreshedGrandparent);
        }
      } else {
        const uncle = findNode(grandparent.leftId);
        if (color(uncle) === "red") {
          record("identify-case", [parentNode.id, ...(uncle ? [uncle.id] : []), grandparent.id], "Mirror Case 1: red uncle. Recolour the parent and uncle black, and the grandparent red; continue upward.");
          recolor(parentNode, "black");
          recolor(uncle, "black");
          recolor(grandparent, "red");
          record("recolor-node", [parentNode.id, ...(uncle ? [uncle.id] : []), grandparent.id], "Recolour parent and uncle black, grandparent red.");
          node = grandparent;
        } else {
          if (node.id === parentNode.leftId) {
            record("identify-case", [node.id, parentNode.id, grandparent.id], "Mirror Case 2: black uncle and inner triangle. Rotate right at the parent to convert this to Case 3.");
            node = parentNode;
            rotateRight(node);
          } else {
            record("identify-case", [node.id, parentNode.id, grandparent.id], "Mirror Case 3: black uncle and outer line. Recolour parent black and grandparent red, then rotate left at the grandparent.");
          }
          const refreshedParent = findNode(node.parentId);
          const refreshedGrandparent = refreshedParent ? findNode(refreshedParent.parentId) : undefined;
          if (!refreshedParent || !refreshedGrandparent) throw new Error("Red-black invariant violated during right-side insertion repair.");
          recolor(refreshedParent, "black");
          recolor(refreshedGrandparent, "red");
          record("recolor-node", [refreshedParent.id, refreshedGrandparent.id], "Recolour the promoted parent black and the grandparent red.");
          rotateLeft(refreshedGrandparent);
        }
      }
    }

    const root = findNode(model.rootId);
    if (root && color(root) !== "black") {
      recolor(root, "black");
      record("recolor-node", [root.id], "The root must be black after insertion repair; recolour it black.");
    }
  }

  const root = findNode(model.rootId);
  if (root && color(root) !== "black") {
    recolor(root, "black");
    record("recolor-node", [root.id], "Enforce the black-root invariant.");
  }
  record("complete", [], "Red-black insertion trace complete. BST ordering, root colour, red-parent, and equal black-height invariants are restored.");
  return {
    algorithm: "red-black-tree-insert",
    initialModel,
    events,
    finalModel: cloneModel(model),
    comparisons,
    writes,
  };
}
