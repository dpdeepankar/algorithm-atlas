export type MultiKeyField = "department" | "score" | "name";
export type MultiKeyOrder = { field: MultiKeyField; direction: "asc" | "desc" };
export type MultiKeyRecord = { id: string; name: string; department: string; score: number };
export type MultiKeySortModel = {
  kind: "multi-key-sort";
  records: MultiKeyRecord[];
  keyOrder: MultiKeyOrder[];
  activeIds: string[];
  sortedIds: string[];
  phase: "initial" | "merge" | "complete";
  currentRange: [number, number] | null;
};
export type MultiKeySortEvent = {
  sequence: number;
  type: "compare-records" | "write-record" | "complete";
  model: MultiKeySortModel;
  focus: { recordIds: string[] };
  message: string;
  comparisons: number;
  writes: number;
};
export type MultiKeySortTrace = {
  algorithm: "multi-key-sorting";
  initialModel: MultiKeySortModel;
  events: MultiKeySortEvent[];
  finalModel: MultiKeySortModel;
  comparisons: number;
  writes: number;
};

export const DEFAULT_MULTI_KEY_RECORDS: MultiKeyRecord[] = [
  { id: "R1", name: "Asha", department: "Engineering", score: 91 },
  { id: "R2", name: "Ben", department: "Finance", score: 82 },
  { id: "R3", name: "Chloe", department: "Engineering", score: 91 },
  { id: "R4", name: "Dev", department: "Engineering", score: 82 },
  { id: "R5", name: "Eli", department: "Finance", score: 82 },
  { id: "R6", name: "Farah", department: "Sales", score: 91 },
  { id: "R7", name: "Gabe", department: "Engineering", score: 91 },
  { id: "R8", name: "Hana", department: "Sales", score: 91 },
];

export const DEFAULT_MULTI_KEY_ORDER: MultiKeyOrder[] = [
  { field: "department", direction: "asc" },
  { field: "score", direction: "desc" },
];

function cloneModel(model: MultiKeySortModel): MultiKeySortModel {
  return {
    ...model,
    records: model.records.map((record) => ({ ...record })),
    keyOrder: model.keyOrder.map((key) => ({ ...key })),
    activeIds: [...model.activeIds],
    sortedIds: [...model.sortedIds],
    currentRange: model.currentRange ? [...model.currentRange] as [number, number] : null,
  };
}

function validate(records: MultiKeyRecord[], keyOrder: MultiKeyOrder[]): void {
  if (!Array.isArray(records) || records.length === 0 || records.length > 16) {
    throw new Error("Multi-key sorting requires between 1 and 16 records.");
  }
  const ids = new Set<string>();
  for (const record of records) {
    if (!record.id.trim() || ids.has(record.id)) throw new Error("Record IDs must be non-empty and unique.");
    if (!record.name.trim() || !record.department.trim() || !Number.isFinite(record.score)) {
      throw new Error("Every record needs a name, department and finite score.");
    }
    ids.add(record.id);
  }
  const fields = new Set<MultiKeyField>();
  if (!Array.isArray(keyOrder) || keyOrder.length === 0 || keyOrder.length > 3) {
    throw new Error("Choose between one and three sort keys.");
  }
  for (const key of keyOrder) {
    if (!["department", "score", "name"].includes(key.field) || !["asc", "desc"].includes(key.direction) || fields.has(key.field)) {
      throw new Error("Sort keys must use unique supported fields and valid directions.");
    }
    fields.add(key.field);
  }
}

function compareRecords(left: MultiKeyRecord, right: MultiKeyRecord, keys: MultiKeyOrder[]): number {
  for (const key of keys) {
    const leftValue = left[key.field];
    const rightValue = right[key.field];
    const comparison = typeof leftValue === "number" && typeof rightValue === "number"
      ? leftValue - rightValue
      : String(leftValue).localeCompare(String(rightValue));
    if (comparison !== 0) return key.direction === "asc" ? comparison : -comparison;
  }
  return 0;
}

/** Stable merge sort using a lexicographic comparator over multiple record fields. */
export function createMultiKeySortTrace(
  input: MultiKeyRecord[],
  keyOrder: MultiKeyOrder[] = DEFAULT_MULTI_KEY_ORDER,
): MultiKeySortTrace {
  validate(input, keyOrder);
  const records = input.map((record) => ({ ...record }));
  const model: MultiKeySortModel = {
    kind: "multi-key-sort",
    records,
    keyOrder: keyOrder.map((key) => ({ ...key })),
    activeIds: [],
    sortedIds: [],
    phase: "initial",
    currentRange: null,
  };
  const initialModel = cloneModel(model);
  const events: MultiKeySortEvent[] = [];
  let comparisons = 0;
  let writes = 0;

  const emit = (type: MultiKeySortEvent["type"], message: string, recordIds: string[] = []) => {
    events.push({
      sequence: events.length,
      type,
      model: cloneModel(model),
      focus: { recordIds: [...recordIds] },
      message,
      comparisons,
      writes,
    });
  };

  const mergeSort = (low: number, high: number): void => {
    if (low >= high) return;
    const middle = Math.floor((low + high) / 2);
    mergeSort(low, middle);
    mergeSort(middle + 1, high);
    const merged: MultiKeyRecord[] = [];
    let left = low;
    let right = middle + 1;
    model.phase = "merge";
    model.currentRange = [low, high];

    while (left <= middle && right <= high) {
      const leftRecord = model.records[left];
      const rightRecord = model.records[right];
      comparisons += 1;
      model.activeIds = [leftRecord.id, rightRecord.id];
      emit("compare-records", `Compare ${leftRecord.name} and ${rightRecord.name} by ${keyOrder.map((key) => key.field + " " + key.direction).join(", ")}.`, model.activeIds);
      // Taking the left record on equality preserves the original relative order.
      if (compareRecords(leftRecord, rightRecord, keyOrder) <= 0) merged.push(leftRecord), left += 1;
      else merged.push(rightRecord), right += 1;
    }
    while (left <= middle) merged.push(model.records[left++]);
    while (right <= high) merged.push(model.records[right++]);

    for (let offset = 0; offset < merged.length; offset += 1) {
      model.records[low + offset] = merged[offset];
      writes += 1;
      model.activeIds = [merged[offset].id];
      emit("write-record", `Write ${merged[offset].name} at position ${low + offset} in the merged range.`, model.activeIds);
    }
  };

  mergeSort(0, records.length - 1);
  model.phase = "complete";
  model.currentRange = null;
  model.activeIds = [];
  model.sortedIds = model.records.map((record) => record.id);
  emit("complete", "Stable multi-key merge sort is complete. Records with equal keys retain their original relative order.", model.sortedIds);
  return { algorithm: "multi-key-sorting", initialModel, events, finalModel: cloneModel(model), comparisons, writes };
}
