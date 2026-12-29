import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Code2, Database, ListChecks } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { Eyebrow, SurfaceCard } from "@/components/ui/primitives";
import practicals from "../../../../../../content/courses/dbms/practicals/sessions.json";

export const metadata: Metadata = {
  title: "DBMS Practical Companion | Database Management Systems",
  description: "Ten guided database practical sessions with PostgreSQL examples, expected results and verification steps.",
};

export default function DbmsPracticalsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <div className="container course-page dbms-practicals-page">
          <Link href="/courses/dbms" className="course-back-link"><ArrowLeft aria-hidden="true" size={14} /> Back to Database Management Systems</Link>
          <section className="course-hero">
            <Eyebrow>Practice / Database laboratory</Eyebrow>
            <h1 className="course-title">DBMS Practical Companion</h1>
            <p className="course-description">Ten guided sessions move from schema design and data manipulation to joins, query plans, procedural SQL and transaction behaviour. Examples target PostgreSQL 16; other database products may need syntax changes.</p>
            <div className="course-meta">
              <span><Database aria-hidden="true" size={14} /> {practicals.sessions.length} DBMS sessions</span>
              <span><Code2 aria-hidden="true" size={14} /> PostgreSQL 16</span>
              <span>Use a disposable local database</span>
            </div>
          </section>
          <SurfaceCard className="principle-card">
            <div>
              <Eyebrow>Safe practice</Eyebrow>
              <h2 className="principle-title">Inspect, execute, verify, then explain.</h2>
              <p className="principle-description">Run the sessions in order in one disposable PostgreSQL 16 practice database. Reset that database before starting the sequence again. Read each mutation predicate before executing it. The examples are dialect-specific and are not presented as tested equivalents for other database products.</p>
            </div>
            <ListChecks aria-hidden="true" size={30} color="var(--color-accent)" />
          </SurfaceCard>
          <section className="course-curriculum" aria-labelledby="practical-sessions">
            <Eyebrow>Guided laboratory</Eyebrow>
            <h2 id="practical-sessions" className="course-section-title">Ten practical sessions</h2>
            <div className="module-list">
              {practicals.sessions.map((session) => (
                <SurfaceCard className="module-card" key={session.id}>
                  <span className="module-number">{String(session.sequence).padStart(2, "0")}</span>
                  <div className="w-full min-w-0">
                    <h3 className="module-title">{session.title}</h3>
                    <p className="module-topics">{session.objectives.join(" · ")}</p>
                    <h4>Prerequisites</h4>
                    <ul>{session.prerequisites.map((item) => <li key={item}>{item}</li>)}</ul>
                    <h4>Preparation SQL</h4>
                    <pre className="overflow-x-auto rounded-lg p-4"><code>{session.setupSql.join("\n")}</code></pre>
                    <h4>Tasks</h4>
                    <ol>{session.tasks.map((item) => <li key={item}>{item}</li>)}</ol>
                    <h4>Worked SQL</h4>
                    <pre className="overflow-x-auto rounded-lg p-4"><code>{session.solutionSql.join("\n")}</code></pre>
                    <h4>Expected results</h4>
                    <ul>{session.expectedResults.map((item) => <li key={item}>{item}</li>)}</ul>
                    <h4>Common failures</h4>
                    <ul>{session.commonFailures.map((item) => <li key={item}>{item}</li>)}</ul>
                    <h4>Verification</h4>
                    <ul>{session.verification.map((item) => <li key={item}>{item}</li>)}</ul>
                    <h4>Check your reasoning</h4>
                    <p>{session.assessment}</p>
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
