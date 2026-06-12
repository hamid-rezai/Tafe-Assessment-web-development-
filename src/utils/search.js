import { searchIndex } from "../data/content.jsx";

// Common spoken filler words that shouldn't influence matching, so phrases like
// "go to the contact section" still resolve to the right place.
const FILLER_WORDS = new Set([
  "go",
  "to",
  "the",
  "me",
  "show",
  "take",
  "open",
  "please",
  "navigate",
  "find",
  "search",
  "for",
  "a",
  "an",
  "of",
  "want",
  "see",
  "page",
  "link",
  "can",
  "you",
  "i",
]);

/**
 * Finds the best-matching section for a free-form (typed or spoken) query.
 * Scores each entry by exact/substring/token overlap and returns the highest
 * scorer, or null when nothing meaningfully matches.
 */
export function findSection(rawQuery) {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return null;

  const tokens = q.split(/\s+/).filter((token) => token && !FILLER_WORDS.has(token));

  let best = null;
  let bestScore = 0;

  for (const entry of searchIndex) {
    let score = 0;

    for (const keyword of entry.keywords) {
      if (q === keyword) score += 100;
      else if (q.includes(keyword)) score += 20 + keyword.length;
      else if (keyword.includes(q) && q.length >= 3) score += 10;

      for (const token of tokens) {
        if (token === keyword) score += 15;
        else if (keyword.includes(token) && token.length >= 3) score += 5;
        else if (token.includes(keyword) && keyword.length >= 3) score += 5;
      }
    }

    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }

  return bestScore > 0 ? best : null;
}
