// Small text helper shared by the correctness check, the leak filter and the fallback.

const NUMBER_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];

// Number words that matter for the answer in other languages. Indian scripts have no word boundaries to rely on.
const OTHER_NUMBER_WORDS: [RegExp, string][] = (
  [
    ["तीन|তিন|மூன்று", "3"], ["चार|চার|நான்கு", "4"], ["पाँच|पांच|পাঁচ|ஐந்து", "5"], ["छह|छः|ছয়|ஆறு", "6"],
    ["\\b(tres|trois|drei)\\b", "3"], ["\\b(cuatro|quatre|vier)\\b", "4"], ["\\b(cinco|cinq|fünf)\\b", "5"], ["\\b(seis|sechs)\\b", "6"],
  ] as const
).map(([source, digit]) => [new RegExp(source.normalize("NFKC"), "g"), digit]);

// Lowercases text and turns number words into digits, so "index five" reads as "index 5".
export function normalizeText(text: string): string {
  let result = text.normalize("NFKC").toLowerCase().replace(/[’‘]/g, "'");
  NUMBER_WORDS.forEach((word, digit) => {
    result = result.replace(new RegExp("\\b" + word + "\\b", "g"), String(digit));
  });
  for (const [pattern, digit] of OTHER_NUMBER_WORDS) result = result.replace(pattern, ` ${digit} `);
  // Devanagari, Bengali and Tamil digits become 0-9. Each script's digits start at its own zero.
  return result.replace(/[०-९০-৯௦-௯]/g, (d) => String((d.charCodeAt(0) - 0x0966) % 128));
}
