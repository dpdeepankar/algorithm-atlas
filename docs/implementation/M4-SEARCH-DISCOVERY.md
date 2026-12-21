# M4: Search and Discovery

## Objective
Make published curriculum content discoverable through one search experience backed by the curriculum registry and a small, explicit concept/algorithm alias catalogue.

## Scope
- Search course, domain, module, published lesson, concept, and algorithm records.
- Normalize case, punctuation, and diacritics.
- Resolve aliases such as DFS, BFS, BST, DP, Big O, and hash map.
- Rank title and alias matches ahead of broad metadata matches.
- Require all query tokens to match one result to avoid noisy partial matches.
- Provide accessible search input, clear action, live result region, useful suggestions, and empty state.
- Keep unpublished lessons out of the index.

## Architecture
- Curriculum entities are projected from the validated content registry.
- Concepts and algorithms without dedicated lesson entities live in content/courses/dsa/search-catalog.json.
- The search engine is framework-independent in packages/content-engine/src/search.ts.
- Search is performed locally against the small published DSA index. No external service or network request is required.
- The alias catalogue is content metadata, not a duplicate copy of curriculum structure.

## Ranking
Per token: exact title 120, alias exact/prefix 105, title prefix 95, title contains 75, alias contains 70, metadata 25. Multi-token queries require every token to match the same document. Results use a stable title tie-break.

## Boundaries and known limitations
- Search is limited to the current DSA content set; other learning tracks are not indexed.
- Concept/algorithm entries link to a published lesson when one exists, otherwise to the DSA course overview until dedicated concept and algorithm pages exist.
- This is an in-memory index suitable for current content scale, not a claim that PostgreSQL or a dedicated search service is unnecessary forever.
- Body text is not indexed in this increment. Indexing MDX source requires a content extraction pipeline rather than ad hoc browser parsing.
