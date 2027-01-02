// These are human-executed tools, never network or shell operations.
export const HUMAN_TOOLS = {
  ask_user: { title: 'Answer a question', hint: 'Share what you know. Say when something is uncertain.' },
  search_web: { title: 'Find information online', hint: 'Open the search below. Read a useful page, then paste the relevant text and its link here.' },
  inspect_page: { title: 'Read this page', hint: 'Open the website below, read it, then paste the useful text here.' },
  read_document: { title: 'Check a document', hint: 'Open the document yourself. Paste the useful part and give the document’s name below.' },
  confirm_fact: { title: 'Check this information', hint: 'Ask the person who knows, or check your records. Tell me what they say.' },
};
export const TOOL_OUTCOMES = { completed: 'Yes — here is what I found', not_found: 'I couldn’t find it', inaccessible: 'I couldn’t open it', skipped: 'I need to skip this' };
export function safeReference(value) {
  try { const u = new URL(value); return ['https:', 'http:'].includes(u.protocol) && !u.username && !u.password; } catch { return false; }
}