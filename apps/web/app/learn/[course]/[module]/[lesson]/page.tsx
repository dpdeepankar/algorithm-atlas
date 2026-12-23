import { readFileSync } from "node:fs";
import { isAbsolute, relative, resolve, sep } from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, BookOpen, Clock3 } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { Eyebrow } from "@/components/ui/primitives";
import { LessonMarkdown } from "@/components/lesson-markdown";
import { LessonLearningActions } from "@/components/lesson-learning-actions";
import { curriculumRegistries, dsaRegistry, getCurriculumRegistry, getLegacyLessonRoute } from "@/lib/curriculum";

type RouteParams = { course: string; module: string; lesson: string };

const relatedLabs: Record<string, { label: string; href: string }[]> = {
  "dsa-lesson-skip-lists": [{ label: "Skip-list operations", href: "/labs/skip-list" }],
  "dsa-lesson-scapegoat-trees": [{ label: "Scapegoat Tree", href: "/labs/scapegoat-tree" }],
  "dsa-lesson-binary-tries": [{ label: "Binary Trie", href: "/labs/binary-trie" }],
  "dsa-lesson-gr-scc": [{ label: "Strongly Connected Components", href: "/labs/strongly-connected-components" }],
  "dsa-lesson-multi-key-sorting": [{ label: "Stable Multi-Key Sorting", href: "/labs/multi-key-sorting" }],
  "dsa-lesson-external-sorting": [{ label: "External Merge Sort", href: "/labs/external-sorting" }],
  "dsa-lesson-file-concepts": [{ label: "File Organisation", href: "/labs/file-organization" }],
  "dsa-lesson-sequential-direct-files": [{ label: "File Organisation", href: "/labs/file-organization" }],
  "dsa-lesson-indexed-sequential-files": [{ label: "File Organisation", href: "/labs/file-organization" }],
  "ignou-mcs208-u01-analysis": [{ label: "Algorithm analysis and operation counts", href: "/labs/ignou-complexity-analysis" }],
  "dsa-lesson-ds05": [{ label: "interactive Singly Linked List", href: "/labs/linked-list" }],
  "dsa-lesson-ds04": [{ label: "Naive substring search", href: "/labs/string-search" }],
  "dsa-lesson-f08": [{ label: "Linear Search", href: "/labs/linear-search" }, { label: "Binary Search", href: "/labs/binary-search" }],
  "dsa-lesson-f09": [{ label: "Bubble Sort", href: "/labs/bubble-sort" }, { label: "Selection Sort", href: "/labs/selection-sort" }, { label: "Insertion Sort", href: "/labs/insertion-sort" }],
  "dsa-lesson-f10": [{ label: "Bubble Sort", href: "/labs/bubble-sort" }, { label: "Selection Sort", href: "/labs/selection-sort" }, { label: "Insertion Sort", href: "/labs/insertion-sort" }],
  "dsa-lesson-f11": [{ label: "Merge Sort", href: "/labs/merge-sort" }, { label: "Quicksort", href: "/labs/quick-sort" }],
  "dsa-lesson-f12": [{ label: "Merge Sort", href: "/labs/merge-sort" }, { label: "Quicksort", href: "/labs/quick-sort" }],
  "dsa-lesson-tr04": [{ label: "Binary Search Tree", href: "/labs/binary-search-tree" }],
  "dsa-lesson-tr06": [{ label: "Binary Search Tree", href: "/labs/binary-search-tree" }],
  "dsa-lesson-tr07": [{ label: "AVL Tree", href: "/labs/avl-tree" }],
  "dsa-lesson-tr08": [{ label: "Red-Black Tree", href: "/labs/red-black-tree" }],
  "dsa-lesson-tr09": [{ label: "Binary Heap & Priority Queue", href: "/labs/binary-heap" }],
  "dsa-lesson-tr10": [{ label: "Binary Heap & Priority Queue", href: "/labs/binary-heap" }],
  "dsa-lesson-tr11": [{ label: "Binary Heap & Priority Queue", href: "/labs/binary-heap" }],
  "dsa-lesson-tr12": [{ label: "Trie & Prefix Search", href: "/labs/trie" }],
  "dsa-lesson-gr04": [{ label: "Breadth-First Search", href: "/labs/breadth-first-search" }],
  "dsa-lesson-gr05": [{ label: "Depth-First Search", href: "/labs/depth-first-search" }],
  "dsa-lesson-gr09": [{ label: "Topological Sort", href: "/labs/topological-sort" }],
  "dsa-lesson-go03": [{ label: "Dijkstra", href: "/labs/dijkstra" }],
  "dsa-lesson-go04": [{ label: "Bellman-Ford", href: "/labs/bellman-ford" }],
  "dsa-lesson-go05": [{ label: "Floyd-Warshall", href: "/labs/floyd-warshall" }],
  "dsa-lesson-go08": [{ label: "Prim and Kruskal", href: "/labs/minimum-spanning-tree" }],
  "dsa-lesson-go09": [{ label: "Prim and Kruskal", href: "/labs/minimum-spanning-tree" }],
  "ignou-mcs208-u02-arrays-pointers-structures": [{ label: "Array memory and sparse representation", href: "/labs/ignou-array-memory" }],
  "ignou-mcs208-u03-list-adt-array": [{ label: "List representations and pointer operations", href: "/labs/ignou-linked-lists" }],
  "ignou-mcs208-u03-linked-list-variants": [{ label: "List representations and pointer operations", href: "/labs/ignou-linked-lists" }],
  "ignou-mcs208-u03-skip-lists": [{ label: "Skip-list search, insertion and deletion", href: "/labs/ignou-skip-list" }],
  "ignou-mcs208-u04-stacks": [{ label: "Stack ADT and multiple stacks", href: "/labs/ignou-stacks" }],
  "ignou-mcs208-u05-queues": [{ label: "Queues, circular queues and deques", href: "/labs/ignou-queues" }],
  "ignou-mcs208-u06-tree-adt": [{ label: "Binary tree recursive and iterative traversals", href: "/labs/ignou-tree-traversals" }],
  "ignou-mcs208-u06-traversals": [{ label: "Binary tree recursive and iterative traversals", href: "/labs/ignou-tree-traversals" }, { label: "Binary Search Tree operations", href: "/labs/binary-search-tree" }],
  "ignou-mcs208-u07-avl": [{ label: "AVL insertion", href: "/labs/avl-tree" }],
  "ignou-mcs208-u07-rb-aa": [{ label: "Red-Black Tree", href: "/labs/red-black-tree" }],
  "ignou-mcs208-u08-graph-models": [{ label: "Breadth-First Search lab", href: "/labs/breadth-first-search" }, { label: "Depth-First Search lab", href: "/labs/depth-first-search" }, { label: "Topological Sort lab", href: "/labs/topological-sort" }, { label: "Strongly Connected Components lab", href: "/labs/strongly-connected-components" }],
  "ignou-mcs208-u08-shortest-paths": [{ label: "Dijkstra shortest-path lab", href: "/labs/dijkstra" }, { label: "Bellman-Ford shortest-path lab", href: "/labs/bellman-ford" }, { label: "Floyd-Warshall all-pairs lab", href: "/labs/floyd-warshall" }],
  "ignou-mcs208-u08-mst": [{ label: "Minimum Spanning Tree lab", href: "/labs/minimum-spanning-tree" }],
  "ignou-mcs208-u08-scc": [{ label: "Strongly Connected Components lab", href: "/labs/strongly-connected-components" }],
  "ignou-mcs208-u09-searching": [{ label: "Linear Search lab", href: "/labs/linear-search" }, { label: "Binary Search lab", href: "/labs/binary-search" }],
  "ignou-mcs208-u09-internal-sorting": [{ label: "Bubble Sort lab", href: "/labs/bubble-sort" }, { label: "Selection Sort lab (extension)", href: "/labs/selection-sort" }, { label: "Insertion Sort lab", href: "/labs/insertion-sort" }, { label: "Quick Sort lab", href: "/labs/quick-sort" }, { label: "Two-way Merge Sort lab", href: "/labs/merge-sort" }, { label: "Heap Sort lab", href: "/labs/heap-sort" }, { label: "Binary Heap operations lab", href: "/labs/binary-heap" }],
  "ignou-mcs208-u09-multi-key": [{ label: "Stable Multi-Key Sorting lab", href: "/labs/multi-key-sorting" }],
  "ignou-mcs208-u09-external": [{ label: "External Merge Sort lab", href: "/labs/external-sorting" }],
  "ignou-mcs208-u10-hash-functions": [{ label: "Hash Table and Index Mapping lab", href: "/labs/hash-table" }],
  "ignou-mcs208-u10-collisions": [{ label: "Hash Table Collision Resolution lab", href: "/labs/hash-table" }],
  "ignou-mcs208-u10-load-factor": [{ label: "Hash Table Rehashing lab", href: "/labs/hash-table" }],
  "ignou-mcs208-u11-scapegoat": [{ label: "Scapegoat Tree visualizer", href: "/labs/scapegoat-tree" }],
  "ignou-mcs208-u11-binary-trie": [{ label: "Binary Trie visualizer", href: "/labs/binary-trie" }, { label: "Character Trie and Prefix Search (reused DSA lab)", href: "/labs/trie" }],
};

function findLesson(params: RouteParams) {
  const registry = getCurriculumRegistry(params.course);
  if (!registry) return undefined;
  const lesson = registry.lessons.find((item) => {
    const parent = registry.getModule(item.moduleId);
    return parent?.slug === params.module && item.slug === params.lesson && item.status === "published";
  });
  return lesson ? { registry, lesson } : undefined;
}

export function generateStaticParams() {
  return curriculumRegistries.flatMap((registry) => registry.lessons.filter((lesson) => lesson.status === "published").flatMap((lesson) => {
    const parent = registry.getModule(lesson.moduleId);
    return parent ? [{ course: registry.course.slug, module: parent.slug, lesson: lesson.slug }] : [];
  }));
}

export async function generateMetadata({ params }: { params: Promise<RouteParams> }): Promise<Metadata> {
  const routeParams = await params;
  const legacyRoute = getLegacyLessonRoute(routeParams.course, routeParams.module, routeParams.lesson);
  if (legacyRoute) redirect(legacyRoute);
  const result = findLesson(routeParams);
  if (result) return { title: result.lesson.title, description: result.lesson.summary };
  const legacyRoute = getLegacyLessonRoute(routeParams.course, routeParams.module, routeParams.lesson);
  const canonicalSlug = legacyRoute?.split("/").at(-1);
  const canonicalLesson = dsaRegistry.lessons.find((lesson) => lesson.slug === canonicalSlug);
  return canonicalLesson ? { title: canonicalLesson.title, description: canonicalLesson.summary } : {};
}
export default async function LessonPage({ params }: { params: Promise<RouteParams> }) {
  const routeParams = await params;
  const result = findLesson(routeParams);
  if (!result) notFound();
  const { registry, lesson } = result;
  const lessonModule = registry.getModule(lesson.moduleId);
  const domain = registry.getDomain(lesson.domainId);
  if (!lessonModule || !domain) notFound();

  const contentRoot = resolve(process.cwd(), "../../content");
  const absolutePath = resolve(contentRoot, lesson.contentPath);
  const relativePath = relative(contentRoot, absolutePath);
  if (relativePath === ".." || relativePath.startsWith(".." + sep) || isAbsolute(relativePath)) notFound();

  let source: string;
  try {
    source = readFileSync(absolutePath, "utf8");
  } catch {
    notFound();
  }

  const moduleLessons = registry.getLessonsForModule(lessonModule.id).filter((item) => item.status === "published");
  const currentIndex = registry.lessons.findIndex((item) => item.id === lesson.id);
  const previous = registry.lessons.slice(0, currentIndex).reverse().find((item) => item.status === "published");
  const nextCandidate = registry.lessons[currentIndex + 1];
  const next = nextCandidate?.status === "published" ? nextCandidate : undefined;
  const previousModule = previous ? registry.getModule(previous.moduleId) : undefined;
  const nextModule = next ? registry.getModule(next.moduleId) : undefined;
  const firstLine = source.split(/\r?\n/, 1)[0];
  const lessonBody = firstLine === "# " + lesson.title ? source.slice(firstLine.length).replace(/^\r?\n+/, "") : source;
  const headings = lessonBody.split("\n").filter((line) => /^##\s+/.test(line)).map((line) => line.replace(/^##\s+/, ""));
  const courseHref = "/courses/dsa";
  const courseLabel = "DSA";
  const markdownLabLinks = [...lessonBody.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)].map((match) => ({
    label: match[1].trim().toLowerCase(),
    href: match[2],
  }));
  const supplementalLabs = (relatedLabs[lesson.id] ?? []).filter((lab) => {
    const expectedLabel = lab.label.trim().toLowerCase();
    return !markdownLabLinks.some((link) => link.href === lab.href && (link.label === expectedLabel || link.label === expectedLabel + " lab"));
  });

  return (
    <>
      <SiteHeader />
      <main id="main-content" className="container lesson-layout">
        <aside className="lesson-sidebar" aria-label="Course lessons">
          <Link href={courseHref} className="course-back-link"><ArrowLeft size={13} /> {courseLabel} curriculum</Link>
          <h2 className="lesson-sidebar-title" style={{ marginTop: 18 }}>Course contents</h2>
          {registry.modules.map((item) => (
            <div className="lesson-nav-group" key={item.id}>
              <span className="lesson-nav-group-title">{item.title}</span>
              {registry.getLessonsForModule(item.id).filter((entry) => entry.status === "published").map((entry) => (
                <Link key={entry.id} className="lesson-nav-link" aria-current={entry.id === lesson.id ? "page" : undefined}
                  href={registry.getLessonRoute(entry.id) ?? "#"}>{entry.title}</Link>
              ))}
            </div>
          ))}
        </aside>

        <article className="lesson-main">
          <nav className="lesson-breadcrumb" aria-label="Breadcrumb">
            <Link href={courseHref}>{courseLabel}</Link><span>/</span><span>{domain.title}</span><span>/</span><span>{lessonModule.title}</span>
          </nav>
          <header className="lesson-header">
            <Eyebrow>{domain.title} / {lesson.difficulty}</Eyebrow>
            <h1 className="lesson-title">{lesson.title}</h1>
            <p className="lesson-summary">{lesson.summary}</p>
            <div className="lesson-meta">
              <span><Clock3 size={13} /> {lesson.estimatedMinutes} min read</span>
              <span><BookOpen size={13} /> Lesson {moduleLessons.findIndex((item) => item.id === lesson.id) + 1} of {moduleLessons.length} in module</span>
            </div>
            <LessonLearningActions lessonId={lesson.id} />
          </header>
          <LessonMarkdown source={lessonBody} />
          {supplementalLabs.length > 0 ? (
            <section className="lesson-related-labs" aria-labelledby="related-labs-title">
              <h2 id="related-labs-title">Explore in the interactive lab</h2>
              <p>Use the visual trace to test the concept after studying its representation and correctness argument.</p>
              <div>{supplementalLabs.map((lab) => <Link className="button-secondary" href={lab.href} key={lab.href}>{lab.label} lab</Link>)}</div>
            </section>
          ) : null}
          <nav className="lesson-pagination" aria-label="Lesson navigation">
            {previous && previousModule ? <Link href={registry.getLessonRoute(previous.id) ?? "#"}><span>← Previous lesson</span><br />{previous.title}</Link> : <span />}
            {next && nextModule ? <Link href={registry.getLessonRoute(next.id) ?? "#"}><span>Next lesson →</span><br />{next.title}</Link> : <Link href={courseHref}>Back to curriculum →</Link>}
          </nav>
        </article>

        <aside className="lesson-toc">
          <nav aria-label="On this page">
            <h2 className="lesson-sidebar-title">On this page</h2>
            {headings.map((heading) => <a href={"#" + heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")} key={heading}>{heading}</a>)}
          </nav>
        </aside>
      </main>
    </>
  );
}
