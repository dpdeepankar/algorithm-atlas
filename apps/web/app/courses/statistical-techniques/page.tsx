import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BookOpen, Braces, ChartNoAxesCombined } from "lucide-react";
import { statisticalTechniquesRegistry as registry } from "@/lib/curriculum";
import { CourseProgressPanel } from "@/components/course-progress-panel";
import { SiteHeader } from "@/components/site-header";
import { ButtonLink, Eyebrow, SurfaceCard } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Statistical Techniques",
  description: "A structured course in descriptive statistics, probability, statistical inference, applied methods and sampling design.",
};

export default function StatisticalTechniquesPage() {
  const publishedLessons = registry.lessons.filter((lesson) => lesson.status === "published");
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <div className="container course-page">
          <Link href="/" className="course-back-link"><ArrowLeft aria-hidden="true" size={14} /> Back to home</Link>
          <section className="course-hero">
            <Eyebrow>Course / Quantitative foundations</Eyebrow>
            <h1 className="course-title">Statistical<br />Techniques</h1>
            <p className="course-description">{registry.course.description}</p>
            <div className="course-meta">
              <span><BookOpen aria-hidden="true" size={14} /> {registry.domains.length} learning domains</span>
              <span><Braces aria-hidden="true" size={14} /> {registry.modules.length} modules</span>
              <span><ChartNoAxesCombined aria-hidden="true" size={14} /> Theory and worked practice</span>
            </div>
          </section>

          <CourseProgressPanel lessons={publishedLessons.map((lesson) => ({ id: lesson.id }))} />

          <SurfaceCard className="principle-card">
            <div>
              <Eyebrow>One coherent curriculum</Eyebrow>
              <h2 className="principle-title">Understand the method, then apply it correctly.</h2>
              <p className="principle-description">Move from descriptive statistics and probability to inference, modelling, quality control and sampling design. Lessons, worked questions and calculation tools use the same notation and shared reading experience.</p>
              <p className="principle-description"><Link href="/courses/statistical-techniques/question-bank">Past-paper question bank</Link> · <Link href="/courses/statistical-techniques/formula-reference">Formula reference</Link> · <Link href="/courses/statistical-techniques/calculators">Statistical calculators</Link> · <Link href="/courses/statistical-techniques/cumulative-practice">Cumulative practice</Link></p>
            </div>
            <ChartNoAxesCombined aria-hidden="true" size={30} color="var(--color-accent)" />
          </SurfaceCard>

          <section className="course-curriculum" aria-labelledby="curriculum-title">
            <Eyebrow>Curriculum</Eyebrow>
            <h2 id="curriculum-title" className="course-section-title">A deliberate progression</h2>
            <div className="module-list">
              {registry.modules.map((module, index) => (
                <SurfaceCard className="module-card" key={module.id}>
                  <span className="module-number">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="module-title">{module.title}</h3>
                    <p className="module-topics">{module.topicLabels.join(" · ")}</p>
                    <p className="module-topics">{registry.getLessonsForModule(module.id).filter((lesson) => lesson.status === "published").length} lessons currently published</p>
                    <ul className="course-lesson-links">
                      {registry.getLessonsForModule(module.id).filter((lesson) => lesson.status === "published").map((lesson) => (
                        <li key={lesson.id}>
                          <Link href={registry.getLessonRoute(lesson.id) ?? "#"}>{lesson.title}</Link>
                          <span>{lesson.estimatedMinutes} min</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <span className="module-level">{module.level}</span>
                </SurfaceCard>
              ))}
            </div>
          </section>

          <section className="course-curriculum" aria-labelledby="domains-title">
            <Eyebrow>Learning domains</Eyebrow>
            <h2 id="domains-title" className="course-section-title">How the curriculum is organised</h2>
            <div className="module-list">
              {registry.domains.map((domain) => (
                <SurfaceCard className="module-card" key={domain.id}>
                  <span className="module-number">{String(domain.sequence).padStart(2, "0")}</span>
                  <div>
                    <h3 className="module-title">{domain.title}</h3>
                    <p className="module-topics">{domain.description}</p>
                    <p className="module-topics">{registry.modules.filter((module) => module.domainId === domain.id).length} modules</p>
                  </div>
                  <span className="module-level">{domain.level}</span>
                </SurfaceCard>
              ))}
            </div>
          </section>

          <SurfaceCard className="principle-card">
            <div>
              <Eyebrow>Learning principle</Eyebrow>
              <h2 className="principle-title">Show the reasoning. Check the assumptions. Interpret the result.</h2>
              <p className="principle-description">A numerical answer is incomplete without the method, assumptions, calculations and a conclusion stated in context.</p>
            </div>
            <ChartNoAxesCombined aria-hidden="true" size={30} color="var(--color-accent)" />
          </SurfaceCard>

          <div style={{ marginTop: 26 }}>
            <ButtonLink href="/" variant="secondary"><ArrowLeft aria-hidden="true" size={14} /> Back to platform</ButtonLink>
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
