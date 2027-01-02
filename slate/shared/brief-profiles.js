// Domain specializations for the shared ReAct interview engine.
export const BRIEF_PROFILES = {
  offering: {
    opening: 'What do you build or do for your customers today?',
    focus: 'Define your current deliverable, the workflow it changes and the customer outcome.',
    analyze: 'If the answer is broad (e.g. tech solutions), ask for one concrete workflow and before/after result. Separate shipped capabilities from roadmap promises. Clarify product, service or hybrid only if unclear; do not force an industry choice.',
    draft: 'A short statement of what is delivered, how it works and the outcome; exclude unsupported capability claims.',
  },
  buyer: {
    opening: 'Who usually decides to buy from you?',
    focus: 'Identify the buying role, user team and confirmed customer examples.',
    analyze: 'Distinguish budget owner, champion and end user. Seek one permitted customer example or buying situation. If there are no customers, label the proposed buyer as a hypothesis; never turn an illustrative company into a customer.',
    draft: 'Buying role; user team; relevant customer examples or explicitly hypothetical buyer.',
  },
  goal: {
    opening: 'What do you want to decide after researching possible customers?',
    focus: 'Turn the discovery objective into a clear decision and success criterion.',
    analyze: 'Separate the discovery decision from product benefits or vague growth ambitions. Clarify a useful outcome, scope and time horizon when relevant. Treat targets as goals, never forecasts or proven demand.',
    draft: 'The decision to support and the user-defined measure of a worthwhile discovery result.',
  },
  geography: {
    opening: 'Where can you serve customers today?',
    focus: 'Map actual delivery coverage and geographic restrictions.',
    analyze: 'Distinguish current coverage from expansion wishes. Check relevant language, time-zone, remote/on-site and legal limits. Do not infer worldwide delivery from online availability or invent regulatory clearance.',
    draft: 'Confirmed countries/regions, delivery mode and material language, time-zone or jurisdiction limits.',
  },
  dealSize: {
    opening: 'How much does a customer need to pay for the work to be worth doing?',
    focus: 'Set an explicit commercial threshold with currency and revenue basis.',
    analyze: 'Disambiguate one-off fee, monthly recurring revenue and annual contract value. Separate minimum from target range and implementation fees from recurring charges. Never invent prices or silently annualize amounts; ask about unclear units.',
    draft: 'Currency, minimum or target range, one-off/monthly/annual basis and any stated fee caveat.',
  },
  exclusions: {
    opening: 'Are there any customers or types of work you will not take on?',
    focus: 'Record firm disqualifiers rather than preferences.',
    analyze: 'Convert vague dislikes into observable exclusion rules with reasons. Distinguish hard no-go rules from preferences and delivery constraints. Do not infer exclusions from missing capabilities; confirm them. None requires explicit checking.',
    draft: 'Concise exclusion rules with reasons, or explicitly confirmed None identified.',
  },
  constraints: {
    opening: 'What limits how much work your team can take on today?',
    focus: 'Capture capacity, technical, timing and compliance limits.',
    analyze: 'Check relevant capacity, integrations, skills, budget, deadlines and compliance dependencies. Request units for capacity and dates for timing when material. Separate hard limits from preferences; do not certify compliance or invent constraints.',
    draft: 'Hard delivery limits and separate preferences, including supplied quantities, dependencies or timing.',
  },
  sources: {
    opening: 'Do you have a document or customer example that shows what you can do?',
    focus: 'Connect brief claims to supplied references and evidence gaps.',
    analyze: 'Map each reference to the claim it supports. Prefer existing project evidence; ask for an approved title, URL or excerpt only when missing. Distinguish publication/review dates. Use human research for missing public evidence, never claim to visit a URL.',
    draft: 'Source title/link, supplied date and supported claim, with provenance and verification limitations.',
  },
  lead: {
    opening: 'Who has read and agreed to this brief?',
    focus: 'Record the reviewer and agreement status without inventing sign-off.',
    analyze: 'Distinguish a proposed approver from an actual reviewer. Ask for name/role and whether agreement occurred. If pending, request human confirmation or explain the gap; leave draft empty. Never infer approval from a name, project owner or mention.',
    draft: 'Confirmed reviewer name and role with the stated agreement context; no draft until agreement is confirmed.',
  },
  reviewDate: {
    opening: 'What date did you review this brief?',
    focus: 'Confirm the actual review date, not a deadline or assumed date.',
    analyze: 'Resolve ambiguous day/month formats and relative dates by asking for an explicit calendar date. Do not substitute today, project due date or a source date. If review has not occurred, leave draft empty and ask for confirmation when available.',
    draft: 'Only the confirmed ISO date YYYY-MM-DD, with no prose; otherwise empty.',
  },
  caveats: {
    opening: 'What are you still unsure about in this brief?',
    focus: 'Make uncertainties, their consequences and next checks explicit.',
    analyze: 'Inspect relevant brief claims and evidence gaps for conflicts. Distinguish user-reported unknowns from AI-suggested concerns. Ask which uncertainty matters most and how it could be checked. Never declare no caveats merely because none were supplied.',
    draft: 'Unresolved item, why it matters and proposed check/owner if supplied; label suggested concerns as tentative.',
  },
};