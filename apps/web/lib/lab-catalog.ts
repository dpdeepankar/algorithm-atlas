import type { AlgorithmDefinition } from "../../../packages/algorithm-engine/src";

export const algorithmDefinitions: AlgorithmDefinition[] = [
  { id: "bubble-sort", name: "Bubble sort", category: "Sorting", description: "Repeatedly compare adjacent values and move larger values toward the end.", timeComplexity: "O(n²) worst / O(n) best", spaceComplexity: "O(1)", requiresSortedInput: false },
  { id: "selection-sort", name: "Selection sort", category: "Sorting", description: "Select the smallest remaining value and place it at the next sorted position.", timeComplexity: "O(n²) all cases", spaceComplexity: "O(1)", requiresSortedInput: false },
  { id: "insertion-sort", name: "Insertion sort", category: "Sorting", description: "Grow a sorted prefix by inserting each next value into its correct position.", timeComplexity: "O(n²) worst / O(n) best", spaceComplexity: "O(1)", requiresSortedInput: false },
  { id: "merge-sort", name: "Merge Sort", category: "Sorting", description: "Recursively sort two halves, then merge them while preserving order.", timeComplexity: "O(n log n) all cases", spaceComplexity: "O(n)", requiresSortedInput: false },
  { id: "quick-sort", name: "Quicksort", category: "Sorting", description: "Partition values around a pivot and recursively sort the outer regions.", timeComplexity: "O(n log n) expected / O(n²) worst", spaceComplexity: "O(log n) stack", requiresSortedInput: false },
  { id: "linear-search", name: "Linear search", category: "Searching", description: "Inspect values sequentially until the target is found or the input is exhausted.", timeComplexity: "O(n)", spaceComplexity: "O(1)", requiresSortedInput: false },
  { id: "binary-search", name: "Binary search", category: "Searching", description: "Discard half of a sorted search interval after each comparison.", timeComplexity: "O(log n)", spaceComplexity: "O(1)", requiresSortedInput: true },
  { id: "string-search", name: "Naive substring search", category: "Strings", description: "Slide a pattern across text and inspect each character comparison.", timeComplexity: "O(nm) worst", spaceComplexity: "O(1) excluding trace", requiresSortedInput: false },
  { id: "linked-list", name: "Singly Linked List", category: "Data Structures", description: "Trace node allocation, pointer rewiring, traversal, deletion, and reversal.", timeComplexity: "O(1) head / O(n) search", spaceComplexity: "O(n)", requiresSortedInput: false },
  { id: "breadth-first-search", name: "Breadth-First Search", category: "Graphs", description: "Explore a graph level by level using a first-in, first-out queue.", timeComplexity: "O(V + E)", spaceComplexity: "O(V)", requiresSortedInput: false },
  { id: "depth-first-search", name: "Depth-First Search", category: "Graphs", description: "Explore as far as possible along each branch using a stack.", timeComplexity: "O(V + E)", spaceComplexity: "O(V)", requiresSortedInput: false },
  { id: "binary-heap", name: "Binary Heap & Priority Queue", category: "Data Structures", description: "Maintain a min-heap or max-heap with insertion, extraction, and bottom-up heap construction.", timeComplexity: "O(log n) insert/extract; O(n) build", spaceComplexity: "O(n)", requiresSortedInput: false },
  { id: "topological-sort", name: "Topological Sort", category: "Graphs", description: "Order tasks in a directed acyclic graph using Kahn’s algorithm or DFS, and detect cycles.", timeComplexity: "O(V + E)", spaceComplexity: "O(V + E)", requiresSortedInput: false },
  { id: "minimum-spanning-tree", name: "Minimum Spanning Tree", category: "Graphs", description: "Connect every vertex at minimum total edge weight without creating cycles using Prim or Kruskal.", timeComplexity: "O(E log V)", spaceComplexity: "O(V + E)", requiresSortedInput: false },
  { id: "floyd-warshall", name: "Floyd-Warshall all-pairs shortest paths", category: "Graphs", description: "Compute shortest paths between every pair of vertices using dynamic programming.", timeComplexity: "O(V³)", spaceComplexity: "O(V²)", requiresSortedInput: false },
  { id: "bellman-ford", name: "Bellman-Ford shortest path", category: "Graphs", description: "Compute shortest paths with negative edge weights and detect reachable negative-weight cycles.", timeComplexity: "O(V × E)", spaceComplexity: "O(V)", requiresSortedInput: false },
  { id: "dijkstra", name: "Dijkstra's shortest path", category: "Graphs", description: "Find minimum-cost paths in a weighted graph using relaxation and a min-priority queue.", timeComplexity: "O((V + E) log V)", spaceComplexity: "O(V + E)", requiresSortedInput: false },
  { id: "binary-search-tree", name: "Binary Search Tree", category: "Trees", description: "Build an ordered tree, trace search paths, and delete nodes using leaf, one-child, and inorder-successor cases.", timeComplexity: "O(log n) average / O(n) worst", spaceComplexity: "O(n)", requiresSortedInput: false },
  { id: "hash-table", name: "Hash Tables & Hashing", category: "Data Structures", description: "Compare chaining and linear probing while observing collisions, tombstones, live and used load factors, rehashing, and resizing.", timeComplexity: "O(1) expected; O(n) worst", spaceComplexity: "O(n)", requiresSortedInput: false },
];

export function getAlgorithmDefinition(id: string) {
  return algorithmDefinitions.find((algorithm) => algorithm.id === id);
}
