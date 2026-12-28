"use client";

import Link from "next/link";
import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import rawCatalog from "../../../content/courses/dsa/search-catalog.json";
import type { SearchCatalogEntry } from "../../../packages/content-engine/src/search";
import { buildSearchDocuments, searchDocuments } from "../../../packages/content-engine/src/search";
import { dbmsRegistry, dsaRegistry, statisticalTechniquesRegistry } from "@/lib/curriculum";

const catalog = rawCatalog as SearchCatalogEntry[];
const documents = [
  ...buildSearchDocuments(dsaRegistry, catalog),
  ...buildSearchDocuments(statisticalTechniquesRegistry, []),
  ...buildSearchDocuments(dbmsRegistry, []),
];
const kindLabels: Record<string, string> = { course: "Course", domain: "Domain", module: "Module", lesson: "Lesson", concept: "Concept", algorithm: "Algorithm" };

export function SearchExperience({ initialQuery = "" }: { initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const results = useMemo(() => searchDocuments(documents, query), [query]);
  const normalizedQuery = query.trim();
  return (
    <section className="search-experience" aria-label="Search learning content">
      <form className="search-form" role="search" onSubmit={(event) => event.preventDefault()}>
        <Search size={20} aria-hidden="true" />
        <label className="sr-only" htmlFor="atlas-search">Search courses, lessons, concepts, and algorithms</label>
        <input id="atlas-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try “DFS”, “Big O”, “probability”, “normalization”, or “SQL”…" autoComplete="off" />
        {query && <button type="button" className="search-clear" onClick={() => setQuery("")} aria-label="Clear search"><X size={17} /></button>}
        <kbd>Search</kbd>
      </form>
      <div className="search-results" aria-live="polite">
        {!normalizedQuery ? (
          <div className="search-hints"><p className="eyebrow">Explore the curriculum</p><p>Search by topic, abbreviation, concept, or algorithm name.</p><div><span>DFS</span><span>Big O</span><span>Dynamic programming</span><span>Hash map</span><span>Probability</span><span>SQL</span><span>Data independence</span></div></div>
        ) : results.length === 0 ? (
          <div className="search-empty"><h2>No results for “{normalizedQuery}”</h2><p>Try a shorter phrase, a common abbreviation, or a broader topic.</p></div>
        ) : (
          <>
            <p className="search-count">{results.length} {results.length === 1 ? "result" : "results"} for “{normalizedQuery}”</p>
            <ul className="search-result-list">
              {results.map((result) => <li key={result.id}><Link href={result.href} className="search-result-card">
                <span className="search-result-kind">{kindLabels[result.kind]}</span><span className="search-result-title">{result.title}</span>
                <span className="search-result-summary">{result.summary}</span><span className="search-result-match">{result.matchedBy === "alias" ? "Matched an alias" : result.matchedBy === "metadata" ? "Matched topic metadata" : "Title match"}</span>
              </Link></li>)}
            </ul>
          </>
        )}
      </div>
    </section>
  );
}
