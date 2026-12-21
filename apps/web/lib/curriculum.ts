export type CurriculumModule = {
  id: string;
  title: string;
  topics: string[];
  level: "Foundation" | "Core" | "Advanced";
};

export const dsaModules: CurriculumModule[] = [
  { id: "01", title: "Algorithmic foundations", topics: ["Problem modelling", "Complexity analysis", "Correctness", "Recursion"], level: "Foundation" },
  { id: "02", title: "Linear data structures", topics: ["Arrays", "Strings", "Linked lists", "Stacks", "Queues", "Hash tables"], level: "Core" },
  { id: "03", title: "Trees and hierarchical structures", topics: ["Binary trees", "BST", "Balanced trees", "Heaps", "Tries"], level: "Core" },
  { id: "04", title: "Graphs and graph algorithms", topics: ["Representations", "BFS", "DFS", "Shortest paths", "MST", "Topological sort"], level: "Advanced" },
  { id: "05", title: "Algorithmic paradigms", topics: ["Divide and conquer", "Greedy", "Backtracking", "Dynamic programming"], level: "Advanced" },
  { id: "06", title: "Advanced problem solving", topics: ["String algorithms", "Range queries", "Disjoint sets", "Amortized analysis"], level: "Advanced" },
];
