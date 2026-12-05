// Small text helper shared by the correctness check, the leak filter and the fallback.

const NUMBER_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];

// Number words that matter for the answer in Hindi and Spanish. They have no word boundaries to rely on in Hindi.
const OTHER_NUMBER_WORDS: [RegExp, string][] = [
  [/तीन/g, "3"], [/चार/g, "4"], [/पाँच|पांच/g, "5"], [/छह|छः/g, "6"],
  [/\btres\b/g, "3"], [/\bcuatro\b/g, "4"], [/\bcinco\b/g, "5"], [/\bseis\b/g, "6"],
];

// Lowercases text and turns number words into digits, so "index five" reads as "index 5".
export function normalizeText(text: string): string {
  let result = text.toLowerCase().replace(/[’‘]/g, "'");
  NUMBER_WORDS.forEach((word, digit) => {
    result = result.replace(new RegExp("\\b" + word + "\\b", "g"), String(digit));
  });
  for (const [pattern, digit] of OTHER_NUMBER_WORDS) result = result.replace(pattern, ` ${digit} `);
  // Devanagari digits become 0-9.
  return result.replace(/[०-९]/g, (d) => String(d.charCodeAt(0) - 0x0966));
}
