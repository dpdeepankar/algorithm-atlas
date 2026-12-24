export type StringSearchEvent = {
  sequence: number;
  alignment: number;
  textIndex: number;
  patternIndex: number;
  matchedPrefix: number;
  message: string;
  matched: boolean;
};

export type StringSearchTrace = {
  text: string[];
  pattern: string[];
  events: StringSearchEvent[];
  matchIndex: number | null;
  comparisons: number;
};

/**
 * Naive substring search over Unicode code points.
 * This deliberately does not claim grapheme-cluster semantics: a visible
 * character may contain multiple code points (for example, a base letter
 * plus a combining mark).
 */
export function createNaiveStringSearchTrace(text: string, pattern: string): StringSearchTrace {
  const textUnits = Array.from(text);
  const patternUnits = Array.from(pattern);
  if (textUnits.length === 0) throw new Error("Text must contain at least one Unicode code point.");
  if (patternUnits.length === 0) throw new Error("Pattern must contain at least one Unicode code point.");
  if (textUnits.length > 60) throw new Error("Text must contain at most 60 Unicode code points.");
  if (patternUnits.length > 20) throw new Error("Pattern must contain at most 20 Unicode code points.");

  const events: StringSearchEvent[] = [];
  let comparisons = 0;
  let matchIndex: number | null = null;

  for (let alignment = 0; alignment <= textUnits.length - patternUnits.length; alignment += 1) {
    let matchedPrefix = 0;
    while (matchedPrefix < patternUnits.length) {
      const textIndex = alignment + matchedPrefix;
      const equal = textUnits[textIndex] === patternUnits[matchedPrefix];
      comparisons += 1;
      events.push({
        sequence: events.length,
        alignment,
        textIndex,
        patternIndex: matchedPrefix,
        matchedPrefix,
        matched: equal,
        message: equal
          ? "Match " + JSON.stringify(patternUnits[matchedPrefix]) + " at text index " + textIndex + "."
          : "Mismatch: " + JSON.stringify(textUnits[textIndex]) + " is not " + JSON.stringify(patternUnits[matchedPrefix]) + ". Shift the pattern one position.",
      });
      if (!equal) break;
      matchedPrefix += 1;
    }
    if (matchedPrefix === patternUnits.length) {
      matchIndex = alignment;
      break;
    }
  }

  return { text: textUnits, pattern: patternUnits, events, matchIndex, comparisons };
}
