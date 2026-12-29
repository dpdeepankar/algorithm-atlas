import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { Eyebrow } from "@/components/ui/primitives";
import blocks from "../../../../../../../../content/courses/dbms/block-assessments.json";
import bank from "../../../../../../../../content/courses/dbms/question-bank.json";
import { DbmsUnitAssessment } from "@/components/dbms-unit-assessment";

type Props = { params: Promise<{ block: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { block: slug } = await params;
  const assessment = blocks.blocks.find((item) => item.slug === slug);
  return { title: assessment ? `${assessment.title} Assessment | DBMS` : "DBMS Block Assessment" };
}

export default async function DbmsBlockAssessmentPage({ params }: Props) {
  const { block: slug } = await params;
  const assessment = blocks.blocks.find((item) => item.slug === slug);
  if (!assessment) notFound();
  const questions = assessment.questionIds.map((id) =>
    bank.units.flatMap((unit) => unit.questions).find((question) => question.id === id),
  );
  if (questions.length !== 8 || questions.some((question) => !question)) notFound();

  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <div className="container course-page">
          <Link href="/courses/dbms/assessments/blocks" className="course-back-link"><ArrowLeft aria-hidden="true" size={14} /> Back to block assessments</Link>
          <section className="course-hero">
            <Eyebrow>Timed assessment / Block {String(assessment.block).padStart(2, "0")}</Eyebrow>
            <h1 className="course-title">{assessment.title}</h1>
            <p className="course-description">Attempt all eight questions within {assessment.durationMinutes} minutes. Solutions unlock after submission or when the timer expires.</p>
          </section>
          <div className="dbms-assessment-instructions">
            <h2>Instructions</h2>
            <ol>{assessment.instructions.map((instruction, index) => <li key={index}>{instruction}</li>)}</ol>
          </div>
          <DbmsUnitAssessment
            unit={assessment.block}
            scopeLabel="Block"
            title={assessment.title}
            durationMinutes={assessment.durationMinutes}
            maxMarks={assessment.maxMarks}
            questions={questions.filter((question): question is NonNullable<typeof question> => Boolean(question))}
          />
        </div>
      </main>
    </>
  );
}
