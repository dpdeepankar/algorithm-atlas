import type { AlgorithmDefinition } from "../../../packages/algorithm-engine/src";

export const algorithmDefinitions: AlgorithmDefinition[] = [
  { id: "bubble-sort", name: "Bubble sort", category: "Sorting", description: "Repeatedly compare adjacent values and move larger values toward the end.", timeComplexity: "O(n²) worst / O(n) best", spaceComplexity: "O(1)", requiresSortedInput: false },
  { id: "selection-sort", name: "Selection sort", category: "Sorting", description: "Select the smallest remaining value and place it at the next sorted position.", timeComplexity: "O(n²) all cases", spaceComplexity: "O(1)", requiresSortedInput: false },
  { id: "insertion-sort", name: "Insertion sort", category: "Sorting", description: "Grow a sorted prefix by inserting each next value into its correct position.", timeComplexity: "O(n²) worst / O(n) best", spaceComplexity: "O(1)", requiresSortedInput: false },
  { id: "merge-sort", name: "Merge Sort", category: "Sorting", description: "Recursively sort two halves, then merge them while preserving order.", timeComplexity: "O(n log n) all cases", spaceComplexity: "O(n)", requiresSortedInput: false },
  { id: "quick-sort", name: "Quicksort", category: "Sorting", description: "Partition values around a pivot and recursively sort the outer regions.", timeComplexity: "O(n log n) expected / O(n²) worst", spaceComplexity: "O(log n) stack", requiresSortedInput: false },
  { id: "heap-sort", name: "Heap sort", category: "Sorting", description: "Build a max heap, repeatedly extract its root into the sorted suffix, and restore heap order.", timeComplexity: "O(n log n) all cases", spaceComplexity: "O(1) auxiliary", requiresSortedInput: false },
  { id: "multi-key-sorting", name: "Stable multi-key sorting", category: "Algorithms", description: "Sort records lexicographically across multiple keys while preserving the order of complete ties.", timeComplexity: "O(n log n)", spaceComplexity: "O(n)", requiresSortedInput: false },
  { id: "external-sorting", name: "External merge sort", category: "Algorithms", description: "Generate bounded in-memory sorted runs and merge a limited fan-in per pass for data larger than RAM.", timeComplexity: "O(N × (1 + log_F R)) record I/O", spaceComplexity: "O(M + F) memory", requiresSortedInput: false },
  { id: "linear-search", name: "Linear search", category: "Searching", description: "Inspect values sequentially until the target is found or the input is exhausted.", timeComplexity: "O(n)", spaceComplexity: "O(1)", requiresSortedInput: false },
  { id: "binary-search", name: "Binary search", category: "Searching", description: "Discard half of a sorted search interval after each comparison.", timeComplexity: "O(log n)", spaceComplexity: "O(1)", requiresSortedInput: true },
  { id: "string-search", name: "Naive substring search", category: "Strings", description: "Slide a pattern across text and inspect each character comparison.", timeComplexity: "O(nm) worst", spaceComplexity: "O(1) excluding trace", requiresSortedInput: false },
  { id: "linked-list", name: "Singly Linked List", category: "Data Structures", description: "Trace node allocation, pointer rewiring, traversal, deletion, and reversal.", timeComplexity: "O(1) head / O(n) search", spaceComplexity: "O(n)", requiresSortedInput: false },
  { id: "breadth-first-search", name: "Breadth-First Search", category: "Graphs", description: "Explore a graph level by level using a first-in, first-out queue.", timeComplexity: "O(V + E)", spaceComplexity: "O(V)", requiresSortedInput: false },
  { id: "depth-first-search", name: "Depth-First Search", category: "Graphs", description: "Explore as far as possible along each branch using a stack.", timeComplexity: "O(V + E)", spaceComplexity: "O(V)", requiresSortedInput: false },
  { id: "strongly-connected-components", name: "Strongly Connected Components", category: "Graphs", description: "Find maximal groups of mutually reachable vertices using Kosaraju’s two-pass algorithm.", timeComplexity: "O(V + E)", spaceComplexity: "O(V + E)", requiresSortedInput: false },
  { id: "binary-heap", name: "Binary Heap & Priority Queue", category: "Data Structures", description: "Maintain a min-heap or max-heap with insertion, extraction, and bottom-up heap construction.", timeComplexity: "O(log n) insert/extract; O(n) build", spaceComplexity: "O(n)", requiresSortedInput: false },
  { id: "topological-sort", name: "Topological Sort", category: "Graphs", description: "Order tasks in a directed acyclic graph using Kahn’s algorithm or DFS, and detect cycles.", timeComplexity: "O(V + E)", spaceComplexity: "O(V + E)", requiresSortedInput: false },
  { id: "minimum-spanning-tree", name: "Minimum Spanning Tree", category: "Graphs", description: "Connect every vertex at minimum total edge weight without creating cycles using Prim or Kruskal.", timeComplexity: "O(E log V)", spaceComplexity: "O(V + E)", requiresSortedInput: false },
  { id: "floyd-warshall", name: "Floyd-Warshall all-pairs shortest paths", category: "Graphs", description: "Compute shortest paths between every pair of vertices using dynamic programming.", timeComplexity: "O(V³)", spaceComplexity: "O(V²)", requiresSortedInput: false },
  { id: "bellman-ford", name: "Bellman-Ford shortest path", category: "Graphs", description: "Compute shortest paths with negative edge weights and detect reachable negative-weight cycles.", timeComplexity: "O(V × E)", spaceComplexity: "O(V)", requiresSortedInput: false },
  { id: "dijkstra", name: "Dijkstra's shortest path", category: "Graphs", description: "Find minimum-cost paths in a weighted graph using relaxation and a min-priority queue.", timeComplexity: "O((V + E) log V)", spaceComplexity: "O(V + E)", requiresSortedInput: false },
  { id: "binary-search-tree", name: "Binary Search Tree", category: "Trees", description: "Build an ordered tree, trace search paths, and delete nodes using leaf, one-child, and inorder-successor cases.", timeComplexity: "O(log n) average / O(n) worst", spaceComplexity: "O(n)", requiresSortedInput: false },
  { id: "avl-tree", name: "AVL Tree", category: "Trees", description: "Trace self-balancing BST insertion, balance factors, and LL, RR, LR, and RL rotations.", timeComplexity: "O(log n) search/insert", spaceComplexity: "O(n)", requiresSortedInput: false },
  { id: "red-black-tree", name: "Red-Black Tree", category: "Trees", description: "Trace red-black insertion, recolouring, rotations, and black-height invariants.", timeComplexity: "O(log n) search/insert", spaceComplexity: "O(n)", requiresSortedInput: false },
  { id: "hash-table", name: "Hash Tables & Hashing", category: "Data Structures", description: "Compare chaining, linear probing and double hashing while observing home-index mapping, collisions, tombstones, live and used load factors, rehashing, and resizing.", timeComplexity: "O(1) expected; O(n) worst", spaceComplexity: "O(n)", requiresSortedInput: false },
  { id: "file-organization", name: "File Organisation", category: "Data Structures", description: "Compare pile, sorted sequential, direct/hash and indexed-sequential files with record operations and block-I/O counters.", timeComplexity: "Strategy-dependent", spaceComplexity: "O(n)", requiresSortedInput: false },
  { id: "trie", name: "Trie & Prefix Search", category: "Trees", description: "Trace shared prefixes, exact lookup, prefix lookup, terminal markers, and safe deletion.", timeComplexity: "O(L) per word operation", spaceComplexity: "O(total characters)", requiresSortedInput: false },
  { id: "array-memory", name: "Array Memory & Sparse Matrices", category: "Data Structures", description: "Explore row-major and column-major addresses, sparse triplets, and polynomial coefficient arrays.", timeComplexity: "O(rows × columns) conversion", spaceComplexity: "O(non-zero entries)", requiresSortedInput: false },
  { id: "complexity-analysis", name: "Algorithm Analysis & Complexity", category: "Algorithms", description: "Derive exact operation counts for constant, linear, quadratic, triangular and logarithmic loop models.", timeComplexity: "O(1) calculator operation", spaceComplexity: "O(1)", requiresSortedInput: false },
  { id: "list-representations", name: "List Representations", category: "Data Structures", description: "Compare array, singly, doubly and circular lists while tracing insertions, deletion, search and reverse operations.", timeComplexity: "O(n) indexed access; O(1) known-node relink", spaceComplexity: "O(n)", requiresSortedInput: false },
  { id: "skip-list", name: "Skip Lists", category: "Data Structures", description: "Trace seeded multi-level promotion, search paths, insertion and deletion with expected and worst-case analysis.", timeComplexity: "O(log n) expected / O(n) worst", spaceComplexity: "O(n) expected", requiresSortedInput: false },
  { id: "stack-implementations", name: "Stack Implementations", category: "Data Structures", description: "Compare array and linked stacks, trace LIFO operations and share one array between two stacks.", timeComplexity: "O(1) push / pop / peek", spaceComplexity: "O(n) or O(capacity)", requiresSortedInput: false },
  { id: "queue-implementations", name: "Queue Implementations", category: "Data Structures", description: "Explore linear and circular queues, linked circular queues, multiple queues, deques and priority ordering.", timeComplexity: "O(1) FIFO operations; O(n) sorted priority insert", spaceComplexity: "O(capacity) or O(n)", requiresSortedInput: false },
  { id: "tree-traversals", name: "Binary Tree Traversals", category: "Trees", description: "Trace recursive and iterative preorder, inorder, postorder and level-order traversal on the same binary tree.", timeComplexity: "Θ(n) per traversal", spaceComplexity: "O(h) DFS / O(w) BFS", requiresSortedInput: false },
  { id: "scapegoat-tree", name: "Scapegoat Tree", category: "Trees", description: "Trace alpha-weight balance, scapegoat selection, subtree rebuilding and deletion-triggered whole-tree rebuilds.", timeComplexity: "O(log n) amortised updates; O(log n) worst-case search", spaceComplexity: "O(n)", requiresSortedInput: false },
  { id: "binary-trie", name: "Binary Trie", category: "Trees", description: "Trace fixed-width integer keys through bit prefixes, terminal leaves and safe branch pruning.", timeComplexity: "O(W) per operation", spaceComplexity: "O(nW)", requiresSortedInput: false },
  { id: "dynamic-programming", name: "Dynamic Programming", category: "Algorithms", description: "Trace 0/1 knapsack states, take-or-skip transitions, bottom-up table order and solution reconstruction.", timeComplexity: "O(nW)", spaceComplexity: "O(nW) table / O(W) optimised", requiresSortedInput: false },
  { id: "bit-manipulation", name: "Bit Manipulation", category: "Algorithms", description: "Experiment with fixed-width bitwise operators, masks, shifts, population count and subset enumeration.", timeComplexity: "O(1) per fixed-width operation; O(2ⁿ) subset enumeration", spaceComplexity: "O(1) per operation; O(2ⁿ) if all subsets are retained", requiresSortedInput: false },
];

const legacyLabIds: Record<string, string> = {
  "ignou-array-memory": "array-memory",
  "ignou-complexity-analysis": "complexity-analysis",
  "ignou-linked-lists": "list-representations",
  "ignou-skip-list": "skip-list",
  "ignou-stacks": "stack-implementations",
  "ignou-queues": "queue-implementations",
  "ignou-tree-traversals": "tree-traversals",
};

export function getCanonicalLabId(id: string) {
  return legacyLabIds[id] ?? id;
}

export function getAlgorithmDefinition(id: string) {
  const canonicalId = getCanonicalLabId(id);
  return algorithmDefinitions.find((algorithm) => algorithm.id === canonicalId);
}
