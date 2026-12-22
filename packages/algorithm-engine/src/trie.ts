import type {
  TrieVisualizationModel,
  TrieVisualizationNode,
  VisualizationEvent,
  VisualizationTrace,
} from "./types";

export type TrieOperation =
  | { type: "insert"; word: string }
  | { type: "search"; word: string }
  | { type: "prefix"; word: string }
  | { type: "delete"; word: string };

const MAX_TRIE_OPERATIONS = 40;
const MAX_TRIE_NODES = 160;
const MAX_WORD_LENGTH = 24;

function validateWord(word: string): string {
  if (typeof word !== "string" || word.length === 0) throw new Error("Trie words must not be empty.");
  const normalized = word.toLowerCase();
  if (normalized.length > MAX_WORD_LENGTH) throw new Error("Trie words may contain at most 24 characters.");
  if (!/^[a-z]+$/.test(normalized)) throw new Error("Trie words must contain letters a-z only.");
  return normalized;
}

function cloneModel(model: TrieVisualizationModel): TrieVisualizationModel {
  return {
    ...model,
    nodes: model.nodes.map((node) => ({ ...node, children: [...node.children] })),
    activeNodeIds: [...model.activeNodeIds],
  };
}

/** Builds a deterministic trace for trie insertion, exact search, prefix search, and deletion. */
export function createTrieTrace(operations: TrieOperation[]): VisualizationTrace<TrieVisualizationModel> {
  if (!Array.isArray(operations) || operations.length === 0 || operations.length > MAX_TRIE_OPERATIONS) {
    throw new Error("Provide between 1 and 40 trie operations.");
  }
  const initialModel: TrieVisualizationModel = {
    kind: "trie",
    rootId: "trie-root",
    nodes: [{ id: "trie-root", character: "∅", parentId: null, children: [], terminal: false }],
    activeNodeIds: [],
    currentWord: "",
    operation: "none",
    result: null,
    matchedWordCount: 0,
  };
  const model = cloneModel(initialModel);
  const nodeById = new Map(model.nodes.map((node) => [node.id, node]));
  const childIndex = new Map<string, Map<string, string>>([[model.rootId, new Map()]]);
  const events: VisualizationEvent<TrieVisualizationModel>[] = [];
  let comparisons = 0;
  let writes = 0;
  let nextId = 0;

  function findNode(id: string): TrieVisualizationNode | undefined {
    return nodeById.get(id);
  }

  function record(type: VisualizationEvent<TrieVisualizationModel>["type"], nodeIds: string[], message: string) {
    events.push({
      sequence: events.length,
      type,
      model: cloneModel(model),
      focus: { nodeIds: [...nodeIds] },
      message,
      comparisons,
      writes,
    });
  }

  function countWords(nodeId: string): number {
    const node = findNode(nodeId);
    if (!node) return 0;
    return (node.terminal ? 1 : 0) + node.children.reduce((sum, childId) => sum + countWords(childId), 0);
  }

  function follow(word: string): { node: TrieVisualizationNode | undefined; path: string[]; missingCharacter: string | null } {
    let current = findNode(model.rootId);
    const path = current ? [current.id] : [];
    for (const character of word) {
      if (!current) return { node: undefined, path, missingCharacter: character };
      comparisons += 1;
      const childId = childIndex.get(current.id)?.get(character);
      if (!childId) {
        record("trie-miss", [current.id], "No edge labelled '" + character + "' exists after prefix '" + word.slice(0, path.length - 1) + "'.");
        return { node: undefined, path, missingCharacter: character };
      }
      current = findNode(childId);
      if (!current) return { node: undefined, path, missingCharacter: character };
      path.push(current.id);
      model.activeNodeIds = [...path];
      record("trie-follow", [current.id], "Follow character '" + character + "'; the path now represents '" + word.slice(0, path.length - 1) + "'.");
    }
    return { node: current, path, missingCharacter: null };
  }

  record("initialize-table", [model.rootId], "Start with an empty trie. The root represents the empty prefix and is not a stored word.");

  for (const operation of operations) {
    const word = validateWord(operation.word);
    model.currentWord = word;
    model.operation = operation.type;
    model.result = null;
    model.matchedWordCount = 0;
    model.activeNodeIds = [model.rootId];

    if (operation.type === "insert") {
      let current = findNode(model.rootId);
      const path = [model.rootId];
      for (const character of word) {
        if (!current) throw new Error("Trie invariant violated: current node is missing.");
        comparisons += 1;
        let childId = current.children.find((id) => findNode(id)?.character === character);
        if (childId) {
          const child = findNode(childId);
          if (!child) throw new Error("Trie invariant violated: child reference is missing.");
          current = child;
          record("trie-follow", [current.id], "Reuse the existing '" + character + "' edge while inserting '" + word + "'.");
        } else {
          if (model.nodes.length >= MAX_TRIE_NODES) throw new Error("Trie trace cannot contain more than 160 nodes.");
          childId = "trie-" + nextId++;
          const child: TrieVisualizationNode = { id: childId, character, parentId: current.id, children: [], terminal: false };
          model.nodes.push(child);
          nodeById.set(childId, child);
          childIndex.set(childId, new Map());
          childIndex.get(current.id)?.set(character, childId);
          current.children.push(childId);
          current.children.sort((a, b) => (findNode(a)?.character ?? "").localeCompare(findNode(b)?.character ?? ""));
          writes += 2;
          current = child;
          record("trie-create", [current.parentId ?? "", current.id], "Create a new '" + character + "' edge for the word '" + word + "'.");
        }
        path.push(current.id);
        model.activeNodeIds = [...path];
      }
      if (!current) throw new Error("Trie invariant violated: insertion endpoint is missing.");
      if (current.terminal) {
        model.result = true;
        record("duplicate-value", [current.id], "'" + word + "' is already stored; duplicate insertion does not change the trie.");
      } else {
        current.terminal = true;
        writes += 1;
        model.result = true;
        record("trie-terminal", [current.id], "Mark the final node as terminal. The complete word '" + word + "' is now stored.");
      }
    } else {
      const found = follow(word);
      const node = found.node;
      if (operation.type === "search") {
        model.result = Boolean(node?.terminal);
        if (node?.terminal) record("trie-match", [node.id], "Exact search succeeds: '" + word + "' ends at a terminal node.");
        else record("trie-miss", node ? [node.id] : found.path, node ? "'" + word + "' is only a prefix; its node is not terminal." : "Exact search fails because the complete path for '" + word + "' does not exist.");
      } else if (operation.type === "prefix") {
        model.result = Boolean(node);
        model.matchedWordCount = node ? countWords(node.id) : 0;
        if (node) record("trie-match", [node.id], "Prefix '" + word + "' exists and matches " + model.matchedWordCount + " stored word(s).");
        else record("trie-miss", found.path, "No stored words begin with '" + word + "'.");
      } else {
        if (!node?.terminal) {
          model.result = false;
          record("trie-miss", node ? [node.id] : found.path, node ? "'" + word + "' is a prefix, not a stored word; deletion changes nothing." : "Cannot delete '" + word + "' because its path does not exist.");
        } else {
          node.terminal = false;
          writes += 1;
          model.result = true;
          record("trie-delete", [node.id], "Clear the terminal marker for '" + word + "'; shared prefixes remain available to other words.");
          for (let index = found.path.length - 1; index > 0; index -= 1) {
            const candidateId = found.path[index];
            const candidate = findNode(candidateId);
            if (!candidate || candidate.terminal || candidate.children.length > 0) break;
            const parent = findNode(candidate.parentId ?? "");
            if (!parent) break;
            parent.children = parent.children.filter((id) => id !== candidate.id);
            childIndex.get(parent.id)?.delete(candidate.character);
            childIndex.delete(candidate.id);
            nodeById.delete(candidate.id);
            model.nodes = model.nodes.filter((item) => item.id !== candidate.id);
            writes += 2;
            record("trie-prune", [parent.id], "Prune '" + candidate.character + "' because it is neither terminal nor needed by another word.");
          }
        }
      }
    }

    model.activeNodeIds = [];
    record("complete", [], "Operation complete. The trie contains " + countWords(model.rootId) + " word(s).");
  }

  model.activeNodeIds = [];
  return {
    algorithm: "trie",
    initialModel,
    events,
    finalModel: cloneModel(model),
    comparisons,
    writes,
  };
}
