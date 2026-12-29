"""Explicit primary artifact-tool assignments for all 105 human workflow steps.

Each tool edits the existing source-aligned fields/records; diagrams add structured
nodes and edges. The catalog supplies unique labels, content and review guidance.
"""

# Seven entries per lifecycle stage, in the same order as the working models.
# kind | artifact title | domain-specific instructions
EDITORS = [
    [
        ('document', 'Market discovery brief', 'Write the offering, ideal customer and boundaries as a shareable one-page brief.'),
        ('board', 'Candidate market whiteboard', 'Add an idea card for each market; group by industry, function, use case or look-alike without filtering too early.'),
        ('board', 'Segment clustering board', 'Bring in previous ideas, then group them into distinct, findable segments. Keep merged ideas in each segment card.'),
        ('evidence', 'Per-segment evidence library', 'Capture a claim, source, date and reliability for each segment. Separate estimates from facts.'),
        ('scorecard', 'Weighted segment comparison', 'Rate each criterion, explain the score and adjust weights; each segment must total 100.'),
        ('review', 'Market review findings', 'Inspect the ranking beside each finding. Record severity, requested action and resolution before passing it on.'),
        ('board', 'Tier decision board & target brief', 'Move segments into Tier A, B or C. Preserve a reason and a company-identification method for every decision.')
    ],
    [
        ('planner', 'Source-by-source search plan', 'Plan queries and expected coverage for each source. Reorder searches to focus effort.'),
        ('evidence', 'Company candidate capture', 'Record company, website, source and segment. Add multiple candidates without losing where they came from.'),
        ('compare', 'Company merge workbench', 'Compare identities side by side. Merge selected records into a canonical company while retaining aliases and reasons.'),
        ('evidence', 'Company fact cards', 'Fill one profile per company with size, location and must-have evidence; use Unknown when facts are unavailable.'),
        ('scorecard', 'Company fit scorecards', 'Review filters and buying signals while rating fit. Comparison scores do not substitute for hard eligibility checks.'),
        ('review', 'Company spot-check desk', 'Check company reality, segment fit and freshness against incoming records; preserve corrections.'),
        ('document', 'Approved target account pack', 'Write research instructions and include the chosen companies with tiers and reasons.')
    ],
    [
        ('planner', 'Account research agenda', 'Assign research angles to sources and owners, then sequence the investigation within the time budget.'),
        ('evidence', 'Source-backed finding cards', 'Build a searchable finding library with source, publication date, type and credibility.'),
        ('document', 'Company dossier editor', 'Write business, operations and organization sections. The fact register remains attached to the dossier.'),
        ('compare', 'Conflicting-source comparison', 'Keep Source A and Source B visible together, record the chosen interpretation and retain uncertainty.'),
        ('board', 'Operational relevance board', 'Organize operational hooks and next questions without implying that customer pain is confirmed.'),
        ('review', 'Fact-check queue', 'Review each claim against sources and freshness. Mark each check only after inspecting its evidence.'),
        ('document', 'Final research dossier', 'Publish an executive summary, operational hooks and known unknowns backed by the research records.')
    ],
    [
        ('canvas', 'Problem context map', 'Place company context, capabilities and operational hooks on a canvas; connect clues to areas worth investigating.'),
        ('board', 'Pain hypothesis wall', 'Create category-based hypothesis cards with a clue and an alternative explanation.'),
        ('compare', 'Pain evidence balance', 'Keep supporting and contradicting signals side by side for every hypothesis.'),
        ('calculator', 'Pain impact worksheet', 'Adjust people, time, hourly cost and working weeks. The formula exposes the assumptions behind annual effort cost.'),
        ('scorecard', 'Pain prioritization matrix', 'Compare evidence, impact, fit, urgency and confidence; retain each score rather than only a total.'),
        ('review', 'Hypothesis challenge queue', 'Challenge inflated impact and speculation. Retain or reject each pain explicitly and keep the hypothesis label.'),
        ('document', 'Pain register & handoff brief', 'Write the register summary and validation questions alongside each evidence-linked pain.')
    ],
    [
        ('board', 'Opportunity framing cards', 'Turn each pain into a linked value proposition and a commercial shape.'),
        ('evidence', 'Impact and benchmark cards', 'Keep value claims, benchmarks, assumptions and confidence together.'),
        ('review', 'Delivery feasibility checklist', 'Inspect each capability, estimate, risk and mitigation before declaring an opportunity feasible.'),
        ('calculator', 'Expected value & margin model', 'Model deal value, win probability, delivery and pursuit cost. Save alternative scenarios for comparison.'),
        ('scorecard', 'Pursuit investment scorecard', 'Compare evidence, impact, feasibility and commercial merit before a pursue/skip decision.'),
        ('compare', 'Optimistic vs. conservative case', 'Put original assumptions beside conservative estimates and record the action needed to resolve uncertainty.'),
        ('document', 'Opportunity buying-context brief', 'Explain why to pursue, who cares and how to enter the account.')
    ],
    [
        ('canvas', 'Buying committee role map', 'Map the economic buyer, champion and technical evaluator; label whose approval influences whom.'),
        ('evidence', 'People sourcing directory', 'Create person cards with title, account, source and likely buying role.'),
        ('compare', 'Contact identity merge desk', 'Compare candidate identities and retain aliases when merging into a canonical account contact.'),
        ('review', 'Contact permission review', 'Review channel verification, permission and suppression. A checked item is only a local review, not legal consent.'),
        ('canvas', 'Stakeholder influence canvas', 'Position stakeholders and draw labeled influence relationships. Record authority, champion strength and sequencing below.'),
        ('review', 'Stakeholder freshness review', 'Check current employment, role fit and allowed channels; assign any necessary follow-up.'),
        ('document', 'Contact entry strategy pack', 'Write the primary and secondary entry strategy and retain person-specific value angles.')
    ],
    [
        ('planner', 'Outreach cadence timeline', 'Order touches by day and channel with a purpose for each; retain timing and volume guardrails.'),
        ('evidence', 'Professional personalization cards', 'Collect relevant professional hooks, their sources and the connection to the proposed pain.'),
        ('message', 'Outreach message writing desk', 'Write a subject and sequence messages, preview the exact copy, and include opt-out instructions.'),
        ('review', 'Copy & compliance review', 'Check factual claims, tone and opt-out language beside the draft messages.'),
        ('schedule', 'Simulated send schedule', 'Set a local date/time and timezone; inspect recipients and suppression state. Nothing is actually sent.'),
        ('inbox', 'Response triage desk', 'Read the reply and select its intent; any reply stops the sequence, and only explicit interest advances.'),
        ('document', 'Warm responder handoff', 'Prepare a conversation brief with intent, context and the next owner.')
    ],
    [
        ('planner', 'Meeting agenda builder', 'Define the objective and participants. Build an ordered agenda around what the customer needs.'),
        ('schedule', 'Meeting booking workspace', 'Choose a local meeting time, duration and timezone; track attendance and booking state.'),
        ('notebook', 'Rapport research notepad', 'Draft a natural opener, account context and anticipated questions using professional sources.'),
        ('planner', 'Meeting running order', 'Build timed agenda items with owners; prepare talking points and open discovery questions.'),
        ('notebook', 'Meeting notes & action pad', 'Capture notes and customer quotes on separate pages, timestamp observations, and assign follow-up actions.'),
        ('inbox', 'Engagement disposition desk', 'Read the captured outcome evidence, choose advance/nurture/disqualify, then write the follow-up.'),
        ('document', 'Relationship & next-action brief', 'Write the manager review and a specific next action with an owner and date.')
    ],
    [
        ('planner', 'Discovery interview plan', 'Choose stakeholders and session objectives; keep open questions and requested documents ready.'),
        ('notebook', 'Discovery session notepad', 'Capture notes with speaker, quote, process and session references. Do not mix observations with your inference.'),
        ('canvas', 'Current-state process designer', 'Create and connect process activities; label handoffs and delays. The record ledger captures owner, system and source.'),
        ('board', 'Requirements classification board', 'Sort requirement cards into must-have, nice-to-have or constraint and retain customer wording and source.'),
        ('scorecard', 'Current-to-desired gap matrix', 'Compare the present state to the desired state, then score customer priority, evidence and fit.'),
        ('review', 'Understanding review queue', 'Challenge unsupported assumptions, missing stakeholder views and incomplete closure plans.'),
        ('document', 'Discovery report editor', 'Synthesize current state, requirements and hypothesis reconciliation, carrying open gaps forward.')
    ],
    [
        ('compare', 'Hypothesis–evidence case files', 'Pair each original hypothesis with discovery evidence and keep missing evidence explicit.'),
        ('compare', 'Support and contradiction desk', 'Read both sides together; quote the customer and explain how strongly the evidence supports the claim.'),
        ('board', 'Validation verdict board', 'Move pains into Confirmed, Refined, Rejected or Need more evidence; attach reasons and sources.'),
        ('calculator', 'Customer impact quantification', 'Use customer wording and customer-reported time/cost data; do not silently treat estimates as observed facts.'),
        ('scorecard', 'Validated pain scorecards', 'Rate confirmation, impact, urgency and fit while retaining the confirming stakeholder.'),
        ('review', 'Anti-bias review checklist', 'Check that counter-evidence is retained and cases are not confirmed simply to keep a deal alive.'),
        ('document', 'Validation report editor', 'Record final statuses, reasoning, quantified impact and caveats for qualification.')
    ],
    [
        ('qualification', 'MEDDICC / BANT evidence canvas', 'Choose a framework and complete each dimension with evidence and confidence; switch views without deleting prior answers.'),
        ('planner', 'Qualification gap action plan', 'Schedule gap-closing actions with blocking status, owners and dates.'),
        ('evidence', 'Qualification answer library', 'Attribute every budget, authority and process answer and preserve remaining gaps.'),
        ('document', 'Deal scope & success charter', 'Write scope, price band, timeline and risks with clear in/out boundaries.'),
        ('scorecard', 'Qualification decision scorecards', 'Score pain, budget/authority, champion and competitive fit with evidence and explicit risk.'),
        ('review', 'Deal pressure-test desk', 'Challenge buyer access, champion influence and no-decision risk; capture accountable mitigations.'),
        ('document', 'Qualification handoff document', 'Publish scope, success criteria, commitments and the plan for solution engineering.')
    ],
    [
        ('document', 'Solution design brief', 'Write functional/non-functional requirements, available components and acceptance criteria.'),
        ('board', 'Solution option board', 'Compare configuration, custom and phased approaches with strengths and trade-offs on separate cards.'),
        ('canvas', 'Architecture & integration designer', 'Add components and labeled connections, reposition nodes and inspect dependencies. Build a design artifact, not just a description.'),
        ('calculator', 'Delivery effort & cost estimator', 'Adjust days, daily rate, contingency and schedule; save and compare estimation scenarios.'),
        ('scorecard', 'Architecture trade-off matrix', 'Score requirement fit, non-functionals, cost, time-to-value and risk for each option.'),
        ('review', 'Architecture review & spike checks', 'Review technical risks with severity, spike results and owners; unresolved risks remain visible.'),
        ('document', 'Solution design document', 'Package the design, demo proof scope and remaining assumptions together with the architecture artifacts.')
    ],
    [
        ('planner', 'Audience & proof runbook', 'Plan proof scenarios by audience, acceptance criteria and safe environment.'),
        ('prototype', 'Click-through prototype builder', 'Create screens, edit their content, connect actions and run a local clickable walkthrough. Keep the build checklist attached.'),
        ('review', 'Demo rehearsal test runner', 'Review expected vs. observed results and record pass/fail/partial. Fix failures before the live demonstration.'),
        ('notebook', 'Demo presentation notes', 'Capture reactions, questions and follow-up without inventing customer enthusiasm or proof.'),
        ('compare', 'Feedback-to-requirement cases', 'Match feedback to requirements and criteria, then document pass/fail/partial and the resulting action.'),
        ('review', 'Fit and proof challenge queue', 'Review evidence and remaining objections before asserting that the solution fits.'),
        ('document', 'Demonstration outcome report', 'Record proven value, remaining caveats and the next commercial step.')
    ],
    [
        ('document', 'Commercial deal file', 'Assemble agreed scope, demonstrated value, pricing basis and remaining objections.'),
        ('calculator', 'ROI business-case worksheet', 'Compare benefit and first-year cost. Keep capacity recovery assumptions and objection responses visible.'),
        ('document', 'Proposal document editor', 'Compose scope, deliverables and terms; preview the proposal with calculated discount pricing and package records.'),
        ('review', 'Internal approval checklist', 'Record legal, finance and discount review decisions. Local completion is not binding authorization.'),
        ('compare', 'Negotiation redline comparison', 'Keep customer request, our position, concession and approval reference side by side.'),
        ('review', 'Final terms validation desk', 'Inspect scope, margin and required clauses before simulated closing.'),
        ('signoff', 'Simulated signature pack', 'Review contract commitments and explicitly record both simulated signatures; no real contract is executed.')
    ],
    [
        ('planner', 'Delivery & account milestone plan', 'Sequence milestones and assign owners, target weeks and acceptance criteria.'),
        ('board', 'Implementation stream board', 'Track build, integration and training streams by status, with blockers and acceptance evidence.'),
        ('calculator', 'Go-live & adoption worksheet', 'Check rollout readiness and licensed/active users, then record adoption actions.'),
        ('calculator', 'Measured value worksheet', 'Compare baseline and current effort from actual measurement inputs; label fictional samples clearly.'),
        ('scorecard', 'Account health review', 'Inspect adoption, value, sentiment and support evidence alongside the illustrative health index.'),
        ('board', 'Risk & expansion board', 'Separate account risks from new expansion hypotheses and assign owners and next actions.'),
        ('document', 'Renewal & expansion hand-back', 'Document renewal status, advocacy permission and the approved Stage 4/5 expansion destination.')
    ]
]

GROUPS = {
    (1, 2): (1, ['Industry', 'Function', 'Problem/use case', 'Look-alike']),
    (1, 3): (2, ['Logistics', 'Retail', 'Healthcare']),
    (1, 7): (1, ['A', 'B', 'C']),
    (3, 5): (1, []),
    (4, 2): (1, ['Manual process', 'Cash flow', 'Compliance', 'Scaling']),
    (5, 1): (3, []),
    (9, 4): (2, ['Must', 'Nice', 'Constraint']),
    (10, 3): (1, ['Confirmed', 'Refined', 'Rejected', 'Need more evidence']),
    (12, 2): (1, ['Configure existing module', 'Custom integration service', 'Phased hybrid']),
    (15, 2): (2, ['Not started', 'In progress', 'Blocked', 'Accepted in demo', 'Completed in demo']),
    (15, 6): (0, ['Risk', 'Expansion'])
}


def editor_for(stage, index):
    kind, title, instructions = EDITORS[stage-1][index]
    group, lanes = GROUPS.get((stage, index+1), (0, []))
    return dict(kind=kind, title=title, instructions=instructions,
                groupColumn=group, lanes=lanes,
                merge=(stage, index+1) in [(2, 3), (6, 3)])