import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Braces,
  ChartNoAxesCombined,
  Play,
  Sparkles,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import {
  ButtonLink,
  Eyebrow,
  SectionHeading,
  SurfaceCard,
} from "@/components/ui/primitives";

const pillars = [
  {
    icon: BookOpen,
    title: "Learn the foundations",
    text: "Build a precise mental model before memorising implementation details.",
  },
  {
    icon: Play,
    title: "Visualize execution",
    text: "Watch state change, inspect invariants, and understand why each operation happens.",
  },
  {
    icon: Braces,
    title: "Implement it yourself",
    text: "Turn ideas into working code and reason about edge cases.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Analyse the trade-offs",
    text: "Derive time and space complexity with assumptions made explicit.",
  },
];

const domains = [
  {
    number: "01",
    title: "Foundations",
    detail: "Complexity, correctness, recursion, mathematical reasoning",
    status: "Start here",
  },
  {
    number: "02",
    title: "Core data structures",
    detail: "Arrays, linked lists, stacks, queues, hash tables",
    status: "Core track",
  },
  {
    number: "03",
    title: "Trees and graphs",
    detail: "Traversal, search, shortest paths, spanning trees",
    status: "Core track",
  },
  {
    number: "04",
    title: "Algorithmic paradigms",
    detail: "Divide and conquer, greedy, backtracking, dynamic programming",
    status: "Core track",
  },
];

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
      <section className="container hero-section">
        <div className="hero-copy">
          <Eyebrow>
            <Sparkles aria-hidden="true" size={14} />
            A different way to learn computer science
          </Eyebrow>
          <h1 className="hero-title">
            Understand the
            <br />
            algorithm. <span>Own the skill.</span>
          </h1>
          <p className="hero-description">
            Go beyond memorising solutions. Build the mental models,
            implementation skills, and analytical depth to solve problems you
            have never seen before.
          </p>
          <div className="hero-actions">
            <ButtonLink href="/courses/dsa">
              Explore the DSA curriculum <ArrowRight aria-hidden="true" size={16} />
            </ButtonLink>
            <ButtonLink href="#method" variant="secondary">
              How it works
            </ButtonLink>
          </div>
          <div className="hero-meta" aria-label="Learning principles">
            <span>01 / First principles</span>
            <span>02 / Interactive learning</span>
            <span>03 / Engineering depth</span>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="hero-art-orbit hero-art-orbit-outer" />
          <div className="hero-art-orbit hero-art-orbit-inner" />
          <div className="hero-art-core">
            <Braces size={46} strokeWidth={1.35} />
          </div>
          <span className="hero-art-node hero-art-node-top">O(log n)</span>
          <span className="hero-art-node hero-art-node-right">f(n)</span>
          <span className="hero-art-node hero-art-node-bottom">Σ</span>
        </div>
      </section>

      <section id="method" className="learning-section">
        <div className="container">
          <SectionHeading
            eyebrow="The learning loop"
            title="Five steps. One real outcome."
            description="A concept is not learned when you have read it. It is learned when you can derive it, build it, and explain where it breaks."
          />
          <div className="pillar-grid">
            {pillars.map(({ icon: Icon, title, text }, index) => (
              <SurfaceCard className="pillar-card" key={title}>
                <div className="pillar-icon-row">
                  <Icon aria-hidden="true" size={21} />
                  <span>0{index + 1}</span>
                </div>
                <h3 className="pillar-title">{title}</h3>
                <p className="pillar-description">{text}</p>
              </SurfaceCard>
            ))}
          </div>
        </div>
      </section>

      <section id="curriculum" className="container curriculum-section">
        <SectionHeading
          eyebrow="The first learning path"
          title="Data Structures & Algorithms"
          description="A structured path from fundamentals to advanced problem solving."
          action={{ href: "/courses/dsa", label: "View full curriculum" }}
        />
        <div className="domain-list">
          {domains.map((domain) => (
            <Link
              href="/courses/dsa"
              key={domain.number}
              className="surface-card domain-card"
            >
              <span className="domain-index">{domain.number}</span>
              <div className="domain-copy">
                <h3 className="domain-title">{domain.title}</h3>
                <p className="domain-detail">{domain.detail}</p>
              </div>
              <span className="domain-status">
                {domain.status}
                <ArrowRight aria-hidden="true" size={14} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="container curriculum-section" aria-labelledby="statistics-course-title">
        <SectionHeading
          eyebrow="A second learning path"
          title="Statistical Techniques"
          description="Build confidence with data, probability, inference, regression, forecasting, quality control and sampling."
          action={{ href: "/courses/statistical-techniques", label: "Explore the course" }}
        />
        <Link href="/courses/statistical-techniques" className="surface-card domain-card">
          <span className="domain-index">ST</span>
          <div className="domain-copy">
            <h3 id="statistics-course-title" className="domain-title">Statistical Techniques</h3>
            <p className="domain-detail">14 units across four domains, with worked numerical examples and structured practice.</p>
          </div>
          <span className="domain-status">Explore course <ArrowRight aria-hidden="true" size={14} /></span>
        </Link>
      </section>

      </main>
      <footer className="site-footer">
        <div className="container site-footer-inner">
          <span>© {new Date().getFullYear()} Algorithm Atlas</span>
          <span>Built for understanding, not memorisation.</span>
        </div>
      </footer>
    </>
  );
}
