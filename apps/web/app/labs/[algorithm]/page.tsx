import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { AlgorithmLab } from "@/components/algorithm-lab";
import { StringSearchLab } from "@/components/string-search-lab";
import { LinkedListLab } from "@/components/linked-list-lab";
import { BinarySearchTreeLab } from "@/components/binary-search-tree-lab";
import { AVLTreeLab } from "@/components/avl-tree-lab";
import { RedBlackTreeLab } from "@/components/red-black-tree-lab";
import { GraphTraversalLab } from "@/components/graph-traversal-lab";
import { StronglyConnectedComponentsLab } from "@/components/strongly-connected-components-lab";
import { MultiKeySortingLab } from "@/components/multi-key-sorting-lab";
import { ExternalSortingLab } from "@/components/external-sorting-lab";
import { DijkstraLab } from "@/components/dijkstra-lab";
import { BellmanFordLab } from "@/components/bellman-ford-lab";
import { FloydWarshallLab } from "@/components/floyd-warshall-lab";
import { MinimumSpanningTreeLab } from "@/components/minimum-spanning-tree-lab";
import { TopologicalSortLab } from "@/components/topological-sort-lab";
import { HeapLab } from "@/components/heap-lab";
import { HashTableLab } from "@/components/hash-table-lab";
import { TrieLab } from "@/components/trie-lab";
import { ScapegoatTreeLab } from "@/components/scapegoat-tree-lab";
import { BinaryTrieLab } from "@/components/binary-trie-lab";
import { BitManipulationLab } from "@/components/bit-manipulation-lab";
import { DynamicProgrammingLab } from "@/components/dynamic-programming-lab";
import { FileOrganizationLab } from "@/components/file-organization-lab";
import { ArrayMemoryLab } from "@/components/array-memory-lab";
import { ComplexityAnalysisLab } from "@/components/complexity-analysis-lab";
import { ListRepresentationsLab } from "@/components/list-representations-lab";
import { SkipListLab } from "@/components/skip-list-lab";
import { StackImplementationsLab } from "@/components/stack-implementations-lab";
import { QueueImplementationsLab } from "@/components/queue-implementations-lab";
import { TreeTraversalsLab } from "@/components/tree-traversals-lab";
import { algorithmDefinitions, getAlgorithmDefinition, getCanonicalLabId } from "@/lib/lab-catalog";
import { ARRAY_GENERATOR_VERSION, generateArrayInput } from "../../../../../packages/algorithm-engine/src";
import type { ArrayGenerationConfig, AlgorithmId } from "../../../../../packages/algorithm-engine/src";

type SearchParams = { seed?: string | string[]; size?: string | string[]; min?: string | string[]; max?: string | string[]; generator?: string | string[] };
function first(value: string | string[] | undefined): string | undefined { return Array.isArray(value) ? value[0] : value; }

function resolveInitialGeneration(searchParams: SearchParams): { config: ArrayGenerationConfig | null; error: string } {
  const keys = ["seed", "size", "min", "max", "generator"] as const;
  if (!keys.some((key) => first(searchParams[key]) !== undefined)) return { config: null, error: "" };
  try {
    if (first(searchParams.generator) !== ARRAY_GENERATOR_VERSION) throw new Error("This experiment uses an unsupported or missing generator version.");
    const raw = { seed: first(searchParams.seed), size: first(searchParams.size), min: first(searchParams.min), max: first(searchParams.max) };
    if (Object.values(raw).some((value) => value === undefined)) throw new Error("Experiment URL is incomplete. It must include seed, size, min, and max.");
    const config = { seed: Number(raw.seed), size: Number(raw.size), min: Number(raw.min), max: Number(raw.max) };
    generateArrayInput(config);
    return { config, error: "" };
  } catch (error) {
    return { config: null, error: error instanceof Error ? error.message : "Unable to restore this experiment." };
  }
}

export function generateStaticParams() { return algorithmDefinitions.map((algorithm) => ({ algorithm: algorithm.id })); }
export async function generateMetadata({ params }: { params: Promise<{ algorithm: string }> }): Promise<Metadata> {
  const { algorithm } = await params;
  const canonicalId = getCanonicalLabId(algorithm);
  const definition = getAlgorithmDefinition(canonicalId);
  return { title: definition ? definition.name + " Lab" : "Algorithm Lab" };
}

export default async function AlgorithmLabPage({ params, searchParams }: { params: Promise<{ algorithm: string }>; searchParams: Promise<SearchParams> }) {
  const [{ algorithm }, query] = await Promise.all([params, searchParams]);
  const canonicalId = getCanonicalLabId(algorithm);
  if (canonicalId !== algorithm) redirect("/labs/" + canonicalId);
  const definition = getAlgorithmDefinition(canonicalId);
  if (!definition) notFound();
  const initialGeneration = resolveInitialGeneration(query);
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        {definition.id === "linked-list" ? <LinkedListLab />
          : definition.id === "string-search" ? <StringSearchLab />
          : definition.id === "binary-search-tree" ? <BinarySearchTreeLab />
          : definition.id === "avl-tree" ? <AVLTreeLab />
          : definition.id === "red-black-tree" ? <RedBlackTreeLab />
          : definition.id === "strongly-connected-components" ? <StronglyConnectedComponentsLab />
          : definition.id === "multi-key-sorting" ? <MultiKeySortingLab />
          : definition.id === "external-sorting" ? <ExternalSortingLab />
          : definition.id === "dijkstra" ? <DijkstraLab />
          : definition.id === "bellman-ford" ? <BellmanFordLab />
          : definition.id === "floyd-warshall" ? <FloydWarshallLab />
          : definition.id === "minimum-spanning-tree" ? <MinimumSpanningTreeLab />
          : definition.id === "topological-sort" ? <TopologicalSortLab />
          : definition.id === "binary-heap" ? <HeapLab />
          : definition.id === "hash-table" ? <HashTableLab />
          : definition.id === "trie" ? <TrieLab />
          : definition.id === "scapegoat-tree" ? <ScapegoatTreeLab />
          : definition.id === "binary-trie" ? <BinaryTrieLab />
          : definition.id === "bit-manipulation" ? <BitManipulationLab />
          : definition.id === "dynamic-programming" ? <DynamicProgrammingLab />
          : definition.id === "file-organization" ? <FileOrganizationLab />
          : definition.id === "array-memory" ? <ArrayMemoryLab />
          : definition.id === "complexity-analysis" ? <ComplexityAnalysisLab />
          : definition.id === "list-representations" ? <ListRepresentationsLab />
          : definition.id === "skip-list" ? <SkipListLab />
          : definition.id === "stack-implementations" ? <StackImplementationsLab />
          : definition.id === "queue-implementations" ? <QueueImplementationsLab />
          : definition.id === "tree-traversals" ? <TreeTraversalsLab />
          : definition.id === "breadth-first-search" || definition.id === "depth-first-search" ? <GraphTraversalLab algorithm={definition.id} />
          : <AlgorithmLab
              key={definition.id + ":" + (initialGeneration.config ? [initialGeneration.config.seed, initialGeneration.config.size, initialGeneration.config.min, initialGeneration.config.max].join(":") : "default")}
              algorithm={definition.id as AlgorithmId}
              initialConfig={initialGeneration.config}
              initialGenerationError={initialGeneration.error}
            />}
      </main>
    </>
  );
}
