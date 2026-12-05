// Cleans learner input before anything else reads it.

// Removes control characters (keeping tabs and new lines), invisible characters that could hide
// words from the injection check, and surrounding spaces. Look-alike letters are normalised.
export function sanitizeMessage(raw: string): string {
  return raw
    .normalize("NFKC")
    .replace(/[\u0000-\u0008\u000B-\u001F\u007F­​-‏‪-‮⁠-⁤﻿]/g, "")
    .trim();
}
