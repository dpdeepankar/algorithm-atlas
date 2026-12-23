import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BookOpen, FlaskConical } from "lucide-react";
import { CourseProgressPanel } from "@/components/course-progress-panel";
import { SiteHeader } from "@/components/site-header";
import { ButtonLink, Eyebrow, SurfaceCard } from "@/components/ui/primitives";
import { ignouModules, ignouRegistry } from "@/lib/curriculum";

export const metadata: Metadata = {
  title: "IGNOU BCA_NEW — MCS-208 and MCSL-209",
  description: "Syllabus-aligned Data Structures and Algorithms theory and practical learning for IGNOU BCA_NEW Semester 3.",
};

export default function IgnouMcs208CoursePage() {
  const publishedLessons = ignouRegistry.lessons.filter((lesson) => lesson.status === "published");
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <div className="container course-page">
          <Link href="/" className="course-back-link"><ArrowLeft aria-hidden="true" size={14} /> Back to home</Link>
          <section className="course-hero">
            <Eyebrow>IGNOU BCA_NEW / Semester 3</Eyebrow>
            <h1 className="course-title">Data Structures<br />&amp; Algorithms</h1>
            <p className="course-description">A syllabus-mapped course track for MCS-208 theory and MCSL-209 practical work. Learn the concept, inspect its representation, implement it, and analyse its behaviour.</p>
            <div className="course-meta">
              <span><BookOpen aria-hidden="true" size={14} /> MCS-208 · 4 credits</span>
              <span><FlaskConical aria-hidden="true" size={14} /> MCSL-209 · 2 credits</span>
              <span>12 theory units · 20 practical sessions</span>
            </div>
          </section>
          <CourseProgressPanel lessons={publishedLessons.map((lesson) => ({ id: lesson.id }))} />
          <section className="course-curriculum" aria-labelledby="curriculum-title">
            <Eyebrow>IGNOU syllabus coverage</Eyebrow>
            <h2 id="curriculum-title" className="course-section-title">Unit-by-unit learning path</h2>
            <p className="section-description">This track is being delivered incrementally. Only published lessons are counted as available; planned units are not falsely marked complete.</p>
            <div className="module-list">
              {ignouModules.map((module) => (
                <SurfaceCard className="module-card" key={module.registryId}>
                  <span className="module-number">{module.id}</span>
                  <div>
                    <h3 className="module-title">{module.title}</h3>
                    <p className="module-topics">{module.topics.join(" · ")}</p>
                    <p className="module-topics">{module.lessonCount} published lessons</p>
                    <ul className="course-lesson-links">
                      {ignouRegistry.getLessonsForModule(module.registryId).filter((lesson) => lesson.status === "published").map((lesson) => {
                        return <li key={lesson.id}><Link href={ignouRegistry.getLessonRoute(lesson.id) ?? "#"}>{lesson.title}</Link><span>{lesson.estimatedMinutes} min</span></li>;
                      })}
                    </ul>
                  </div>
                  <span className="module-level">{module.level}</span>
                </SurfaceCard>
              ))}
            </div>
          </section>
          <SurfaceCard className="principle-card">
            <div>
              <Eyebrow>Paired theory and practicals</Eyebrow>
              <h2 className="principle-title">Every milestone ships a lesson and its lab together.</h2>
              <p className="principle-description">The existing DSA course is reused as a prerequisite/reference where its outcomes match. IGNOU-specific topics remain visible here rather than being hidden inside unrelated lessons.</p>
              <div className="ignou-course-lab-links"><Link className="button-secondary" href="/labs/ignou-complexity-analysis">Open the MCSL-209 complexity lab</Link><Link className="button-secondary" href="/labs/ignou-array-memory">Open the MCSL-209 array memory lab</Link><Link className="button-secondary" href="/labs/ignou-linked-lists">Open the MCSL-209 list lab</Link><Link className="button-secondary" href="/labs/ignou-skip-list">Open the MCSL-209 skip-list lab</Link><Link className="button-secondary" href="/labs/ignou-stacks">Open the MCSL-209 stack lab</Link><Link className="button-secondary" href="/labs/ignou-queues">Open the MCSL-209 queue lab</Link><Link className="button-secondary" href="/labs/ignou-tree-traversals">Open the MCSL-209 tree traversal lab</Link><Link className="button-secondary" href="/labs/binary-search-tree">Open the BST operations lab</Link><Link className="button-secondary" href="/labs/avl-tree">Open the AVL insertion lab</Link><Link className="button-secondary" href="/labs/red-black-tree">Open the Red-Black Tree lab</Link><Link className="button-secondary" href="/labs/breadth-first-search">Open the BFS lab</Link><Link className="button-secondary" href="/labs/depth-first-search">Open the DFS lab</Link><Link className="button-secondary" href="/labs/topological-sort">Open the topological-sort lab</Link><Link className="button-secondary" href="/labs/strongly-connected-components">Open the SCC lab</Link><Link className="button-secondary" href="/labs/dijkstra">Open the Dijkstra lab</Link><Link className="button-secondary" href="/labs/bellman-ford">Open the Bellman-Ford lab</Link><Link className="button-secondary" href="/labs/floyd-warshall">Open the Floyd-Warshall lab</Link><Link className="button-secondary" href="/labs/minimum-spanning-tree">Open the Prim/Kruskal lab</Link><Link className="button-secondary" href="/labs/linear-search">Open the Linear Search lab</Link><Link className="button-secondary" href="/labs/binary-search">Open the Binary Search lab</Link><Link className="button-secondary" href="/labs/bubble-sort">Open the Bubble Sort lab</Link><Link className="button-secondary" href="/labs/selection-sort">Open the Selection Sort extension lab</Link><Link className="button-secondary" href="/labs/insertion-sort">Open the Insertion Sort lab</Link><Link className="button-secondary" href="/labs/quick-sort">Open the Quick Sort lab</Link><Link className="button-secondary" href="/labs/merge-sort">Open the Merge Sort lab</Link><Link className="button-secondary" href="/labs/heap-sort">Open the Heap Sort lab</Link><Link className="button-secondary" href="/labs/multi-key-sorting">Open the Multi-Key Sorting lab</Link><Link className="button-secondary" href="/labs/external-sorting">Open the External Sorting lab</Link></div>
            </div>
          </SurfaceCard>
          <div style={{ marginTop: 26 }}>
            <ButtonLink href="/courses/dsa" variant="secondary"><ArrowLeft aria-hidden="true" size={14} /> Explore the core DSA curriculum</ButtonLink>
          </div>
        </div>
      </main>
      <footer className="site-footer"><div className="container site-footer-inner"><span>© {new Date().getFullYear()} Algorithm Atlas</span><span>IGNOU BCA_NEW syllabus track.</span></div></footer>
    </>
  );
}
