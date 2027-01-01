// Keep the focused field intact, then share bounded excerpts of other fields.
// Truncation is explicit; the saved project remains available to read_project.
export function briefContext(brief, field) {
  const result = {};
  let remaining = 8000;
  for (const key of [field, ...Object.keys(brief).filter(k => k !== field)]) {
    const value = brief[key];
    if (typeof value !== 'string' || !value) continue;
    const limit = Math.min(4000, remaining - key.length - 10);
    if (limit < 40) break;
    let excerpt = value.length > limit ? value.slice(0, limit - 20) + ' [excerpt truncated]' : value;
    // JSON escaping can make serialized text much larger than its character count.
    while (JSON.stringify({ [key]: excerpt }).length > remaining && excerpt.length > 40) {
      excerpt = excerpt.slice(0, Math.floor(excerpt.length / 2)) + ' [excerpt truncated]';
    }
    if (JSON.stringify({ [key]: excerpt }).length > remaining) break;
    result[key] = excerpt;
    remaining -= JSON.stringify({ [key]: excerpt }).length;
  }
  return result;
}