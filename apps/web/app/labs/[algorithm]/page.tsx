import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { AlgorithmLab } from "@/components/algorithm-lab";
import { algorithmDefinitions, getAlgorithmDefinition } from "@/lib/lab-catalog";

export function generateStaticParams() {
  return algorithmDefinitions.map((algorithm) => ({ algorithm: algorithm.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ algorithm: string }> }): Promise<Metadata> {
  const { algorithm } = await params;
  const definition = getAlgorithmDefinition(algorithm);
  return { title: definition ? `${definition.name} Lab` : "Algorithm Lab" };
}

export default async function AlgorithmLabPage({ params }: { params: Promise<{ algorithm: string }> }) {
  const { algorithm } = await params;
  const definition = getAlgorithmDefinition(algorithm);
  if (!definition) notFound();

  return (
    <>
      <SiteHeader />
      <main id="main-content"><AlgorithmLab algorithm={definition.id} /></main>
    </>
  );
}
