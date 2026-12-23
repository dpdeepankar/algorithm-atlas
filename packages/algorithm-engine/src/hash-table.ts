import type { HashTableVisualizationModel, VisualizationEvent, VisualizationTrace } from "./types";

export type HashStrategy = "chaining" | "linear-probing" | "double-hashing";
export type HashTableOperation = { type: "set"; key: string; value: string } | { type: "get"; key: string } | { type: "delete"; key: string };

const MAX_OPERATIONS = 40, MAX_CAPACITY = 127, MAX_KEY_LENGTH = 40, MAX_VALUE_LENGTH = 80;
const MAX_LOAD = 0.70, MIN_LOAD = 0.20, CLEANUP_TOMBSTONE_RATIO = 0.25;

export function hashString(key: string, capacity: number): number {
  if (!Number.isInteger(capacity) || capacity < 2) throw new Error("Hash capacity must be an integer of at least 2.");
  let hash = 2166136261;
  for (let index = 0; index < key.length; index += 1) { hash ^= key.charCodeAt(index); hash = Math.imul(hash, 16777619); }
  return (hash >>> 0) % capacity;
}
function isPrime(value: number): boolean {
  if (value < 2) return false;
  for (let divisor = 2; divisor * divisor <= value; divisor += 1) if (value % divisor === 0) return false;
  return true;
}
export function hashStringSecondary(key: string, capacity: number): number {
  if (!Number.isInteger(capacity) || capacity < 3 || !isPrime(capacity)) {
    throw new Error("Double hashing requires a prime capacity of at least 3.");
  }
  let hash = 5381;
  for (let index = 0; index < key.length; index += 1) hash = (Math.imul(hash, 33) ^ key.charCodeAt(index)) >>> 0;
  // For prime capacity, every step in [1, capacity - 1] is coprime to capacity.
  return 1 + (hash % (capacity - 1));
}
function probeStep(key: string, capacity: number, strategy: HashStrategy): number {
  return strategy === "double-hashing" ? hashStringSecondary(key, capacity) : 1;
}
function nextPrime(value: number): number {
  let candidate = Math.max(3, value);
  while (!isPrime(candidate)) candidate += 1;
  if (candidate > MAX_CAPACITY) throw new Error("Hash table reached its maximum visualized capacity.");
  return candidate;
}
function previousPrime(value: number, minimum: number): number {
  for (let candidate = value; candidate >= minimum; candidate -= 1) if (isPrime(candidate)) return candidate;
  return minimum;
}
function clone(model: HashTableVisualizationModel): HashTableVisualizationModel {
  return { ...model, buckets: model.buckets.map(bucket => bucket.map(entry => ({ ...entry }))), slots: model.slots.map(slot => slot === null || slot === "deleted" ? slot : ({ ...slot })), activeIndices: [...model.activeIndices] };
}

export function createHashTableTrace(strategy: HashStrategy, operations: HashTableOperation[], initialCapacity = 7): VisualizationTrace<HashTableVisualizationModel> {
  if (strategy !== "chaining" && strategy !== "linear-probing" && strategy !== "double-hashing") throw new Error("Hash strategy must be chaining, linear-probing or double-hashing.");
  if (!Number.isInteger(initialCapacity) || initialCapacity < 3 || initialCapacity > 31 || !isPrime(initialCapacity)) throw new Error("Initial capacity must be a prime integer between 3 and 31.");
  if (!Array.isArray(operations) || operations.length === 0 || operations.length > MAX_OPERATIONS) throw new Error("Provide between 1 and 40 hash table operations.");
  for (const operation of operations) {
    if (!operation || !["set", "get", "delete"].includes(operation.type)) throw new Error("Unsupported hash table operation.");
    if (typeof operation.key !== "string" || operation.key.length === 0 || operation.key.length > MAX_KEY_LENGTH) throw new Error("Keys must contain between 1 and 40 characters.");
    if (operation.type === "set" && (typeof operation.value !== "string" || operation.value.length > MAX_VALUE_LENGTH)) throw new Error("Values must be strings of at most 80 characters.");
  }

  const minimumCapacity = initialCapacity;
  let capacity = initialCapacity, size = 0, tombstones = 0;
  let buckets: HashTableVisualizationModel["buckets"] = Array.from({ length: capacity }, () => []);
  let slots: HashTableVisualizationModel["slots"] = Array.from({ length: capacity }, () => null);
  const model: HashTableVisualizationModel = { kind: "hash-table", strategy, capacity, buckets, slots, size, tombstones, loadFactor: 0, usedLoadFactor: 0, activeIndices: [], lastResult: null };
  const initialModel = clone(model);
  const events: VisualizationEvent<HashTableVisualizationModel>[] = [];
  let comparisons = 0, writes = 0;
  const sync = () => { model.capacity = capacity; model.buckets = buckets; model.slots = slots; model.size = size; model.tombstones = tombstones; model.loadFactor = size / capacity; model.usedLoadFactor = (size + tombstones) / capacity; };
  const record = (type: VisualizationEvent<HashTableVisualizationModel>["type"], indices: number[], message: string) => {
    sync(); model.activeIndices = [...indices];
    events.push({ sequence: events.length, type, model: clone(model), focus: { indices: [...indices] }, message, comparisons, writes });
  };
  const locate = (key: string): { index: number; found: boolean } => {
    const home = hashString(key, capacity);
    const step = probeStep(key, capacity, strategy);
    record("hash-index", [home], strategy === "chaining"
      ? "Hash " + key + " maps to home bucket " + home + "."
      : strategy === "double-hashing"
        ? "Hash " + key + " maps to home slot " + home + " with secondary step " + step + "."
        : "Hash " + key + " maps to home slot " + home + "; linear probing uses step 1.");
    if (strategy === "chaining") {
      for (let offset = 0; offset < buckets[home].length; offset += 1) {
        comparisons += 1; record("compare-key", [home], "Compare " + key + " with chain entry " + buckets[home][offset].key + ".");
        if (buckets[home][offset].key === key) return { index: offset, found: true };
      }
      return { index: buckets[home].length, found: false };
    }
    let firstDeleted = -1;
    for (let offset = 0; offset < capacity; offset += 1) {
      const index = (home + offset * step) % capacity, slot = slots[index];
      if (slot === "deleted") {
        if (firstDeleted < 0) firstDeleted = index;
        record("probe-slot", [index], "Slot " + index + " is DELETED. Remember it, but continue probing for an existing key.");
      } else if (slot === null) return { index: firstDeleted >= 0 ? firstDeleted : index, found: false };
      else {
        comparisons += 1; record("probe-slot", [index], "Compare " + key + " with key " + slot.key + " at slot " + index + ".");
        if (slot.key === key) return { index, found: true };
      }
    }
    return { index: firstDeleted, found: false };
  };
  const liveEntries = () => strategy === "chaining" ? buckets.flat().map(entry => ({ ...entry })) : slots.filter((slot): slot is { key: string; value: string } => slot !== null && slot !== "deleted").map(entry => ({ ...entry }));
  const rebuild = (newCapacity: number, eventType: "resize-table" | "cleanup-tombstones" | "shrink-table") => {
    const live = liveEntries(), oldCapacity = capacity;
    const description = eventType === "cleanup-tombstones" ? "Begin same-capacity rebuild to remove tombstones."
      : eventType === "shrink-table" ? "Begin shrink from capacity " + oldCapacity + " to " + newCapacity + "."
      : "Begin geometric growth from capacity " + oldCapacity + " to " + newCapacity + ".";
    record(eventType, [], description);
    capacity = newCapacity; buckets = Array.from({ length: capacity }, () => []); slots = Array.from({ length: capacity }, () => null); tombstones = 0;
    for (const entry of live) {
      const home = hashString(entry.key, capacity);
      if (strategy === "chaining") buckets[home].push(entry);
      else { const step = probeStep(entry.key, capacity, strategy); let offset = 0, target = home; while (slots[target] !== null) { offset += 1; target = (home + offset * step) % capacity; } slots[target] = entry; }
    }
    writes += live.length;
    record(eventType, [], "Rehash complete at capacity " + capacity + ". " + live.length + " live entries preserved; tombstones reset to zero.");
  };
  const grow = () => rebuild(nextPrime(capacity * 2 + 1), "resize-table");
  const maintainBeforeInsert = () => {
    const projectedLive = (size + 1) / capacity, projectedUsed = (size + tombstones + 1) / capacity;
    if (projectedLive > MAX_LOAD) { grow(); return; }
    if (strategy !== "chaining" && projectedUsed > MAX_LOAD) rebuild(capacity, "cleanup-tombstones");
  };
  const maintainAfterDelete = () => {
    if (capacity > minimumCapacity && size / capacity < MIN_LOAD) rebuild(previousPrime(Math.max(minimumCapacity, Math.floor(capacity / 2)), minimumCapacity), "shrink-table");
    else if (strategy !== "chaining" && tombstones > 0 && tombstones / capacity >= CLEANUP_TOMBSTONE_RATIO) rebuild(capacity, "cleanup-tombstones");
  };
  const insertNew = (key: string, value: string) => {
    const found = locate(key);
    if (found.found) throw new Error("Internal invariant: duplicate key reached insertNew.");
    if (strategy === "chaining") {
      const index = hashString(key, capacity); buckets[index].push({ key, value });
      size += 1; writes += 1;
      record("insert-entry", [index], "Insert " + key + " into bucket " + index + ".");
    } else {
      if (found.index < 0) throw new Error("No available slot after capacity maintenance.");
      if (slots[found.index] === "deleted") tombstones -= 1;
      slots[found.index] = { key, value };
      size += 1; writes += 1;
      record("insert-entry", [found.index], "Insert " + key + " into slot " + found.index + ".");
    }
  };

  record("initialize-table", [], "Create a " + capacity + "-slot table using " + (strategy === "chaining" ? "separate chaining" : strategy === "double-hashing" ? "double hashing" : "linear probing") + ".");
  for (const operation of operations) {
    model.lastResult = null;
    const found = locate(operation.key);
    if (operation.type === "set") {
      if (found.found) {
        const index = strategy === "chaining" ? hashString(operation.key, capacity) : found.index;
        if (strategy === "chaining") buckets[index][found.index].value = operation.value;
        else (slots[index] as { key: string; value: string }).value = operation.value;
        writes += 1; record("update-entry", [index], "Key already exists. Update its value without changing live size.");
      } else { maintainBeforeInsert(); insertNew(operation.key, operation.value); }
    } else if (found.found) {
      const index = strategy === "chaining" ? hashString(operation.key, capacity) : found.index;
      if (operation.type === "get") {
        const entry = strategy === "chaining" ? buckets[index][found.index] : slots[found.index];
        model.lastResult = entry && entry !== "deleted" ? entry.value : null;
        record("read-entry", [index], "Found " + operation.key + " and returned its value.");
      } else {
        if (strategy === "chaining") buckets[index].splice(found.index, 1);
        else { slots[found.index] = "deleted"; tombstones += 1; }
        size -= 1; writes += 1;
        record("delete-entry", [index], strategy !== "chaining" ? "Delete " + operation.key + " with a tombstone so later probe paths remain searchable." : "Delete " + operation.key + " from its chain.");
        maintainAfterDelete();
      }
    } else record("miss-key", [], operation.type === "get" ? operation.key + " was not found." : "Cannot delete " + operation.key + ": key is absent.");
    record("complete", [], operation.type + " operation complete.");
  }
  model.activeIndices = []; sync();
  return { algorithm: "hash-table-" + strategy, initialModel, events, finalModel: clone(model), comparisons, writes };
}

export const DEFAULT_HASH_OPERATIONS: HashTableOperation[] = [
  { type: "set", key: "cat", value: "mammal" }, { type: "set", key: "tac", value: "anagram" },
  { type: "set", key: "act", value: "verb" }, { type: "set", key: "tac", value: "updated" },
  { type: "set", key: "dog", value: "mammal" }, { type: "get", key: "tac" },
  { type: "delete", key: "cat" }, { type: "get", key: "cat" },
];
