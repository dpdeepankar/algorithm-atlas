import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChartNoAxesCombined,
  Code2,
  Database,
  GitBranch,
  Boxes,
  Layers3,
  Play,
  Sparkles,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { ButtonLink, SectionHeading } from "@/components/ui/primitives";

const learningPaths = [
  {
    number: "01",
    title: "Data Structures & Algorithms",
    category: "COMPUTER SCIENCE",
    description:
      "Build algorithmic thinking from first principles. Study data structures, problem-solving patterns, correctness, and complexity.",
    detail: "64-lesson core · 20 problem-solving patterns",
    href: "/courses/dsa",
    action: "Explore DSA",
    icon: GitBranch,
    className: "atlas-course-dsa",
  },
  {
    number: "02",
    title: "Database Management Systems",
    category: "DATA & SYSTEMS",
    description:
      "Understand relational design, SQL, transactions, storage, query processing, recovery, and distributed databases.",
    detail: "16 units · PostgreSQL practical sessions",
    href: "/courses/dbms",
    action: "Explore DBMS",
    icon: Database,
    className: "atlas-course-dbms",
  },
  {
    number: "03",
    title: "Statistical Techniques",
    category: "MATHEMATICS & DATA",
    description:
      "Develop statistical reasoning through probability, distributions, inference, regression, forecasting, and sampling.",
    detail: "14 units · Worked examples · Interactive calculators",
    href: "/courses/statistical-techniques",
    action: "Explore statistics",
    icon: ChartNoAxesCombined,
    className: "atlas-course-statistics",
  },
  {
    number: "04",
    title: "Terraform Mastery",
    category: "CLOUD & INFRASTRUCTURE",
    description:
      "Progress from Infrastructure as Code fundamentals to enterprise Terraform architecture, production engineering and Core contribution.",
    detail: "8 levels · Architecture · Security · Performance · Internals",
    href: "/courses/terraform-mastery",
    action: "Explore Terraform",
    icon: Boxes,
    className: "atlas-course-terraform",
  },
];

const learningLoop = [
  {
    number: "01",
    title: "Understand",
    text: "Start with the problem, the mental model, and the assumptions behind each concept.",
    icon: BookOpen,
  },
  {
    number: "02",
    title: "Explore",
    text: "Use visual explanations and worked examples to see how the pieces fit together.",
    icon: Layers3,
  },
  {
    number: "03",
    title: "Practise",
    text: "Work through problems, labs, SQL exercises, and numerical checks.",
    icon: Code2,
  },
  {
    number: "04",
    title: "Reason",
    text: "Check correctness, edge cases, trade-offs, and explain why an approach works.",
    icon: ChartNoAxesCombined,
  },
];

const practiceSpaces = [
  {
    title: "Interactive labs",
    description:
      "Step through algorithm execution and inspect how state changes after each operation.",
    href: "/labs",
    label: "Open labs",
    icon: Play,
  },
  {
    title: "Problem-solving patterns",
    description:
      "Recognise reusable approaches and understand when each pattern is useful.",
    href: "/patterns",
    label: "Explore patterns",
    icon: GitBranch,
  },
  {
    title: "PostgreSQL practice",
    description:
      "Pair database concepts with practical SQL sessions, exercises, and verification.",
    href: "/courses/dbms/practicals",
    label: "Open DBMS practicals",
    icon: Database,
  },
];

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="atlas-home">
        <section className="container atlas-hero">
          <div className="atlas-hero-copy">
            <p className="eyebrow atlas-hero-eyebrow">
              <Sparkles aria-hidden="true" size={14} />
              A technical learning platform
            </p>
            <h1 className="atlas-hero-title">
              Learn the ideas.
              <br />
              <span>Understand the systems.</span>
            </h1>
            <p className="atlas-hero-description">
              Structured learning paths across computer science, databases,
              statistics, databases and cloud infrastructure. Build strong mental models, practise with
              interactive tools, and learn to reason beyond the example.
            </p>
            <div className="atlas-hero-actions">
              <ButtonLink href="#learning-paths">
                Explore learning paths <ArrowRight aria-hidden="true" size={16} />
              </ButtonLink>
              <ButtonLink href="/labs" variant="secondary">
                Try interactive labs <ArrowUpRight aria-hidden="true" size={15} />
              </ButtonLink>
            </div>
            <div className="atlas-hero-notes" aria-label="Platform principles">
              <span>First principles</span>
              <span>Structured curricula</span>
              <span>Practice-led learning</span>
            </div>
          </div>

          <div className="atlas-hero-visual" aria-label="Three connected learning domains">
            <div className="atlas-visual-topline">
              <span>THE KNOWLEDGE GRAPH</span>
              <span>01 — 03</span>
            </div>
            <div className="atlas-visual-network">
              <div className="atlas-network-line atlas-network-line-one" />
              <div className="atlas-network-line atlas-network-line-two" />
              <div className="atlas-network-line atlas-network-line-three" />
              <div className="atlas-network-node atlas-network-node-main">
                <Layers3 aria-hidden="true" size={25} />
                <strong>Engineering</strong>
                <small>Build understanding</small>
              </div>
              <div className="atlas-network-node atlas-network-node-dsa">
                <GitBranch aria-hidden="true" size={18} />
                <span>Algorithms</span>
              </div>
              <div className="atlas-network-node atlas-network-node-db">
                <Database aria-hidden="true" size={18} />
                <span>Databases</span>
              </div>
              <div className="atlas-network-node atlas-network-node-stats">
                <ChartNoAxesCombined aria-hidden="true" size={18} />
                <span>Statistics</span>
              </div>
            </div>
            <div className="atlas-visual-footer">
              <span>LEARN</span><i /><span>EXPLORE</span><i /><span>APPLY</span>
            </div>
          </div>
        </section>

        <section id="learning-paths" className="atlas-paths-section">
          <div className="container">
            <SectionHeading
              eyebrow="Choose your starting point"
              title="Explore the learning paths"
              description="Different disciplines. One consistent standard: understand the fundamentals, practise deliberately, and learn to explain your reasoning."
            />
            <div className="atlas-course-grid">
              {learningPaths.map((course) => {
                const Icon = course.icon;
                return (
                  <Link
                    href={course.href}
                    className={`surface-card atlas-course-card ${course.className}`}
                    key={course.href}
                  >
                    <div className="atlas-course-card-top">
                      <span className="atlas-course-number">{course.number}</span>
                      <span className="atlas-course-icon"><Icon aria-hidden="true" size={21} /></span>
                    </div>
                    <p className="atlas-course-category">{course.category}</p>
                    <h3>{course.title}</h3>
                    <p className="atlas-course-description">{course.description}</p>
                    <p className="atlas-course-detail">{course.detail}</p>
                    <span className="atlas-course-action">
                      {course.action} <ArrowUpRight aria-hidden="true" size={16} />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        <section className="container atlas-method-section" aria-labelledby="atlas-method-title">
          <div className="atlas-method-intro">
            <p className="eyebrow">The learning approach</p>
            <h2 id="atlas-method-title">Reading is the beginning.<br /><span>Understanding is the outcome.</span></h2>
            <p>
              A course should do more than organise information. It should
              help you connect ideas, test what you know, and apply concepts
              when the problem looks unfamiliar.
            </p>
          </div>
          <div className="atlas-loop-list">
            {learningLoop.map((step) => {
              const Icon = step.icon;
              return (
                <article className="atlas-loop-step" key={step.number}>
                  <span className="atlas-loop-number">{step.number}</span>
                  <span className="atlas-loop-icon"><Icon aria-hidden="true" size={19} /></span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="atlas-practice-section">
          <div className="container">
            <SectionHeading
              eyebrow="Go beyond the lesson"
              title="Learn by doing"
              description="Move from explanations into tools and practical work that make concepts tangible."
            />
            <div className="atlas-practice-grid">
              {practiceSpaces.map((space) => {
                const Icon = space.icon;
                return (
                  <article className="surface-card atlas-practice-card" key={space.href}>
                    <span className="atlas-practice-icon"><Icon aria-hidden="true" size={20} /></span>
                    <h3>{space.title}</h3>
                    <p>{space.description}</p>
                    <Link href={space.href}>
                      {space.label} <ArrowRight aria-hidden="true" size={15} />
                    </Link>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="container atlas-closing">
          <div>
            <p className="eyebrow">Start with a question</p>
            <h2>Build knowledge that<br /><span>travels with you.</span></h2>
            <p>Choose a subject, follow the ideas, and put them to work.</p>
          </div>
          <ButtonLink href="#learning-paths">
            Find your learning path <ArrowRight aria-hidden="true" size={16} />
          </ButtonLink>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container site-footer-inner">
          <span>© {new Date().getFullYear()} Algorithm Atlas</span>
          <span>Learn deeply. Think clearly. Build confidently.</span>
        </div>
      </footer>
    </>
  );
}
