# M2 Lesson Reading Experience

Published DSA lessons are statically generated at `/learn/dsa/[module]/[lesson]`. The course overview links directly to each published lesson.

The initial renderer deliberately supports a constrained Markdown subset used by the authored lesson files: headings, paragraphs, ordered and unordered lists, inline code, emphasis, strong text, fenced code blocks, and display-math source blocks. It does not evaluate MDX JSX, raw HTML, embedded imports, or executable expressions. This is a safer interim rendering boundary than evaluating arbitrary MDX.

Lesson pages include course navigation, metadata, previous/next lesson links, and a section index. Content paths are validated by the content engine and checked again against the content root before filesystem reads.

This renderer is intentionally not a full MDX implementation and does not typeset mathematical expressions. A future increment can introduce a vetted MDX compiler and KaTeX with an explicit component allowlist and sanitizer policy.
