import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BookOpenCheck, ClipboardList } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { Eyebrow, SurfaceCard } from "@/components/ui/primitives";
import guide from "../../../../../../content/courses/dbms/revision-guide.json";

export const metadata: Metadata = {
  title: "DBMS Revision and Quick Reference | Database Management Systems",
  description: "A unit-by-unit DBMS revision guide covering key rules, formulas, worked examples and exam-answer strategy.",
};

export default function DbmsRevisionPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <div className="container course-page dbms-revision-page">
          <Link href="/courses/dbms" className="course-back-link"><ArrowLeft aria-hidden="true" size={14} /> Back to Database Management Systems</Link>
          <section className="course-hero">
            <Eyebrow>Revision / Quick reference</Eyebrow>
            <h1 className="course-title">DBMS Revision<br />and Quick Reference</h1>
            <p className="course-description">{guide.description}</p>
            <div className="course-meta">
              <span><BookOpenCheck aria-hidden="true" size={14} /> {guide.units.length} units</span>
              <span><ClipboardList aria-hidden="true" size={14} /> {guide.units.reduce((total, unit) => total + unit.items.length, 0)} quick-reference entries</span>
              <span>Use alongside the full lessons</span>
            </div>
          </section>
          <SurfaceCard className="principle-card">
            <div>
              <Eyebrow>How to revise</Eyebrow>
              <h2 className="principle-title">Recall the rule. Work the example. Challenge the caveat.</h2>
              <p className="principle-description">This guide compresses the most reusable definitions, decision rules and calculation patterns. It is a revision aid, not a substitute for the full explanations, worked practice or timed assessments.</p>
            </div>
          </SurfaceCard>
          <section className="course-curriculum" aria-labelledby="revision-units-title">
            <Eyebrow>Unit-by-unit reference</Eyebrow>
            <h2 id="revision-units-title" className="course-section-title">Core rules and common traps</h2>
            <div className="module-list">
              {guide.units.map((unit) => (
                <SurfaceCard className="module-card" key={unit.unit}>
                  <span className="module-number">{String(unit.unit).padStart(2, "0")}</span>
                  <div className="stat-question-unit">
                    <h3 className="module-title">{unit.title}</h3>
                    <div className="stat-question-list">
                      {unit.items.map((item) => (
                        <article className="stat-question-card" key={item.label}>
                          <h4>{item.label}</h4>
                          <p>{item.rule}</p>
                          <p><strong>Example:</strong> {item.example}</p>
                          <p><strong>Watch for:</strong> {item.warning}</p>
                        </article>
                      ))}
                    </div>
                  </div>
                </SurfaceCard>
              ))}
            </div>
          </section>
          <section className="course-curriculum" aria-labelledby="exam-method-title">
            <Eyebrow>Answer construction</Eyebrow>
            <h2 id="exam-method-title" className="course-section-title">A repeatable exam method</h2>
            <SurfaceCard className="module-card">
              <ol className="course-lesson-links">
                {guide.examMethod.map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, "0")}</span><span>{step}</span></li>)}
              </ol>
            </SurfaceCard>
          </section>
          <SurfaceCard className="principle-card">
            <div>
              <Eyebrow>Continue learning</Eyebrow>
              <h2 className="principle-title">Revision is retrieval, not rereading.</h2>
              <p className="principle-description">Close this page and solve a question from memory. Then compare your reasoning with the worked answer and return to the relevant lesson when a step is unclear.</p>
              <p className="principle-description"><Link href="/courses/dbms/question-bank">Open unit-wise worked practice</Link> · <Link href="/courses/dbms/assessments">Attempt a timed unit assessment</Link> · <Link href="/courses/dbms/practice-papers">Attempt a full-length practice paper</Link></p>
            </div>
          </SurfaceCard>
        </div>
      </main>
    </>
  );
}
