// These are human-executed tools, never network or shell operations.
export const HUMAN_TOOLS = {
  ask_user: { title: 'Answer a question', hint: 'Share what you know. Say when something is uncertain.' },
  search_web: { title: 'Search the web', hint: 'Search in your own browser and paste a relevant excerpt with its source URL.' },
  inspect_page: { title: 'Inspect a website', hint: 'Open the reference yourself. Paste what it actually says, not an assumed finding.' },
  read_document: { title: 'Check a document', hint: 'Consult an approved document and paste only information you may share.' },
  confirm_fact: { title: 'Confirm a fact', hint: 'Check with the responsible person or original record. Report if it is not confirmed.' },
};
export const TOOL_OUTCOMES = { completed: 'Completed', not_found: 'Could not find it', inaccessible: 'Cannot access it', skipped: 'Skip with reason' };
export function safeReference(value) {
  try { const u = new URL(value); return ['https:', 'http:'].includes(u.protocol) && !u.username && !u.password; } catch { return false; }
}