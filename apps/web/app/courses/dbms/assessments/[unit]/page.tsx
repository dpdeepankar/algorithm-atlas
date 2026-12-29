import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { Eyebrow } from "@/components/ui/primitives";
import assessments from "../../../../../../../content/courses/dbms/assessments.json";
import bank from "../../../../../../../content/courses/dbms/question-bank.json";
import { DbmsUnitAssessment } from "@/components/dbms-unit-assessment";

type Props = { params: Promise<{ unit: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { unit: slug } = await params;
  const assessment = assessments.units.find((item) => item.slug === slug);
  return { title: assessment ? `${assessment.title} Assessment | DBMS` : "DBMS Unit Assessment" };
}

export default async function DbmsUnitAssessmentPage({ params }: Props) {
  const { unit: slug } = await params;
  const assessment = assessments.units.find((item) => item.slug === slug);
  if (!assessment) notFound();
  const sourceUnit = bank.units.find((item) => item.unit === assessment.unit);
  if (!sourceUnit) notFound();
  const selectedQuestions = assessment.questionIds.map((id) => sourceUnit.questions.find((question) => question.id === id));
  if (selectedQuestions.some((question) => !question)) notFound();
  const questions = selectedQuestions.filter((question): question is NonNullable<typeof question> => Boolean(question));

  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <div className="container course-page">
          <Link href="/courses/dbms/assessments" className="course-back-link"><ArrowLeft aria-hidden="true" size={14} /> Back to unit assessments</Link>
          <section className="course-hero">
            <Eyebrow>Timed assessment / Unit {String(assessment.unit).padStart(2, "0")}</Eyebrow>
            <h1 className="course-title">{assessment.title}</h1>
            <p className="course-description">Answer all four questions within {assessment.durationMinutes} minutes. Solutions unlock after submission or when the timer expires.</p>
          </section>
          <div className="dbms-assessment-instructions">
            <h2>Instructions</h2>
            <ol>{assessment.instructions.map((instruction, index) => <li key={index}>{instruction}</li>)}</ol>
          </div>
          <DbmsUnitAssessment
            unit={assessment.unit}
            title={assessment.title}
            durationMinutes={assessment.durationMinutes}
            maxMarks={assessment.maxMarks}
            questions={questions}
          />
        </div>
      </main>
    </>
  );
}
