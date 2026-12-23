export type BinaryTrieOperation =
  | { type: "insert"; value: number }
  | { type: "search"; value: number }
  | { type: "delete"; value: number };

export type BinaryTrieNode = {
  id: string;
  parentId: string | null;
  bit: "0" | "1" | null;
  depth: number;
  prefix: string;
  zeroId: string | null;
  oneId: string | null;
  terminal: boolean;
  value: number | null;
};

export type BinaryTrieModel = {
  kind: "binary-trie";
  rootId: string;
  nodes: BinaryTrieNode[];
  width: number;
  currentValue: number | null;
  currentBits: string;
  operation: BinaryTrieOperation["type"] | "none";
  size: number;
};

export type BinaryTrieEvent = {
  sequence: number;
  type: "initialize" | "follow-bit" | "create-node" | "mark-terminal" | "found" | "not-found" | "delete-terminal" | "prune-node" | "complete";
  model: BinaryTrieModel;
  focusNodeIds: string[];
  message: string;
  bitIndex: number | null;
};

export type BinaryTrieTrace = {
  initialModel: BinaryTrieModel;
  events: BinaryTrieEvent[];
  finalModel: BinaryTrieModel;
};

/** Builds a deterministic fixed-width binary trie trace for unsigned integer keys. */
export function createBinaryTrieTrace(operations: BinaryTrieOperation[], width = 8): BinaryTrieTrace {
  if (!Array.isArray(operations) || operations.length === 0 || operations.length > 40) {
    throw new Error("Provide between 1 and 40 binary-trie operations.");
  }
  if (!Number.isInteger(width) || width < 4 || width > 12) {
    throw new Error("Binary trie width must be an integer from 4 to 12 bits.");
  }
  const maximum = 2 ** width - 1;
  operations.forEach(({ value }) => {
    if (!Number.isInteger(value) || value < 0 || value > maximum) {
      throw new Error("Binary trie values must be integers from 0 to " + maximum + ".");
    }
  });

  const rootId = "bt-root";
  const nodes = new Map<string, BinaryTrieNode>([[rootId, {
    id: rootId, parentId: null, bit: null, depth: 0, prefix: "",
    zeroId: null, oneId: null, terminal: false, value: null,
  }]]);
  const model: BinaryTrieModel = {
    kind: "binary-trie", rootId, nodes: [], width, currentValue: null,
    currentBits: "", operation: "none", size: 0,
  };
  const events: BinaryTrieEvent[] = [];
  let nextId = 0;

  function snapshot(): BinaryTrieModel {
    return { ...model, nodes: [...nodes.values()].map((node) => ({ ...node })) };
  }

  function record(type: BinaryTrieEvent["type"], focusNodeIds: string[], message: string, bitIndex: number | null): void {
    events.push({ sequence: events.length, type, model: snapshot(), focusNodeIds: [...focusNodeIds], message, bitIndex });
  }

  function getChild(node: BinaryTrieNode, bit: "0" | "1"): BinaryTrieNode | undefined {
    const childId = bit === "0" ? node.zeroId : node.oneId;
    return childId ? nodes.get(childId) : undefined;
  }

  record("initialize", [rootId], "The root represents the empty bit prefix. Every key follows exactly " + width + " bits, including leading zeroes.", null);
  const initialModel = snapshot();

  for (const operation of operations) {
    const bits = operation.value.toString(2).padStart(width, "0");
    model.currentValue = operation.value;
    model.currentBits = bits;
    model.operation = operation.type;
    let current = nodes.get(rootId)!;
    const path = [rootId];
    let missing = false;

    for (let index = 0; index < width; index += 1) {
      const bit = bits[index] as "0" | "1";
      let child = getChild(current, bit);
      if (!child && operation.type === "insert") {
        const id = "bt-" + nextId++;
        child = {
          id, parentId: current.id, bit, depth: index + 1, prefix: bits.slice(0, index + 1),
          zeroId: null, oneId: null, terminal: false, value: null,
        };
        nodes.set(id, child);
        if (bit === "0") current.zeroId = id;
        else current.oneId = id;
        record("create-node", [current.id, id], "Create the missing " + bit + " branch at bit position " + (index + 1) + ".", index);
      } else if (!child) {
        record("not-found", [current.id], "No " + bit + " edge exists at bit position " + (index + 1) + "; key " + operation.value + " is not stored.", index);
        missing = true;
        break;
      } else {
        record("follow-bit", [child.id], "Follow bit " + bit + " at position " + (index + 1) + "; prefix=" + child.prefix + ".", index);
      }
      current = child;
      path.push(current.id);
    }

    if (missing) continue;

    if (operation.type === "insert") {
      if (current.terminal) {
        record("found", [current.id], "Key " + operation.value + " already exists; insertion is idempotent.", width - 1);
      } else {
        current.terminal = true;
        current.value = operation.value;
        model.size += 1;
        record("mark-terminal", [current.id], "Mark the full-width leaf as a stored key. Binary representation: " + bits + ".", width - 1);
      }
      continue;
    }

    if (operation.type === "search") {
      record(current.terminal ? "found" : "not-found", [current.id], current.terminal ? "Found key " + operation.value + " after examining " + width + " bits." : "The bit path exists, but its endpoint is not terminal; the key is absent.", width - 1);
      continue;
    }

    if (!current.terminal) {
      record("not-found", [current.id], "The bit path exists, but key " + operation.value + " is not stored; nothing is deleted.", width - 1);
      continue;
    }

    current.terminal = false;
    current.value = null;
    model.size -= 1;
    record("delete-terminal", [current.id], "Clear the terminal marker for " + operation.value + ". Shared prefixes must remain available.", width - 1);

    for (let index = path.length - 1; index > 0; index -= 1) {
      const node = nodes.get(path[index]!);
      if (!node || node.terminal || node.zeroId || node.oneId) break;
      const parent = nodes.get(node.parentId!);
      if (!parent) break;
      if (node.bit === "0") parent.zeroId = null;
      else parent.oneId = null;
      nodes.delete(node.id);
      record("prune-node", [parent.id], "Prune unused bit-prefix " + node.prefix + "; no stored key depends on this branch.", node.depth - 1);
    }
  }

  record("complete", [rootId], "Trace complete. A fixed-width binary trie examines W bits per exact lookup, insertion or deletion; W is the key width, not the number of stored keys.", null);
  return { initialModel, events, finalModel: snapshot() };
}
