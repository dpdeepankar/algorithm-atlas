import type { HashTableVisualizationModel, VisualizationEvent, VisualizationTrace } from "./types";

export type HashStrategy = "chaining" | "linear-probing";
export type HashTableOperation =
  | { type: "set"; key: string; value: string }
  | { type: "get"; key: string }
  | { type: "delete"; key: string };

const MAX_OPERATIONS = 30;
const MAX_CAPACITY = 127;
const MAX_KEY_LENGTH = 40;
const MAX_VALUE_LENGTH = 80;
const LOAD_FACTOR_LIMIT = 0.7;

export function hashString(key: string, capacity: number): number {
  if (!Number.isInteger(capacity) || capacity < 2) throw new Error("Hash capacity must be an integer of at least 2.");
  let hash = 2166136261;
  for (let index = 0; index < key.length; index += 1) {
    hash ^= key.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0) % capacity;
}

function nextCapacity(current: number): number {
  let candidate = current * 2 + 1;
  while (candidate <= MAX_CAPACITY) {
    let prime = true;
    for (let divisor = 2; divisor * divisor <= candidate; divisor += 1) {
      if (candidate % divisor === 0) { prime = false; break; }
    }
    if (prime) return candidate;
    candidate += 2;
  }
  throw new Error("Hash table reached its maximum visualized capacity.");
}

function clone(model: HashTableVisualizationModel): HashTableVisualizationModel {
  return {
    ...model,
    buckets: model.buckets.map((bucket) => bucket.map((entry) => ({ ...entry }))),
    slots: model.slots.map((slot) => slot === null || slot === "deleted" ? slot : { ...slot }),
    activeIndices: [...model.activeIndices],
  };
}

export function createHashTableTrace(strategy: HashStrategy, operations: HashTableOperation[], initialCapacity = 7): VisualizationTrace<HashTableVisualizationModel> {
  if (strategy !== "chaining" && strategy !== "linear-probing") throw new Error("Hash strategy must be chaining or linear-probing.");
  if (!Number.isInteger(initialCapacity) || initialCapacity < 3 || initialCapacity > 31) throw new Error("Initial capacity must be an integer between 3 and 31.");
  if (!Array.isArray(operations) || operations.length === 0 || operations.length > MAX_OPERATIONS) throw new Error("Provide between 1 and 30 hash table operations.");
  for (const operation of operations) {
    if (!operation || !["set", "get", "delete"].includes(operation.type)) throw new Error("Unsupported hash table operation.");
    if (typeof operation.key !== "string" || operation.key.length === 0 || operation.key.length > MAX_KEY_LENGTH) throw new Error("Keys must contain between 1 and 40 characters.");
    if (operation.type === "set" && (typeof operation.value !== "string" || operation.value.length > MAX_VALUE_LENGTH)) throw new Error("Values must be strings of at most 80 characters.");
  }

  let capacity = initialCapacity;
  let buckets: HashTableVisualizationModel["buckets"] = Array.from({ length: capacity }, () => []);
  let slots: HashTableVisualizationModel["slots"] = Array.from({ length: capacity }, () => null);
  let size = 0;
  const model: HashTableVisualizationModel = { kind: "hash-table", strategy, capacity, buckets, slots, size, loadFactor: 0, activeIndices: [], lastResult: null };
  const initialModel = clone(model);
  const events: VisualizationEvent<HashTableVisualizationModel>[] = [];
  let comparisons = 0;
  let writes = 0;

  const sync = () => {
    model.capacity = capacity;
    model.buckets = buckets;
    model.slots = slots;
    model.size = size;
    model.loadFactor = size / capacity;
  };
  const record = (type: VisualizationEvent<HashTableVisualizationModel>["type"], indices: number[], message: string) => {
    sync();
    model.activeIndices = [...indices];
    events.push({ sequence: events.length, type, model: clone(model), focus: { indices: [...indices] }, message, comparisons, writes });
  };
  const find = (key: string): { index: number; found: boolean } => {
    const start = hashString(key, capacity);
    if (strategy === "chaining") {
      for (let offset = 0; offset < buckets[start].length; offset += 1) {
        comparisons += 1;
        record("compare-key", [start], "Compare key " + key + " with chain entry " + buckets[start][offset].key + ".");
        if (buckets[start][offset].key === key) return { index: offset, found: true };
      }
      return { index: buckets[start].length, found: false };
    }
    let firstDeleted = -1;
    for (let offset = 0; offset < capacity; offset += 1) {
      const index = (start + offset) % capacity;
      const slot = slots[index];
      if (slot === "deleted") {
        if (firstDeleted < 0) firstDeleted = index;
        record("probe-slot", [index], "Slot " + index + " is a tombstone; remember it but continue probing.");
        continue;
      }
      if (slot === null) return { index: firstDeleted >= 0 ? firstDeleted : index, found: false };
      comparisons += 1;
      record("probe-slot", [index], "Compare key " + key + " with slot " + index + " containing " + slot.key + ".");
      if (slot.key === key) return { index, found: true };
    }
    return { index: firstDeleted, found: false };
  };
  const place = (key: string, value: string, countWrite = true) => {
    const index = hashString(key, capacity);
    if (strategy === "chaining") {
      const existing = buckets[index].findIndex((entry) => entry.key === key);
      if (existing >= 0) buckets[index][existing] = { key, value };
      else buckets[index].push({ key, value });
      record("insert-entry", [index], "Store " + key + " in bucket " + index + (existing >= 0 ? ", replacing its value." : "; collisions stay in this chain."));
    } else {
      const found = find(key);
      if (found.index < 0) throw new Error("Hash table has no free slot.");
      slots[found.index] = { key, value };
      record("insert-entry", [found.index], "Store " + key + " in slot " + found.index + (found.found ? ", updating its value." : "."));
    }
    if (countWrite) writes += 1;
  };
  const rehash = () => {
    const entries = strategy === "chaining" ? buckets.flat() : slots.filter((slot): slot is { key: string; value: string } => slot !== null && slot !== "deleted");
    const oldCapacity = capacity;
    capacity = nextCapacity(capacity);
    buckets = Array.from({ length: capacity }, () => []);
    slots = Array.from({ length: capacity }, () => null);
    record("resize-table", [], "Load factor exceeded " + LOAD_FACTOR_LIMIT + ". Grow capacity from " + oldCapacity + " to " + capacity + " and reinsert every entry.");
    for (const entry of entries) place(entry.key, entry.value, false);
    writes += entries.length;
  };

  record("initialize-table", [], "Create a " + capacity + "-slot hash table using " + (strategy === "chaining" ? "separate chaining" : "linear probing") + ".");
  for (const operation of operations) {
    model.lastResult = null;
    if (operation.type === "set") {
      const found = find(operation.key);
      if (found.found) {
        if (strategy === "chaining") buckets[hashString(operation.key, capacity)][found.index].value = operation.value;
        else {
          const index = (hashString(operation.key, capacity) + Array.from({ length: capacity }, (_, offset) => offset).find((offset) => slots[(hashString(operation.key, capacity) + offset) % capacity] !== null && slots[(hashString(operation.key, capacity) + offset) % capacity] !== "deleted" && (slots[(hashString(operation.key, capacity) + offset) % capacity] as {key:string}).key === operation.key)!) % capacity;
          (slots[index] as { key: string; value: string }).value = operation.value;
        }
        writes += 1;
        record("update-entry", [hashString(operation.key, capacity)], "Key already exists. Update its value without increasing the size.");
      } else {
        if (size + 1 > capacity * LOAD_FACTOR_LIMIT) rehash();
        place(operation.key, operation.value);
        size += 1;
      }
      record("complete", [], "Set operation complete.");
    } else {
      const found = find(operation.key);
      if (found.found) {
        const index = hashString(operation.key, capacity);
        if (operation.type === "get") {
          const entry = strategy === "chaining" ? buckets[index][found.index] : slots[found.index];
          model.lastResult = entry && entry !== "deleted" ? entry.value : null;
          record("read-entry", [index], "Found " + operation.key + "; return value " + model.lastResult + ".");
        } else {
          if (strategy === "chaining") buckets[index].splice(found.index, 1);
          else slots[found.index] = "deleted";
          size -= 1;
          writes += 1;
          record("delete-entry", [index], "Delete " + operation.key + (strategy === "linear-probing" ? " and leave a tombstone so later probe chains remain searchable." : " from its chain."));
        }
      } else {
        model.lastResult = null;
        record(operation.type === "get" ? "miss-key" : "miss-key", [], operation.key + " is not present; table remains unchanged.");
      }
      record("complete", [], operation.type + " operation complete.");
    }
  }
  model.activeIndices = [];
  sync();
  return { algorithm: "hash-table-" + strategy, initialModel, events, finalModel: clone(model), comparisons, writes };
}

export const DEFAULT_HASH_OPERATIONS: HashTableOperation[] = [
  { type: "set", key: "cat", value: "mammal" },
  { type: "set", key: "tac", value: "anagram" },
  { type: "set", key: "act", value: "verb" },
  { type: "set", key: "dog", value: "mammal" },
  { type: "get", key: "tac" },
  { type: "delete", key: "cat" },
  { type: "get", key: "cat" },
];
