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
 * Build a deterministic CLRS-style red-black insertion trace.
 * Null child references represent black NIL leaves; NIL nodes are not rendered.
 */
export function createRedBlackTreeTrace(values: number[]): VisualizationTrace<TreeVisualizationModel> {
  if (!Array.isArray(values) || values.length === 0) throw new Error("Provide at least one value to build a red-black tree.");
  if (values.length > MAX_RED_BLACK_NODES) throw new Error("A red-black trace can contain at most 15 insertion attempts.");
  if (values.some((value) => !Number.isFinite(value))) throw new Error("All red-black values must be finite numbers.");

  const initialModel: TreeVisualizationModel = { kind: "tree", rootId: null, nodes: [] };
  const model = cloneModel(initialModel);
  const events: VisualizationEvent<TreeVisualizationModel>[] = [];
  let comparisons = 0;
  let writes = 0;
  let nextId = 0;

  function find(id: string | null): TreeVisualizationNode | undefined {
    return id === null ? undefined : model.nodes.find((node) => node.id === id);
  }
  function color(node: TreeVisualizationNode | undefined): "red" | "black" {
    return node?.color === "red" ? "red" : "black";
  }
  function record(type: VisualizationEvent<TreeVisualizationModel>["type"], ids: string[], message: string) {
    events.push({ sequence: events.length, type, model: cloneModel(model), focus: { nodeIds: [...ids] }, message, comparisons, writes });
  }
  function recolor(node: TreeVisualizationNode | undefined, next: "red" | "black", reason: string) {
    if (!node || color(node) === next) return;
    node.color = next;
    writes += 1;
    record("recolor-node", [node.id], reason + " Set " + node.value + " to " + next + ".");
  }
  function attachToParent(oldRoot: TreeVisualizationNode, newRoot: TreeVisualizationNode) {
    const parent = find(oldRoot.parentId);
    newRoot.parentId = oldRoot.parentId;
    if (!parent) model.rootId = newRoot.id;
    else if (parent.leftId === oldRoot.id) parent.leftId = newRoot.id;
    else if (parent.rightId === oldRoot.id) parent.rightId = newRoot.id;
    else throw new Error("Red-black invariant violated: parent does not reference rotated subtree.");
    writes += 1;
  }
  function rotateLeft(pivot: TreeVisualizationNode) {
    const promoted = find(pivot.rightId);
    if (!promoted) throw new Error("Cannot left-rotate without a right child.");
    const middle = find(promoted.leftId);
    attachToParent(pivot, promoted);
    promoted.leftId = pivot.id;
    pivot.parentId = promoted.id;
    pivot.rightId = middle?.id ?? null;
    if (middle) middle.parentId = pivot.id;
    writes += 3;
    record("rotate-left", [pivot.id, promoted.id, ...(middle ? [middle.id] : [])], "Left rotation at " + pivot.value + ": promote " + promoted.value + ".");
  }
  function rotateRight(pivot: TreeVisualizationNode) {
    const promoted = find(pivot.leftId);
    if (!promoted) throw new Error("Cannot right-rotate without a left child.");
    const middle = find(promoted.rightId);
    attachToParent(pivot, promoted);
    promoted.rightId = pivot.id;
    pivot.parentId = promoted.id;
    pivot.leftId = middle?.id ?? null;
    if (middle) middle.parentId = pivot.id;
    writes += 3;
    record("rotate-right", [promoted.id, pivot.id, ...(middle ? [middle.id] : [])], "Right rotation at " + pivot.value + ": promote " + promoted.value + ".");
  }

  for (const value of values) {
    let parent: TreeVisualizationNode | undefined;
    let current = find(model.rootId);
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
      current = find(value < current.value ? current.leftId : current.rightId);
    }
    if (duplicate) continue;

    const inserted: TreeVisualizationNode = {
      id: "rb-" + nextId++, value, color: "red", parentId: parent?.id ?? null, leftId: null, rightId: null,
    };
    model.nodes.push(inserted);
    if (!parent) model.rootId = inserted.id;
    else if (value < parent.value) parent.leftId = inserted.id;
    else parent.rightId = inserted.id;
    writes += 1;
    record("insert-node", [inserted.id, ...(parent ? [parent.id] : [])], "Insert " + value + " as a red node using ordinary BST placement.");

    let node = inserted;
    while (color(find(node.parentId)) === "red") {
      const p = find(node.parentId);
      const g = find(p?.parentId ?? null);
      if (!p || !g) throw new Error("Red-black invariant violated: red parent has no grandparent.");
      if (p.id === g.leftId) {
        const uncle = find(g.rightId);
        if (color(uncle) === "red") {
          record("identify-case", [g.id, p.id, ...(uncle ? [uncle.id] : [])], "Case 1: parent and uncle are red. Recolour the parent and uncle black, then the grandparent red.");
          recolor(p, "black", "Case 1.");
          recolor(uncle, "black", "Case 1.");
          recolor(g, "red", "Case 1.");
          node = g;
        } else {
          if (node.id === p.rightId) {
            record("identify-case", [g.id, p.id, node.id], "Case 2: inner left-right shape. Rotate left at the parent to convert it to an outer case.");
            node = p;
            rotateLeft(node);
          }
          const parentAfter = find(node.parentId);
          const grandAfter = find(parentAfter?.parentId ?? null);
          if (!parentAfter || !grandAfter) throw new Error("Red-black invariant violated during left-side repair.");
          record("identify-case", [grandAfter.id, parentAfter.id], "Case 3: outer left-left shape. Recolour parent and grandparent, then rotate right at the grandparent.");
          recolor(parentAfter, "black", "Case 3.");
          recolor(grandAfter, "red", "Case 3.");
          rotateRight(grandAfter);
        }
      } else {
        const uncle = find(g.leftId);
        if (color(uncle) === "red") {
          record("identify-case", [g.id, p.id, ...(uncle ? [uncle.id] : [])], "Mirror Case 1: parent and uncle are red. Recolour and continue at the grandparent.");
          recolor(p, "black", "Mirror Case 1.");
          recolor(uncle, "black", "Mirror Case 1.");
          recolor(g, "red", "Mirror Case 1.");
          node = g;
        } else {
          if (node.id === p.leftId) {
            record("identify-case", [g.id, p.id, node.id], "Mirror Case 2: inner right-left shape. Rotate right at the parent to convert it to an outer case.");
            node = p;
            rotateRight(node);
          }
          const parentAfter = find(node.parentId);
          const grandAfter = find(parentAfter?.parentId ?? null);
          if (!parentAfter || !grandAfter) throw new Error("Red-black invariant violated during right-side repair.");
          record("identify-case", [grandAfter.id, parentAfter.id], "Mirror Case 3: outer right-right shape. Recolour parent and grandparent, then rotate left at the grandparent.");
          recolor(parentAfter, "black", "Mirror Case 3.");
          recolor(grandAfter, "red", "Mirror Case 3.");
          rotateLeft(grandAfter);
        }
      }
    }
    const root = find(model.rootId);
    if (root) recolor(root, "black", "The root must always be black.");
    record("rebalance", [model.rootId ?? inserted.id], "Red-black insertion repair is complete for this key.");
  }

  const root = find(model.rootId);
  if (root) recolor(root, "black", "Final root invariant.");
  record("complete", [], "Red-black insertion trace complete. Ordering, root colour, red-parent, and black-height invariants hold.");
  return { algorithm: "red-black-tree-insert", initialModel, events, finalModel: cloneModel(model), comparisons, writes };
}
