import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import patternsIndex from "../../../../content/algorithmic-patterns/index.json";
import dsaManifest from "../../../../content/courses/dsa/manifest.json";
import { PatternCatalog } from "@/components/pattern-catalog";
import { SiteHeader } from "@/components/site-header";
import { Eyebrow } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Algorithmic Patterns Atlas",
  description: "A separately indexed, theory-linked guide to reusable algorithmic problem-solving patterns.",
};

const theoryLessons = dsaManifest.lessons.map((lesson) => ({
  id: lesson.id,
  title: lesson.title,
  slug: lesson.slug,
  moduleSlug: dsaManifest.modules.find((module) => module.id === lesson.moduleId)?.slug ?? "",
}));

export default function PatternsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <div className="container course-page">
          <Link href="/courses/dsa" className="course-back-link"><ArrowLeft aria-hidden="true" size={14} /> DSA theory curriculum</Link>
          <section className="course-hero">
            <Eyebrow>Independent curriculum / Pattern recognition</Eyebrow>
            <h1 className="course-title">Algorithmic<br />Patterns Atlas</h1>
            <p className="course-description">{patternsIndex.description} Each pattern links back to the theory that justifies its use.</p>
            <div className="course-meta"><span>{patternsIndex.patterns.length} stable pattern records</span><span>Independent index</span><span>Search and local progress</span></div>
          </section>
          <PatternCatalog patterns={patternsIndex.patterns} theoryLessons={theoryLessons} />
        </div>
      </main>
      <footer className="site-footer"><div className="container site-footer-inner"><span>© {new Date().getFullYear()} Algorithm Atlas</span><span>Recognise, model, prove, implement.</span></div></footer>
    </>
  );
}
