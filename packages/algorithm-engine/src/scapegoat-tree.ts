export type ScapegoatOperation =
  | { type: "insert"; key: number }
  | { type: "search"; key: number }
  | { type: "delete"; key: number };

export type ScapegoatNode = {
  id: string;
  key: number;
  parentId: string | null;
  leftId: string | null;
  rightId: string | null;
};

export type ScapegoatTreeModel = {
  kind: "scapegoat-tree";
  rootId: string | null;
  nodes: ScapegoatNode[];
  size: number;
  maxSize: number;
  alpha: number;
  currentKey: number | null;
  operation: ScapegoatOperation["type"] | "none";
};

export type ScapegoatTreeEvent = {
  sequence: number;
  type: "initialize" | "compare" | "insert-node" | "duplicate-key" | "find-scapegoat" | "rebuild-subtree" | "delete-node" | "rebuild-root" | "found" | "not-found" | "complete";
  model: ScapegoatTreeModel;
  focusNodeIds: string[];
  message: string;
  comparisons: number;
  writes: number;
};

export type ScapegoatTreeTrace = {
  initialModel: ScapegoatTreeModel;
  events: ScapegoatTreeEvent[];
  finalModel: ScapegoatTreeModel;
  comparisons: number;
  writes: number;
};

const MAX_OPERATIONS = 40;
const MIN_KEY = -999;
const MAX_KEY = 999;

function validateKey(key: number): void {
  if (!Number.isInteger(key) || key < MIN_KEY || key > MAX_KEY) {
    throw new Error("Scapegoat tree keys must be integers from -999 to 999.");
  }
}

function cloneModel(model: ScapegoatTreeModel): ScapegoatTreeModel {
  return { ...model, nodes: model.nodes.map((node) => ({ ...node })) };
}

/** Creates deterministic insert/search/delete traces for a scapegoat tree. */
export function createScapegoatTreeTrace(
  operations: ScapegoatOperation[],
  alpha = 2 / 3,
): ScapegoatTreeTrace {
  if (!Array.isArray(operations) || operations.length === 0 || operations.length > MAX_OPERATIONS) {
    throw new Error("Provide between 1 and 40 scapegoat-tree operations.");
  }
  if (!Number.isFinite(alpha) || alpha <= 0.5 || alpha >= 1) {
    throw new Error("Alpha must be greater than 0.5 and less than 1.");
  }
  operations.forEach((operation) => validateKey(operation.key));

  const root: { id: string; key: number; parentId: string | null; leftId: string | null; rightId: string | null } = {
    id: "sg-0", key: 0, parentId: null, leftId: null, rightId: null,
  };
  const nodes = new Map<string, typeof root>();
  const model: ScapegoatTreeModel = {
    kind: "scapegoat-tree", rootId: null, nodes: [], size: 0, maxSize: 0,
    alpha, currentKey: null, operation: "none",
  };
  const events: ScapegoatTreeEvent[] = [];
  let nextId = 1;
  let comparisons = 0;
  let writes = 0;

  function getNode(id: string | null): typeof root | undefined {
    return id ? nodes.get(id) : undefined;
  }

  function snapshot(): ScapegoatTreeModel {
    const ordered = [...nodes.values()].map((node) => ({ ...node }));
    return { ...model, nodes: ordered };
  }

  function record(type: ScapegoatTreeEvent["type"], focusNodeIds: string[], message: string): void {
    events.push({
      sequence: events.length,
      type,
      model: snapshot(),
      focusNodeIds: [...focusNodeIds],
      message,
      comparisons,
      writes,
    });
  }

  function subtreeSize(id: string | null): number {
    const node = getNode(id);
    if (!node) return 0;
    return 1 + subtreeSize(node.leftId) + subtreeSize(node.rightId);
  }

  function find(key: number): { node: typeof root | undefined; parent: typeof root | undefined; depth: number } {
    let current = getNode(model.rootId);
    let parent: typeof root | undefined;
    let depth = 0;
    while (current) {
      comparisons += 1;
      record("compare", [current.id], "Compare " + key + " with " + current.key + ".");
      if (key === current.key) return { node: current, parent, depth };
      parent = current;
      current = key < current.key ? getNode(current.leftId) : getNode(current.rightId);
      depth += 1;
    }
    return { node: undefined, parent, depth };
  }

  function inorder(id: string | null, output: typeof root[] = []): typeof root[] {
    const node = getNode(id);
    if (!node) return output;
    inorder(node.leftId, output);
    output.push(node);
    inorder(node.rightId, output);
    return output;
  }

  function rebuild(parent: typeof root | undefined, oldRoot: typeof root): typeof root {
    const ordered = inorder(oldRoot.id);
    function build(start: number, end: number, parentId: string | null): typeof root | undefined {
      if (start >= end) return undefined;
      const middle = Math.floor((start + end) / 2);
      const node = ordered[middle]!;
      node.parentId = parentId;
      node.leftId = build(start, middle, node.id)?.id ?? null;
      node.rightId = build(middle + 1, end, node.id)?.id ?? null;
      writes += 2;
      return node;
    }
    const rebuilt = build(0, ordered.length, parent?.id ?? null);
    if (!rebuilt) throw new Error("Cannot rebuild an empty subtree.");
    if (!parent) {
      model.rootId = rebuilt.id;
    } else if (parent.leftId === oldRoot.id) {
      parent.leftId = rebuilt.id;
    } else {
      parent.rightId = rebuilt.id;
    }
    writes += 1;
    return rebuilt;
  }

  function removeNode(node: typeof root): void {
    if (!node.leftId || !node.rightId) {
      const childId = node.leftId ?? node.rightId;
      const parent = getNode(node.parentId);
      const child = getNode(childId);
      if (child) child.parentId = parent?.id ?? null;
      if (!parent) model.rootId = child?.id ?? null;
      else if (parent.leftId === node.id) parent.leftId = child?.id ?? null;
      else parent.rightId = child?.id ?? null;
      nodes.delete(node.id);
      writes += 3;
      return;
    }
    let successor = getNode(node.rightId);
    while (successor?.leftId) successor = getNode(successor.leftId);
    if (!successor) throw new Error("BST successor invariant violated.");
    node.key = successor.key;
    writes += 1;
    removeNode(successor);
  }

  model.rootId = null;
  record("initialize", [], "Start with an empty scapegoat tree. Alpha controls the permitted subtree balance.");
  const initialModel = snapshot();

  for (const operation of operations) {
    model.currentKey = operation.key;
    model.operation = operation.type;
    const result = find(operation.key);

    if (operation.type === "search") {
      record(result.node ? "found" : "not-found", result.node ? [result.node.id] : [], result.node ? operation.key + " is present." : operation.key + " is not present.");
      continue;
    }

    if (operation.type === "insert") {
      if (result.node) {
        record("duplicate-key", [result.node.id], "Duplicate keys are not inserted; the set remains unchanged.");
        continue;
      }
      const inserted = {
        id: "sg-" + nextId++, key: operation.key, parentId: result.parent?.id ?? null,
        leftId: null, rightId: null,
      };
      nodes.set(inserted.id, inserted);
      if (!result.parent) model.rootId = inserted.id;
      else if (operation.key < result.parent.key) result.parent.leftId = inserted.id;
      else result.parent.rightId = inserted.id;
      model.size += 1;
      model.maxSize = Math.max(model.maxSize, model.size);
      writes += 1;
      record("insert-node", [inserted.id], "Insert " + operation.key + " as a BST leaf. Current size n=" + model.size + ", historical maximum q=" + model.maxSize + ".");

      const heightLimit = Math.floor(Math.log(model.maxSize) / Math.log(1 / alpha));
      if (result.depth > heightLimit) {
        let child = inserted;
        let parent = getNode(child.parentId);
        while (parent && subtreeSize(child.id) <= alpha * subtreeSize(parent.id)) {
          child = parent;
          parent = getNode(parent.parentId);
        }
        if (parent) {
          record("find-scapegoat", [child.id, parent.id], "The insertion depth " + result.depth + " exceeds the height bound " + heightLimit + ". Node " + parent.key + " is the first ancestor whose child subtree exceeds alpha=" + alpha + ".");
          const rebuilt = rebuild(getNode(parent.parentId), parent);
          record("rebuild-subtree", [rebuilt.id], "Rebuild the scapegoat subtree from its sorted inorder sequence into a height-balanced shape.");
        }
      }
      continue;
    }

    if (!result.node) {
      record("not-found", [], "Cannot delete " + operation.key + ": the key is not present.");
      continue;
    }

    const removedKey = operation.key;
    removeNode(result.node);
    model.size -= 1;
    record("delete-node", [], "Delete " + removedKey + " while preserving BST ordering. Current size n=" + model.size + ", historical maximum q=" + model.maxSize + ".");
    if (model.size < alpha * model.maxSize) {
      const oldRoot = getNode(model.rootId);
      if (oldRoot) {
        const rebuilt = rebuild(undefined, oldRoot);
        model.maxSize = model.size;
        record("rebuild-root", [rebuilt.id], "Since n < alpha·q, rebuild the entire tree and reset q=n. This prevents repeated deletions from leaving a sparse, tall tree.");
      } else {
        model.maxSize = 0;
      }
    }
  }

  record("complete", model.rootId ? [model.rootId] : [], "Trace complete. Search is logarithmic amortised under the scapegoat rebuilding invariant; an individual rebuild can still be linear in the rebuilt subtree size.");
  return { initialModel, events, finalModel: snapshot(), comparisons, writes };
}
