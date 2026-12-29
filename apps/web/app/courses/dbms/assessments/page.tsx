import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Clock3, FileCheck2 } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { Eyebrow, SurfaceCard } from "@/components/ui/primitives";
import assessments from "../../../../../../content/courses/dbms/assessments.json";

export const metadata: Metadata = {
  title: "DBMS Unit Assessments | Database Management Systems",
  description: "Sixteen timed unit assessments with worked solutions and self-review guidance.",
};

export default function DbmsAssessmentsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <div className="container course-page">
          <Link href="/courses/dbms" className="course-back-link"><ArrowLeft aria-hidden="true" size={14} /> Back to Database Management Systems</Link>
          <section className="course-hero">
            <Eyebrow>Assessment / Unit-wise</Eyebrow>
            <h1 className="course-title">Unit<br />Assessments</h1>
            <p className="course-description">Sixteen timed practice assessments. Attempt each unit independently, submit to reveal the worked solutions, then review the reasoning rather than merely checking whether your final line looks familiar.</p>
            <div className="course-meta">
              <span><FileCheck2 aria-hidden="true" size={14} /> {assessments.units.length} assessments</span>
              <span><Clock3 aria-hidden="true" size={14} /> 75 minutes each</span>
              <span>Responses are not saved</span>
            </div>
          </section>
          <SurfaceCard className="principle-card">
            <div>
              <Eyebrow>How to use these assessments</Eyebrow>
              <h2 className="principle-title">Attempt first. Review the reasoning second.</h2>
              <p className="principle-description">Each assessment contains four questions selected from the unit-wise worked-practice bank. The countdown is local to this page. Submitting or reaching zero unlocks the model answers. Responses are held in browser memory only and disappear when you leave or refresh the page.</p>
              <p className="principle-description">These are original curriculum-practice items, not past-paper questions. Use the marking guidance as a self-review aid; no score or readiness estimate is stored.</p>
            </div>
          </SurfaceCard>
          <section className="course-curriculum" aria-labelledby="unit-assessment-list">
            <Eyebrow>16 units · 4 questions each</Eyebrow>
            <h2 id="unit-assessment-list" className="course-section-title">Choose a unit</h2>
            <div className="module-list">
              {assessments.units.map((unit) => (
                <SurfaceCard className="module-card" key={unit.unit}>
                  <span className="module-number">{String(unit.unit).padStart(2, "0")}</span>
                  <div>
                    <h3 className="module-title">{unit.title}</h3>
                    <p className="module-topics">{unit.questionIds.length} questions · {unit.maxMarks} marks · {unit.durationMinutes} minutes</p>
                    <Link className="course-assessment-link" href={`/courses/dbms/assessments/${unit.slug}`}>Open unit assessment</Link>
                  </div>
                </SurfaceCard>
              ))}
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
