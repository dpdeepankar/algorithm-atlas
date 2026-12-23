import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Braces,
  ChartNoAxesCombined,
  Network,
} from "lucide-react";
import { dsaModules, dsaRegistry } from "@/lib/curriculum";
import { CourseProgressPanel } from "@/components/course-progress-panel";
import { SiteHeader } from "@/components/site-header";
import {
  ButtonLink,
  Eyebrow,
  SurfaceCard,
} from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Data Structures & Algorithms",
  description:
    "A complete progression through data structures, algorithm design, mathematical foundations, and practical implementation.",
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
              Build deep understanding of data structures and algorithms, from memory representation and correctness proofs to advanced trees, graph algorithms, external storage, and practical implementation.
            </p>
            <div className="course-meta">
              <span>
                <BookOpen aria-hidden="true" size={14} /> {dsaRegistry.domains.length} learning domains
              </span>
              <span>
                <Braces aria-hidden="true" size={14} /> {dsaModules.length} modules
              </span>
              <span>
                <ChartNoAxesCombined aria-hidden="true" size={14} /> Theory and practicals
              </span>
            </div>
          </section>

          <CourseProgressPanel lessons={dsaRegistry.lessons.filter((lesson) => lesson.status === "published").map((lesson) => ({ id: lesson.id }))} />

          <SurfaceCard className="principle-card">
            <div>
              <Eyebrow>One coherent curriculum</Eyebrow>
              <h2 className="principle-title">Learn the concept, then prove you can use it.</h2>
              <p className="principle-description">The sequence combines mathematical foundations, canonical data-structure and algorithm lessons, advanced academic topics, and interactive practicals. Overlapping concepts are taught once and reused wherever they apply.</p>
              <p className="principle-description"><Link href="/patterns">Explore the 20 algorithmic patterns</Link> as a companion reference to the core lessons.</p>
            </div>
            <Network aria-hidden="true" size={30} color="var(--color-accent)" />
          </SurfaceCard>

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
                    <p className="module-topics">
                      {module.lessonCount} {module.lessonCount === 1 ? "lesson" : "lessons"} currently published
                    </p>
                    <ul className="course-lesson-links">
                      {dsaRegistry.getLessonsForModule(module.registryId).filter((lesson) => lesson.status === "published").map((lesson) => {
                        const parent = dsaRegistry.getModule(lesson.moduleId);
                        return (
                          <li key={lesson.id}>
                            <Link href={`/learn/dsa/${parent?.slug}/${lesson.slug}`}>
                              {lesson.title}
                            </Link>
                            <span>{lesson.estimatedMinutes} min</span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                  <span className="module-level">{module.level}</span>
                </SurfaceCard>
              ))}
            </div>
          </section>

          <section className="course-curriculum" aria-labelledby="domains-title">
            <Eyebrow>Learning domains</Eyebrow>
            <h2 id="domains-title" className="course-section-title">
              How the curriculum is organised
            </h2>
            <div className="module-list">
              {dsaRegistry.domains.map((domain) => (
                <SurfaceCard className="module-card" key={domain.id}>
                  <span className="module-number">{String(domain.sequence).padStart(2, "0")}</span>
                  <div>
                    <h3 className="module-title">{domain.title}</h3>
                    <p className="module-topics">{domain.description}</p>
                    <p className="module-topics">
                      {dsaRegistry.getModulesForDomain(domain.id).length} modules
                    </p>
                  </div>
                  <span className="module-level">{domain.level}</span>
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
