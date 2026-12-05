// Cleans learner input before anything else reads it.

// Removes control characters (keeping tabs and new lines) and surrounding spaces.
export function sanitizeMessage(raw: string): string {
  return raw.replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, "").trim();
}
