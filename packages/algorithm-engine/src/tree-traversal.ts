import type { TreeVisualizationModel, VisualizationEvent, VisualizationTrace } from "./types";

export type TreeTraversalOrder = "preorder" | "inorder" | "postorder" | "level-order";
export type TreeTraversalStrategy = "recursive" | "iterative";

function cloneTree(model: TreeVisualizationModel): TreeVisualizationModel {
  return { kind: "tree", rootId: model.rootId, nodes: model.nodes.map((node) => ({ ...node })) };
}

function validateTree(model: TreeVisualizationModel): Map<string, TreeVisualizationModel["nodes"][number]> {
  if (!model || model.kind !== "tree" || !Array.isArray(model.nodes)) throw new Error("Provide a valid binary tree model.");
  if (model.nodes.length > 100) throw new Error("A traversal trace can contain at most 100 nodes.");
  const byId = new Map(model.nodes.map((node) => [node.id, node]));
  if (byId.size !== model.nodes.length) throw new Error("Tree node identifiers must be unique.");
  if (model.rootId === null) {
    if (model.nodes.length !== 0) throw new Error("An empty tree cannot contain unreachable nodes.");
    return byId;
  }
  const root = byId.get(model.rootId);
  if (!root || root.parentId !== null) throw new Error("Tree root is missing or has a parent.");
  for (const node of model.nodes) {
    if (node.leftId && !byId.has(node.leftId)) throw new Error("Tree references a missing left child.");
    if (node.rightId && !byId.has(node.rightId)) throw new Error("Tree references a missing right child.");
    if (node.leftId && node.leftId === node.rightId) throw new Error("A node cannot use the same child for both positions.");
    for (const childId of [node.leftId, node.rightId]) {
      if (childId && byId.get(childId)?.parentId !== node.id) throw new Error("Parent/child references are inconsistent.");
    }
  }
  const visited = new Set<string>();
  const active = new Set<string>();
  function walk(id: string): void {
    if (active.has(id)) throw new Error("Tree contains a cycle.");
    if (visited.has(id)) throw new Error("Tree node is reachable through more than one parent.");
    const node = byId.get(id);
    if (!node) throw new Error("Tree references a missing node.");
    active.add(id);
    visited.add(id);
    if (node.leftId) walk(node.leftId);
    if (node.rightId) walk(node.rightId);
    active.delete(id);
  }
  walk(model.rootId);
  if (visited.size !== model.nodes.length) throw new Error("Tree contains unreachable nodes.");
  return byId;
}

/** Creates recursive or iterative DFS/level-order traversal events for a validated binary tree. */
export function createTreeTraversalTrace(
  model: TreeVisualizationModel,
  order: TreeTraversalOrder,
  strategy: TreeTraversalStrategy = "iterative",
): VisualizationTrace<TreeVisualizationModel> {
  if (!["preorder", "inorder", "postorder", "level-order"].includes(order)) throw new Error("Unknown tree traversal order.");
  if (!["recursive", "iterative"].includes(strategy)) throw new Error("Unknown traversal strategy.");
  if (order === "level-order" && strategy === "recursive") throw new Error("Level-order traversal uses a FIFO queue, not recursive DFS.");
  const byId = validateTree(model);
  const initialModel = cloneTree(model);
  const events: VisualizationEvent<TreeVisualizationModel>[] = [];
  let writes = 0;
  const record = (type: VisualizationEvent<TreeVisualizationModel>["type"], id: string | null, message: string) => {
    events.push({
      sequence: events.length,
      type,
      model: cloneTree(model),
      focus: { nodeIds: id ? [id] : [] },
      message,
      comparisons: 0,
      writes,
    });
  };
  const visit = (id: string) => {
    const node = byId.get(id)!;
    record("visit-node", id, "Visit node " + node.value + " in " + order + " order.");
  };

  if (model.rootId !== null && strategy === "recursive") {
    function recurse(id: string | null): void {
      if (id === null) return;
      const node = byId.get(id)!;
      if (order === "preorder") visit(id);
      recurse(node.leftId);
      if (order === "inorder") visit(id);
      recurse(node.rightId);
      if (order === "postorder") visit(id);
    }
    recurse(model.rootId);
  } else if (model.rootId !== null && order === "preorder") {
    const stack = [model.rootId];
    writes += 1;
    record("push-stack", model.rootId, "Push root onto the DFS stack.");
    while (stack.length) {
      const id = stack.pop()!;
      writes += 1;
      record("pop-stack", id, "Pop the next node from the DFS stack.");
      visit(id);
      const node = byId.get(id)!;
      if (node.rightId) { stack.push(node.rightId); writes += 1; record("push-stack", node.rightId, "Push right child before left so left is processed first."); }
      if (node.leftId) { stack.push(node.leftId); writes += 1; record("push-stack", node.leftId, "Push left child onto the DFS stack."); }
    }
  } else if (model.rootId !== null && order === "inorder") {
    const stack: string[] = [];
    let current: string | null = model.rootId;
    while (current !== null || stack.length) {
      while (current !== null) {
        stack.push(current);
        writes += 1;
        record("push-stack", current, "Push node while descending to the leftmost unvisited node.");
        current = byId.get(current)!.leftId;
      }
      const id = stack.pop()!;
      writes += 1;
      record("pop-stack", id, "Pop the next ancestor after its left subtree is complete.");
      visit(id);
      current = byId.get(id)!.rightId;
    }
  } else if (model.rootId !== null && order === "postorder") {
    const pending = [model.rootId];
    const output: string[] = [];
    writes += 1;
    record("push-stack", model.rootId, "Push root onto the first stack.");
    while (pending.length) {
      const id = pending.pop()!;
      output.push(id);
      writes += 1;
      record("pop-stack", id, "Move node to the output stack; children will be processed before it.");
      const node = byId.get(id)!;
      if (node.leftId) { pending.push(node.leftId); writes += 1; record("push-stack", node.leftId, "Push left child onto the first stack."); }
      if (node.rightId) { pending.push(node.rightId); writes += 1; record("push-stack", node.rightId, "Push right child onto the first stack."); }
    }
    while (output.length) {
      const id = output.pop()!;
      writes += 1;
      record("pop-stack", id, "Pop from the output stack to complete postorder.");
      visit(id);
    }
  } else if (model.rootId !== null && order === "level-order") {
    const queue = [model.rootId];
    writes += 1;
    record("enqueue", model.rootId, "Enqueue root in the FIFO traversal queue.");
    while (queue.length) {
      const id = queue.shift()!;
      writes += 1;
      record("dequeue", id, "Dequeue the front node before processing the next depth.");
      visit(id);
      const node = byId.get(id)!;
      if (node.leftId) { queue.push(node.leftId); writes += 1; record("enqueue", node.leftId, "Enqueue left child at the rear."); }
      if (node.rightId) { queue.push(node.rightId); writes += 1; record("enqueue", node.rightId, "Enqueue right child at the rear."); }
    }
  }

  record("complete", null, "Traversal complete. Every reachable node was visited exactly once in " + order + " order.");
  return {
    algorithm: "binary-tree-" + order + "-" + strategy,
    initialModel,
    events,
    finalModel: cloneTree(model),
    comparisons: 0,
    writes,
  };
}
