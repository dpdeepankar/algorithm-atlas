export type StackMode = "array-stack" | "linked-stack" | "two-stacks-one-array";
export type StackOperation =
  | { type: "push" | "push-left" | "push-right"; value: number }
  | { type: "pop" | "pop-left" | "pop-right" | "peek" | "peek-left" | "peek-right" };
export type StackModel = { mode: StackMode; capacity: number; items: number[]; left: number[]; right: number[]; slots: Array<number | null>; size: number };
export type StackEvent = { sequence: number; type: "push" | "pop" | "peek" | "overflow" | "underflow" | "complete"; model: StackModel; value: number | null; message: string };
export type StackTrace = { initialModel: StackModel; events: StackEvent[]; finalModel: StackModel; pushes: number; pops: number };

function cloneStack(model: StackModel): StackModel {
  return { ...model, items: [...model.items], left: [...model.left], right: [...model.right], slots: [...model.slots] };
}
function stackSlots(model: StackModel): void {
  model.slots = Array.from({ length: model.capacity }, (_, index) => {
    if (model.mode === "two-stacks-one-array") {
      if (index < model.left.length) return model.left[index];
      const rightStart = model.capacity - model.right.length;
      return index >= rightStart ? model.right[index - rightStart] : null;
    }
    return model.mode === "array-stack" ? (index < model.items.length ? model.items[index] : null) : null;
  });
  model.size = model.mode === "two-stacks-one-array" ? model.left.length + model.right.length : model.items.length;
}

/** Deterministic bounded stack trace for array, linked and two-stacks-in-one-array representations. */
export function createStackTrace(mode: StackMode, capacity: number, operations: StackOperation[]): StackTrace {
  if (!["array-stack", "linked-stack", "two-stacks-one-array"].includes(mode)) throw new Error("Unknown stack representation.");
  if (!Number.isInteger(capacity) || capacity < 1 || capacity > 12) throw new Error("Capacity must be an integer between 1 and 12.");
  if (!Array.isArray(operations) || operations.length === 0 || operations.length > 12) throw new Error("Provide between 1 and 12 stack operations.");
  for (const operation of operations) {
    const allowed = mode === "two-stacks-one-array" ? ["push-left", "push-right", "pop-left", "pop-right", "peek-left", "peek-right"] : ["push", "pop", "peek"];
    if (!operation || !allowed.includes(operation.type)) throw new Error("Operation does not belong to the selected stack representation.");
    if ("value" in operation && !Number.isFinite(operation.value)) throw new Error("Stack values must be finite numbers.");
  }
  const model: StackModel = { mode, capacity, items: [], left: [], right: [], slots: Array.from({ length: capacity }, () => null), size: 0 };
  const initialModel = cloneStack(model);
  const events: StackEvent[] = [];
  let pushes = 0;
  let pops = 0;
  const record = (type: StackEvent["type"], value: number | null, message: string) => {
    stackSlots(model);
    events.push({ sequence: events.length, type, model: cloneStack(model), value, message });
  };

  for (const operation of operations) {
    if (mode === "two-stacks-one-array") {
      if (operation.type === "push" || operation.type === "pop" || operation.type === "peek") {
        record("complete", null, "Choose left-stack or right-stack operations when using two stacks in one array.");
        continue;
      }
      const side = operation.type.endsWith("left") ? "left" : "right";
      const stack = side === "left" ? model.left : model.right;
      if (operation.type === "push-left" || operation.type === "push-right") {
        if (model.left.length + model.right.length >= capacity) record("overflow", null, "Shared array is full: leftTop + 1 equals rightTop. Neither stack can grow.");
        else {
          stack.push(operation.value);
          pushes += 1;
          record("push", operation.value, "Push " + operation.value + " onto the " + side + " stack. The two tops move toward each other.");
        }
      } else if (operation.type.startsWith("pop")) {
        if (stack.length === 0) record("underflow", null, "The " + side + " stack is empty; underflow is reported without changing the other stack.");
        else {
          const value = stack.pop()!;
          pops += 1;
          record("pop", value, "Pop " + value + " from the " + side + " stack and release its shared-array slot.");
        }
      } else {
        const value = stack.at(-1) ?? null;
        record(value === null ? "underflow" : "peek", value, value === null ? "The " + side + " stack is empty." : "Peek reads " + value + " without removing it.");
      }
      continue;
    }
    if (operation.type === "push-left" || operation.type === "push-right" || operation.type === "pop-left" || operation.type === "pop-right" || operation.type === "peek-left" || operation.type === "peek-right") {
      record("complete", null, "Use push, pop or peek for a single stack representation.");
      continue;
    }
    if (operation.type === "push") {
      const limit = mode === "array-stack" ? capacity : 12;
      if (model.items.length >= limit) record("overflow", null, "Stack capacity is exhausted; the push was rejected.");
      else {
        model.items.push(operation.value);
        pushes += 1;
        record("push", operation.value, "Push " + operation.value + " onto the top. The previous top remains immediately below it.");
      }
    } else if (operation.type === "pop") {
      if (model.items.length === 0) record("underflow", null, "Cannot pop an empty stack. State is unchanged.");
      else {
        const value = model.items.pop()!;
        pops += 1;
        record("pop", value, "Pop returns and removes the current top value " + value + ".");
      }
    } else {
      const value = model.items.at(-1) ?? null;
      record(value === null ? "underflow" : "peek", value, value === null ? "Cannot peek at an empty stack." : "Peek reads top value " + value + " without mutation.");
    }
  }
  stackSlots(model);
  if (model.size !== (mode === "two-stacks-one-array" ? model.left.length + model.right.length : model.items.length) || model.size > (mode === "linked-stack" ? 12 : capacity)) throw new Error("Stack invariant violated.");
  record("complete", null, "Trace complete. LIFO order, size and capacity invariants hold.");
  return { initialModel, events, finalModel: cloneStack(model), pushes, pops };
}

export type QueueMode = "linear-array-queue" | "circular-array-queue" | "circular-linked-queue" | "deque" | "priority-queue" | "multiple-queues";
export type QueueItem = { id: string; value: number; priority: number; queueId: number };
export type QueueNode = { id: string; value: number; nextId: string | null };
export type QueueModel = {
  mode: QueueMode; capacity: number; items: QueueItem[]; slots: Array<QueueItem | null>;
  frontIndex: number; rearIndex: number; size: number; queues: QueueItem[][];
  nodes: QueueNode[]; headId: string | null; tailId: string | null;
};
export type QueueOperation =
  | { type: "enqueue"; value: number; priority?: number; queueId?: number }
  | { type: "dequeue"; queueId?: number }
  | { type: "push-front" | "push-back"; value: number }
  | { type: "pop-front" | "pop-back" }
  | { type: "peek"; queueId?: number };
export type QueueEvent = { sequence: number; type: "enqueue" | "dequeue" | "overflow" | "underflow" | "peek" | "complete"; model: QueueModel; value: number | null; queueId: number | null; message: string };
export type QueueTrace = { initialModel: QueueModel; events: QueueEvent[]; finalModel: QueueModel; enqueues: number; dequeues: number };

function cloneQueueItem(item: QueueItem): QueueItem { return { ...item }; }
function cloneQueue(model: QueueModel): QueueModel {
  return { ...model, items: model.items.map(cloneQueueItem), slots: model.slots.map((item) => item ? cloneQueueItem(item) : null), queues: model.queues.map((queue) => queue.map(cloneQueueItem)), nodes: model.nodes.map((node) => ({ ...node })) };
}
function rebuildCircularNodes(model: QueueModel): void {
  model.nodes = model.items.map((item, index) => ({ id: item.id, value: item.value, nextId: index === model.items.length - 1 ? (model.items[0]?.id ?? null) : model.items[index + 1].id }));
  model.headId = model.items[0]?.id ?? null;
  model.tailId = model.items.at(-1)?.id ?? null;
}
function queueSize(model: QueueModel): number {
  return model.queues.reduce((sum, queue) => sum + queue.length, 0);
}
function validateQueueModel(model: QueueModel): void {
  if (model.mode === "multiple-queues") {
    if (queueSize(model) !== model.size || model.size > model.capacity) throw new Error("Multiple-queue capacity invariant violated.");
    return;
  }
  if (model.size !== model.items.length || model.size > model.capacity) throw new Error("Queue size invariant violated.");
  if (model.mode === "circular-linked-queue" && model.size > 0) {
    const tail = model.nodes.find((node) => node.id === model.tailId);
    if (!tail || tail.nextId !== model.headId || model.nodes.length !== model.size) throw new Error("Circular linked-queue invariant violated.");
  }
  if (model.mode === "priority-queue" && model.items.some((item, index) => index > 0 && model.items[index - 1].priority < item.priority)) throw new Error("Priority ordering invariant violated.");
  if (model.mode === "circular-array-queue" && model.slots.filter(Boolean).length !== model.size) throw new Error("Circular buffer occupancy invariant violated.");
}
function refreshQueueModel(model: QueueModel): void {
  if (model.mode === "multiple-queues") {
    model.size = queueSize(model);
  } else if (model.mode === "linear-array-queue") {
    model.items = model.frontIndex < 0 ? [] : model.slots.slice(model.frontIndex, model.rearIndex + 1).filter((item): item is QueueItem => item !== null);
    model.size = model.items.length;
  } else if (model.mode === "circular-array-queue") {
    model.size = model.slots.filter((item) => item !== null).length;
    model.items = Array.from({ length: model.size }, (_, offset) => model.slots[(model.frontIndex + offset) % model.capacity]!).filter((item): item is QueueItem => item !== null);
  } else {
    model.size = model.items.length;
    if (model.mode === "circular-linked-queue") rebuildCircularNodes(model);
  }
  validateQueueModel(model);
}

/** Deterministic bounded queue/deque/priority-queue trace for common stack and queue representations. */
export function createQueueTrace(mode: QueueMode, capacity: number, initialValues: number[], operations: QueueOperation[]): QueueTrace {
  if (!["linear-array-queue", "circular-array-queue", "circular-linked-queue", "deque", "priority-queue", "multiple-queues"].includes(mode)) throw new Error("Unknown queue representation.");
  if (!Number.isInteger(capacity) || capacity < 1 || capacity > 12) throw new Error("Capacity must be an integer between 1 and 12.");
  if (!Array.isArray(initialValues) || initialValues.length > capacity || initialValues.some((value) => !Number.isFinite(value))) throw new Error("Initial queue values must be finite and fit within capacity.");
  if (!Array.isArray(operations) || operations.length === 0 || operations.length > 12) throw new Error("Provide between 1 and 12 queue operations.");
  for (const operation of operations) {
    const allowed = mode === "deque" ? ["push-front", "push-back", "pop-front", "pop-back", "peek"] : ["enqueue", "dequeue", "peek"];
    if (!operation || !allowed.includes(operation.type)) throw new Error("Operation does not belong to the selected queue representation.");
    if ("value" in operation && !Number.isFinite(operation.value)) throw new Error("Queue values must be finite numbers.");
    if (operation.type === "enqueue" && operation.priority !== undefined && !Number.isFinite(operation.priority)) throw new Error("Priority must be a finite number.");
    if (operation.type === "enqueue" && operation.queueId !== undefined && ![0, 1].includes(operation.queueId)) throw new Error("Queue identifier must be 0 or 1.");
  }
  let nextId = 0;
  const item = (value: number, priority = 0, queueId = 0): QueueItem => ({ id: "queue-item-" + nextId++, value, priority, queueId });
  const model: QueueModel = {
    mode, capacity, items: [], slots: Array.from({ length: capacity }, () => null), frontIndex: -1, rearIndex: -1,
    size: 0, queues: [[], []], nodes: [], headId: null, tailId: null,
  };
  if (mode === "multiple-queues") {
    initialValues.forEach((value, index) => model.queues[index % 2].push(item(value, 0, index % 2)));
  } else if (mode === "linear-array-queue" || mode === "circular-array-queue") {
    initialValues.forEach((value) => {
      const entry = item(value);
      if (mode === "linear-array-queue") {
        model.slots[++model.rearIndex] = entry;
        if (model.frontIndex < 0) model.frontIndex = 0;
      } else {
        const index = model.size === 0 ? 0 : (model.frontIndex + model.size) % capacity;
        model.slots[index] = entry;
        if (model.size === 0) model.frontIndex = index;
        model.size += 1;
        model.rearIndex = index;
      }
    });
    if (mode === "linear-array-queue") model.size = initialValues.length;
    refreshQueueModel(model);
  } else {
    model.items = initialValues.map((value) => item(value));
    if (mode === "priority-queue") model.items.sort((a, b) => b.priority - a.priority);
    refreshQueueModel(model);
  }
  refreshQueueModel(model);
  const initialModel = cloneQueue(model);
  const events: QueueEvent[] = [];
  let enqueues = 0;
  let dequeues = 0;
  const record = (type: QueueEvent["type"], value: number | null, queueId: number | null, message: string) => {
    refreshQueueModel(model);
    events.push({ sequence: events.length, type, model: cloneQueue(model), value, queueId, message });
  };

  for (const operation of operations) {
    if (mode === "multiple-queues") {
      if (operation.type !== "enqueue" && operation.type !== "dequeue" && operation.type !== "peek") {
        record("complete", null, null, "Multiple queues use enqueue/dequeue with an explicit queue identifier.");
        continue;
      }
      const queueId = operation.queueId ?? 0;
      const queue = model.queues[queueId];
      if (operation.type === "enqueue") {
        if (model.size >= capacity) record("overflow", null, queueId, "The shared storage pool is full; neither queue can enqueue.");
        else { queue.push(item(operation.value, operation.priority ?? 0, queueId)); enqueues += 1; record("enqueue", operation.value, queueId, "Enqueue " + operation.value + " into queue " + queueId + " using the shared free-slot pool."); }
      } else if (operation.type === "dequeue") {
        if (queue.length === 0) record("underflow", null, queueId, "Queue " + queueId + " is empty; the other queue is unchanged.");
        else { const removed = queue.shift()!; dequeues += 1; record("dequeue", removed.value, queueId, "Dequeue " + removed.value + " from queue " + queueId + " and release its shared slot."); }
      } else {
        const front = queue[0];
        record(front ? "peek" : "underflow", front?.value ?? null, queueId, front ? "Queue " + queueId + " front is " + front.value + "." : "Queue " + queueId + " is empty.");
      }
      continue;
    }

    const isEnqueue = operation.type === "enqueue" || operation.type === "push-front" || operation.type === "push-back";
    const isDequeue = operation.type === "dequeue" || operation.type === "pop-front" || operation.type === "pop-back";
    if (isEnqueue) {
      if (model.size >= capacity) { record("overflow", null, null, "Queue capacity is full; insertion was rejected."); continue; }
      const entry = item(operation.value, operation.type === "enqueue" ? (operation.priority ?? 0) : 0);
      if (mode === "linear-array-queue") {
        if (model.rearIndex >= capacity - 1) { record("overflow", null, null, "Linear queue reached the final array slot. Freed slots before front cannot be reused without shifting or compaction."); continue; }
        if (model.frontIndex < 0) model.frontIndex = 0;
        model.slots[++model.rearIndex] = entry;
      } else if (mode === "circular-array-queue") {
        const index = model.size === 0 ? 0 : (model.frontIndex + model.size) % capacity;
        model.slots[index] = entry;
        if (model.size === 0) model.frontIndex = index;
        model.rearIndex = index;
        model.size += 1;
      } else if (mode === "circular-linked-queue") {
        model.items.push(entry);
      } else if (mode === "deque") {
        if (operation.type === "push-front") model.items.unshift(entry);
        else model.items.push(entry);
      } else if (mode === "priority-queue") {
        const position = model.items.findIndex((current) => current.priority < entry.priority);
        if (position < 0) model.items.push(entry);
        else model.items.splice(position, 0, entry);
      }
      enqueues += 1;
      record("enqueue", entry.value, null, mode === "deque" ? (operation.type === "push-front" ? "Insert " + entry.value + " at the front of the deque." : "Insert " + entry.value + " at the back of the deque.") : mode === "priority-queue" ? "Insert " + entry.value + " by descending priority; equal priorities retain FIFO order." : "Enqueue " + entry.value + " at the rear.");
      continue;
    }
    if (isDequeue) {
      if (model.size === 0) { record("underflow", null, null, "The structure is empty; removal was rejected."); continue; }
      let removed: QueueItem | undefined;
      if (mode === "linear-array-queue") {
        removed = model.slots[model.frontIndex] ?? undefined;
        model.slots[model.frontIndex] = null;
        model.frontIndex += 1;
        if (model.frontIndex > model.rearIndex) model.frontIndex = model.rearIndex = -1;
      } else if (mode === "circular-array-queue") {
        removed = model.slots[model.frontIndex] ?? undefined;
        model.slots[model.frontIndex] = null;
        model.frontIndex = (model.frontIndex + 1) % capacity;
        if (model.size === 1) model.frontIndex = model.rearIndex = -1;
        model.size -= 1;
      } else if (mode === "circular-linked-queue" || mode === "priority-queue" || mode === "deque") {
        removed = operation.type === "pop-back" ? model.items.pop() : model.items.shift();
      }
      if (removed) { dequeues += 1; record("dequeue", removed.value, null, mode === "priority-queue" ? "Remove the highest-priority item " + removed.value + "." : mode === "deque" && operation.type === "pop-back" ? "Remove the rear item " + removed.value + "." : "Remove the front item " + removed.value + "."); }
      else record("underflow", null, null, "No removable item exists.");
      continue;
    }
    if (operation.type === "peek") {
      const front = model.items[0];
      record(front ? "peek" : "underflow", front?.value ?? null, null, front ? "Front item is " + front.value + "; no mutation occurred." : "Cannot inspect the front of an empty structure.");
    }
  }
  refreshQueueModel(model);
  validateQueueModel(model);
  record("complete", null, null, "Trace complete. FIFO/LIFO-end semantics, capacity and representation invariants hold.");
  return { initialModel, events, finalModel: cloneQueue(model), enqueues, dequeues };
}
