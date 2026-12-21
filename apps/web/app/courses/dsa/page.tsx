import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Braces,
  ChartNoAxesCombined,
  Network,
} from "lucide-react";
import { dsaModules } from "@/lib/curriculum";
import { SiteHeader } from "@/components/site-header";
import {
  ButtonLink,
  Eyebrow,
  SurfaceCard,
} from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Data Structures & Algorithms",
  description:
    "A rigorous, structured learning path for data structures and algorithms.",
};

export default function DsaCoursePage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
      <div className="container course-page">
        <Link href="/" className="course-back-link">
          <ArrowLeft aria-hidden="true" size={14} />
          Back to home
        </Link>

        <section className="course-hero">
          <Eyebrow>Course / Engineering fundamentals</Eyebrow>
          <h1 className="course-title">
            Data Structures
            <br />&amp; Algorithms
          </h1>
          <p className="course-description">
            Develop the ability to reason about computational problems, select
            the right abstractions, design correct algorithms, and defend
            their performance characteristics.
          </p>
          <div className="course-meta">
            <span>
              <BookOpen aria-hidden="true" size={14} /> 6 learning domains
            </span>
            <span>
              <Braces aria-hidden="true" size={14} /> Implementation-led
            </span>
            <span>
              <ChartNoAxesCombined aria-hidden="true" size={14} /> Analysis-focused
            </span>
          </div>
        </section>

        <section className="course-curriculum" aria-labelledby="curriculum-title">
          <Eyebrow>Curriculum</Eyebrow>
          <h2 id="curriculum-title" className="course-section-title">
            A deliberate progression
          </h2>
          <div className="module-list">
            {dsaModules.map((module) => (
              <SurfaceCard className="module-card" key={module.id}>
                <span className="module-number">{module.id}</span>
                <div>
                  <h3 className="module-title">{module.title}</h3>
                  <p className="module-topics">{module.topics.join(" · ")}</p>
                </div>
                <span className="module-level">{module.level}</span>
              </SurfaceCard>
            ))}
          </div>
        </section>

        <SurfaceCard className="principle-card">
          <div>
            <Eyebrow>Learning principle</Eyebrow>
            <h2 className="principle-title">
              Understand why before learning how.
            </h2>
            <p className="principle-description">
              Lessons, visual labs, implementations, and analytical exercises
              will connect each concept.
            </p>
          </div>
          <Network
            aria-hidden="true"
            size={30}
            color="var(--color-accent)"
          />
        </SurfaceCard>

        <div style={{ marginTop: 26 }}>
          <ButtonLink href="/" variant="secondary">
            <ArrowLeft aria-hidden="true" size={14} /> Back to platform
          </ButtonLink>
        </div>
      </div>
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
