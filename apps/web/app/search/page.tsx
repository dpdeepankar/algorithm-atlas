import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SearchExperience } from "@/components/search-experience";

export const metadata: Metadata = { title: "Search", description: "Search courses, lessons, concepts, and algorithms across Algorithm Atlas." };

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = "" } = await searchParams;
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="container search-page">
        <header className="search-page-header">
          <p className="eyebrow">Knowledge discovery</p>
          <h1>Find what you need to understand.</h1>
          <p>Search across all courses, lessons, concepts, and algorithm references.</p>
        </header>
        <SearchExperience initialQuery={q} />
      </main>
    </>
  );
}
