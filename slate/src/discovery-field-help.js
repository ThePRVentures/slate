const HELP = {
  'Candidate market': ['A possible group of customers to explore.', 'Name a specific industry, buyer function or use case. Keep it a hypothesis until researched.', 'Example: Accounts-payable teams at freight operators.'],
  'Angle': ['The perspective that generated this idea.', 'Choose Industry for a sector, Function for a team, Problem / use case for a task, or Look-alike for similarity to existing customers.', 'Example: Function for finance teams across several industries.'],
  'Why relevant': ['Why this market might benefit from your offering.', 'Connect a concrete buyer problem to a capability in the brief. State what remains unverified.', 'Example: Teams may match invoices manually; our service automates that task. Demand is not yet confirmed.'],
  'Source URL': ['The original source behind the idea or finding.', 'Paste a full public or approved-access HTTP(S) page URL. Prefer the actual report, case study or job advert rather than a search-results page.', 'Example: https://example.com/customer-case-study (illustrative only).'],
  'Segment name': ['A short label for a defined buying population.', 'Combine useful boundaries such as geography, industry and buyer.', 'Example: EU freight operators with central finance teams.'],
  'Buying role / team': ['The people who own the workflow and buying decision.', 'Name the job role or department, not a private contact.', 'Example: Finance director; accounts-payable team.'],
  'Shared problem / workflow': ['The common task that makes these companies one segment.', 'Describe the recurring workflow and friction, not a proposed feature.', 'Example: Matching carrier invoices against shipment records.'],
  'Industry': ['The sector this segment belongs to.', 'Use a recognizable sector or industry classification. Record a code if your source uses one.', 'Example: Freight forwarding.'],
  'Geography': ['Where the target companies operate.', 'State countries or regions and clarify whether this means headquarters or operating locations.', 'Example: Companies headquartered in Germany or Austria.'],
  'Company size range': ['The size boundaries for segment membership.', 'Specify the measure and units, such as employees or annual revenue.', 'Example: 50–500 employees.'],
  'Inclusion rule': ['Conditions a company must meet to belong.', 'Write a testable sentence combining buyer, workflow and company characteristics.', 'Example: EU freight operators with a central finance team and recurring carrier invoices.'],
  'Exclusion rule': ['Conditions that rule out a company.', 'List clear disqualifiers consistent with the brief.', 'Example: Exclude owner-drivers without a finance team.'],
  'Directory / filters / find method': ['How someone can locate this segment.', 'Record directory names or links, search queries and filters you actually checked.', 'Example: Trade-association members filtered by country and employee count.'],
  'Merged from ideas': ['The original ideas used to form this segment.', 'Select all relevant idea records so the segment keeps its research lineage. Add ideas first if the list is empty.', 'Example: Link the freight-finance and invoice-reconciliation ideas.'],
  'Segment': ['The defined population this evidence describes.', 'Select the matching segment. If the source is broader, record the mismatch in scope and label it a proxy.', 'Example: Select EU freight teams for an observation about their finance workflow.'],
  'Research lens': ['The question this evidence helps answer.', 'Choose Size for population counts, Demand for need, Trends for changes, or Alternatives for competitors and substitutes.', 'Example: A spreadsheet-based process is evidence under Alternatives.'],
  'Claim / finding': ['One observation supported by this source.', 'Write a concise claim with relevant numbers and units. Avoid combining unrelated assertions.', 'Example: A job advert describes manual invoice reconciliation.'],
  'Short source quote': ['The exact passage supporting your finding.', 'Copy a short permitted excerpt accurately. Keep your own interpretation in its separate field.', 'Example: “Responsibilities include manual invoice reconciliation.”'],
  'Observed date': ['When you accessed or observed the source.', 'Choose the actual observation date. Put the period covered by the data in the scope field.', 'Example: A report read today may describe the previous calendar year.'],
  'Population, geography and period': ['Who and what the source covers.', 'State the population, location and reporting period. Explain where it differs from your segment.', 'Example: All EU transport enterprises, 2025; broader than freight operators with 50–500 staff.'],
  'Interpretation': ['What the evidence means for this segment.', 'Explain the inference and its limitations without presenting inference as fact.', 'Example: The advert suggests manual work exists, but does not prove willingness to pay.'],
  'Units / calculation / proxy method': ['How a size estimate or proxy was derived.', 'Show inputs, units, source table/filter and calculation. Explain any extrapolation.', 'Example: Eligible companies = source count × estimated qualifying share; state the share assumption.'],
  'Gaps / limitations': ['What the evidence cannot establish.', 'Record missing data, scope mismatches, age and dependence on other sources.', 'Example: One job advert; no representative demand estimate.'],
  'Evidence kind': ['How closely the source matches the claim.', 'Use Direct for a matching observation, Proxy for an indirect indicator, or Estimate for a calculated or assumed figure.', 'Example: A broad sector count used for a narrow segment is a Proxy.'],
  'Signal direction': ['Whether this finding supports or challenges the opportunity.', 'Choose Supporting, Opposing or Neutral based on your stated interpretation.', 'Example: A low-cost incumbent that already solves the problem may be Opposing.'],
  'Confidence': ['Your confidence in this individual finding.', 'Choose Low, Medium or High using source reliability, scope fit and independent corroboration. Explain uncertainty in gaps.', 'Example: A single unverified report generally warrants Low confidence.'],
  'Reviewer': ['Who checked the segment research and ranking.', 'Record the name of the person who actually reviewed the evidence.', 'Example: Alex Morgan.'],
  'Reviewed on': ['The date the review took place.', 'Choose the actual review date, not a planned deadline.', 'Example: The date you reopened sources and checked the calculations.'],
  'Verification notes / sources reopened': ['What the reviewer checked and concluded.', 'Identify sources reopened, calculations verified, objections and remaining caveats.', 'Example: Reopened the count table; checked geography and units; proxy limitation remains.'],
  'Challenged segment': ['The segment affected by this objection.', 'Select the relevant segment so the concern is attached to the correct decision.', 'Example: EU freight teams.'],
  'Claim under review': ['The specific assertion you are challenging.', 'Quote or summarize one decision-relevant claim.', 'Example: The segment contains 5,000 eligible companies.'],
  'Problem / objection': ['Why that claim might be misleading or unsupported.', 'Explain the mismatch, missing proof or competing explanation.', 'Example: The source includes micro-businesses excluded by our segment.'],
  'Required evidence / action': ['What would resolve the objection.', 'Give a concrete research or scoring action and the evidence needed.', 'Example: Retrieve company counts filtered to 50–500 employees.'],
  'Resolution owner': ['Who will investigate this concern.', 'Name the accountable person or team; this does not send them a notification.', 'Example: Research analyst Alex.'],
  'Resolution explanation': ['What changed or was verified to resolve the concern.', 'Describe the action, result and remaining limitations, then link supporting evidence.', 'Example: Replaced the broad count with the filtered table and updated the size rating.'],
  'Severity': ['How much the concern could change the decision.', 'Use High for a decision-changing issue, Medium for material uncertainty, or Low for a minor limitation. Open High issues block completion.', 'Example: A tenfold size overestimate is High.'],
  'Resolution state': ['Whether the concern is still open.', 'Keep Open until addressed. Choose Resolved only with an explanation and linked resolution evidence.', 'Example: Mark Resolved after checking the replacement source and updating the analysis.'],
  'Resolution evidence': ['The records that support the resolution.', 'Select evidence from this segment that actually addresses the concern. Add the records in Research first if needed.', 'Example: Link the corrected company-count table.'],
  'Decision tier': ['What you will do with this segment.', 'A means pursue now, B means watch or research later, and C means drop. Base the choice on reviewed evidence.', 'Example: B while buyer accessibility remains unverified.'],
  'Decision reason': ['Why you assigned this tier.', 'Explain the trade-offs using the ranking and review findings.', 'Example: Strong offering fit, but demand evidence is too weak for Tier A.'],
  'Condition for reconsideration': ['What would cause you to change the decision.', 'Name a specific new fact or threshold to revisit.', 'Example: Reconsider after three independent buyer interviews confirm the workflow.'],
  'Hard company filters': ['Mandatory criteria for the company-research handoff.', 'Write searchable conditions with clear measures and boundaries.', 'Example: EU headquarters; 50–500 employees; central finance team.'],
  'Target exclusions': ['Companies the next researcher must omit.', 'Translate segment exclusions and brief limits into practical rules.', 'Example: Exclude owner-drivers and firms without invoice-processing volume.'],
  'Directory links / example queries': ['Where and how to search for matching companies.', 'Provide usable directory URLs and example search/filter combinations.', 'Example: Association member directory filtered by Germany and freight forwarding.'],
  'Decision maker': ['Who owns the final choice.', 'Record the person who actually agreed to the decision. This is a record, not a digital signature.', 'Example: Alex Morgan, after reviewing the target brief.'],
  'Handoff recipient': ['Who should receive the target brief.', 'Name the person or team doing the next research stage. Export and share it yourself; Slate does not email it.', 'Example: Company research team.'],
  'Decision date': ['When the decision was made.', 'Choose the actual commitment date after review.', 'Example: The day the lead approved the selected segments.'],
  'Remaining caveats / assumptions': ['Uncertainties carried into the handoff.', 'State unresolved limitations and their consequences. Write “None identified” only if checked.', 'Example: Size uses a proxy; confirm eligibility during company research.'],
};

const CRITERION_HELP = {
  'Market size': 'the number and commercial value of eligible companies, not a broader industry count',
  Urgency: 'how pressing and frequent the buyer problem is',
  'Offering fit': 'how well your current capabilities address the workflow',
  Accessibility: 'how realistically the buyer population can be found and reached',
  'Low competition': 'how favorable the competitive landscape is, including existing systems and manual substitutes',
  'Strategic fit': 'alignment with your stated goals and delivery strategy',
  'Low risk': 'how manageable delivery, compliance and commercial risks are',
};

export function fieldHelp(label) {
  if (HELP[label]) return HELP[label];
  for (const [criterion, meaning] of Object.entries(CRITERION_HELP)) {
    if (label === `${criterion} weight %` || label === `Trial ${criterion}`) return [
      `Relative importance of ${meaning}.`,
      label.startsWith('Trial ') ? 'Enter a whole-number percentage from 0–100 for this local sensitivity experiment. Trial weights must total 100; saved weights are unchanged.' : 'Enter a whole-number percentage from 0–100. All seven weights must total 100; agree them before comparing segments.',
      'Example: 20 assigns one fifth of the total weight to this criterion.',
    ];
    if (label === `${criterion} rating`) return [`Evaluate ${meaning}.`, 'Choose 1 = very weak, 2 = weak, 3 = workable, 4 = strong, or 5 = exceptional. Higher is always better, including Low competition and Low risk. Leave blank if unknown.', 'Example: Choose 4 only when evidence supports a strong position, then record the reason and evidence.'];
    if (label === `${criterion} reason`) return [`Explain your rating for ${meaning}.`, 'Connect the score to the source findings and mention limitations. Do not repeat the number alone.', 'Example: Rated 3 because the source supports a workable case but its population is broader than our segment.'];
    if (label === `${criterion} evidence`) return [`Evidence supporting ${criterion.toLowerCase()}.`, 'Select relevant evidence records from this segment. Missing evidence leaves the ranking incomplete; add research rather than inventing support.', 'Example: Link the source containing the finding used in your rating reason.'];
  }
  return null;
}