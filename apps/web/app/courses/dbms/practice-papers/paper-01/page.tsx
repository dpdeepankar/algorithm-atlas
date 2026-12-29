import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Clock3, FileCheck2 } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { Eyebrow } from "@/components/ui/primitives";
import { DbmsPracticePaperOne } from "@/components/dbms-practice-paper-one";

export const metadata: Metadata = {
  title: "Full Practice Paper 1 | Database Management Systems",
  description: "A timed original 3-hour, 100-mark DBMS practice paper with complete worked answers and marking guidance.",
};

export default function DbmsPracticePaperOnePage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <div className="container course-page">
          <Link href="/courses/dbms/practice-papers" className="course-back-link"><ArrowLeft aria-hidden="true" size={14} /> Back to full practice papers</Link>
          <section className="course-hero">
            <Eyebrow>Full-length assessment / Original practice</Eyebrow>
            <h1 className="course-title">Full Practice Paper 1</h1>
            <p className="course-description">A complete three-hour attempt in the 100-mark format. This is an original curriculum-practice paper, not an authentic past paper.</p>
            <div className="course-meta">
              <span><Clock3 aria-hidden="true" size={14} /> 180 minutes</span>
              <span><FileCheck2 aria-hidden="true" size={14} /> 100 marks</span>
              <span>Q1 compulsory · Any three of Q2–Q5</span>
            </div>
          </section>
          <DbmsPracticePaperOne />
        </div>
      </main>
    </>
  );
}
