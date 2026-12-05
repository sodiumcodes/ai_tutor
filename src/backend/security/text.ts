// Small text helper shared by the correctness check, the leak filter and the fallback.

const NUMBER_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];

// Lowercases text and turns number words into digits, so "index five" reads as "index 5".
export function normalizeText(text: string): string {
  let result = text.toLowerCase().replace(/[’‘]/g, "'");
  NUMBER_WORDS.forEach((word, digit) => {
    result = result.replace(new RegExp("\\b" + word + "\\b", "g"), String(digit));
  });
  return result;
}
