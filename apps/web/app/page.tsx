import Link from "next/link";
import { ArrowRight, BookOpen, Braces, ChartNoAxesCombined, Network, Play, Route, Sparkles } from "lucide-react";

const pillars = [
  { icon: BookOpen, title: "Learn the foundations", text: "Build a precise mental model before memorising implementation details." },
  { icon: Play, title: "Visualize execution", text: "Watch state change, inspect invariants, and understand why each operation happens." },
  { icon: Braces, title: "Implement it yourself", text: "Turn ideas into working code and reason about edge cases." },
  { icon: ChartNoAxesCombined, title: "Analyse the trade-offs", text: "Derive time and space complexity with assumptions made explicit." },
];

const domains = [
  { number: "01", title: "Foundations", detail: "Complexity, correctness, recursion, mathematical reasoning", status: "Start here" },
  { number: "02", title: "Core data structures", detail: "Arrays, linked lists, stacks, queues, hash tables", status: "Core track" },
  { number: "03", title: "Trees and graphs", detail: "Traversal, search, shortest paths, spanning trees", status: "Core track" },
  { number: "04", title: "Algorithmic paradigms", detail: "Divide and conquer, greedy, backtracking, dynamic programming", status: "Core track" },
];

export default function HomePage() {
  return (
    <main>
      <header style={{ borderBottom: "1px solid var(--border)" }}>
        <div className="container" style={{ height: 72, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24 }}>
          <Link href="/" aria-label="Algorithm Atlas home" style={{ display: "flex", alignItems: "center", gap: 10, fontWeight: 750, letterSpacing: "-.04em", fontSize: 18 }}>
            <span style={{ width: 30, height: 30, display: "grid", placeItems: "center", borderRadius: 8, background: "var(--foreground)", color: "var(--background)" }}><Network size={17} /></span>
            algorithm atlas<span style={{ color: "var(--accent)" }}>.</span>
          </Link>
          <nav aria-label="Main navigation" style={{ display: "flex", alignItems: "center", gap: 26, fontSize: 13, fontWeight: 600 }}>
            <Link className="muted" href="/courses/dsa">Courses</Link>
            <a className="muted" href="#method">Method</a>
            <a className="muted" href="#curriculum">Curriculum</a>
            <Link href="/courses/dsa" style={{ color: "var(--accent)" }}>Explore DSA <ArrowRight size={14} style={{ verticalAlign: "middle" }} /></Link>
          </nav>
        </div>
      </header>

      <section className="container" style={{ paddingTop: "clamp(76px, 11vw, 132px)", paddingBottom: 104 }}>
        <div style={{ maxWidth: 760 }}>
          <div className="eyebrow" style={{ display: "flex", alignItems: "center", gap: 8 }}><Sparkles size={14} /> A different way to learn computer science</div>
          <h1 style={{ fontSize: "clamp(46px, 7.3vw, 82px)", lineHeight: .99, letterSpacing: "-.075em", fontWeight: 760, margin: "25px 0 24px" }}>
            Understand the<br />algorithm. <span style={{ color: "var(--accent)" }}>Own the skill.</span>
          </h1>
          <p className="muted" style={{ maxWidth: 590, fontSize: 18, lineHeight: 1.75, margin: 0 }}>
            Go beyond memorising solutions. Build the mental models, implementation skills, and analytical depth to solve problems you have never seen before.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 34 }}>
            <Link className="button-primary" href="/courses/dsa">Explore the DSA track <ArrowRight size={16} /></Link>
            <a className="button-secondary" href="#method">How it works</a>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 22, marginTop: 42, color: "var(--muted)", fontSize: 12 }}>
            <span>01 / First principles</span><span>02 / Interactive learning</span><span>03 / Engineering depth</span>
          </div>
        </div>
      </section>

      <section id="method" style={{ background: "var(--surface-muted)", borderBlock: "1px solid var(--border)", padding: "76px 0" }}>
        <div className="container">
          <div className="eyebrow">The learning loop</div>
          <h2 style={{ fontSize: "clamp(30px, 4vw, 44px)", letterSpacing: "-.055em", margin: "14px 0 12px" }}>Five steps. One real outcome.</h2>
          <p className="muted" style={{ maxWidth: 580, lineHeight: 1.7, margin: 0 }}>A concept is not learned when you have read it. It is learned when you can derive it, build it, and explain where it breaks.</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 14, marginTop: 34 }}>
            {pillars.map(({ icon: Icon, title, text }, index) => (
              <article className="surface" key={title} style={{ padding: 22 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <Icon size={21} color="var(--accent)" />
                  <span className="muted" style={{ fontSize: 11, fontWeight: 700 }}>0{index + 1}</span>
                </div>
                <h3 style={{ fontSize: 16, margin: "24px 0 9px", letterSpacing: "-.02em" }}>{title}</h3>
                <p className="muted" style={{ fontSize: 13, lineHeight: 1.7, margin: 0 }}>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="curriculum" className="container" style={{ paddingTop: 82, paddingBottom: 92 }}>
        <div style={{ display: "flex", alignItems: "end", justifyContent: "space-between", gap: 20, flexWrap: "wrap" }}>
          <div><div className="eyebrow">The first learning path</div><h2 style={{ fontSize: "clamp(30px, 4vw, 44px)", letterSpacing: "-.055em", margin: "14px 0 8px" }}>Data Structures & Algorithms</h2><p className="muted" style={{ margin: 0, lineHeight: 1.7 }}>A structured path from fundamentals to advanced problem solving.</p></div>
          <Link href="/courses/dsa" className="muted" style={{ fontSize: 13, fontWeight: 650 }}>View full curriculum <ArrowRight size={14} style={{ verticalAlign: "middle" }} /></Link>
        </div>
        <div style={{ display: "grid", gap: 10, marginTop: 30 }}>
          {domains.map((domain) => (
            <Link href="/courses/dsa" key={domain.number} className="surface" style={{ display: "grid", gridTemplateColumns: "48px 1fr auto", alignItems: "center", gap: 18, padding: "20px 22px" }}>
              <span className="muted" style={{ fontSize: 12, fontWeight: 700 }}>{domain.number}</span>
              <div><h3 style={{ fontSize: 15, margin: "0 0 5px" }}>{domain.title}</h3><p className="muted" style={{ fontSize: 13, margin: 0 }}>{domain.detail}</p></div>
              <span className="muted" style={{ fontSize: 11, whiteSpace: "nowrap" }}>{domain.status} <ArrowRight size={13} style={{ verticalAlign: "middle" }} /></span>
            </Link>
          ))}
        </div>
      </section>

      <footer style={{ borderTop: "1px solid var(--border)", padding: "26px 0" }}>
        <div className="container" style={{ display: "flex", justifyContent: "space-between", gap: 16, flexWrap: "wrap", color: "var(--muted)", fontSize: 12 }}>
          <span>© {new Date().getFullYear()} Algorithm Atlas</span><span>Built for understanding, not memorisation.</span>
        </div>
      </footer>
    </main>
  );
}
