# M39 — Bit Manipulation Theory and Practical Lab

## Objective
Close the gap recorded by M38 with a dedicated, published theory lesson and a paired interactive lab. This is a new canonical DSA lesson, not a replacement for the binary-trie lesson.

## Theory coverage
- Fixed-width unsigned representations and leading zeroes.
- AND, OR, XOR, NOT, left shift and logical right shift.
- Set, clear, toggle and test masks.
- Two's-complement signedness, arithmetic versus logical shift, overflow and JavaScript's signed 32-bit Number bitwise coercion.
- Population count, clearing/isolating the lowest set bit and power-of-two checks.
- Subset enumeration and bitmask dynamic programming, including exponential state-space limits.
- Preconditions, implementation pitfalls, and when ordinary sets/arrays are safer.

## Interactive practical
The Bit Manipulation lab supports 8-, 16- and 32-bit unsigned values, AND/OR/XOR/NOT, shifts, set/clear/toggle/test operations, bit-position display, population count, and a bounded three-element subset enumerator. The engine uses BigInt internally and masks results to the selected width, avoiding JavaScript Number bitwise signed coercion.

## Curriculum integration
A new module under the existing algorithm-design domain contains the lesson. The canonical DSA lesson count increases from 75 to 76; the module count increases from 10 to 11; the practical count increases from 18 to 19. The independent AP-BM-17 pattern links to the dedicated lesson.

## Validation gates
- Unit tests cover width validation, unsigned high-bit handling, all operator families, fixed-width complement, shifts, population count, and subset enumeration bounds.
- Curriculum tests verify the lesson, module, academic coverage mapping, pattern reference and lab-to-lesson mapping.
- CI must pass lint, typecheck, unit tests, production build and Playwright on the exact PR head before merge.
