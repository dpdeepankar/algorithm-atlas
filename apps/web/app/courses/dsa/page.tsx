import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, Braces, ChartNoAxesCombined, Network } from "lucide-react";

export const metadata: Metadata = {
  title: "Data Structures & Algorithms",
  description: "A rigorous, structured learning path for data structures and algorithms.",
};

const modules = [
  { id: "01", title: "Algorithmic foundations", topics: "Problem modelling · Complexity analysis · Correctness · Recursion", level: "Foundation" },
  { id: "02", title: "Linear data structures", topics: "Arrays · Strings · Linked lists · Stacks · Queues · Hash tables", level: "Core" },
  { id: "03", title: "Trees and hierarchical structures", topics: "Binary trees · BST · Balanced trees · Heaps · Tries", level: "Core" },
  { id: "04", title: "Graphs and graph algorithms", topics: "Representations · BFS · DFS · Shortest paths · MST · Topological sort", level: "Advanced" },
  { id: "05", title: "Algorithmic paradigms", topics: "Divide and conquer · Greedy · Backtracking · Dynamic programming", level: "Advanced" },
  { id: "06", title: "Advanced problem solving", topics: "String algorithms · Range queries · Disjoint sets · Amortized analysis", level: "Advanced" },
];

export default function DsaCoursePage() {
  return (
    <main className="container" style={{ paddingTop: 34, paddingBottom: 90 }}>
      <Link href="/" className="muted" style={{ fontSize: 13 }}><ArrowLeft size={14} style={{ verticalAlign: "middle" }} /> Back to home</Link>
      <div style={{ maxWidth: 760, paddingTop: 66 }}>
        <div className="eyebrow">Course / Engineering fundamentals</div>
        <h1 style={{ fontSize: "clamp(42px, 6vw, 66px)", letterSpacing: "-.07em", lineHeight: 1.02, margin: "18px 0" }}>Data Structures<br />& Algorithms</h1>
        <p className="muted" style={{ fontSize: 17, lineHeight: 1.8, maxWidth: 650 }}>Develop the ability to reason about computational problems, select the right abstractions, design correct algorithms, and defend their performance characteristics.</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 22, marginTop: 28, fontSize: 12, color: "var(--muted)" }}>
          <span><BookOpen size={14} style={{ verticalAlign: "middle" }} /> 6 learning domains</span>
          <span><Braces size={14} style={{ verticalAlign: "middle" }} /> Implementation-led</span>
          <span><ChartNoAxesCombined size={14} style={{ verticalAlign: "middle" }} /> Analysis-focused</span>
        </div>
      </div>

      <section style={{ marginTop: 64 }}>
        <div className="eyebrow">Curriculum</div>
        <h2 style={{ fontSize: 27, letterSpacing: "-.04em", margin: "12px 0 24px" }}>A deliberate progression</h2>
        <div style={{ display: "grid", gap: 12 }}>
          {modules.map((module) => (
            <article className="surface" key={module.id} style={{ display: "grid", gridTemplateColumns: "46px 1fr auto", gap: 18, alignItems: "start", padding: 22 }}>
              <span className="muted" style={{ fontSize: 12, fontWeight: 700, paddingTop: 3 }}>{module.id}</span>
              <div><h3 style={{ margin: "0 0 8px", fontSize: 16 }}>{module.title}</h3><p className="muted" style={{ margin: 0, fontSize: 13, lineHeight: 1.7 }}>{module.topics}</p></div>
              <span style={{ fontSize: 11, color: "var(--accent)", background: "var(--accent-soft)", padding: "6px 9px", borderRadius: 20, whiteSpace: "nowrap" }}>{module.level}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="surface" style={{ padding: 26, marginTop: 32, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
        <div><div className="eyebrow">Learning principle</div><h2 style={{ margin: "10px 0 6px", fontSize: 20 }}>Understand why before learning how.</h2><p className="muted" style={{ margin: 0, fontSize: 13 }}>Lessons, visual labs, implementations, and analytical exercises will connect each concept.</p></div>
        <Network size={30} color="var(--accent)" />
      </section>
      <div style={{ marginTop: 28 }}><Link href="/" className="muted" style={{ fontSize: 13 }}>Explore the platform <ArrowRight size={14} style={{ verticalAlign: "middle" }} /></Link></div>
    </main>
  );
}
