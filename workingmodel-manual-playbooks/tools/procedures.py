"""Step-specific operating procedures; extensions of, not replacements for, the source models."""

def p(tools, actions, check, future):
    return dict(tools=tools.split(), actions=actions, check=check, future=future)

PROCEDURES = [
 [
  p('docs sheets meeting', [
   'Open a new brief in Docs. Copy the leadership objective, offering description and existing customer examples into separate sections; link the originating request.',
   'In a kickoff conversation ask what is sold, who benefits, what a typical purchase costs and which regions/industries are excluded. Record unresolved answers as unknown.',
   'Write one measurable search objective, select volume/high-value/beachhead priority, and list hard constraints separately from preferences.',
   'Read the brief back to the lead; resolve contradictions between deal size, market breadth and team capacity. Save the agreed version and record who approved the direction.'
  ], 'The analyst can explain the offering, target objective and exclusions without asking for hidden context. Return to the lead if the offering or constraints remain contradictory.',
  'Add brief templates, explicit hard/soft constraints, participant comments and a versioned kickoff decision. Keep the lead responsible for selecting the search breadth.'),
  p('board docs sheets', [
   'Read the approved brief and draw four columns on Miro or a physical board: industry, function, problem/use-case and look-alike.',
   'Write one candidate market per card. Give each a temporary ID, framing angle, relevance statement and any observation that prompted it.',
   'Run a timed round per angle, deliberately aiming for roughly 20–40 ideas when useful; do not discard ideas merely because they are unfamiliar.',
   'Mark duplicates as related rather than deleting their origins. Transcribe the raw cards to a sheet with IDs and leave judgment about final segments to the next step.'
  ], 'Each idea has a relevance explanation; the board contains more than a single favored industry and has not silently become a shortlist. Counts are guidance, not a completion rule.',
  'Extend the idea board with multi-select clustering, idea IDs, contributor attribution and a preserved raw-idea snapshot. Optional external board links need versioned snapshots, not mandatory embedding.'),
  p('sheets board docs', [
   'Copy raw ideas into a working tab; keep an untouched raw tab. Sort by buyer, problem, geography and size rather than name alone.',
   'Select overlapping rows, assign a segment ID and record which idea IDs were merged. Reject only with a recorded reason.',
   'Write an inclusion definition and a near-miss exclusion for each segment so a researcher can distinguish companies that belong from those that do not.',
   'Add a feasible find method: named directory, industry code, query or association. Review whether the resulting roughly 8–15 segments are distinct and operationally searchable.'
  ], 'Every surviving segment has a definition, merged-idea lineage and a practical find method. Split broad groups or return to ideation when membership cannot be determined.',
  'Add segment entities linked to original idea IDs, reversible merges, duplicate review and explicit inclusion/exclusion criteria. The existing category selector alone is not a full clustering workflow.'),
  p('search stats reports directory linkedin website sheets', [
   'Create a separate evidence tab for each approved segment, with sections for size, demand, trend and competition. Assign a researcher and a time budget.',
   'Run concrete searches such as EU logistics company count 50 500 employees and invoice reconciliation logistics job. Open original pages rather than copying snippets.',
   'In official datasets select the geography, year, industry code and size bucket; record units and explain any proxy used when the published population differs from the segment.',
   'Read several independent demand signals from careers pages, news or public discussions. Record quote, URL, publication/access dates, affected workflow and whether the signal supports or contradicts the pain.',
   'List competitors and substitutes, including doing the work manually; read official product/pricing pages and document relevant limits rather than assuming an empty market.',
   'Save the evidence sheet with a confidence assessment and unanswered questions. Link source artifacts only where license and sharing rules permit.'
  ], 'No size or demand claim lacks a traceable source or an estimate label; weak or single-source conclusions return for research. Conflicting observations remain visible.',
  'Add per-segment research sections, source metadata, reliable attachments, query history and evidence-to-claim links. Launch sites externally and capture results manually before considering search/data APIs.'),
  p('sheets docs meeting', [
   'Create one scoring row per segment and criterion, linked to the segment evidence sheet. Agree a 1–5 rubric before assigning scores.',
   'Set weights totaling 100 for each segment using the same comparison scheme; score low competition and low risk positively so all criteria point in the same direction.',
   'Enter each score with a source-backed explanation. Leave missing evidence flagged rather than giving an attractive default score.',
   'Calculate SUMPRODUCT(score_range, weight_range)/SUM(weight_range), rank results and test whether a plausible weight change reverses the order.',
   'Discuss ties and trade-offs with the lead, preserve the workbook/version and pass both detailed scores and ranking to the reviewer.'
  ], 'Weights, direction and formulas are visible and consistent; scores are not invented by the spreadsheet. Return unsupported criteria to research before treating the ranking as defensible.',
  'Add editable rubrics, side-by-side segment comparison, evidence references per score and sensitivity scenarios. Preserve score revisions; never auto-fill scores from missing research.'),
  p('docs sheets meeting', [
   'Open the score workbook and cited evidence side by side. Select the largest claims and highest-priority segments first.',
   'Check whether market-size assumptions match the segment, whether buyers are reachable and whether competition has been overlooked.',
   'Add a finding with affected segment/criterion, concern, severity, requested evidence, owner and resolution state; quote the specific claim being challenged.',
   'Discuss findings with analyst and lead. Send named segments to Step 4 for evidence or Step 5 for rescoring; record the old and revised ranking rather than overwriting it.'
  ], 'High-severity unresolved findings block commitment. A review checkbox is not evidence that a concern was resolved.',
  'Add findings linked to segment/evidence/score IDs, assigned actions, resolution evidence and reranking history. Manual external review meetings return minutes and decisions.'),
  p('docs sheets crm', [
   'Read the current reviewed ranking and unresolved-findings list; do not use a superseded workbook.',
   'Assign Tier A/B/C to each segment with a reason and note any conditions for revisiting the decision.',
   'Write a target brief containing approved definitions, geographic/size filters, exclusions, search methods and key assumptions.',
   'Save the decision version and send the Stage 2 owner its link plus the selected segment IDs. Confirm receipt and retain non-selected segments with their reasons.'
  ], 'Each chosen segment is findable, eligible and reviewed; unsupported Tier A decisions return to research/review. No real company discovery begins from a vague label alone.',
  'Add a reusable target-segment record set and explicit Stage 2 acceptance. Preserve decisions and rejected/watchlist items, not merely the final narrative.'),
 ],
 [
  p('sheets search linkedin crunchbase directory registry', [
   'Read the approved segment definitions and convert each hard criterion into a search filter or verification question.',
   'Create one search-plan row per source with query/filter, segment ID, geography, target count and expected limitations.',
   'Try a small manual search in each source to see whether its filters cover the intended market; refine title/industry synonyms and exclusions.',
   'Assign searches and a stopping rule. Prioritize sources with useful coverage rather than assuming one global directory is complete.'
  ], 'Every must-have has either an available search filter or a later verification action. Missing filters must not be silently dropped.',
  'Add configurable source launchers, saved queries and source-specific filter fields. Keep search plans independent of any single data vendor.'),
  p('search linkedin crunchbase directory website sheets', [
   'Open a planned source search and inspect candidate results one at a time. Follow the official company website to confirm basic relevance.',
   'Copy legal/trading name, domain, segment ID and exact discovery source into the raw sheet; retain source edition and retrieval date.',
   'Follow public look-alike trails such as association members or published customer case studies. Apply the same criteria to those candidates.',
   'Record obvious rejections with reasons, stop according to the search plan and preserve duplicates for the cleanup person.',
   'Export only permitted source data and save the raw list as a dated version before cleaning.'
  ], 'Each candidate has an origin; raw count is not presented as unique verified companies. Restricted exports must be replaced with permitted manual references.',
  'Add source-linked candidate capture and raw-batch import with duplicate preview. The browser UI must not claim a saved candidate is researched or verified automatically.'),
  p('sheets registry website crm', [
   'Keep the raw sheet read-only and create a cleanup copy. Normalize URL scheme, trailing slash and common name suffixes into separate helper columns.',
   'Group likely duplicates by domain and legal ID. Compare official pages/registry records before merging; parent companies, branches and subsidiaries may differ.',
   'Choose a canonical account, attach aliases and all original source row IDs, and record the merge reason.',
   'Mark closed or off-target records excluded with reasons. Export canonical records plus a reversible merge/exclusion ledger.'
  ], 'No fuzzy-name-only merge; legal entities and websites have been inspected. Uncertain pairs stay separate for review.',
  'Add canonical account IDs, duplicate suggestions, survivor selection and reversible merges retaining sources. Current conflict-preserving text merge is only a demonstration.'),
  p('website registry filings linkedin builtwith sheets', [
   'Open the canonical account domain and registry/filings. Capture geography, employee/revenue estimate, products and recent events in defined columns.',
   'For a must-have such as SAP usage, seek explicit documentation or a relevant current job ad; website technology detection is not proof of internal ERP usage.',
   'Record source/date/confidence per fact, using a range when sources disagree; mark unverified must-haves as unknown.',
   'Separate legal-entity facts from group-wide figures and flag stale data for rechecking before ranking.'
  ], 'A populated cell is not a verified fact. Unverifiable must-haves must be excluded or held, not interpreted as meeting eligibility.',
  'Add field-level evidence, freshness dates and required-trait verification. Keep external profile values separate from human-confirmed account facts.'),
  p('sheets crm', [
   'Apply hard filters first in a copy of the enriched list, preserving rejection reasons and source account IDs.',
   'Score survivors using the agreed fit, buying signal, reachability and confidence rubric; do not let a high score override a hard exclusion.',
   'Sort within each segment, review concentration in a single source/country and select enough credible accounts for the target count.',
   'Save the ranked list with filter results and scoring rationale, not just a top-N view.'
  ], 'Unknown mandatory attributes cannot pass; list size is reduced rather than padded with ineligible accounts. Reviewer can reproduce filtering.',
  'Add configurable hard filters, eligibility evidence and per-segment ranking/counts. Store excluded items and the reasons alongside retained records.'),
  p('website registry sheets crm', [
   'Review every highest-priority account and a documented sample of lower tiers; state the sampling rule.',
   'Reopen official pages and check active operations, location, size and required traits against the captured sources.',
   'Create a correction finding for a stale fact, wrong entity or doubtful match and send that account back to the relevant search/enrichment step.',
   'Record reviewer, check date, checked sources and result; recalculate the list after corrections.'
  ], 'Verified means the documented checks passed at a stated time, not a universal guarantee. Unresolved identity or mandatory-trait issues block release.',
  'Add a verification checklist per account with source evidence and explicit recheck dates; use audit history, not a single global verified flag.'),
  p('sheets docs crm', [
   'Confirm all chosen accounts passed review, then cap per-segment counts and assign Tier A/B/C with reasons.',
   'Package canonical account IDs, official domains, known facts, source references and research focus.',
   'Save an approved account-list version and import/link it into the CRM without creating a second account for the same canonical identity.',
   'Hand the Stage 3 researcher the list and depth/priority instructions, retaining watchlist and excluded-account records.'
  ], 'The approved count is reproducible and free of unresolved duplicates; Stage 3 receives identities, not only display names.',
  'Add account-scoped Stage 3 workspaces created from selected canonical records. A production CRM adapter must reconcile external IDs and ownership.'),
 ],
 [
  p('docs crm sheets', [
   'Open the approved target account and confirm the official domain, segment and research priority.',
   'Write the questions the dossier must answer under business, operations, technology, organization and financial signals.',
   'Assign depth/time budget and a preferred source for each question; mark which answers matter most for the offering.',
   'Review the plan with the account owner and explicitly defer lower-priority areas if the time budget is limited.'
  ], 'The research scope is account-specific and time-boxed, with a source route for each important question.',
  'Add question-level tasks and time budget, linked to the canonical account and intended dossier sections.'),
  p('website search filings linkedin builtwith reviews sheets', [
   'Read official product, about, careers and investor pages; save a source row for every relevant finding.',
   'Search news and filings using the canonical entity and date range. Keep parent-company and subsidiary claims distinct.',
   'Inspect careers requirements and public-web technology reports as clues, explicitly labeling inference about internal systems.',
   'Capture title, URL, publication/access dates, excerpt and credibility; note corroborating or contradicting sources.',
   'Check the plan for uncovered sections and stop only when coverage or the timebox is reached, listing remaining gaps.'
  ], 'Findings remain source-linked and contextual; anonymous reviews or detection tools cannot alone establish company facts.',
  'Add a source inbox with fact extraction fields, document citations, source duplication checks and account-specific coverage tracking.'),
  p('docs sheets storage', [
   'Create the dossier from a template with business model, products, operations, technology, organization, size and financial sections.',
   'Move each finding into its section using its original evidence ID and quote/reference, not a newly untraceable paraphrase.',
   'Label every statement Fact, Inference or Unknown; identify the supporting evidence and confidence.',
   'Attach a fact register and list unresolved contradictions rather than choosing a convenient number.'
  ], 'Readers can trace each material sentence to evidence and distinguish narrative from verified facts.',
  'Add dossier sections backed by normalized evidence links and fact/inference status; a rich-text narrative alone is insufficient.'),
  p('docs sheets meeting', [
   'Open conflicting facts side by side and compare entity scope, date, metric definition and first-party authority.',
   'Prefer the most relevant source with an explanation; when unresolved, retain the range or Unknown rather than forcing one answer.',
   'Ask the SME to interpret likely system dependencies and label that interpretation as inference.',
   'Write a short company narrative consistent with the reconciled register and save a decision log of changed claims.'
  ], 'The selected source fits the right entity and period; the alternative claim remains visible with a resolution or open question.',
  'Add contradiction cases with source A/B links, chosen interpretation, reviewer rationale and retained superseded values.'),
  p('docs crm board', [
   'Read the dossier beside the current capability sheet and identify operational areas where the offering could plausibly matter.',
   'For each hook record the supporting account fact, relevant capability and a non-leading question for later validation.',
   'Assess coverage and confidence separately from relevance; an interesting hook may still have weak evidence.',
   'Highlight the strongest hooks without turning them into confirmed pains or a promised solution.'
  ], 'Each hook has both an account signal and an actual capability; uncertainty is not hidden by an attractive fit story.',
  'Add capability-to-evidence mapping, coverage warnings and linked next questions ready for Stage 4.'),
  p('docs website filings sheets', [
   'Sample key claims and reopen their cited sources, checking date, entity and exact meaning.',
   'Inspect all high-impact claims and inferences affecting the pain hypotheses; check for missing or contradictory evidence.',
   'Create a finding with severity, requested correction and owner. Return source problems to Step 2 and interpretation problems to Step 4.',
   'Record resolution evidence and the reviewer decision on the new dossier version.'
  ], 'No unresolved material fabrication/staleness issue; reviewers verify citations rather than merely checking that URLs exist.',
  'Add claim-level findings and resolution workflow linked to source versions and the amended dossier.'),
  p('docs crm storage', [
   'Confirm the reviewed dossier matches the latest source register and no blocking findings remain.',
   'Write an executive summary, operational hooks, confidence and known unknowns.',
   'Package the dossier, source manifest and review history under the same account ID and immutable version.',
   'Pass that version to Stage 4 with the specific areas to probe and the warning that inferred pains are not yet customer facts.'
  ], 'Stage 4 can identify the company and reuse the actual evidence without re-researching undocumented assertions.',
  'Add an account dossier bundle containing source records, narrative and review decisions; preserve the bundle when the narrative is edited later.'),
 ],
 [
  p('docs board crm', [
   'Read the latest company dossier and capability catalog, then list relevant processes on a board.',
   'For each process place the observed company clue beside the capability and any known industry pattern.',
   'Draw only relationships the team can explain; mark inferred relationships and missing facts.',
   'Choose problem-rich areas for brainstorming and save the shared context map with source references.'
  ], 'Company evidence, general industry patterns and offering capabilities remain distinct; a market pattern is not proof of this account pain.',
  'Add reusable capability records and source-linked nodes in the context canvas, with fact/inference labels.'),
  p('board docs', [
   'Create hypothesis cards across manual process, cost, revenue, compliance, technology, experience and scaling categories.',
   'Write each as If [observed clue], then [possible mechanism/problem], affecting [role/process].',
   'Add an alternative explanation and a question that could falsify the hypothesis.',
   'Discuss plausibility, retain a broad raw list, then mark candidates for evidence gathering without labeling any confirmed.'
  ], 'Each candidate can be tested and traces to a clue; product-first invented pains are removed or explicitly marked unsupported.',
  'Add hypothesis IDs, categories, falsification questions, alternative explanations and lineage to the context map.'),
  p('website linkedin reviews search sheets', [
   'For each hypothesis search the relevant company careers/news pages and public discussions using its process and company name.',
   'Record supporting AND contradicting observations with date, quote and source; assess whether the source has direct knowledge.',
   'Map each signal to the exact hypothesis ID. Mark no-evidence hypotheses excluded or parked with a reason.',
   'Summarize strength and the unanswered customer question for each surviving pain.'
  ], 'At least one credible traceable signal supports every retained pain; a review snippet or job ad alone remains a hypothesis, not confirmation.',
  'Add pain-to-evidence relationships and a source sidebar. Make absence of evidence explicit and keep parked hypotheses searchable.'),
  p('sheets docs', [
   'Sketch the causal chain from system/process condition to repeated effort or business consequence.',
   'Enter affected people, hours/person/week, loaded hourly cost and working weeks as separate spreadsheet inputs with their source or assumption.',
   'Calculate annual effort cost = people × hours × hourly cost × working weeks. Build low/base/high estimates where the inputs are uncertain.',
   'Separate potential recoverable capacity from cash savings and do not also count the same hours as a second revenue benefit.',
   'Record mechanism, range and confidence; ask an SME to sanity-check the order of magnitude.'
  ], 'Units and period are explicit; team hours are not multiplied by people twice. Unconfirmed estimates cannot be presented as customer-measured savings.',
  'Add unit-aware inputs, assumption/source links, sensitivity ranges and double-counting warnings to the existing calculator.'),
  p('sheets crm', [
   'Build one pain row linked to evidence and impact estimate, with evidence, impact, fit, urgency and confidence ratings.',
   'Agree rubric/direction before scoring, then write a reason for each score.',
   'Compare big/speculative versus small/well-supported pains and check that uncertain impact does not dominate the rank.',
   'Record the ordered list and which pains merit customer discovery first.'
  ], 'Ranking uses current evidence and realistic impact; unsupported urgency or capability claims return to prior steps.',
  'Add score explanations, weight configuration, evidence drill-down and account-scoped pain ranking.'),
  p('docs sheets meeting', [
   'Read top pains with the original sources and mechanism estimates rather than only the ranked summary.',
   'Challenge whether clues could be explained by growth, replacement hiring or normal operations instead of pain.',
   'Revise inflated estimates and record retain/reject decisions with explicit Hypothesis labels.',
   'Assign missing evidence or confirmation questions and route rework to the source or sizing step.'
  ], 'No retained pre-discovery pain is labeled customer-confirmed; every rejection and adjustment remains traceable.',
  'Add reviewer findings tied to a pain and estimate version; prevent confirmation labels at this early stage without customer evidence.'),
  p('docs sheets crm', [
   'Assemble the pain register with pain IDs, wording, mechanism, source references, impact range and confidence.',
   'Attach reviewer conclusions and the questions that must later be answered by the customer.',
   'Freeze the reviewed version and pass it to Stage 5 with the company ID and relevant capability links.',
   'Retain rejected hypotheses so future discovery can show why the original idea changed.'
  ], 'The handoff is an evidence-backed hypothesis register, not a list of asserted customer problems.',
  'Add a versioned pain register consumed again by Stage 10, preserving original hypotheses rather than replacing them with later wording.'),
 ],
 [
  p('docs crm board', [
   'Read each retained pain and create an opportunity card linked to its pain ID.',
   'Write problem → customer value → sellable offering → rough commercial shape, with the buyer role that might care.',
   'Check whether the problem is plausibly payable and addressable rather than merely interesting.',
   'Park weak commercial frames with reasons; hand viable frames to evidence/feasibility without claiming confirmed budget.'
  ], 'Each opportunity has a pain link, plausible benefit and deliverable offering; a hypothesis is not described as a budgeted initiative.',
  'Add opportunity entities linked to pain IDs and capability scope, keeping investigation and qualification statuses separate.'),
  p('docs sheets search website', [
   'Bring forward the impact calculation and its assumptions instead of copying only its headline number.',
   'Look for comparable published case studies and inspect their population, baseline, timeframe and measurement method.',
   'Record benchmark source and applicability limits; do not apply another customer percentage as a guarantee.',
   'Consolidate benefits by mechanism and remove overlap so the same time/cost is not counted twice.'
  ], 'Benefits are source-backed or explicitly assumed, and benchmark differences are documented. Missing comparables remain a limitation.',
  'Add benefit line items, non-overlap tags, benchmark provenance and per-opportunity evidence bundles.'),
  p('docs draw issues meeting', [
   'Read the proposed problem/offer and list required integrations, inputs, skills and customer responsibilities.',
   'Consult a delivery lead and comparable past projects; outline a credible technical approach.',
   'Estimate effort bands and list blocking access, security, data or performance risks with mitigations.',
   'Create a focused spike task for unknowns that could make delivery infeasible, or recommend skipping the opportunity.'
  ], 'A named delivery expert accepts the feasibility read with explicit dependencies; major unknowns are not hidden in a green score.',
  'Add delivery-review roles, dependency owners and spike/evidence links. Do not let a free-text feasible status replace technical review.'),
  p('sheets crm cost', [
   'Open an approved pricing model and past comparable deals; estimate deal revenue, delivery cost, pursuit cost and time-to-value.',
   'Estimate win probability from relevant historical deals or explicitly document why no reliable historical rate exists.',
   'Calculate expected revenue = deal value × probability; calculate gross margin and contribution separately.',
   'For a simple pursuit comparison calculate (deal value − delivery cost) × probability − pursuit cost; label this an illustrative model rather than full discounted cash flow.',
   'Save low/base/high scenarios, assumptions, currency and estimate date, and ask finance to check the interpretation.'
  ], 'No optimistic probability masquerades as a fact; cost-to-serve and pursuit cost are not omitted and expected revenue is not profit.',
  'Add formula/version tracking, historical-comparable links, assumption ranges and finance sign-off around the existing calculator.'),
  p('sheets crm meeting', [
   'Set a pursuit bar using available sales/delivery capacity, evidence strength and minimum commercial return.',
   'Score evidence, impact, feasibility, economics, strategic fit and risk using documented reasons.',
   'Compare pursuit effort and downside with expected value; set Pursue, Skip or Hold with specific conditions.',
   'Keep the full portfolio visible so several individually attractive deals do not collectively exceed capacity.'
  ], 'Hard feasibility or permission blockers cannot be outweighed by a numerical total; the resource decision is explicit.',
  'Add portfolio capacity, strategic-fit/risk dimensions and pursue/skip/hold conditions per opportunity.'),
  p('sheets docs meeting', [
   'Reopen model assumptions and ask which probability, benefit or timeline drives the recommendation.',
   'Replace optimistic inputs with a conservative plausible case and inspect whether the rank/decision changes.',
   'Check for double-counted benefits, unrealistic delivery reuse and pursuit costs incurred even when the deal is lost.',
   'Record adjusted assumptions and rationale; send the opportunity back to feasibility/modeling if the downside is unresolved.'
  ], 'The revised ranking survives a documented conservative test or is held/skipped; prior assumptions remain available.',
  'Add reviewer-controlled scenario comparisons and adjustment history linked to the same opportunity model.'),
  p('docs crm', [
   'Confirm the reviewed pursuit decision and collect the exact pain, value, feasibility and commercial references used.',
   'Write a buying-context brief naming relevant committee functions without inventing specific people.',
   'State the entry strategy, allowed effort and unresolved questions for Contact Discovery.',
   'Publish only pursued opportunities into Stage 6; archive or nurture skipped/held ones with reasons.'
  ], 'Stage 6 knows the problem, plausible buyer functions and limits of the pursuit; no speculative budget is described as qualified.',
  'Add approved opportunity handoffs, committee-role templates and explicit effort/stop conditions for contact sourcing.'),
 ]
]

PROCEDURES += [
 [
  p('crm docs draw', [
   'Open the approved opportunity and identify who owns the workflow, who funds change, who evaluates technology and who may block adoption.',
   'Draw committee roles before naming people; distinguish decision authority from everyday use and enthusiasm.',
   'Write likely titles and responsibilities for each function, including regional or business-unit scope.',
   'List required buying coverage and permitted contact channels, then give the researcher a role-based target profile.'
  ], 'The required functions follow from this deal, not a generic list of executives. Budget authority remains unknown until supported.',
  'Add role profiles separate from people and explicit influence relationships, with opportunity/account scope.'),
  p('linkedin website search directory sheets', [
   'Search the company name plus role/title synonyms on LinkedIn and the company leadership/team pages.',
   'Inspect current role dates, account affiliation and job responsibilities; use conference speakers or public news only as supplementary evidence.',
   'Record name, title, public professional URL, source date and the committee function the role might fulfill.',
   'Mark uncertain employment or title fit for checking; do not enrich with sensitive personal details or bypass profile restrictions.'
  ], 'Each candidate has a traceable professional source and correct company context. Title alone is not evidence of buying authority.',
  'Add person-source records, employment periods, candidate committee roles and source-specific manual launch links.'),
  p('crm sheets linkedin website', [
   'Compare candidate profiles by name, company, role history and URL; beware of namesakes and old employment records.',
   'Merge only when the identity evidence supports one person, recording aliases and all contributing sources.',
   'Attach the canonical person to the correct account and employment relationship, not just a company name string.',
   'Retain uncertain matches separately and export a clean list plus merge log for verification.'
  ], 'No merge is based solely on similar spelling. A person can have multiple historical affiliations without being duplicated incorrectly.',
  'Add person IDs, dated account affiliations, duplicate-review queues and reversible source-preserving merges.'),
  p('verify privacy crm website', [
   'Identify an appropriately sourced work channel and record where it came from. Do not guess a private address or assume public listing permits marketing.',
   'For a business email, run a verification check and retain provider result/time. Treat accept-all or unknown as uncertain, not confirmed deliverability.',
   'Have the authorized reviewer assess jurisdiction, purpose, channel, legal basis/permission, notice and the current suppression list.',
   'Record separate outcomes for identity, deliverability and permission; block suppressed or unsupported channels regardless of other checks.',
   'Publish only allowed contacts with restrictions and review date; retain blocked candidates so they are not accidentally reintroduced.'
  ], 'Permission is a human compliance decision and cannot be inferred from Hunter, LinkedIn or a valid-looking email. No real contacting from a demo approval.',
  'Add permission/suppression as separate records with reviewer/evidence/expiry; secure personal-data storage and deletion controls must precede contact integrations.'),
  p('draw crm sheets', [
   'Place verified people into the committee map using their actual responsibilities and account scope.',
   'Add labeled influence/approval relationships only where supported; unknown relationships remain questions.',
   'Rate role relevance, authority, reachability, champion potential and confidence independently.',
   'Choose a primary entry and backup contacts; explain champion-led versus top-down sequencing and preserve the evidence for that judgment.'
  ], 'The map covers key roles without treating one friendly contact as the whole committee. Uncertain authority is called out.',
  'Add relationship evidence, role coverage indicators and multi-threaded contact sequencing to the visual map.'),
  p('linkedin website crm privacy', [
   'Recheck current employment and role on professional and company sources before approving contact.',
   'Inspect channel permission and suppression evidence, dates and restrictions alongside identity verification.',
   'Challenge incorrect buyer mappings and stale profiles; route those people back to sourcing or verification.',
   'Record a reviewer decision per person and whether the committee still has uncovered functions.'
  ], 'All chosen targets are current enough, role-relevant and allowed for the intended channel; failed checks block those targets.',
  'Add per-person freshness/permission review, recheck dates, blocking findings and coverage gaps.'),
  p('docs crm', [
   'Choose primary and secondary verified targets, with the appropriate channel and opportunity-specific value angle.',
   'Attach the committee map and permission references; include any limits on timing, geography or use of the channel.',
   'State the sequence stop conditions and open questions to be handled before real outreach.',
   'Give Stage 7 an approved target/version bundle and require acceptance of the suppression constraints.'
  ], 'The outreach owner receives both contact context and restrictions, not an unrestricted list of email addresses.',
  'Add target-bundle versioning with channel-level authorization and a shared suppression reference that cannot be lost during export/import.'),
 ],
 [
  p('crm docs sheets sequencer', [
   'Read the approved stakeholder map, value angle and channel restrictions for each contact.',
   'Create an ordered cadence with touch number, channel, relative day, purpose and CTA.',
   'Set maximum touches, business-hour windows, timezone and immediate-stop conditions for reply/opt-out/bounce.',
   'Review the contact-specific approach with the account owner; keep the cadence as a plan, not enrollment in a live campaign.'
  ], 'Only approved targets/channels enter the plan. A valid sequence cannot authorize contacting a previously blocked person.',
  'Add contact-specific cadence records and policy-aware scheduling, with live enrollment disabled until mailbox, permission and stop-event controls exist.'),
  p('linkedin website search docs', [
   'Read the person’s current professional role and relevant public company news or posts.',
   'Select one genuinely relevant hook linked to the opportunity, not a personal detail merely available online.',
   'Capture source URL/date and a short relevance explanation for the message writer.',
   'If no safe hook exists, use a direct professional question rather than invented personalization.'
  ], 'The note is professional, current and source-linked; it does not expose private or sensitive facts or imply surveillance.',
  'Add per-contact hook/evidence cards and reusable approved account context, with sensitive-data warnings.'),
  p('docs mail sequencer', [
   'Draft first touch and each follow-up separately with subject, recipient role, value angle and concrete CTA.',
   'Use the approved hook cautiously: ask about an unconfirmed workflow rather than declaring the recipient has a pain.',
   'Include the required sender identification and opt-out instruction according to the organization’s channel/jurisdiction policy.',
   'Read the draft aloud, remove unsupported claims and unnecessary attachments, and save a version for review without sending.'
  ], 'Every planned touch has readable copy and policy-required elements. A draft preview or spellcheck is not permission to send.',
  'Add per-contact/per-channel message versions, preview, required-copy checks and attachment references; retain manual author control.'),
  p('docs privacy crm mail', [
   'Review the exact message version against the source evidence, contact permission and planned cadence.',
   'Check opt-out, sender identity, relevant jurisdiction policy and whether claims overstate customer pain or proof.',
   'Use an approved mail deliverability checker if available as a technical signal only; it cannot certify legal compliance.',
   'Record reviewer, approved version, allowed recipients/channels and conditions. Any edit after approval must return for review.'
  ], 'Approval binds to specific copy and contact conditions. Block missing permission, deceptive claims or absent opt-out.',
  'Add immutable approved-copy references, approval expiry and invalidation after changes; enforce role-controlled compliance review in a production backend.'),
  p('mail sequencer calendar crm', [
   'Immediately before sending, recheck suppression, recipient identity and that the chosen copy is the approved version.',
   'Select allowed local sending time and volume in the approved mailbox/sequencer; preview actual recipient, reply-to and links.',
   'The authorized human sends or schedules the message outside Slate, observing quiet hours and provider limits.',
   'Capture message ID, time/timezone, recipient, template version and send/result status. Cancel queued follow-ups if the contact status changes.'
  ], 'A queued entry is not a sent event. Failure or uncertain delivery is recorded accurately; no duplicate retry without checking provider state.',
  'Add mailbox OAuth and an explicit final-send gate only after secure storage, idempotency and suppression sync. Until then, launch the client and log the actual external send.'),
  p('mail sequencer crm', [
   'Open the actual reply thread and provider delivery events; do not treat open/click tracking as reliable proof of interest.',
   'On any reply, opt-out or relevant bounce stop/cancel the remaining sequence in the sending system first.',
   'Classify intent from the customer’s words and store the original reply plus reasoning. Route ambiguous replies to human review.',
   'Update suppression immediately for opt-outs and log stop time and affected sequence/message IDs; preserve legitimate service conversations separately.'
  ], 'No further automated follow-up is pending for a replied or opted-out contact. Only explicit interest proceeds; not-now is nurture, not a warm lead.',
  'Add synchronized reply/bounce/opt-out events, audited stop actions and a shared suppression store. A static inbox label alone cannot safely control real sequences.'),
  p('crm docs mail', [
   'Filter categorized responses to genuine positive responders and read the full context before routing.',
   'Create a brief with contact, thread reference, stated interest, suggested meeting goal and assigned owner.',
   'For non-responders inspect relevance and cadence; propose a revised message for review instead of extending touches indefinitely.',
   'Pass positive responders to Stage 8; preserve opt-out/nurture states and record what the next owner should confirm.'
  ], 'No opt-out, rejection or silence is turned into a positive lead. Handoff includes the actual thread, not only a sentiment label.',
  'Add responder routing queues and approved optimization experiments, with explicit acceptance by the meeting owner.'),
 ],
 [
  p('crm docs mail', [
   'Read the positive reply and original value angle; determine whether the next call is introduction, discovery or demo.',
   'Write one meeting outcome and a short agenda with the customer’s concerns first.',
   'Choose internal attendees based on the technical/business questions, not availability alone.',
   'Define a reasonable next-step target without assuming the first meeting must secure budget or a deal.'
  ], 'The meeting has a purpose grounded in the reply and a proportionate level of qualification pressure.',
  'Add meeting-plan records linked to the responder thread, participant roles and success criteria.'),
  p('mail calendar booking meeting', [
   'Check internal calendars and propose customer-friendly time slots with explicit timezone and duration.',
   'Send a booking link or negotiate by email; treat a proposed time as tentative until the attendee confirms.',
   'Create the actual calendar event with agenda, meeting URL and necessary participants. Inspect RSVP state.',
   'Send reminders according to policy; reschedule or cancel the same event rather than leaving duplicate invitations.',
   'Record event ID, time/timezone, attendees and confirmed state for the prep team.'
  ], 'A saved timestamp in Slate is not a booking. Confirmation requires the real event and attendee acceptance or explicit written agreement.',
  'Add event references and RSVP history first; later use least-privilege calendar access and idempotent create/update/cancel operations.'),
  p('linkedin website crm docs', [
   'Review the contact’s professional role, previous thread and current company news.',
   'Draft a relevant opener and likely questions using the documented opportunity, not personal/private facts.',
   'Record anticipated objections as hypotheses and attach source dates for time-sensitive details.',
   'Save a compact context pack the AE can scan just before the call.'
  ], 'Preparation is current, relevant and respectful; it does not substitute for asking the customer directly.',
  'Add meeting-linked research cards and concise briefing view alongside live notes, preserving original thread/source links.'),
  p('docs slides mail crm', [
   'Turn the meeting goal into a timed agenda with owner per item.',
   'Write open questions and talking points; identify what the SE should explain and what should be learned from the customer.',
   'Prepare the pre-read or short deck and verify that claims and links match the approved evidence.',
   'Send the pre-read through approved email if useful, then log its message/version and finalize the internal brief.'
  ], 'The agenda fits the scheduled duration, includes listening time and ends with a next-step discussion.',
  'Add agenda timing totals, question-guide templates and pre-read version/send references instead of merely a text description.'),
  p('meeting docs crm', [
   'Open the brief and confirm attendees and purpose at the start of the call.',
   'Ask permission before recording/transcription where required; if unavailable, proceed with careful attributed notes only.',
   'Follow the agenda while asking follow-up questions based on what is said; separate direct quotes from interpretations.',
   'Log action items as they arise with owner/date and read the agreed next actions back before ending.',
   'Afterward save notes/transcript references in approved storage and correct transcription errors against the recording only if authorized.'
  ], 'The record states who said what, what remains uncertain and what was agreed. No unsupported automatic summary is treated as the customer’s words.',
  'Add live note timestamps, attendee attribution, consent evidence and action extraction controlled by the human; keep recording external unless secure integration is approved.'),
  p('crm docs mail', [
   'Review notes and commitments, identifying explicit intent, objections and real pains heard.',
   'Choose advance, nurture or disqualify with a reason and evidence reference.',
   'Update the correct CRM opportunity/contact stage, retaining the old state and any nurture date.',
   'Draft a recap that accurately reflects what was agreed and flags unresolved questions.'
  ], 'Politeness is not buying intent; an absent next step is a gap. Nurture/disqualified outcomes do not enter Problem Discovery automatically.',
  'Add record-level disposition, supporting quote references, nurture reminders and CRM update audit history.'),
  p('docs crm mail calendar', [
   'Manager reviews the notes, outcome and proposed next action against the actual commitments.',
   'AE sends the approved recap in the existing thread and captures its message ID.',
   'Confirm the customer’s next action or booking; if not confirmed, record waiting/nurture instead of inventing agreement.',
   'For advancing relationships package notes, thread, people involved and initial problems into the Stage 9 handoff.'
  ], 'A specific owner/action/date and actual customer acknowledgment support advancement; a merely drafted recap does not count as sent.',
  'Add follow-up send references and next-action confirmation separate from local approval, with an acceptance queue for discovery.'),
 ],
 [
  p('docs crm calendar', [
   'Review the engagement record and earlier hypotheses, keeping them as questions to test rather than a script to confirm.',
   'List processes and stakeholder perspectives to cover: frontline user, manager, technical owner and economic buyer as relevant.',
   'Create an open-question guide and request a minimal set of anonymized process documents/screenshots.',
   'Schedule sessions and assign a facilitator/note-taker; define what coverage is sufficient and where another session may be needed.'
  ], 'The plan covers more than one viewpoint and does not lead the customer toward the proposed product.',
  'Add process/stakeholder coverage planning, document-request tracking and question guides linked to hypotheses.'),
  p('meeting docs storage', [
   'Run interviews or workshops with the planned stakeholders, asking them to describe a real recent example.',
   'Obtain required recording/document permissions or take notes-only. Store shared material only in the approved account workspace.',
   'Tag each quote/observation with speaker, role, time/session reference and process; note when another stakeholder disagrees.',
   'Request only the minimum data needed; redact sensitive identifiers before moving content into less restricted tools.',
   'Save raw evidence separately from the analyst’s synthesis so later reviewers can trace it.'
  ], 'Quotes are attributable and documents have provenance/access controls; recordings are not made or retained without the required permission.',
  'Add consent-aware upload/storage, transcript indexing, speaker/time anchors and source access permissions. Keep raw originals immutable.'),
  p('draw board docs', [
   'Identify the start/end of the process, then create swimlanes for people/teams and systems.',
   'Add activities in actual order with inputs, outputs and handoffs; draw decision branches and exception paths explicitly.',
   'Mark delays, queues and workarounds with units/durations where known and attach evidence references to each node.',
   'Walk through a concrete example with the customer, correct the map and save both editable diagram and review export.'
  ], 'The map describes current practice, not the desired automation design. Every important activity/branch is sourced or marked uncertain.',
  'Extend the existing canvas with swimlanes, node source references, branch semantics and customer-confirmed versions; accept draw.io exports as linked attachments.'),
  p('docs sheets board', [
   'Read the process map and original quotes; extract one problem or requirement per row with a stable requirement ID.',
   'Classify Must, Nice or Constraint and separate Customer said from Inference.',
   'Add the process node, evidence reference and proposed observable success measure for each requirement.',
   'Ask the customer to clarify ambiguous wording rather than translating it directly into your preferred feature.'
  ], 'Must-haves are actually customer requirements; each item can be traced to a source or clearly marked inference.',
  'Add requirement IDs, process/evidence links, validation status and testable acceptance criteria to the board.'),
  p('sheets crm', [
   'Place the current and desired states side by side for each problem using the customer’s measures.',
   'Estimate the size of the gap and score customer priority, evidence, impact, clarity and solution fit.',
   'Resolve conflicting priorities by asking whose outcome and authority matter, rather than averaging incompatible views blindly.',
   'Publish the ranked problem list with rationale and leave uncertain gaps flagged.'
  ], 'The priorities belong to the customer, not the sales team. Unclear baseline/target pairs are held for clarification.',
  'Add customer-priority attribution and missing clarity/impact dimensions, with linked baseline/target units and source references.'),
  p('docs meeting sheets', [
   'Trace the strongest conclusions back to actual quotes and the current-state map.',
   'Check which people or process variants were not covered; identify inferences presented too confidently.',
   'Create open questions with stakeholder, requested evidence and owner for the next session.',
   'Approve only the supported understanding; route gaps to further interviews and keep existing evidence intact.'
  ], 'The reviewer can distinguish quoted fact from interpretation and identify the remaining discovery scope.',
  'Add open-question queues linked to stakeholders and claims, with explicit discovery-loop assignments and resolution evidence.'),
  p('docs draw crm storage mail', [
   'Compile the corrected current-state map, requirement register, prioritized problems and supporting evidence manifest.',
   'Map each earlier pain hypothesis to the actual discovery evidence, including contradiction or lack of support.',
   'Share a concise read-back with the customer when appropriate and retain their corrections or lack of confirmation explicitly.',
   'If material gaps remain, arrange another session; otherwise freeze the Stage 10 handoff while preserving original Stage 4 hypothesis IDs.'
  ], 'The report retains both source evidence and original hypotheses. Customer silence is not confirmation of the report.',
  'Add a versioned discovery bundle and customer read-back record, plus cross-stage references that preserve hypothesis identity.'),
 ],
 [
  p('docs sheets crm', [
   'Open the original Stage 4 pain register and latest Stage 9 discovery bundle together.',
   'Create one case per hypothesis ID; link every related quote, process observation and document.',
   'Record confirmation standard and whose process/budget perspective is relevant for this case.',
   'Mark hypotheses with no evidence as such rather than omitting them from the validation exercise.'
  ], 'Every original hypothesis has a traceable case, including unsupported ones; later wording cannot erase what was originally guessed.',
  'Add many-to-many hypothesis/evidence links, missing-evidence flags and a required second input from Stage 4.'),
  p('docs sheets storage', [
   'Search approved notes/transcripts for the process and hypothesis terms, then read the surrounding context.',
   'Put exact supporting quotes on one side and contradictory/limiting statements on the other, with speaker and timestamp.',
   'Assess directness and authority of the speaker; distinguish firsthand process facts from someone’s impression.',
   'Write a balanced conclusion and unresolved gaps without discarding inconvenient counter-evidence.'
  ], 'One vague comment is not enough for a strong status. A quote must retain the qualifiers that affect its meaning.',
  'Add contextual transcript search, excerpt anchors and side-by-side evidence weighing with reviewer annotations.'),
  p('sheets crm board', [
   'Compare each case to the written confirmation standard, not the desired sales outcome.',
   'Assign Confirmed, Refined, Rejected or Need more evidence and record a reason citing evidence.',
   'For Refined, write how the original hypothesis changed; for Rejected retain the disproving evidence.',
   'Route Need more evidence cases to a named question/session rather than passing them forward as confirmed.'
  ], 'Status is recorded per pain, not globally for the whole account; unsupported or rejected cases are excluded from pursuit scope.',
  'Add independent per-case status/reason/history and links to evidence. Existing single status field must not overwrite mixed case outcomes.'),
  p('sheets docs meeting', [
   'Rewrite supported pains in the customer’s words and preserve the confirming quote.',
   'Use customer-reported or observed inputs for people/time/cost; attach the measurement period and who supplied each number.',
   'Calculate impact in consistent units and keep confidence/range if inputs are estimates.',
   'Confirm the interpretation with the process owner and record whether it is measured, reported or still assumed.'
  ], 'A customer estimate is not relabeled as a time study. Rejected/pending cases do not gain quantified-confirmed status through arithmetic.',
  'Add unit/source metadata and customer acknowledgment for impact inputs, keeping original estimates and refined versions.'),
  p('sheets crm', [
   'Filter to confirmed/refined cases and keep other cases in a separate retained register.',
   'Rate confirmation, impact, urgency and fit; include who confirmed the pain and whether they know the process directly.',
   'Compare the practical urgency and customer priority rather than sorting solely by estimated euros.',
   'Publish the ranked subset with explicit remaining measurement caveats.'
  ], 'Ranking does not pull unsupported pains back into the confirmed set or hide the difference between refined and fully confirmed.',
  'Add status-aware rankings and stakeholder authority/priority context with score explanations.'),
  p('docs sheets meeting', [
   'Have a reviewer read the hypothesis before reading the seller’s conclusion, then inspect both sides of evidence.',
   'Look for selective quoting, weak confirmation and replacing customer wording with product language.',
   'Downgrade thin cases and specify missing evidence or another stakeholder to interview.',
   'Route unresolved cases back to Stage 9 and record the decision rather than approving to preserve pipeline momentum.'
  ], 'No case advances solely because the team wants it to. Contradictions and rejected cases are still auditable.',
  'Add anti-bias findings with case-level downgrade/rework, preventing invalidated cases from flowing into qualification.'),
  p('docs crm storage', [
   'Write a summary of all case statuses and reasons, with the supported subset clearly separated.',
   'Bundle original hypotheses, quotes, customer wording, impact calculations and reviewer decisions.',
   'Identify budget/authority questions that remain qualification gaps rather than declaring them solved by pain confirmation.',
   'Hand Stage 11 the approved confirmed/refined subset and preserve the rejected/pending appendix.'
  ], 'The receiving AE can audit why each pain is accepted and what still needs qualification; pain confirmation is not budget approval.',
  'Add per-case export filters and a qualification handoff linked to validated pain/evidence versions.'),
 ],
]

PROCEDURES += [
 [
  p('crm docs sheets', [
   'Choose MEDDICC or BANT with the manager and write the dimension definitions so ratings are consistent.',
   'Map the validated pains and known buying facts into the framework, linking sources for every populated answer.',
   'Leave budget, authority or timing blank/unknown when not supported; distinguish direct buyer statements from champion guesses.',
   'Record evidence confidence and create a list of unknown dimensions for the next gap review.'
  ], 'The framework reflects knowledge, not completeness theater. A populated field without evidence remains an assumption.',
  'Add dimension-level source/confidence/state and framework switching without deleting earlier evidence or treating a filled template as qualified.'),
  p('crm docs issues meeting', [
   'Review the frame with the manager, identifying gaps that could stop purchasing or delivery.',
   'For each gap write the question, the stakeholder who can answer, the owner and the deadline.',
   'Mark blocking versus non-blocking and identify dependencies between questions, such as buyer introduction before budget confirmation.',
   'Schedule closure actions and hold further investment when a material gap cannot be resolved.'
  ], 'Every blocking gap has an accountable next action or an explicit no-go/hold decision; sunk effort is not a reason to ignore it.',
  'Add gap tasks with blocker severity, target stakeholder, due date and evidence-of-closure requirements.'),
  p('meeting mail crm search docs', [
   'Use prior call notes and CRM history first, checking whether the information is still current.',
   'Ask the appropriate customer stakeholder about budget ownership, approval sequence, criteria and timing through a permitted conversation.',
   'Record the actual answer, speaker, date and reference. Mark claims like probably has budget as assumptions.',
   'Update the frame and close a gap only when the agreed evidence threshold is met; keep disputed answers open.'
  ], 'The answer comes from someone able to know or decide; research cannot invent internal budget or approval facts.',
  'Add question-to-answer lineage and customer-source references; a CRM connector should show when/where answers originated.'),
  p('docs sheets cost draw', [
   'Use validated requirements to outline a bounded solution and its in/out scope.',
   'Consult an SE on feasible shape and timeline, and pricing/finance on a justified provisional price band.',
   'Write measurable success criteria, dependencies and risks; flag what awaits detailed design.',
   'Save the shape as a provisional qualification artifact, not a contractual commitment.'
  ], 'Scope, price range and timeline are internally consistent; success criteria are measurable and major risks are explicit.',
  'Add deal-shape objects with scope items, acceptance metrics, price range and preliminary delivery review.'),
  p('sheets crm meeting', [
   'Rate pain severity, budget/authority evidence, decision clarity, champion influence, competitive fit and effort.',
   'Apply hard blockers before comparing overall score. Do not assume a friendly contact is the economic buyer.',
   'Compare the proposed investment against the pursuit bar and choose pursue/no-go/hold with conditions.',
   'Record the manager’s decision and the evidence version used; do not move CRM stage simply because the template is complete.'
  ], 'The decision has buying evidence and respects blockers/capacity. Unconfirmed budget or inaccessible authority remains a risk.',
  'Add qualification gates beyond averages, with dimension completeness, buyer-access evidence and approved next investment.'),
  p('crm docs meeting', [
   'Pressure-test buyer access, the champion’s real influence and the customer’s ability to decide.',
   'Compare the incumbent and doing nothing to the proposed solution; ask what event would force a decision.',
   'Challenge optimistic budget/timing claims using the quoted sources and customer process.',
   'Assign mitigations and reopen gaps; hold the deal where a critical gap remains unresolved.'
  ], 'No-decision and competitive risk are explicitly considered. A high aggregate score cannot waive a blocker.',
  'Add manager findings linked to dimensions with closure evidence and a requalification trigger when buying conditions change.'),
  p('docs crm storage', [
   'Summarize the current qualification frame, validated pain, buyer context and go/no-go decision.',
   'Include scope, success criteria, provisional budget/timeline and unresolved conditions for design.',
   'Define the next actions and roles needed from customer/SE; record manager sign-off.',
   'Pass only a current pursued deal to Stage 12, keeping no-go/hold cases in the pipeline history.'
  ], 'The SE receives clear requirements and buying constraints, not an unexplained green score.',
  'Add versioned engineering briefs linked to pain, buyer and decision evidence plus recipient acceptance.'),
 ],
 [
  p('docs crm storage', [
   'Collect the qualified deal, customer requirements and current-state constraints in one design brief.',
   'List functional and non-functional requirements separately, with measurable acceptance thresholds and source IDs.',
   'Inventory approved products/modules/integrations and record the customer technology environment.',
   'Confirm budget, delivery constraints and unresolved access/security questions with AE and technical owner.'
  ], 'The design team can trace requirements to the qualified deal and distinguish confirmed constraints from assumptions.',
  'Add requirement/capability catalogs, environment facts and explicit constraint-to-acceptance links.'),
  p('board draw docs', [
   'Sketch several viable approaches: configure existing capability, custom build, partner/integrate or phase delivery.',
   'For each option list what is reused, what changes for the customer and what must be built.',
   'Eliminate options violating hard requirements with a documented reason; retain alternatives long enough to avoid anchoring.',
   'Assign an option ID and initial trade-offs, then send surviving options to architecture.'
  ], 'More than one plausible approach is considered unless a documented constraint truly leaves one; rejected alternatives are recorded.',
  'Add option entities with requirement coverage and configurable decision gates, not only free-floating idea cards.'),
  p('draw docs api storage', [
   'Create a separate diagram per option with components, users, data stores and external systems.',
   'Draw directed data flows, payloads, protocols, trust boundaries and authentication responsibilities.',
   'Document error paths, human review, retention, performance assumptions and dependency ownership.',
   'Walk each requirement through the diagram, noting where it is fulfilled or remains uncertain.',
   'Save the editable diagram and an SVG/PDF review view; attach interface references rather than copying credentials into the design.'
  ], 'The architecture covers non-functionals and exceptions, not only the happy path. Unknown interfaces are explicit investigation tasks.',
  'Extend Slate canvas with typed nodes, option/requirement links, connection metadata and attachments. Use draw.io as an external editor/import until embed/security/licensing are reviewed.'),
  p('sheets cost issues meeting', [
   'Break each option into work packages with engineering effort, customer tasks and schedule dependencies.',
   'Use comparable delivery history and actual vendor rates; record currency, date, usage assumptions and exclusions.',
   'Calculate person-days × rate plus explicit contingency and non-labor costs. Separate elapsed timeline from summed effort.',
   'Create conservative/base cases for uncertain integrations and list risks with mitigation owners.',
   'Review whether the estimate fits qualified budget and the customer’s needed time-to-value.'
  ], 'Estimates are traceable and include integration, test, training and support work; contingency is not an excuse to omit known tasks.',
  'Add work breakdown, resource calendars, cost-line items, linked calculator snapshots and estimate versioning around current scenario tools.'),
  p('sheets docs meeting', [
   'Compare options against requirement coverage, non-functional fit, cost, time-to-value, risk and differentiation.',
   'Agree weights and score direction; rate each criterion with evidence from architecture/estimate, not preference.',
   'Recommend a primary option and a runner-up, stating the conditions that would switch the choice.',
   'Present the trade-off in customer terms and save both detailed scores and recommendation rationale.'
  ], 'A high total does not excuse failure of a hard non-functional requirement. The recommendation fits what the customer values.',
  'Add requirement-level coverage and mandatory NFR gates, comparable estimates and reversible recommendation decisions.'),
  p('draw docs code api git issues', [
   'Senior architect walks the recommended design through security, data quality, failure recovery and scale scenarios.',
   'Inspect effort assumptions and customer dependencies; create risks with severity and acceptance/mitigation owner.',
   'Where necessary, run a small sandbox spike against synthetic or approved test data using the actual integration interface.',
   'Record request/configuration, code commit, environment and expected/actual outcome so another engineer can reproduce the test.',
   'Revise architecture/estimates or hold the option if the spike exposes a blocking constraint.'
  ], 'No proof is asserted from a mock screen. Production data/credentials are not put in uncontrolled tools; unresolved security blockers remain blocking.',
  'Add risk-to-spike links and sanitized test artifacts. Keep execution in an approved development environment, not arbitrary browser scripts.'),
  p('docs draw sheets storage crm', [
   'Assemble options, selected design, coverage matrix, diagrams, estimate and technical-review outcomes into one design document.',
   'Define the narrow demonstration scope and the proof required for the major risks/success criteria.',
   'Record open assumptions and customer inputs needed before production work.',
   'Freeze the validated design version and give Stage 13 artifact links and acceptance tests, not just architecture prose.'
  ], 'The demo team can tell exactly what to prove, with known risks visible and alternative options retained.',
  'Add design bundles with editable diagram sources, acceptance tests and evidence manifest carried into the demo workspace.'),
 ],
 [
  p('docs slides calendar crm', [
   'Review the design recommendation and select the one or two proofs most relevant to the intended audience.',
   'Write a before/after story, demo type, scope, success metrics and evaluation dataset.',
   'Choose a safe environment and required test accounts; document prohibited data and access rules.',
   'Plan presenters, timing and how each criterion will be observed, then confirm the plan with the AE/SE.'
  ], 'A click-through is labeled design demonstration; a performance claim requires a functioning PoC and a defined test method.',
  'Add proof-objective records linked to requirements, audience and test method; do not equate prototype navigation with technical proof.'),
  p('figma code api git slides issues', [
   'For click-through proof, build screens and action links in Figma or Slate; mark simulated behavior visibly.',
   'For technical proof, configure/build the scoped capability in the actual sandbox, wire authorized test integrations and version the code/configuration.',
   'Load synthetic or approved anonymized data, including exception cases; retain the sample-generation/version information.',
   'Prepare the deck and talk track matching real implemented behavior, not unbuilt promises.',
   'Package runnable instructions, prototype URL, source version, data fixture and build checklist for QA.'
  ], 'The artifact explicitly says which functions are real versus mocked. A locally generated page is not an accepted implementation.',
  'Add build-artifact links, environment/access checklist, source/version references and proof-type labels. Preserve existing click-through as one option, not the entire demo.'),
  p('issues api code git docs', [
   'Create tests from each success criterion with expected outcome, dataset size and method for measuring results.',
   'Run the full flow and adverse cases in the sandbox; capture actual outcomes and reproducible logs.',
   'File defects, fix them, and rerun failed tests against the new version instead of reusing an old pass.',
   'Rehearse the presentation end to end and prepare a labeled fallback for infrastructure failure.',
   'Reviewer approves a specific tested build/data version or holds the demo.'
  ], 'All mandatory tests pass on the version being shown; partial/fail results are not relabeled as success. Any fallback remains honest about limitations.',
  'Add executable-test references, build-bound test results and defect/retest linkage. External test engines may be integrated later with sanitized logs.'),
  p('meeting slides docs', [
   'Confirm attendees and objectives; obtain recording permission or use notes-only.',
   'Present the agreed before/after story and run the tested prototype on the agreed safe data.',
   'When asked about unproven behavior, state the limit and record a follow-up instead of claiming it works.',
   'Capture reactions, exact questions and commitments with speaker/context, and finish by reviewing the next action.'
  ], 'The presented build matches QA and scope. Engagement is observed but not treated as proof of performance or purchase intent.',
  'Add presenter runbook beside notes, criterion checkpoints, timestamps and consent-aware recording references.'),
  p('docs sheets crm', [
   'Read the session notes against requirements and the test criteria, preserving original customer wording.',
   'Create one feedback row per concern, liked behavior, missing feature or objection and map it to a requirement ID.',
   'Assign pass/fail/partial only against actual evidence and define the next corrective action.',
   'Distinguish demo defect, requirement change and misunderstanding so they take different resolution paths.'
  ], 'Customer praise is not substituted for acceptance evidence; each blocking concern has a mapped owner/action.',
  'Add feedback-to-requirement/test links and correction workflow, retaining separate spoken feedback and technical result.'),
  p('docs sheets crm meeting', [
   'Review success criteria, test outputs and customer feedback together, not just the presentation notes.',
   'Identify where proof was simulated, incomplete or contradicted, and assess whether it matters to the proposed deal.',
   'List remaining blocking objections and decide Advance, Re-demo, Redesign or Hold.',
   'Document why the next action is justified and keep the original result history.'
  ], 'Only adequately proven fit advances; scope limitations follow into the proposal and unresolved blockers cannot be hidden by enthusiasm.',
  'Add criterion-level fit gates and explicit return paths to build or Stage 12, with reviewer evidence and version binding.'),
  p('docs crm storage', [
   'Write the proven-value summary using the tested conditions and customer feedback references.',
   'Package build/test versions, demonstrated capabilities, objections and agreed next actions.',
   'If not ready, route to rebuild/re-demo or engineering with the failing requirement and evidence.',
   'For advancing deals, deliver Stage 14 the exact scope/proof limitations that pricing and legal must respect.'
  ], 'No production guarantee is inferred from a synthetic demo; commercially important caveats are included in the handoff.',
  'Add a demo outcome bundle and a stop gate for unresolved mandatory proof, with attachments and stage-return ownership.'),
 ],
 [
  p('crm docs storage', [
   'Open the qualified deal and current demo outcome, checking account, scope and version consistency.',
   'Collect the proven value, open objections, price basis, discount rules and customer buying process.',
   'Retrieve the approved MSA/SOW/DPA templates and approval matrix from governed storage.',
   'Create a deal-file index listing document versions and missing information before proposal work.'
  ], 'The deal file uses current approved design/demo evidence and authorized templates, not a copied contract of uncertain origin.',
  'Add document registry, template versions, approval matrix and missing-document checklist tied to the opportunity.'),
  p('sheets docs meeting', [
   'List objections and the evidence-based response or follow-up required for each.',
   'Reconcile baseline and achievable benefits with what was actually demonstrated; separate capacity, cash saving and revenue effects.',
   'Calculate first-year ROI = (annual benefit − first-year total price)/first-year total price, guarding zero/missing cost and stating period/currency.',
   'Build conservative/base assumptions and present the case for customer review without guaranteeing estimated benefit.'
  ], 'The business case does not double-count value or use a demo-only metric as measured production savings.',
  'Add benefit categories, cost horizon, baseline evidence and finance/customer review with scenario comparison.'),
  p('docs sheets redline crm', [
   'Start from the approved proposal/SOW template and fill scope, deliverables, acceptance, price and support obligations.',
   'Create packages only where they correspond to deliverable scope and clear exclusions.',
   'Calculate discount from list price and compare it with policy; flag concessions needing approval before sharing.',
   'Generate a versioned proposal/PDF and retain editable source plus the pricing worksheet.'
  ], 'Scope and price match the qualified design; no unapproved discount or vague unlimited deliverable is slipped into the offer.',
  'Add structured proposal line items, actual template merge/export and pricing-policy checks. Native notes do not replace CPQ or contract authoring.'),
  p('redline docs sheets crm storage', [
   'Route the exact proposal version to the approvers specified by the matrix: deal desk, finance and legal.',
   'Finance checks margin and payment assumptions; legal checks required clauses, liability and data protection; deal desk checks discount authority.',
   'Record each decision, requested change and authorized approver, with document version.',
   'Resolve changes and repeat any affected approval before marking the offer ready to negotiate.'
  ], 'No single checkbox can approve for all roles; missing or rejected required approval blocks release. Legal determination remains with counsel.',
  'Add server-enforced role permissions, version-specific approvals, delegated authority and immutable decision history before real commercial use.'),
  p('redline mail meeting crm', [
   'Exchange the reviewed version with the customer and compare proposed redlines against the approved baseline.',
   'Log each clause/price/scope change as customer request, our position, concession and rationale.',
   'Apply the walk-away boundary; route every concession back through Step 4 with the revised version.',
   'Keep redline and clean proposed versions synchronized and mark issues agreed, open or rejected.'
  ], 'No concession bypasses reapproval; the negotiation log and actual contract versions agree.',
  'Add clause-level redline/version comparison, concession-to-approval links and a reapproval gate that invalidates old approvals on material change.'),
  p('redline sheets docs meeting', [
   'Compare the final clean contract with the last approved/redlined version and concession ledger.',
   'Recalculate margin using final obligations, price and payment terms; inspect scope creep and delivery risk.',
   'Legal/finance/manager each confirm their required conditions or request correction.',
   'Freeze the exact version authorized for signature and record deal risks to transfer to delivery.'
  ], 'The executable document is the one reviewed. Outstanding liability, scope or margin blockers stop signature routing.',
  'Add final-version checksum/reference, required-approver completeness and a locked signature-ready state.'),
  p('esign crm storage docs', [
   'Open the approved signature platform and upload the frozen final contract/version.',
   'Confirm signatory identity/authority, recipient email and signing order; place all required signature/date fields.',
   'Authorized sender releases the envelope, monitors each recipient state and handles corrections in the provider workflow.',
   'Only after all required signers complete, download/store the executed copy and completion/audit evidence with envelope ID.',
   'Mark CRM close status consistently and hand Stage 15 the executed obligations, acceptance criteria and risks.'
  ], 'A signed seller copy, email promise or Slate simulation does not prove both parties executed the contract. Reject mismatched versions or incomplete signatures.',
  'Add secure executed-document storage and verified provider status/events with idempotent processing. Manual evidence capture remains available; local simulated signing must stay clearly separate.'),
 ],
 [
  p('issues crm docs sheets', [
   'Read the executed contract and list commitments, acceptance metrics, dependencies and support obligations.',
   'Build milestones and workstreams with owners, estimates, target dates and acceptance evidence.',
   'Agree governance cadence, change control and escalation routes with the customer.',
   'Create the account success plan with baseline/KPIs, adoption measures and relationship owners; capture expansion ideas as hypotheses only.'
  ], 'The plan covers all contracted obligations and has owners/customer dependencies; no guessed success baseline is silently accepted.',
  'Add project/account-plan entities, milestone dependencies, capacity and contractual obligation links.'),
  p('issues code git api storage', [
   'Create parallel configuration, integration, migration, testing and training tasks from the approved plan.',
   'Engineers implement in the actual approved stack and environment, review code/configuration and run functional/security/data checks.',
   'Record changes, blockers and scope deviations in the project tracker; request change approval before expanding commitments.',
   'Rehearse migration and rollback on permitted data; train users and retain attendance/material references.',
   'Collect customer acceptance against the agreed criteria for the exact delivered version.'
  ], 'A completed task or board status is not an implementation. Working build, test evidence and customer acceptance must exist outside the prototype.',
  'Add release/build evidence, issue linkage, change control and acceptance records. Integrate actual delivery tools only after repo/deployment permission and secret handling are established.'),
  p('issues analytics docs meeting', [
   'Review cutover prerequisites and rollback triggers with the customer and accountable operations owner.',
   'Deploy through the approved external release process; record release/environment identifiers and monitor early errors.',
   'Provision approved user access, onboard the intended cohorts and define what counts as active use.',
   'Measure licensed/enabled/active users over a named period, investigate non-use and schedule training or workflow changes.',
   'Keep rollback available and record whether the system is actually live, held or reverted.'
  ], 'Production go-live requires a real deployment/acceptance record. Adoption percentage has a valid denominator and is not a guess from training attendance.',
  'Add controlled release references, cohort/period definitions and aggregate analytics input. Slate must not deploy production merely by changing status.'),
  p('bi analytics sheets storage', [
   'Obtain approved aggregate data for the baseline and current periods using the same process/cohort definition.',
   'Check units, sample size, exceptions, seasonality and missing data before comparing values.',
   'Compute actual KPI changes and capacity value; distinguish gross improvements, net benefits and cash savings.',
   'Compare with contracted success criteria and original value assumptions, documenting attribution limits.',
   'Publish an outcome report with query/dataset references, calculations and reviewer/customer confirmation where appropriate.'
  ], 'Value is measured from real comparable data; gaps remain Unknown rather than success. Query references make the report reproducible.',
  'Add metric definitions, baselines, periods, aggregate-source imports and formula provenance; no unrestricted warehouse credentials in local storage.'),
  p('csm crm support survey bi meeting', [
   'Review adoption, realized value, support load, engagement and customer sentiment for the same account period.',
   'Calculate or assess health using documented dimension weights and thresholds; show underlying evidence, not only a color.',
   'Run the QBR with customer goals, outcomes and unresolved issues; record disagreement or negative feedback honestly.',
   'Create follow-up/escalation actions with owner/date and track whether support issues are actually resolved.'
  ], 'Positive sentiment cannot conceal declining usage or missing value. Health is supported by current data and a real action plan.',
  'Add configurable health dimensions, trend periods, source links and account-review actions, with support/analytics adapters restricted to needed data.'),
  p('crm csm support analytics docs', [
   'Reviewer compares the health story with actual usage, outcomes and unresolved support tickets.',
   'Identify churn risks with severity, likely cause, owner and recovery action.',
   'Separately record new pains from QBRs, usage or customer statements with evidence and a hypothesis label.',
   'Decide whether to prioritize recovery, validate expansion or both; do not propose upsell to cover unresolved delivery failure.'
  ], 'Risk and opportunity records remain separate. New pain is not treated as qualified simply because the customer already buys something.',
  'Add risk recovery plans and expansion hypotheses linked to the same account, each with evidence and distinct decision gates.'),
  p('crm docs mail esign', [
   'Start renewal review early enough for the actual procurement timeline; confirm continuing scope, value and unresolved risks.',
   'Follow the appropriate commercial/legal/signature workflow for the real renewal, rather than flipping a renewal label.',
   'Ask for reference/case-study permission separately, recording exact allowed use and approval; do not publish before permission.',
   'Route a new pain hypothesis to Stage 4 or an already evidence-backed opportunity to Stage 5 with the existing account ID.',
   'Publish the relationship report and maintain the next review date even when no expansion is appropriate.'
  ], 'Renewal completion requires its real contractual evidence; advocacy requires permission; expansion re-enters validation rather than jumping to a sale.',
  'Add recurring review/renewal tasks, permission-scoped advocacy records and an explicit cross-stage hand-back preserving account and pain/opportunity IDs.'),
 ],
]