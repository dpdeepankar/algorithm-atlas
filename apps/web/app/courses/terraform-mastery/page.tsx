import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BookOpen, Layers3, ShieldCheck } from "lucide-react";
import { terraformMasteryRegistry as registry } from "@/lib/curriculum";
import { CourseProgressPanel } from "@/components/course-progress-panel";
import { SiteHeader } from "@/components/site-header";
import { Eyebrow, SurfaceCard } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Terraform Mastery",
  description: "A structured progression from Terraform foundations to enterprise architecture, production engineering, provider development and Terraform Core contribution.",
};

export default function TerraformMasteryCoursePage() {
  const publishedLessons = registry.lessons.filter((lesson) => lesson.status === "published");
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <div className="container course-page">
          <Link href="/" className="course-back-link"><ArrowLeft aria-hidden="true" size={14} /> Back to home</Link>
          <section className="course-hero">
            <Eyebrow>Course / Infrastructure engineering</Eyebrow>
            <h1 className="course-title">Terraform<br />Mastery</h1>
            <p className="course-description">{registry.course.description}</p>
            <div className="course-meta">
              <span><Layers3 aria-hidden="true" size={14} /> {registry.modules.length} learning levels</span>
              <span><BookOpen aria-hidden="true" size={14} /> {publishedLessons.length} lessons published</span>
              <span><ShieldCheck aria-hidden="true" size={14} /> Architecture · Security · Reliability</span>
            </div>
          </section>
          <CourseProgressPanel lessons={publishedLessons.map((lesson) => ({ id: lesson.id }))} />
          <SurfaceCard className="principle-card">
            <div>
              <Eyebrow>Frozen curriculum</Eyebrow>
              <h2 className="principle-title">From infrastructure fundamentals to Terraform engineering.</h2>
              <p className="principle-description">The complete eight-level scope is fixed. Lessons will be published progressively without expanding or replacing the approved curriculum. Each lesson connects first principles, implementation, internals, production trade-offs, failure modes and practical engineering.</p>
            </div>
            <Layers3 aria-hidden="true" size={30} color="var(--color-accent)" />
          </SurfaceCard>
          <section className="course-curriculum" aria-labelledby="curriculum-title">
            <Eyebrow>Eight-level progression</Eyebrow>
            <h2 id="curriculum-title" className="course-section-title">The complete course scope</h2>
            <div className="module-list">
              {registry.modules.map((module, index) => {
                const lessons = registry.getLessonsForModule(module.id).filter((lesson) => lesson.status === "published");
                return (
                  <SurfaceCard className="module-card" key={module.id}>
                    <span className="module-number">{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="module-title">{module.title}</h3>
                      <p className="module-topics">{module.topicLabels.join(" · ")}</p>
                      {lessons.length > 0 ? (
                        <ul className="course-lesson-links">
                          {lessons.map((lesson) => (
                            <li key={lesson.id}>
                              <Link href={registry.getLessonRoute(lesson.id) ?? "#"}>{lesson.title}</Link>
                              <span>{lesson.estimatedMinutes} min</span>
                            </li>
                          ))}
                        </ul>
                      ) : <p className="module-topics">Lessons will be published in sequence.</p>}
                    </div>
                    <span className="module-level">{module.level}</span>
                  </SurfaceCard>
                );
              })}
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
