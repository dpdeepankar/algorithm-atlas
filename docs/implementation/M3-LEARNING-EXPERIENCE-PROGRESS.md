# M3: Learning Experience and Progress

## Objective
Introduce learner-facing interactions on the published curriculum: explicit lesson completion, bookmarks, and a course-level progress summary.

## Scope
- Versioned and validated learning-progress model.
- Explicit learner-controlled completion toggles for published lessons.
- Independent bookmarks and a saved-lessons page.
- Course progress calculated against published lesson IDs only.
- Browser-local persistence with cross-tab storage synchronization.
- Accessible pressed states and a progressbar with numeric values.
- Unit and browser tests for state transitions, persistence, and learner journeys.

## Progress semantics
Completion is a learner's explicit check-off. It is not inferred from page views or time spent, and does not mean the learner has demonstrated proficiency. Proficiency and retention remain separate future signals and must be introduced through assessments and delayed retrieval, not guessed from completion.

## Persistence boundary
This increment uses versioned localStorage for anonymous, single-browser progress. It is not account-backed, cross-device, or a substitute for durable server persistence. The storage adapter is isolated behind a provider so a future authenticated repository can replace it without changing lesson controls.

Malformed, inaccessible, or unknown-version storage safely falls back to empty progress. No personal information is stored.

## Non-goals
- Authentication and account synchronization.
- Database schema or server persistence.
- Assessments, mastery scoring, spaced repetition, or retention metrics.
- Automatic completion based on scrolling or elapsed time.

## Acceptance criteria
- Learners can mark and unmark a published lesson as complete.
- Learners can bookmark and remove a bookmark independently.
- State survives reload and synchronizes across tabs where storage events are available.
- Course completion percentage uses published lesson IDs only.
- Saved lessons page lists only known published lessons and supports removal.
- Empty, loading, malformed-storage, and storage-unavailable states do not crash the app.
- Completion is clearly described as self-reported and distinct from proficiency.
