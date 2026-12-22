import type { LinkedListVisualizationModel, VisualizationEvent, VisualizationTrace } from "./types";

export type LinkedListOperation =
  | { type: "append"; value: number }
  | { type: "prepend"; value: number }
  | { type: "insert-after"; after: number; value: number }
  | { type: "delete"; value: number }
  | { type: "reverse" }
  | { type: "search"; value: number };

export type LinkedListNode = { id: string; value: number; nextId: string | null };
export type LinkedListModel = { kind: "linked-list"; headId: string | null; tailId: string | null; size: number; nodes: LinkedListNode[] };
export type LinkedListTrace = VisualizationTrace<LinkedListModel> & { algorithm: "singly-linked-list-operations" };

const MAX_OPERATIONS = 12;
const MAX_NODES = 12;

function clone(model: LinkedListModel): LinkedListModel {
  return { ...model, nodes: model.nodes.map((node) => ({ ...node })) };
}

/** Creates a deterministic pointer-level trace for a bounded sequence of singly-linked-list operations. */
export function createLinkedListTrace(operations: LinkedListOperation[]): LinkedListTrace {
  if (!Array.isArray(operations) || operations.length === 0) throw new Error("Provide at least one linked-list operation.");
  if (operations.length > MAX_OPERATIONS) throw new Error("A trace can contain at most 12 operations.");
  for (const operation of operations) {
    if (!operation || !["append", "prepend", "insert-after", "delete", "reverse", "search"].includes(operation.type)) throw new Error("Unknown linked-list operation.");
    if ("value" in operation && !Number.isFinite(operation.value)) throw new Error("Node values must be finite numbers.");
    if (operation.type === "insert-after" && !Number.isFinite(operation.after)) throw new Error("The anchor value must be finite.");
  }

  const initialModel: LinkedListModel = { kind: "linked-list", headId: null, tailId: null, size: 0, nodes: [] };
  const model = clone(initialModel);
  const events: VisualizationEvent<LinkedListModel>[] = [];
  let comparisons = 0;
  let writes = 0;
  let nextId = 0;

  const record = (type: VisualizationEvent<LinkedListModel>["type"], nodeIds: string[], message: string) => {
    events.push({ sequence: events.length, type, model: clone(model), focus: { nodeIds }, message, comparisons, writes });
  };
  const node = (id: string | null) => id === null ? undefined : model.nodes.find((item) => item.id === id);
  const makeNode = (value: number): LinkedListNode => ({ id: "node-" + nextId++, value, nextId: null });

  for (const operation of operations) {
    if ((operation.type === "append" || operation.type === "prepend" || operation.type === "insert-after") && model.size >= MAX_NODES) {
      record("complete", [], "Capacity limit reached; insertion was not applied.");
      continue;
    }
    if (operation.type === "append" || operation.type === "prepend") {
      const inserted = makeNode(operation.value);
      if (operation.type === "append") {
        if (model.tailId === null) model.headId = inserted.id;
        else {
          const tail = node(model.tailId);
          if (!tail) throw new Error("List invariant violated: tail is missing.");
          tail.nextId = inserted.id;
        }
        model.tailId = inserted.id;
      } else {
        inserted.nextId = model.headId;
        model.headId = inserted.id;
        if (model.tailId === null) model.tailId = inserted.id;
      }
      model.nodes.push(inserted);
      model.size += 1;
      writes += 1;
      record("insert-node", [inserted.id], operation.type === "append" ? "Append " + inserted.value + " and update the old tail's next reference." : "Prepend " + inserted.value + " and point it at the former head.");
      continue;
    }
    if (operation.type === "insert-after") {
      let current = node(model.headId);
      while (current) {
        comparisons += 1;
        record("compare-node", [current.id], "Compare anchor " + operation.after + " with node " + current.value + ".");
        if (current.value === operation.after) break;
        current = node(current.nextId);
      }
      if (!current) {
        record("complete", [], "Anchor " + operation.after + " was not found; no insertion occurred.");
        continue;
      }
      const inserted = makeNode(operation.value);
      inserted.nextId = current.nextId;
      current.nextId = inserted.id;
      if (model.tailId === current.id) model.tailId = inserted.id;
      model.nodes.push(inserted);
      model.size += 1;
      writes += 1;
      record("insert-node", [current.id, inserted.id], "Insert " + inserted.value + " after " + current.value + " by changing two links.");
      continue;
    }
    if (operation.type === "delete") {
      let previous: LinkedListNode | undefined;
      let current = node(model.headId);
      while (current) {
        comparisons += 1;
        record("compare-node", [current.id], "Compare target " + operation.value + " with node " + current.value + ".");
        if (current.value === operation.value) break;
        previous = current;
        current = node(current.nextId);
      }
      if (!current) {
        record("complete", [], "Value " + operation.value + " was not found; the list is unchanged.");
        continue;
      }
      if (previous) previous.nextId = current.nextId;
      else model.headId = current.nextId;
      if (model.tailId === current.id) model.tailId = previous?.id ?? null;
      model.nodes = model.nodes.filter((item) => item.id !== current?.id);
      model.size -= 1;
      writes += 1;
      record("delete-node", [current.id, ...(previous ? [previous.id] : [])], "Unlink the first node containing " + operation.value + " and repair head/tail references.");
      continue;
    }
    if (operation.type === "search") {
      let current = node(model.headId);
      let found = false;
      while (current) {
        comparisons += 1;
        record("compare-node", [current.id], "Compare search target " + operation.value + " with node " + current.value + ".");
        if (current.value === operation.value) { found = true; break; }
        current = node(current.nextId);
      }
      record(found ? "found" : "not-found", current ? [current.id] : [], found ? "Found " + operation.value + " in the list." : "Value " + operation.value + " is not present.");
      continue;
    }
    if (operation.type === "reverse") {
      let previous: string | null = null;
      let currentId = model.headId;
      const oldHead = model.headId;
      while (currentId !== null) {
        const current = node(currentId);
        if (!current) throw new Error("List invariant violated: next reference is missing.");
        const next = current.nextId;
        current.nextId = previous;
        previous = current.id;
        currentId = next;
        writes += 1;
        record("write", [current.id], "Reverse the next reference of node " + current.value + ".");
      }
      model.headId = previous;
      model.tailId = oldHead;
      record("complete", [], "Reverse complete: head and tail are exchanged.");
    }
  }

  // Validate that the reachable chain contains every stored node exactly once and ends at tail.
  const reachable = new Set<string>();
  let cursor = model.headId;
  let last: string | null = null;
  while (cursor !== null) {
    if (reachable.has(cursor)) throw new Error("List invariant violated: cycle detected.");
    reachable.add(cursor);
    const current = node(cursor);
    if (!current) throw new Error("List invariant violated: dangling next reference.");
    last = current.id;
    cursor = current.nextId;
  }
  if (reachable.size !== model.size || model.nodes.length !== model.size || last !== model.tailId) throw new Error("List invariant violated: size or tail mismatch.");
  record("complete", [], "All operations complete. The linked-list invariants hold.");
  return { algorithm: "singly-linked-list-operations", initialModel, events, finalModel: clone(model), comparisons, writes };
}
