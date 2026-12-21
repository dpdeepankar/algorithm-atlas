# M5.1: Reproducible Seeded Inputs

## Objective

Make algorithm experiments reproducible across reloads and shareable through a URL. A seed is part of the experiment configuration, not merely a UI convenience.

## Generator contract

The framework-independent algorithm engine exports \`generateArrayInput(config)\`:

- \`seed\`: unsigned 32-bit integer, including zero.
- \`size\`: integer from 1 through 40, matching the snapshot trace limit.
- \`min\` and \`max\`: inclusive safe-integer bounds, with \`min <= max\`.
- \`generator\`: versioned identifier, currently \`mulberry32-v1\`.

The generator uses a deterministic Mulberry32 pseudo-random number generator. Equal generator version, seed, size, and bounds produce the same values. The algorithm engine does not use browser APIs or ambient randomness.

The generator identifier is deliberately versioned. If its implementation or integer mapping changes in the future, existing experiment URLs must continue to identify the original generator semantics rather than silently changing their inputs.

## URL contract

A lab URL can include:

\`?seed=12345&size=8&min=10&max=99&generator=mulberry32-v1\`

Opening the URL reconstructs the input. Generating a new input updates the current URL using the History API without a page reload. Existing unrelated query parameters are preserved.

Binary Search sorts the generated values in ascending order before building its trace. The original generated sequence is deterministic, and the visualized search input satisfies the algorithm's precondition.

## Validation and failure behavior

Invalid seeds, sizes, bounds, incomplete URLs, and unsupported generator versions are rejected. Invalid manual input does not replace the currently displayed array. The current trace size cap remains 40 because events retain full snapshots.

## Security and limitations

Seeds are reproducibility identifiers, not secrets or cryptographic randomness. Mulberry32 is not suitable for security-sensitive tokens, authentication, or cryptographic use. URL parameters are untrusted input and are validated before generation.

The current UI exposes integer bounds and array size. Complexity metadata and algorithm traces are unchanged. This milestone does not introduce learner code execution or general-purpose random-number services.

## Verification

Unit tests cover deterministic output, changed seeds, zero and maximum seeds, inclusive bounds, maximum size, and invalid configurations. Playwright tests cover URL restoration, generation and reload, Binary Search ordering, and invalid-bound handling.
