import type { CurriculumRegistry, Lesson } from "./types";

export type SearchKind = "course" | "domain" | "module" | "lesson" | "concept" | "algorithm";
export type SearchCatalogEntry = { id: string; kind: "concept" | "algorithm"; title: string; summary: string; aliases: string[]; tags: string[]; targetModuleId: string; targetLessonId?: string };
export type SearchResult = { id: string; kind: SearchKind; title: string; summary: string; href: string; score: number; matchedBy: "title" | "alias" | "metadata" };
type SearchDocument = Omit<SearchResult, "score" | "matchedBy"> & { aliases: string[]; keywords: string[] };

function normalize(value: string): string {
  return value.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}
function tokens(value: string): string[] { return normalize(value).split(/\s+/).filter(Boolean); }

export function buildSearchDocuments(registry: CurriculumRegistry, catalog: SearchCatalogEntry[]): SearchDocument[] {
  const documents: SearchDocument[] = [
    { id: registry.course.id, kind: "course", title: registry.course.title, summary: registry.course.description, href: "/courses/" + registry.course.slug, aliases: registry.course.slug === "dsa" ? ["DSA"] : [], keywords: [registry.course.title, registry.course.slug] },
    ...registry.domains.map((item) => ({ id: item.id, kind: "domain" as const, title: item.title, summary: item.description, href: "/courses/" + registry.course.slug, aliases: [], keywords: [item.level, item.slug] })),
    ...registry.modules.map((item) => ({ id: item.id, kind: "module" as const, title: item.title, summary: item.description, href: "/courses/" + registry.course.slug, aliases: [], keywords: [...item.topicLabels, item.level, item.slug] })),
    ...registry.lessons.filter((item: Lesson) => item.status === "published").map((item) => ({
      id: item.id, kind: "lesson" as const, title: item.title, summary: item.summary,
      href: registry.getLessonRoute(item.id) ?? ("/courses/" + registry.course.slug), aliases: [], keywords: [item.difficulty, ...item.conceptIds],
    })),
    ...catalog.map((item) => {
      const lesson = item.targetLessonId ? registry.getLesson(item.targetLessonId) : undefined;
      return { id: item.id, kind: item.kind, title: item.title, summary: item.summary,
        href: lesson && lesson.status === "published" ? registry.getLessonRoute(lesson.id) ?? ("/courses/" + registry.course.slug) : ("/courses/" + registry.course.slug),
        aliases: item.aliases, keywords: [...item.tags, item.targetModuleId] };
    }),
  ];
  return documents;
}

export function searchDocuments(documents: SearchDocument[], query: string, limit = 12): SearchResult[] {
  const queryTokens = tokens(query);
  if (queryTokens.length === 0) return [];
  const ranked: SearchResult[] = [];
  for (const document of documents) {
    const title = normalize(document.title);
    const aliases = document.aliases.map(normalize);
    const metadata = normalize([document.summary, ...document.keywords].join(" "));
    let score = 0;
    let matchedBy: SearchResult["matchedBy"] = "metadata";
    let allTokensMatched = true;
    for (const token of queryTokens) {
      let tokenScore = 0;
      let tokenMatch: SearchResult["matchedBy"] = "metadata";
      if (title === token) { tokenScore = 120; tokenMatch = "title"; }
      else if (title.startsWith(token)) { tokenScore = 95; tokenMatch = "title"; }
      else if (title.includes(token)) { tokenScore = 75; tokenMatch = "title"; }
      else if (aliases.some((alias) => alias === token || alias.startsWith(token))) { tokenScore = 105; tokenMatch = "alias"; }
      else if (aliases.some((alias) => alias.includes(token))) { tokenScore = 70; tokenMatch = "alias"; }
      else if (metadata.includes(token)) tokenScore = 25;
      if (tokenScore === 0) { allTokensMatched = false; break; }
      score += tokenScore;
      if (tokenScore >= 70 && (tokenMatch === "title" || tokenMatch === "alias")) matchedBy = tokenMatch;
    }
    if (allTokensMatched) ranked.push({ id: document.id, kind: document.kind, title: document.title, summary: document.summary, href: document.href, score, matchedBy });
  }
  return ranked.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title)).slice(0, limit);
}

export function searchCurriculum(registry: CurriculumRegistry, catalog: SearchCatalogEntry[], query: string, limit = 12): SearchResult[] {
  return searchDocuments(buildSearchDocuments(registry, catalog), query, limit);
}
