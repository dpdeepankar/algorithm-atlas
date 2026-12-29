import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Clock3, FileCheck2 } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { Eyebrow, SurfaceCard } from "@/components/ui/primitives";
import blocks from "../../../../../../../content/courses/dbms/block-assessments.json";

export const metadata: Metadata = {
  title: "DBMS Block Assessments | Database Management Systems",
  description: "Four timed block assessments with worked solutions across the complete DBMS theory curriculum.",
};

export default function DbmsBlockAssessmentsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <div className="container course-page">
          <Link href="/courses/dbms" className="course-back-link"><ArrowLeft aria-hidden="true" size={14} /> Back to Database Management Systems</Link>
          <section className="course-hero">
            <Eyebrow>Assessment / Block-wise</Eyebrow>
            <h1 className="course-title">Block<br />Assessments</h1>
            <p className="course-description">Four cumulative practice assessments spanning the full course. Each combines questions from the units in its block and unlocks worked reasoning after submission or timeout.</p>
            <div className="course-meta">
              <span><FileCheck2 aria-hidden="true" size={14} /> {blocks.blocks.length} assessments</span>
              <span><Clock3 aria-hidden="true" size={14} /> 150 minutes each</span>
              <span>Responses are not saved</span>
            </div>
          </section>
          <SurfaceCard className="principle-card">
            <div>
              <Eyebrow>How to use these assessments</Eyebrow>
              <h2 className="principle-title">Work across the block, not just one topic.</h2>
              <p className="principle-description">Each assessment contains eight questions selected from the published unit-wise question bank. These are original curriculum-practice items, not authentic past-paper questions. Responses remain in browser memory only; no score or readiness estimate is stored.</p>
            </div>
          </SurfaceCard>
          <section className="course-curriculum" aria-labelledby="block-assessment-list">
            <Eyebrow>Four blocks · eight questions each</Eyebrow>
            <h2 id="block-assessment-list" className="course-section-title">Choose a block</h2>
            <div className="module-list">
              {blocks.blocks.map((block) => (
                <SurfaceCard className="module-card" key={block.block}>
                  <span className="module-number">{String(block.block).padStart(2, "0")}</span>
                  <div>
                    <h3 className="module-title">{block.title}</h3>
                    <p className="module-topics">{block.questionIds.length} questions · {block.maxMarks} marks · {block.durationMinutes} minutes</p>
                    <Link className="course-assessment-link" href={`/courses/dbms/assessments/blocks/${block.slug}`}>Open block assessment</Link>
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
