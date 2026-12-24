import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BookOpen, ChartNoAxesCombined } from "lucide-react";
import { statisticalTechniquesRegistry as registry } from "@/lib/curriculum";
import { CourseProgressPanel } from "@/components/course-progress-panel";
import { SiteHeader } from "@/components/site-header";
import { Eyebrow, SurfaceCard } from "@/components/ui/primitives";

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
          <Link href="/" className="course-back-link"><ArrowLeft aria-hidden="true" size={14} /> Back to courses</Link>
          <section className="course-hero">
            <Eyebrow>Course / Quantitative foundations</Eyebrow>
            <h1 className="course-title">Statistical<br />Techniques</h1>
            <p className="course-description">{registry.course.description}</p>
            <div className="course-meta">
              <span><BookOpen aria-hidden="true" size={14} /> {registry.domains.length} learning domains</span>
              <span><ChartNoAxesCombined aria-hidden="true" size={14} /> {publishedLessons.length} lessons</span>
              <span>Concepts · Worked examples · Exam practice</span>
            </div>
          </section>
          <CourseProgressPanel lessons={publishedLessons.map((lesson) => ({ id: lesson.id }))} />
          <SurfaceCard className="principle-card"><div><Eyebrow>Interactive tools</Eyebrow><h2 className="principle-title">Calculate, inspect and verify.</h2><p className="principle-description">Use validated tools for descriptive statistics, probability distributions, confidence intervals and regression.</p><Link href="/courses/statistical-techniques/calculators">Open statistical calculators →</Link></div><ChartNoAxesCombined aria-hidden="true" size={30} color="var(--color-accent)" /></SurfaceCard>
          <SurfaceCard className="principle-card"><div><Eyebrow>Past-paper practice</Eyebrow><h2 className="principle-title">Practise the question patterns that actually appeared.</h2><p className="principle-description">Work through all fourteen units with paraphrased past-paper-derived questions, full solutions and targeted remediation.</p><Link href="/courses/statistical-techniques/question-bank">Open the PYQ question bank →</Link></div><BookOpen aria-hidden="true" size={30} color="var(--color-accent)" /></SurfaceCard>
          <SurfaceCard className="principle-card"><div><Eyebrow>Quick reference</Eyebrow><h2 className="principle-title">Formulas, assumptions and method selection</h2><p className="principle-description">Review the key equations across all fourteen units, with notes on when each method is appropriate.</p><Link href="/courses/statistical-techniques/formula-reference">Open the statistical formula reference →</Link></div><BookOpen aria-hidden="true" size={30} color="var(--color-accent)" /></SurfaceCard>
          <SurfaceCard className="principle-card">
            <div>
              <Eyebrow>Outcome-driven learning</Eyebrow>
              <h2 className="principle-title">Understand the method. Show every step. Interpret the result.</h2>
              <p className="principle-description">Each unit combines the underlying idea, notation and assumptions, worked numerical examples, common mistakes, and independent practice. Numerical answers are not treated as complete until the reasoning is visible.</p>
            </div>
            <ChartNoAxesCombined aria-hidden="true" size={30} color="var(--color-accent)" />
          </SurfaceCard>
          <section className="course-curriculum" aria-labelledby="curriculum-title">
            <Eyebrow>Curriculum</Eyebrow>
            <h2 id="curriculum-title" className="course-section-title">Four domains, fourteen units</h2>
            <div className="module-list">
              {registry.domains.map((domain) => (
                <SurfaceCard className="module-card" key={domain.id}>
                  <span className="module-number">{String(domain.sequence).padStart(2, "0")}</span>
                  <div>
                    <h3 className="module-title">{domain.title}</h3>
                    <p className="module-topics">{domain.description}</p>
                    <div className="course-lesson-links">
                      {registry.modules.filter((module) => module.domainId === domain.id).map((module) => (
                        <div key={module.id} className="stat-unit-group">
                          <strong>{module.title}</strong>
                          {registry.getLessonsForModule(module.id).filter((lesson) => lesson.status === "published").map((lesson) => (
                            <p key={lesson.id}><Link href={registry.getLessonRoute(lesson.id) ?? "#"}>{lesson.title}</Link><span>{lesson.estimatedMinutes} min</span></p>
                          ))}
                          <small>{module.topicLabels.join(" · ")}</small>
                        </div>
                      ))}
                    </div>
                  </div>
                  <span className="module-level">{domain.level}</span>
                </SurfaceCard>
              ))}
            </div>
          </section>
          <SurfaceCard className="principle-card">
            <div>
              <Eyebrow>Assessment readiness</Eyebrow>
              <h2 className="principle-title">Practice recall, calculations and full written solutions.</h2>
              <p className="principle-description">A strong score requires more than recognising a formula. Learn to identify the right method, state assumptions, show calculations clearly and explain conclusions in context.</p>
            </div>
            <BookOpen aria-hidden="true" size={30} color="var(--color-accent)" />
          </SurfaceCard>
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
