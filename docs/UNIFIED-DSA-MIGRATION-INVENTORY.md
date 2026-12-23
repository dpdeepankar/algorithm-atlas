# Unified DSA Curriculum Migration Inventory

Status: inventory and migration design; no product files changed in this phase.
Baseline main: `69bf0bc37a2f9d54d89e5536705ccca024255a80`.

## Architecture target

There is one course (`dsa`), one ordered learning sequence, one progress model, and one search catalog. Supplemental academic material is merged into canonical DSA lessons or added as new DSA lessons only where a genuine outcome is absent. Practical experiences are registered in the same course sequence after their theory prerequisites. The independent 20-pattern index remains discoverable from DSA but is not a second course.

## Repository inventory

The recursive Git tree at the baseline contains 310 paths.

| Surface | Current inventory | Migration action |
|---|---:|---|
| Course route pages | 2: `/courses/dsa`, `/courses/ignou-mcs-208` | Retain DSA; redirect former route to DSA |
| Dynamic lesson route | 1 shared route: `/learn/[course]/[module]/[lesson]` | Preserve old course URLs with route alias resolution |
| Course manifests | 2 | Consolidate into `content/courses/dsa/manifest.json` |
| Core DSA manifest | 64 published lesson records | Preserve all 64 IDs and content paths |
| Supplemental manifest | 29 lesson records across 12 modules | Merge by outcome; preserve old IDs as aliases where distinct content must be retained |
| Physical DSA MDX | 66 | Preserve all; specifically retain `f03-asymptotic-analysis.mdx` and `f05-correctness-and-invariants.mdx` |
| Supplemental MDX | 29 | Move or retain content under DSA paths without deleting source until references and aliases are verified |
| Independent patterns | 20 entries | Preserve index and surface from DSA |
| Supplemental practical manifest | 20 proposed session records plus 4 supplemental practice entries | Convert to course-integrated lab records; do not claim official session numbering |
| Search | DSA search catalog plus supplemental registry/search integration | One unified DSA catalog |
| Progress | Local storage key `algorithm-atlas-learning-progress-v1`; arrays of lesson IDs | Preserve existing IDs; alias legacy IDs to canonical IDs during read/migration |
| Bookmarks | Same progress record and ID arrays | Preserve and canonicalize IDs without dropping entries |
| Labs | Shared `/labs/[algorithm]` route and catalog; 39 paths matching lab-related naming | Keep shared lab routes; register course sequence/prerequisite associations |
| E2E | 13 browser specs including milestone specs and navigation/search | Replace separate-course assumptions with unified DSA journeys |
| Docs | 51 paths under docs/README/AGENTS categories | Rewrite active product docs; historical git messages remain immutable |

## Route, identity and persistence inventory

- Course routes: `apps/web/app/courses/dsa/page.tsx` and `apps/web/app/courses/ignou-mcs-208/page.tsx`.
- Curriculum registry: `apps/web/lib/curriculum.ts` currently imports two manifests and exposes two registries.
- Lesson rendering: `apps/web/app/learn/[course]/[module]/[lesson]/page.tsx` resolves a course slug through the registry.
- Progress persistence: `apps/web/components/learning-progress-provider.tsx` stores completed and bookmarked lesson IDs under `algorithm-atlas-learning-progress-v1`.
- Search sources: `content/courses/dsa/search-catalog.json`, curriculum lessons, and the shared search implementation.
- Lab registration: `apps/web/lib/lab-catalog.ts`, `content/courses/ignou-mcs-208/lab-manifest.json`, shared lab route and individual lab components.
- Navigation: `apps/web/components/site-header.tsx`, home page, course pages, lesson links, and course selector/search controls.
- Tests: `apps/web/lib/curriculum.test.ts`, `learning-progress.test.ts`, `search.test.ts`, `patterns.test.ts`, engine tests, and `.github/e2e/*.spec.cjs`.

## Topic-level coverage and canonical merge plan

| Supplemental outcome | Existing DSA coverage | Decision |
|---|---|---|
| Algorithm analysis, storage/runtime complexity | F02, asymptotic analysis, time/space complexity | Merge examples and exercises into canonical foundation lessons |
| Arrays, pointers, structures, sparse matrices, polynomial representation | Memory representation, arrays, dynamic arrays, strings | Extend array/memory lessons for sparse matrices and polynomial representations; add no duplicate array course |
| List ADT, array-backed lists, linked-list variants | Arrays, linked lists | Merge list ADT and array-backed implementation into canonical array/list lessons; preserve distinct linked-list depth |
| Skip lists | No equivalent dedicated core lesson/lab identified | Genuine gap: add a DSA lesson and paired practical after linked-list/search foundations |
| Stacks and multiple stacks | Stack lesson and stack lab | Extend canonical stack lesson/lab for multiple-stack layouts |
| Queues, circular queues, deques, priority queues | Queue and priority-queue lessons/labs | Merge circular queue/deque outcomes into canonical queue lesson; retain priority queues in heap/priority sequence |
| Tree ADT, binary representation and traversals | Tree fundamentals, binary trees, traversal lessons | Merge representation and iterative/recursive traversal depth into canonical lessons |
| AVL, red-black, AA, B-tree, splay, scapegoat | AVL and red-black; supplemental advanced tree lessons | Extend AVL/RB lessons; add B-tree, splay, AA and scapegoat only where coverage audit confirms absent |
| Graph representations, traversal, connectivity, SCC, shortest paths, MST | Graph core and graph optimization lessons | Merge supplemental depth into canonical graph lessons; preserve SCC practical |
| Linear/binary search; internal sorting; heap sort | Existing search and sort lessons/labs | Extend canonical searching/sorting lessons; heap sort remains its own explicit algorithm trace |
| Multi-key and external sorting | No equivalent core lessons | Genuine gaps: add lessons and paired practicals in sorting sequence |
| Hash functions, collision strategies, load factor, rehashing | Hashing fundamentals, collision resolution, engineering lesson/lab | Extend canonical hashing lessons and lab for quadratic/double hashing and tombstones |
| Binary tries, X-Fast and Y-Fast tries | Character trie lesson; no integer predecessor structures | Extend trie foundations and add dedicated advanced integer-trie lesson/lab if coverage is not already present |
| File concepts, sequential/direct/indexed sequential organisation | No core file-organisation sequence | Genuine gap: add a DSA file-structures module and practicals after hashing and external sorting |

This matrix is a migration hypothesis based on manifest titles, IDs, existing lab catalog paths and lesson inventory. Each lesson body and lab engine must be inspected before a merge is declared complete.

## Ordering and dependency corrections

The supplemental manifest currently encodes some artificial linear prerequisites (for example, searching depends on SCC; hashing depends on external sorting). These must be replaced by conceptual dependencies, not retained merely to preserve source ordering.

Proposed high-level order:
1. Mathematical foundations, modelling, analysis, correctness.
2. Memory representation, arrays, strings, list ADT, linked lists, skip lists.
3. Stacks, queues, deques, priority queues.
4. Trees, traversals, BST, balancing, heaps, tries and advanced tree families.
5. Graph representation, traversal, connectivity, DAGs, SCC, shortest paths and spanning trees.
6. Searching and internal sorting; multi-key sorting; external sorting.
7. Hash functions, collision resolution, load factor, rehashing and advanced hashing where required.
8. File organisation and indexed/sequential access.
9. Algorithm design paradigms and integrated problem solving, with cross-links to the independent pattern index.

Actual lesson prerequisites must be a DAG and should be narrower than this domain-level outline.

## Safe migration sequence

1. Keep this inventory as the baseline and add automated assertions for 64 existing core IDs, 20 patterns and both legacy files.
2. Create a unified DSA manifest with stable existing IDs, canonical lesson mappings, aliases for former route/module/lesson identities, and explicit sequence/prerequisite edges.
3. Move supplemental lesson content into DSA content paths in small batches. Do not delete source files until every inbound reference, route, search record and progress key is migrated and tested.
4. Consolidate labs into DSA manifest associations; preserve lab route slugs and existing engine IDs.
5. Make `curriculum.ts`, search, course page and lesson route resolve one DSA registry.
6. Redirect `/courses/ignou-mcs-208` and legacy `/learn/ignou-mcs-208/...` URLs to canonical DSA destinations while preserving query/hash where framework support permits.
7. Migrate stored completion/bookmark IDs with a versioned, idempotent alias map. Unknown IDs must be retained, not discarded.
8. Remove the second course from navigation, learner-facing content and active docs. Historical commit messages are not rewritten.
9. Validate route compatibility, progress/bookmark migration, search, all lab links, responsive navigation, accessibility, and the full CI suite.

## Risks and acceptance gates

- A blind concatenation would create 93 lesson records with duplicate concepts and an incoherent sequence. It is explicitly rejected.
- Renaming IDs risks learner progress and bookmarks. Existing core IDs are immutable; supplemental IDs remain aliases until migration tests prove safe canonical mapping.
- Deleting the old course directory too early risks broken URLs, progress, bookmarks and search. Retain content until the alias and inbound-reference audit passes.
- The two unreferenced legacy DSA MDX files are preservation assets, not cleanup candidates.
- Practical session numbering is a proposed learning sequence, not verified official numbering. No claim of official exercise mapping is permitted.
- Every new practical must follow its theory and be delivered in the same PR as that theory.
- No learner-facing surface or active documentation may expose the former institution/course identity after migration.

## Acceptance criteria

- Exactly one learner-facing course and one DSA curriculum registry.
- All 64 original DSA lesson IDs remain published.
- Every genuinely missing academic outcome has a canonical DSA lesson, with duplicate outcomes merged.
- All practicals are discoverable inside DSA and ordered after prerequisite theory.
- Independent 20-pattern index remains intact and naturally linked from DSA.
- Both legacy MDX files remain in the repository.
- Old lesson URLs and persisted progress/bookmarks remain compatible.
- One search catalog and no parallel progress model.
- No former institutional/course identity in learner-facing UI or active docs.
- Lint, typecheck, unit tests, production build and Playwright pass on exact PR head and main after merge.
