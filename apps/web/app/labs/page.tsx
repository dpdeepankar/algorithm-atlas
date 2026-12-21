import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Search, ArrowDownUp, GitBranch, Network } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { algorithmDefinitions } from "@/lib/lab-catalog";

export const metadata: Metadata = {
  title: "Interactive Labs",
  description: "Explore deterministic, step-by-step algorithm visualizations.",
};

const categories = ["Sorting", "Searching", "Trees", "Graphs"] as const;

export default function LabsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="container labs-page">
        <header className="labs-header">
          <p className="eyebrow">Learn / Visualize / Analyse</p>
          <h1>Interactive algorithm labs</h1>
          <p>Inspect comparisons, mutations, and decisions one operation at a time. Every trace is deterministic and replayable.</p>
        </header>
        {categories.map((category) => (
          <section className="labs-category" key={category} aria-labelledby={"labs-" + category.toLowerCase() + "-title"}>
            <div className="labs-category-heading">
              {category === "Sorting" ? <ArrowDownUp size={18} /> : category === "Searching" ? <Search size={18} /> : category === "Trees" ? <GitBranch size={18} /> : <Network size={18} />}
              <h2 id={"labs-" + category.toLowerCase() + "-title"}>{category}</h2>
            </div>
            <div className="labs-grid">
              {algorithmDefinitions.filter((algorithm) => algorithm.category === category).map((algorithm) => (
                <Link className="surface-card lab-card" href={"/labs/" + algorithm.id} key={algorithm.id}>
                  <span className="lab-card-kicker">{algorithm.category} · {algorithm.timeComplexity}</span>
                  <h3>{algorithm.name}</h3>
                  <p>{algorithm.description}</p>
                  <span className="lab-card-link">Open lab <ArrowRight size={14} /></span>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </main>
    </>
  );
}
