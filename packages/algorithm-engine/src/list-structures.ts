export type LinearListKind = "array-list" | "singly-linked" | "doubly-linked" | "circular-singly" | "circular-doubly";
export type ListStructureNode = { id: string; value: number; prevId: string | null; nextId: string | null };
export type ListStructureModel = { kind: LinearListKind; headId: string | null; tailId: string | null; size: number; nodes: ListStructureNode[] };
export type ListStructureOperation =
  | { type: "append"; value: number }
  | { type: "prepend"; value: number }
  | { type: "insert-at"; index: number; value: number }
  | { type: "delete"; value: number }
  | { type: "search"; value: number }
  | { type: "reverse" };
export type ListStructureEvent = { sequence: number; type: "compare" | "insert" | "delete" | "reverse" | "found" | "not-found" | "complete"; model: ListStructureModel; focusIds: string[]; message: string; comparisons: number; writes: number };
export type ListStructureTrace = { initialModel: ListStructureModel; events: ListStructureEvent[]; finalModel: ListStructureModel; comparisons: number; writes: number };

const MAX_LIST_ITEMS = 12;
const MAX_LIST_OPERATIONS = 12;
const cloneListModel = (model: ListStructureModel): ListStructureModel => ({ ...model, nodes: model.nodes.map((node) => ({ ...node })) });

function orderedListIds(model: ListStructureModel): string[] {
  if (model.kind === "array-list") return model.nodes.map((node) => node.id);
  const ordered: string[] = [];
  const byId = new Map(model.nodes.map((node) => [node.id, node]));
  let cursor = model.headId;
  while (cursor !== null && !ordered.includes(cursor)) {
    const node = byId.get(cursor);
    if (!node) throw new Error("List invariant violated: dangling pointer.");
    ordered.push(cursor);
    cursor = node.nextId;
  }
  return ordered;
}

function assertListInvariants(model: ListStructureModel): void {
  const order = orderedListIds(model);
  if (order.length !== model.size || model.nodes.length !== model.size) throw new Error("List invariant violated: size and reachable-node count differ.");
  if (model.size === 0) {
    if (model.headId !== null || model.tailId !== null) throw new Error("Empty-list invariant violated.");
    return;
  }
  if (order[0] !== model.headId || order[order.length - 1] !== model.tailId) throw new Error("Head/tail invariant violated.");
  const byId = new Map(model.nodes.map((node) => [node.id, node]));
  if (model.kind === "array-list") return;
  for (let index = 0; index < order.length; index += 1) {
    const node = byId.get(order[index])!;
    const expectedNext = index === order.length - 1 ? (model.kind.startsWith("circular") ? model.headId : null) : order[index + 1];
    if (node.nextId !== expectedNext) throw new Error("Next-pointer invariant violated.");
    if (model.kind === "doubly-linked" || model.kind === "circular-doubly") {
      const expectedPrev = index === 0 ? (model.kind === "circular-doubly" ? model.tailId : null) : order[index - 1];
      if (node.prevId !== expectedPrev) throw new Error("Previous-pointer invariant violated.");
    }
  }
}

function relink(model: ListStructureModel, orderedIds: string[]): void {
  const byId = new Map(model.nodes.map((node) => [node.id, node]));
  model.headId = orderedIds[0] ?? null;
  model.tailId = orderedIds.at(-1) ?? null;
  if (model.kind === "array-list") model.nodes = orderedIds.map((id) => byId.get(id)!);
  orderedIds.forEach((id, index) => {
    const node = byId.get(id)!;
    if (model.kind === "array-list") { node.prevId = null; node.nextId = null; return; }
    const doubly = model.kind === "doubly-linked" || model.kind === "circular-doubly";
    const circular = model.kind === "circular-singly" || model.kind === "circular-doubly";
    node.prevId = doubly ? (index === 0 ? (circular ? model.tailId : null) : orderedIds[index - 1]) : null;
    node.nextId = index === orderedIds.length - 1 ? (circular ? model.headId : null) : orderedIds[index + 1];
  });
  model.size = orderedIds.length;
  assertListInvariants(model);
}

/** Deterministic bounded trace for array-backed and pointer-based list ADTs. */
export function createListStructureTrace(kind: LinearListKind, initialValues: number[], operations: ListStructureOperation[]): ListStructureTrace {
  if (!["array-list", "singly-linked", "doubly-linked", "circular-singly", "circular-doubly"].includes(kind)) throw new Error("Unknown list representation.");
  if (!Array.isArray(initialValues) || initialValues.length > MAX_LIST_ITEMS || initialValues.some((value) => !Number.isFinite(value))) throw new Error("Initial values must contain at most 12 finite numbers.");
  if (!Array.isArray(operations) || operations.length === 0 || operations.length > MAX_LIST_OPERATIONS) throw new Error("Provide between 1 and 12 operations.");
  for (const operation of operations) {
    if (!operation || !["append", "prepend", "insert-at", "delete", "search", "reverse"].includes(operation.type)) throw new Error("Unknown list operation.");
    if ("value" in operation && !Number.isFinite(operation.value)) throw new Error("Values must be finite numbers.");
    if (operation.type === "insert-at" && (!Number.isInteger(operation.index) || operation.index < 0 || operation.index > MAX_LIST_ITEMS)) throw new Error("Insertion index must be an integer from 0 to 12.");
  }

  let nextId = 0;
  const model: ListStructureModel = {
    kind, headId: null, tailId: null, size: 0,
    nodes: initialValues.map((value) => ({ id: "list-node-" + nextId++, value, prevId: null, nextId: null })),
  };
  relink(model, model.nodes.map((node) => node.id));
  const initialModel = cloneListModel(model);
  const events: ListStructureEvent[] = [];
  let comparisons = 0;
  let writes = 0;
  const record = (type: ListStructureEvent["type"], focusIds: string[], message: string) => {
    events.push({ sequence: events.length, type, model: cloneListModel(model), focusIds, message, comparisons, writes });
  };
  const ordered = () => orderedListIds(model);
  const byId = () => new Map(model.nodes.map((node) => [node.id, node]));

  for (const operation of operations) {
    const ids = ordered();
    if (["append", "prepend", "insert-at"].includes(operation.type) && model.size >= MAX_LIST_ITEMS) {
      record("complete", [], "Capacity is 12 nodes; insertion was not applied.");
      continue;
    }
    if (operation.type === "insert-at" && operation.index > model.size) {
      record("complete", [], "Insertion index " + operation.index + " is outside the current list size " + model.size + "; no mutation occurred.");
      continue;
    }
    if (operation.type === "append" || operation.type === "prepend" || operation.type === "insert-at") {
      const index = operation.type === "append" ? model.size : operation.type === "prepend" ? 0 : operation.index;
      const inserted = { id: "list-node-" + nextId++, value: operation.value, prevId: null, nextId: null };
      model.nodes.push(inserted);
      ids.splice(index, 0, inserted.id);
      relink(model, ids);
      writes += kind === "array-list" ? model.size - index : (kind.startsWith("circular") ? 4 : 2);
      record("insert", [inserted.id, ...(index > 0 ? [ids[index - 1]] : []), ...(index + 1 < ids.length ? [ids[index + 1]] : [])], "Insert " + inserted.value + " at logical index " + index + "; update the affected representation links.");
      continue;
    }
    if (operation.type === "delete" || operation.type === "search") {
      let foundIndex = -1;
      for (let index = 0; index < ids.length; index += 1) {
        const node = byId().get(ids[index])!;
        comparisons += 1;
        record("compare", [node.id], "Compare target " + operation.value + " with item " + node.value + " at logical index " + index + ".");
        if (node.value === operation.value) { foundIndex = index; break; }
      }
      if (operation.type === "search") {
        record(foundIndex >= 0 ? "found" : "not-found", foundIndex >= 0 ? [ids[foundIndex]] : [], foundIndex >= 0 ? "Found " + operation.value + " at logical index " + foundIndex + "." : "Value " + operation.value + " is absent.");
      } else if (foundIndex < 0) {
        record("not-found", [], "No matching node exists; the list is unchanged.");
      } else {
        const [removed] = ids.splice(foundIndex, 1);
        model.nodes = model.nodes.filter((node) => node.id !== removed);
        relink(model, ids);
        writes += kind === "array-list" ? model.size - foundIndex : (kind.startsWith("circular") ? 4 : 2);
        record("delete", [removed], "Delete the first matching value and repair the head, tail, and neighbour references.");
      }
      continue;
    }
    if (operation.type === "reverse") {
      const reversed = [...ids].reverse();
      relink(model, reversed);
      writes += model.size * (kind === "array-list" ? 1 : (kind.startsWith("circular") ? 2 : (kind.includes("doubly") ? 2 : 1)));
      record("reverse", reversed, "Reverse the logical order. Linked representations must rebuild their next/previous references; this is Θ(n).");
    }
  }
  assertListInvariants(model);
  record("complete", [], "Trace complete. Size, reachability, head/tail and applicable circular/doubly links are consistent.");
  return { initialModel, events, finalModel: cloneListModel(model), comparisons, writes };
}

export type SkipListOperation = { type: "insert" | "delete" | "search"; value: number };
export type SkipListNode = { value: number; level: number };
export type SkipListModel = { maxLevel: number; levels: number[][]; nodes: SkipListNode[]; size: number; currentLevel: number };
export type SkipListEvent = { sequence: number; type: "compare" | "insert" | "delete" | "found" | "not-found" | "complete"; model: SkipListModel; value: number | null; level: number | null; message: string; comparisons: number; writes: number };
export type SkipListTrace = { initialModel: SkipListModel; events: SkipListEvent[]; finalModel: SkipListModel; comparisons: number; writes: number };

function deterministicLevel(value: number, seed: number, maxLevel: number): number {
  let hash = (Math.trunc(value) ^ seed) >>> 0;
  hash = Math.imul(hash ^ (hash >>> 16), 0x45d9f3b) >>> 0;
  hash = Math.imul(hash ^ (hash >>> 16), 0x45d9f3b) >>> 0;
  hash = (hash ^ (hash >>> 16)) >>> 0;
  let level = 0;
  while (level < maxLevel - 1 && (hash & 1) === 0) { level += 1; hash >>>= 1; }
  return level;
}

function buildSkipListModel(nodes: SkipListNode[], maxLevel: number): SkipListModel {
  const sorted = [...nodes].sort((a, b) => a.value - b.value);
  const levels = Array.from({ length: maxLevel }, (_, level) => sorted.filter((node) => node.level >= level).map((node) => node.value));
  return { maxLevel, levels, nodes: sorted.map((node) => ({ ...node })), size: sorted.length, currentLevel: sorted.length ? Math.max(...sorted.map((node) => node.level)) : 0 };
}

/** Deterministic skip-list trace. A seeded hash assigns reproducible promotion levels for teaching and replay. */
export function createSkipListTrace(initialValues: number[], operations: SkipListOperation[], seed = 208, maxLevel = 4): SkipListTrace {
  if (!Array.isArray(initialValues) || initialValues.length > MAX_LIST_ITEMS || initialValues.some((value) => !Number.isFinite(value))) throw new Error("Initial values must contain at most 12 finite numbers.");
  if (!Number.isInteger(maxLevel) || maxLevel < 2 || maxLevel > 6) throw new Error("Maximum level must be between 2 and 6.");
  if (!Number.isInteger(seed) || seed < 0 || seed > 0xffff_ffff) throw new Error("Seed must be an unsigned 32-bit integer.");
  if (!Array.isArray(operations) || operations.length === 0 || operations.length > MAX_LIST_OPERATIONS) throw new Error("Provide between 1 and 12 operations.");
  if (initialValues.some((value, index) => initialValues.indexOf(value) !== index)) throw new Error("Skip-list keys must be unique.");
  for (const operation of operations) {
    if (!operation || !["insert", "delete", "search"].includes(operation.type) || !Number.isFinite(operation.value)) throw new Error("Use insert, delete or search with a finite key.");
  }
  let nodes = initialValues.map((value) => ({ value, level: deterministicLevel(value, seed, maxLevel) }));
  const initialModel = buildSkipListModel(nodes, maxLevel);
  const events: SkipListEvent[] = [];
  let comparisons = 0;
  let writes = 0;
  const model = () => buildSkipListModel(nodes, maxLevel);
  const record = (type: SkipListEvent["type"], value: number | null, level: number | null, message: string) => events.push({ sequence: events.length, type, model: model(), value, level, message, comparisons, writes });

  for (const operation of operations) {
    const sorted = [...nodes].sort((a, b) => a.value - b.value);
    let candidate: SkipListNode | undefined;
    let reachedTarget = false;
    for (let level = Math.max(0, ...nodes.map((node) => node.level)); level >= 0 && !reachedTarget; level -= 1) {
      while (true) {
        const next = sorted.find((node) => node.level >= level && node.value > (candidate?.value ?? Number.NEGATIVE_INFINITY));
        if (!next) break;
        comparisons += 1;
        record("compare", next.value, level, "At level " + level + ", inspect key " + next.value + " while moving toward " + operation.value + ".");
        if (next.value < operation.value) candidate = next;
        else {
          if (next.value === operation.value) reachedTarget = true;
          break;
        }
      }
    }
    const found = nodes.find((node) => node.value === operation.value);
    if (operation.type === "search") {
      record(found ? "found" : "not-found", operation.value, found?.level ?? null, found ? "Key " + operation.value + " is present in the skip list." : "Key " + operation.value + " is absent.");
    } else if (operation.type === "insert") {
      if (found) { record("complete", operation.value, found.level, "Duplicate key; insertion was ignored because this set-based skip list stores unique keys."); continue; }
      if (nodes.length >= MAX_LIST_ITEMS) { record("complete", operation.value, null, "Capacity is 12 keys; insertion was not applied."); continue; }
      const level = deterministicLevel(operation.value, seed, maxLevel);
      nodes = [...nodes, { value: operation.value, level }];
      writes += level + 1;
      record("insert", operation.value, level, "Insert key " + operation.value + " with deterministic promotion to level " + level + ".");
    } else if (!found) {
      record("not-found", operation.value, null, "Key is absent; no forward links are changed.");
    } else {
      nodes = nodes.filter((node) => node.value !== operation.value);
      writes += found.level + 1;
      record("delete", operation.value, found.level, "Remove key " + operation.value + " from levels 0 through " + found.level + ".");
    }
  }
  const finalModel = model();
  for (let level = 0; level < maxLevel; level += 1) {
    const row = finalModel.levels[level];
    if (row.some((value, index) => index > 0 && row[index - 1] >= value)) throw new Error("Skip-list invariant violated: levels must be strictly sorted.");
    if (level > 0 && row.some((value) => !finalModel.levels[level - 1].includes(value))) throw new Error("Skip-list invariant violated: upper-level keys must exist below.");
  }
  record("complete", null, null, "Trace complete. Every level is sorted and each upper-level key exists at all lower levels.");
  return { initialModel, events, finalModel, comparisons, writes };
}
