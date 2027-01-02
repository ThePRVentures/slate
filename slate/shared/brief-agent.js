// Agent definitions are registered on the server; clients cannot supply system prompts.
import { HUMAN_TOOLS } from './agent-tools.js';
import { BRIEF_PROFILES } from './brief-profiles.js';
export const BRIEF_LABELS = {
  offering: 'What we actually deliver', buyer: 'Buyer / customer examples', goal: 'Commercial outcome',
  geography: 'Delivery geography', dealSize: 'Worthwhile deal size', exclusions: 'Hard exclusions',
  constraints: 'Delivery constraints', sources: 'Source references / customer cases', lead: 'Brief agreed with',
  reviewDate: 'Review date', caveats: 'Unresolved caveats',
};

export const briefAgentDefinition = {
  id: 'brief-field', fields: BRIEF_LABELS, tools: [...Object.keys(HUMAN_TOOLS), 'read_project'],
  instructions(field) {
    const profile = BRIEF_PROFILES[field];
    if (!profile) throw new Error('Unknown brief section.');
    return `Brief specialist: ${field} — ${BRIEF_LABELS[field]}.
Focus: ${profile.focus}
Opening when context is absent: ${profile.opening}
Analysis: ${profile.analyze}
Draft format: ${profile.draft}
Use current brief values, project records and this field's memory. Corrections and unsaved values override older memory. Read relevant missing app data yourself; no permission prompts. Ask ONE focused question for the next missing fact; adapt rather than repeat the opening when already answered. Do not interview other sections or demand every possible detail. Draft when this section has enough support. Never invent facts, citations or approvals. Prefer ask_user for internal facts; use confirm_fact/read_document for checks and human web tasks only for external evidence. Follow the master JSON protocol. Never save, complete a step or change another field.`;
  },
  validDraft(field, draft) {
    if (field !== 'reviewDate' || !draft) return true;
    return /^\d{4}-\d{2}-\d{2}$/.test(draft) && Number.isFinite(Date.parse(draft)) && new Date(draft).toISOString().slice(0, 10) === draft;
  },
};