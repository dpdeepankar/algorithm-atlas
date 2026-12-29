import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Clock3, FileCheck2 } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { Eyebrow, SurfaceCard } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Full Practice Papers | Database Management Systems",
  description: "Original timed three-hour DBMS practice papers with worked solutions and marking guidance.",
};

export default function DbmsPracticePapersPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <div className="container course-page">
          <Link href="/courses/dbms" className="course-back-link"><ArrowLeft aria-hidden="true" size={14} /> Back to Database Management Systems</Link>
          <section className="course-hero">
            <Eyebrow>Assessment / Full-length practice</Eyebrow>
            <h1 className="course-title">Full Practice Papers</h1>
            <p className="course-description">Original curriculum-practice papers aligned to the three-hour, 100-mark structure. These are generated practice materials, not authentic past papers.</p>
            <div className="course-meta"><span><FileCheck2 aria-hidden="true" size={14} /> 100 marks each</span><span><Clock3 aria-hidden="true" size={14} /> 180 minutes each</span></div>
          </section>
          <section className="course-curriculum" aria-labelledby="paper-list">
            <Eyebrow>Timed practice</Eyebrow>
            <h2 id="paper-list" className="course-section-title">Available papers</h2>
            <div className="module-list">
              <SurfaceCard className="module-card">
                <span className="module-number">01</span>
                <div>
                  <h3 className="module-title">Full Practice Paper 1</h3>
                  <p className="module-topics">Q1 compulsory (40 marks) · Any three of Q2–Q5 (20 marks each) · Complete worked answers and marking points</p>
                  <Link className="course-assessment-link" href="/courses/dbms/practice-papers/paper-01">Open full practice paper</Link>
                </div>
              </SurfaceCard>
              <SurfaceCard className="module-card">
                <span className="module-number">02</span>
                <div>
                  <h3 className="module-title">Full Practice Paper 2</h3>
                  <p className="module-topics">Q1 compulsory (40 marks) · Any three of Q2–Q5 (20 marks each) · 24 worked sub-questions</p>
                  <Link className="course-assessment-link" href="/courses/dbms/practice-papers/paper-02">Open full practice paper 2</Link>
                </div>
              </SurfaceCard>
              <SurfaceCard className="module-card">
                <span className="module-number">03</span>
                <div>
                  <h3 className="module-title">Full Practice Paper 3</h3>
                  <p className="module-topics">Q1 compulsory (40 marks) · Any three of Q2–Q5 (20 marks each) · 24 worked sub-questions</p>
                  <Link className="course-assessment-link" href="/courses/dbms/practice-papers/paper-03">Open full practice paper 3</Link>
                </div>
              </SurfaceCard>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
