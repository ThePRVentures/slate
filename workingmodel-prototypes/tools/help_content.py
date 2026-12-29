"""Plain-language field definitions. Missing catalog definitions fail the build."""

def glossary(text):
    result = {}
    for line in text.strip().splitlines():
        names, description = line.split('|', 1)
        for name in names.split(';;'):
            assert name.strip() not in result, name
            result[name.strip()] = description.strip()
    return result


FIELDS = glossary('''
Offering & value|The product or service you sell and the benefit it delivers. Describe what changes for the customer, not just the feature list.
Ideal customer & known wins|The kinds of customers most likely to benefit. Capture their shared traits and any previous customer successes that support this profile.
Geography & exclusions|Where the search is allowed to operate and which markets must be excluded. Record regions, industries and other boundaries explicitly.
Strategic priority|The main business objective guiding market selection: customer volume, high-value deals or an initial foothold in a new market.
Target deal value (EUR)|The desired revenue from one customer deal, in euros. It helps judge whether a segment can support your commercial goals.
Framing angles|The different lenses used to generate market ideas: industry, buyer function, problem/use case and similarity to successful customers. Capture which lenses the team will explore.
Exploration boundary|How broadly to brainstorm before filtering. Specify what is in or out of scope and how much room to allow for adjacent markets; it is not the final shortlist.
Grouping rules|The criteria for combining overlapping ideas into a segment. Explain when ideas share the same buyer, problem, size or geography and when they should remain separate.
Distinct segment definition|A precise description of which companies belong in this segment. Include industry, geography, size, buyer and relevant problem so another person can apply it consistently.
How to find companies|The directories, search filters or other practical methods used to locate companies matching the segment definition.
Estimated company count|The approximate number of companies in the defined segment. Record a defensible estimate, not the number of leads you hope to contact.
Sizing assumptions|The scope, sources and estimation method behind market-size numbers. Include uncertainty, exclusions and any extrapolation.
Demand, trends & competition|Evidence that the problem matters, how the market is changing and which alternatives already serve it. Distinguish observed signals from guesses.
Trade-off rationale|Why the team prefers one alternative over another when criteria conflict. Explain the factors that matter most rather than repeating the overall score.
Review conclusion|The reviewer's overall assessment of whether the research and ranking are credible enough to act on. Include limitations and necessary corrections.
Research requests|Specific claims or questions needing further research. State what must be checked and what evidence would resolve the issue.
Overall rationale|The reasons behind the final segment choices. Explain what is pursued, watched or dropped and the most important trade-offs.
Stage 2 target brief|The instructions passed to Company Discovery: selected segment definitions, must-have traits and how to identify suitable companies.
Assumptions & risks|Unproven beliefs and events that could change the decision. Describe their likely consequences and how they should be checked or managed.
Target company count|The desired number of eligible companies to identify. This is a search target, not a verified count of companies already found.
Must-have & exclusions|Mandatory company attributes and disqualifying conditions. Make these precise enough to use as hard filters.
Coverage strategy|How multiple sources will be combined to find a representative set of companies and reduce gaps or source bias.
Search stopping rule|When to stop searching a source. Capture a coverage, relevance or diminishing-returns rule instead of searching indefinitely.
Coverage notes|What the searches did and did not cover, including inaccessible sources, geography gaps and limitations of the candidate list.
Merge strategy|How duplicate company records will be identified and consolidated. Describe identity checks and how names, domains and source provenance will be retained.
Excluded records & reasons|Companies removed during cleanup and why, such as inactivity, wrong geography or failed criteria. Preserve the reasoning rather than silently deleting context.
Verification policy|What evidence is needed to trust an enriched company fact. Explain how unknown or conflicting facts will be marked.
Freshness window|How old information may be before it needs rechecking. State the acceptable age and any facts that require more frequent verification.
Hard-filter logic|The mandatory eligibility tests that decide whether a company stays in the list. Missing must-have evidence should not be treated as a pass.
Breadth vs. quality|The chosen balance between many possible accounts and fewer well-supported matches. Explain the impact on the final target list.
Sampling approach|Which records the reviewer will inspect and how they are selected. State whether high-priority records receive full review and how other records are sampled.
Reviewer conclusion|The reviewer's summary of what was checked, which issues remain and whether the current records can be used for the next activity.
Approval rationale|Why the target account list is ready to hand off. Include selection criteria, exceptions and any remaining limitations.
Research instructions|The specific company questions, operational areas and depth the next researcher should investigate.
Target company|The company being researched. Use its canonical name and ensure the research is attached to the correct account.
Research depth|The amount of investigation warranted for this account: a quick scan or a full dossier. Match effort to the account's priority.
Time budget (hours)|The number of researcher hours allocated to this account. It limits effort and helps prioritize the most important questions.
Key questions|The questions the research must answer to support later decisions. Capture actionable unknowns, not general topics alone.
Coverage goal|The business, operations, technology and organizational areas that the evidence collection should cover.
Credibility rule|How source trustworthiness will be assessed. Consider authority, recency, directness and corroboration rather than treating every claim equally.
Business model|How the company creates value and earns revenue, including its customers, products or services and main commercial activities.
Operations & technology|How the company's work is organized and which systems support it. Capture workflows, handoffs, tools and known technology constraints.
Organization & financial signals|Known team structure, company size and financial indicators. Label information as unknown or inferred when it is not verified.
Company narrative|A concise explanation of how the company operates, synthesized from the dossier. Preserve uncertainty instead of presenting guesses as facts.
Dependencies & complexity|The systems, teams and external conditions the company's workflow depends on, and what makes that workflow difficult to change.
Completeness assessment|How well the dossier answers the research questions. Identify uncovered areas and distinguish complete coverage from confident evidence.
Commercial hooks|Operational clues that could lead to a relevant conversation about your offering. They are investigation starting points, not confirmed customer pains.
Reviewer verdict|The reviewer's reasoned judgment on the output's trustworthiness and readiness. State unresolved issues and what must happen next.
Second-look requests|Claims or gaps that require another source check. Explain the concern and what additional information is needed.
Executive summary|A short, decision-oriented account of the research findings. Highlight the most relevant facts, implications and limitations.
Operational hooks to probe|Processes or signals worth questioning in pain identification. Describe what to investigate without assuming that a problem is already proven.
Known unknowns|Important facts the team still does not know. Record gaps explicitly so downstream users do not mistake missing information for certainty.
Company context|The relevant account facts and operating environment that frame problem discovery. Draw from the company dossier rather than inventing new claims.
Our capabilities|The problems your team can realistically solve with its products, skills and delivery capacity. Include practical limits.
Industry patterns|Common problems or workflows seen in the industry. Use them to guide investigation, not as proof that this customer has the same pain.
Reasoning boundaries|Rules that keep hypotheses plausible and honest. State how speculation, alternative explanations and unsupported claims should be handled.
Minimum evidence bar|The least supporting evidence required to keep a pain hypothesis under consideration. Define what counts as a credible signal.
Rejected hypotheses|Pain ideas removed from consideration and the reasons, including missing support or contradicting evidence.
People affected|The number of people whose time is affected by this workflow. Used with weekly hours, hourly cost and working weeks to estimate annual effort cost.
Hours per person per week|Average weekly hours each affected person spends on the problem. Avoid entering the whole team's total here, which would double-count people.
Loaded hourly cost (EUR)|The estimated cost of one staff hour in euros, including relevant employer overhead. It is not necessarily the employee's wage or billable rate.
Working weeks per year|The number of working weeks assumed in annualizing weekly effort. Account for holidays or downtime rather than automatically using 52.
Mechanism & assumptions|Why the pain happens and the assumptions behind the impact estimate. Connect the proposed cause to the measured or estimated workload.
Reviewer challenge|The skeptical questions raised against the team's conclusions. Identify optimistic assumptions, weak sources or overlooked alternatives.
Required customer confirmation|What must be asked or observed directly with the customer before a hypothesis can be treated as a real problem.
Register summary|A concise overview of the pain register, its strongest hypotheses and their evidence status. It introduces the detailed pain records.
Validation questions|Open questions that could confirm, refine or reject the pain hypotheses. Avoid questions that lead the customer toward a preferred answer.
Problem to value|How resolving a particular problem would benefit the customer. Explain the causal link between the pain and the value you propose.
What we would sell|The product, service or delivery package that could address the opportunity, including the approximate shape of the engagement.
Impact synthesis|A consolidated account of the potential customer impact and its supporting evidence. Avoid counting the same benefit more than once.
Benchmark limitations|Why an external comparison or case study may not apply directly. Record differences in company size, workflow, data or measurement method.
Technical approach|The proposed way to solve the problem technically. Describe the main components, integrations and human responsibilities.
Delivery dependencies|Inputs, approvals, systems or customer actions required before delivery can succeed. State who controls each dependency.
Deal value (EUR)|Estimated revenue from the proposed deal in euros. Expected revenue multiplies this by win probability; delivery and pursuit costs are handled separately.
Win probability (%)|Estimated chance of winning the deal, from 0 to 100 percent. State the basis; optimism or customer politeness is not evidence of a win.
Delivery cost (EUR)|Estimated cost to implement and serve the deal. Used to calculate margin and risk-adjusted contribution rather than revenue alone.
Pursuit cost (EUR)|The cost of sales, discovery and presales effort needed to pursue the opportunity, whether or not it is won.
Time to value (weeks)|Estimated weeks until the customer starts receiving meaningful benefit. It may differ from the final project completion date.
Financial assumptions|The pricing, costs, probability and timing assumptions behind the commercial model. Record uncertainty and the source of each estimate.
Pursuit threshold;;Pursuit bar|The minimum evidence and commercial conditions required to invest more effort in the deal. Include resource limits and any deal-breaking gaps.
Resource trade-off|Which other work is delayed or forgone to pursue this opportunity. Explain the allocation of limited sales or delivery capacity.
Adjusted recommendation|The recommendation after the skeptic's review. Explain what changed and whether effort, scope or confidence should be reduced.
Pursuit rationale|Why the opportunity is worth further investment. Connect customer impact, feasibility and commercial return to the next action.
Buying context|Who owns the problem, who can fund a solution and how the company is likely to make a buying decision.
Entry strategy;;Approved entry strategy|How to start a relevant, permission-aware conversation with the account. Identify the entry contact, value angle and order of approaches.
Deal-specific influence model|How the people involved can approve, champion, evaluate or block this particular deal. Do not assume job title alone determines influence.
Do-not-contact constraints|Rules and suppression conditions that prohibit contacting a person or using a channel. Record them before any outreach planning.
Title mapping rationale|Why a real job title is believed to match a buying-committee role. Base the mapping on responsibilities rather than seniority alone.
Identity matching rules|Evidence needed to decide that two profiles refer to the same person at the same account. Preserve ambiguity where identity is uncertain.
Compliance review|The status of the local simulated permission review. Pending or blocked is not approval; this prototype cannot establish a real legal basis for contact.
Legal basis / permission notes|The permission rationale, restrictions and evidence a reviewer would need before real contact. A demo entry is not legal advice or actual consent.
Suppression check|The result of checking do-not-contact and opt-out rules. Include the checked list or source and the outcome; unknown is not permission.
Primary entry strategy|The first person and approach chosen to enter the account, with the reason they are a relevant starting point.
Coverage gaps|Buying roles, contacts or sources still missing from the stakeholder picture. Highlight gaps that could prevent a complete buying conversation.
Secondary coverage|Other stakeholders to involve after the first contact, including their roles and the conditions for approaching them.
Contact-specific hook|The professional detail that makes your message relevant to this contact. Connect it to a plausible problem without claiming unconfirmed pain.
Call to action|The concrete next action requested from the recipient, such as a short conversation. Make it clear and proportionate to the relationship.
Maximum touches|The maximum number of outreach attempts in the planned sequence. Replies, opt-outs and channel failures can require stopping earlier.
Cadence span (days)|The total number of days over which the outreach sequence is planned. Individual touch timing belongs in the sequence records.
Timing & volume rules|Allowed sending hours, recipient timezone, daily limits and stop conditions for outreach. The prototype records these rules but sends nothing.
Relevance boundary|Limits on personalization so it stays useful and professional. Exclude sensitive, intrusive or unrelated personal information.
Subject|The email subject line shown before the message body. It should accurately describe the reason for writing, not imply a false prior relationship.
First-touch message|The initial outreach copy the recipient would read, including the relevant hook, proposed value and requested next action.
Follow-up message|The copy for a later permitted touch. It should add relevant context and must not continue after a reply or opt-out.
Opt-out instructions|How the recipient can ask not to be contacted again. Make the instruction clear; writing it here does not operate a real suppression system.
Truthfulness & tone review|Checks that message claims are supported and that wording is appropriate, concise and respectful for the recipient.
Opt-out & cadence review|Confirmation that opt-out language and sequence rules have been checked, including quiet hours, maximum touches and reply-stop behavior.
Recipient timezone;;Timezone|The timezone used to interpret the scheduled local date and time. Prefer a named region such as Europe/Amsterdam to avoid ambiguous offsets.
Scheduled local time|The intended sending date and clock time in the recipient's specified timezone. This is a saved simulation, not a queued external email.
Daily volume cap|The maximum permitted outreach volume per day. It is a planning guardrail, not evidence that messages have been sent.
Suppression state|Whether the target is clear for simulated outreach or suppressed. Suppressed contacts must not proceed to sending.
Scheduling notes|Reasons for the chosen timing, restrictions and scheduling exceptions. No external service is scheduled by entering these notes.
Reply classification|The intent category assigned to the actual response: interested, not now, objection, unsubscribe, bounce or no reply. Only explicit interest advances.
Reply text|The received reply in the recipient's own words. Keep the original wording separate from your interpretation.
Interpretation rationale|Why the reply is classified that way. Quote the signals supporting the interpretation and acknowledge ambiguity.
Handoff summary|The essential context the next owner needs, including what the customer said and the agreed next action.
Optimization for non-responders|Changes worth testing for people who have not replied, within approved contact rules. Non-response is not interest or consent.
Meeting goal|The purpose of the meeting: introduction, discovery or demonstration. It guides the agenda and what a useful outcome looks like.
Success definition;;Success criteria|The observable result that would make this activity successful. Specify measurable or testable conditions rather than vague enthusiasm.
Agenda|The planned topics and order of the conversation, aligned with the meeting goal and the customer's priorities.
Meeting date & time|The agreed local date and clock time of the meeting. Interpret it using the separate timezone field; no invitation is sent automatically.
Duration (minutes)|The planned meeting length in minutes. Use it to keep the agenda realistic.
Booking state|Whether the proposed meeting is unconfirmed, confirmed or requires rescheduling. Only a confirmed booking can advance as a completed booking.
Invite / reminder notes|Invitation details, reminders and rescheduling context. Entries are local notes, not real calendar actions.
Recent account context|Relevant recent information about the company or person, with sources where available, to prepare for the conversation.
Rapport opener|A natural opening question or observation that helps start the conversation respectfully. Keep it relevant to the professional context.
Anticipated concerns|Questions or objections you expect the customer to raise and should prepare to address without assuming they are confirmed objections.
Talking points|The key ideas to cover during the meeting. Use prompts that support listening rather than a script that overrides the customer's input.
Discovery questions|Open questions used to learn how the customer works, where problems occur and what matters to them.
Pre-read|Material shared in advance to help participants prepare, such as an agenda or a short context document. This field stores the content or reference only.
Recording permission|Whether the session is notes-only or explicit permission to record has been obtained and recorded. This app never records a call or obtains consent itself.
Meeting notes;;Session notes|What was actually discussed or observed in the session. Attribute statements to speakers and separate them from your interpretation.
Customer quotes|The customer's exact words with speaker and source context. Do not silently rewrite a quote as a stronger claim.
Outcome|The disposition after the meeting: advance, nurture or disqualify. Base it on actual intent and agreed next steps.
Evidence of intent|Statements or actions showing the customer's willingness to move forward. Distinguish concrete commitments from politeness.
Follow-up draft|The recap or response prepared after the meeting, including agreed actions, owners and dates. It is not sent from this prototype.
Manager review|The manager's assessment of the meeting outcome and next step, including concerns about over-optimistic interpretations.
Confirmed next action|The specific next action agreed with the customer. It should be concrete enough to assign and track.
Next-action owner & date|The person responsible for the agreed action and when it is due. Record both so the commitment is actionable.
Processes to map|The customer workflows to investigate, with the most relevant boundaries and priorities for discovery.
Open question guide|Non-leading questions for interviews or workshops. Encourage the customer to explain actual work rather than confirm a preferred solution.
Documents requested|Documents, screenshots or data needed to understand the process. Specify appropriate anonymization and permission where relevant.
Source handling|How transcripts, notes and documents are labeled, stored and referenced, including consent and sensitive-data restrictions.
Process boundaries|The start, end and included activities of the current-state process map. Clarify what is intentionally outside the map.
Workarounds & delays|Manual fixes, waiting periods and handoff problems in the current workflow, attributed to an observation or customer statement.
Customer-stated goals|Outcomes the customer explicitly said they want. Keep these distinct from your inferred goals or product preferences.
Inference boundary|How to distinguish direct customer statements from the team's assumptions or interpretations in the requirements and process description.
Current vs. desired state|A comparison of how the work happens now and how the customer wants it to work, identifying the gaps between them.
Customer priority rationale|Why a problem matters to the customer relative to other problems, based on their evidence and stated priorities rather than your sales preference.
Open questions|Unresolved questions that prevent a complete understanding. Record what is missing and what should be clarified in another session.
Current-state summary|A concise account of the customer's existing workflow, including who does what, in which system and where delays occur.
Requirements summary|A consolidated statement of must-haves, preferences, constraints and success measures, linked to the discovery evidence.
Hypothesis reconciliation|How actual customer evidence confirms, changes or rejects the earlier pain hypotheses. Preserve the link back to the original ideas.
Confirmation standard|The evidence needed to call a pain confirmed, such as direct statement, quantification or observation. Apply the same standard to each case.
Whose confirmation matters|Which stakeholders can credibly confirm the workflow, its impact and its business priority. Different people may confirm different aspects.
Evidence weighing rationale|How supporting and contradicting evidence were evaluated. Explain source strength and why one interpretation is more credible.
Pain status|The validation outcome: Confirmed, Refined, Rejected or Need more evidence. It describes evidence status, not sales enthusiasm.
Status rationale|Why the chosen validation status is justified by the available evidence, including contradictions and remaining gaps.
Customer problem statement|The validated problem expressed in the customer's language, with its practical impact and affected workflow.
Measurement caveat|Limitations of the impact figures, such as customer-reported estimates, small samples or an unmeasured baseline.
Priority rationale|Why a validated pain ranks ahead of others. Explain confirmation strength, urgency, impact and fit using the customer's priorities.
Counter-evidence review|An explicit check of information that weakens or contradicts the pain. Record how it affects the conclusion rather than discarding it.
Validation summary|The final confirmed, refined, rejected and pending pain outcomes, with reasons and the caveats qualification must retain.
Rejected & pending cases|Pains that did not meet the evidence standard or still need investigation. Keep them separate from validated problems being pursued.
Qualification framework|The sales method used to assess the deal. MEDDICC covers metrics, buyer, decision criteria/process, pain, champion and competition; BANT covers budget, authority, need and timeline.
Confirmed pain & metrics|The validated customer problem and the quantified impact or targets used in qualification, retaining any measurement limitations.
Deal-breaker gaps|Unknowns that could make the opportunity unviable, such as no budget, no buyer access or an impossible technical constraint.
Closure priority|The order in which qualification gaps should be resolved, prioritizing those that could stop the deal.
Solid-answer threshold|What makes a qualification answer sufficiently reliable. State the source, authority and evidence needed instead of accepting assumptions.
Scope|The intended boundaries of the deal or work package: what is included and what is explicitly excluded.
Price low (EUR);;Price high (EUR)|The lower or upper end of the estimated customer price range in euros. Together they describe a provisional band, not a signed quote.
Timeline (weeks)|The estimated duration of delivery or the deal plan in weeks. Include scheduling constraints and dependencies in the associated notes.
Delivery risks|Conditions that could cause implementation to fail, exceed cost or miss its timeline. State the consequence and mitigation.
Decision rationale|The evidence and trade-offs supporting the deal decision. Explain why to pursue, hold or reject rather than simply restating the selected status.
Economic buyer test|Evidence that the team has identified and can reach the person who controls the budget or final commercial approval.
No-decision & competition test|A check of whether the customer may do nothing or choose an alternative, and how that affects your ability to win.
Qualification summary|The current qualification outcome, scope, buying evidence and unresolved risks that solution engineering needs to know.
Advance plan|The concrete actions required to move the qualified deal forward, with owners and key dependencies where known.
Functional requirements|The operations the solution must perform, such as extracting data, matching records or routing exceptions.
Non-functional constraints|Requirements for qualities such as security, performance, availability, residency and compliance, beyond what the system does functionally.
Available building blocks|Products, modules, integrations and reusable capabilities already available to construct the solution.
Budget & success criteria|The spending/delivery limits and the measurable outcomes the solution must achieve within them.
Viability boundaries|Constraints that determine which design approaches are realistic. Exclude options that cannot meet requirements, budget or delivery limits.
Trust boundaries|Where data or responsibility crosses between systems, users or security zones. Identify what must be protected at each boundary.
Security & performance design|How the architecture will meet access, protection, audit and throughput requirements, including what must be tested.
Engineering days|Estimated total person-days of engineering work. It measures effort, not necessarily elapsed calendar days.
Daily cost (EUR)|The estimated cost of one engineering person-day in euros. Used with effort and contingency to estimate delivery cost.
Contingency (%)|A percentage allowance added to the base cost for uncertainty. It is not the same as a customer discount or profit margin.
Estimate assumptions|Conditions the effort and cost estimate depends on, including availability, reuse, customer inputs and unknown technical work.
Recommended approach|The preferred solution option and how it addresses the customer's confirmed problem and constraints.
Runner-up & rationale|The alternative option to use if the preferred design cannot meet a key condition, with the reason it remains viable.
Feasibility verdict|The technical reviewer's conclusion on whether the design is deliverable, including limitations and de-risking work still required.
Security & hidden dependencies|Security gaps or overlooked dependencies that could invalidate the design or estimate. Record the check and required mitigation.
Design summary|A concise explanation of the recommended architecture and the decisions behind it, suitable for the demo or delivery team.
Demo scope|What the prototype or demonstration will prove and what it will not cover. Keep it narrower than a full production implementation when appropriate.
Risks & assumptions|Outstanding design risks and the unproven conditions behind the recommendation. Carry them into the next stage instead of implying certainty.
Demo type|The kind of demonstration being planned: a click-through, a proof of concept or a pilot. Each provides a different strength of evidence.
Audience & before / after story|Who will see the demo and how the story connects their current problem to a better workflow. Tailor the proof to each audience.
Safe environment|The sandbox and data restrictions used for the demo. Do not put production personal information into an uncontrolled demonstration.
Build scope|What must be created or configured for the demonstration and which features are deliberately outside the build.
Talk track|The presenter's planned explanation accompanying the demo, connecting each screen or action to the problem and value being tested.
Rehearsal notes|What happened during the internal dry run, including defects, timing issues and questions that need better answers.
Fallback plan|The approved alternative if the live demo fails, such as a safe recording or rescheduled proof. It must not conceal an unproven result.
Audience reactions|Observed customer responses during the demo. Record what happened without equating enthusiasm with proof or buying commitment.
Questions & answers|Questions raised in the session, the answers given and any answers still owed. Preserve who asked where relevant.
Promise boundaries|Limits on what can be claimed from the demo. Distinguish synthetic-data results from guaranteed production outcomes.
Feedback synthesis|A structured summary of customer feedback and how it maps to requirements, success criteria and follow-up work.
Proof quality verdict|Whether the demonstration actually met the success criteria, with evidence and limitations. Positive reactions alone do not establish fit.
Blocking objections|Unresolved customer concerns that prevent advancement. Identify what would resolve each concern.
Proven value summary|The benefits actually demonstrated within the agreed test conditions. Clearly distinguish them from future or assumed benefits.
Commercial caveats|Limitations and outstanding conditions that must be carried into the proposal, including production validation or security approval.
Next step|The agreed action after the demo, such as proposal preparation, further proof or redesign. It is not an automatic commitment.
Agreed scope|The work the parties have discussed and accepted as the basis for the proposal. Keep it aligned with what was qualified and demonstrated.
Proven value & caveats|The demonstrated benefits and their limits used in the deal file. Avoid converting a demo result into an unconditional promise.
Pricing basis|How the proposed price is determined, such as subscription, implementation effort, usage or package scope.
Annual benefit estimate (EUR)|Estimated yearly customer benefit in euros. Explain whether it represents cash savings, capacity or another type of value.
First-year price (EUR)|The total first-year customer price used as the cost in the ROI calculation. Include applicable one-time and recurring charges consistently.
Value assumptions|The conditions behind the business-case benefits, such as baseline effort and achievable improvement. Recovered capacity is not automatically cash saved.
Objection response|The proposed evidence-backed answer to a remaining customer concern, including limitations or next steps needed for resolution.
List price (EUR)|The undiscounted offer price in euros, before applying the discount percentage.
Discount (%)|The percentage reduction from list price. It changes the proposed price, not the demonstrated customer benefit.
Deliverables|The concrete outputs the proposal commits to, such as configuration, integration, training or support.
Terms & exclusions|Commercial conditions and work not included in the offer. State limits clearly to prevent accidental commitments or scope creep.
Approval state|The status of the simulated internal proposal approval. It is not a real authorization from legal, finance or a manager.
Required clauses|Contract provisions that must be reviewed, such as data protection, liability, payment and acceptance terms. This is not legal advice.
Margin review|Finance's assessment of whether the price covers delivery and service costs at an acceptable margin, including discount effects.
Walk-away boundary|Terms, prices or obligations the team must not accept. Record the minimum conditions for a viable deal.
Concession requires reapproval|Whether a negotiated change goes beyond the approved offer and must return to internal review before proceeding.
Negotiated position|The current terms agreed or proposed during negotiation, preserving what changed from the previously approved version.
Final approval|The status of the final simulated legal/finance review of negotiated terms. Pending is not permission to close.
Scope / margin / legal check|A final check that obligations match deliverable scope, preserve acceptable economics and satisfy required legal review.
Unresolved risks|Issues still open at final review that could prevent signing or successful delivery. Record the owner and resolution needed.
Seller signature;;Customer signature|Whether this party's signature has been recorded in the local simulation. Simulated signed has no legal effect; both parties are required for the demo close.
Delivery commitments|Promises handed from sales to delivery, including scope, dates, acceptance criteria and ongoing obligations.
Contract note|Important context and limitations attached to the simulated contract. Do not represent this local record as a binding agreement.
Implementation scope|The configuration, build, integration, migration and training work included in delivery, aligned with the contract commitments.
Governance & support|The delivery-review cadence, decision responsibilities, support model and escalation routes used to run the account.
Account success plan|How adoption, measurable value and relationship health will be managed after implementation, before seeking expansion.
Blockers & trade-offs|Problems delaying delivery and the choices being made to resolve them without silently changing agreed scope or acceptance criteria.
Customer acceptance notes|What the customer accepted, the evidence used and any conditions or exceptions still attached to acceptance.
Go-live state|Whether the solution is not ready, live in simulation or rolled back. This local status does not deploy software.
Licensed users|The number of users entitled to use the solution. It is the denominator for the active-adoption calculation.
Active users|The number of licensed users actually using the solution during the measured period. It must not exceed licensed users.
Cutover & rollback plan|How to switch to the new workflow safely and how to revert if the rollout fails acceptance or operational checks.
Adoption actions|Specific coaching, onboarding or workflow changes intended to help users make effective use of the solution.
Baseline hours per week|Weekly effort before implementation, measured or explicitly estimated on a consistent basis. It is compared with current weekly effort.
Current hours per week|Weekly effort after implementation, measured on the same scope and basis as the baseline so the difference is meaningful.
Measurement method|How outcomes were measured, including source, period, sample and baseline. State limitations so claimed value can be checked.
Adoption score (0–100)|A 0–100 rating of actual user uptake based on the chosen health model. It is a judgment score, separate from the calculated active-user percentage.
Value score (0–100)|A 0–100 rating of how much promised value has been realized, supported by measured outcomes. Higher means stronger realized value.
Sentiment score (0–100)|A 0–100 rating of customer sentiment from surveys or conversations. Higher means more positive sentiment; it should not override usage evidence.
QBR & escalation notes|Notes from quarterly business reviews and issues needing escalation, with account priorities, actions and accountable owners.
Honest health challenge|A check for contradictions between a positive account-health story and actual usage, outcomes or support problems.
Expansion boundaries|Conditions for considering upsell or cross-sell. Validate new pains and prove existing value before proposing additional sales.
Renewal state|Where the account stands in renewal planning, including whether renewal is simulated as completed or is at risk.
Expansion destination|Where a new expansion idea re-enters the lifecycle: Stage 4 for pain identification, Stage 5 for opportunity assessment, or no expansion yet.
Advocacy permission|Whether permission has been requested or obtained to use the customer as a reference or case study. A demo note does not grant real publication rights.
Relationship & expansion brief|The continuing relationship plan and evidence-backed expansion context passed back into the lifecycle.
''')

COLUMNS = glossary('''
Answer|The current response to the qualification question, attributed to a source and marked with its confidence or remaining uncertainty.
Challenge|The skeptical question testing this weak point. Specify what evidence would make the deal or recommendation more credible.
Constraint|A limit the work must respect, such as data handling, geography, budget or delivery time.
Reason;;Decision reason;;Selection rationale;;Why chosen|The evidence or reasoning supporting this record's decision. Explain why, not just which option was chosen.
Candidate market|A possible group of customers worth exploring before the team narrows the market shortlist.
Angle;;Research angle|The lens used to investigate or generate the idea, such as industry, function, use case or resemblance to a successful customer.
Why relevant;;Why investigate;;Why they care|How this item connects to the offering, customer problem or stakeholder's responsibilities. Record the link that makes investigation worthwhile.
Segment|A defined group of companies sharing meaningful traits such as industry, size, geography and problem.
Merged ideas|The original ideas combined into this segment. Retain their names or references so the grouping is traceable.
Industry|The sector the company or segment operates in, stated consistently enough to support filtering.
Size / geography|The company-size range and region defining membership in this segment.
Find method;;Company identification method|The source or search approach used to find companies meeting this segment's criteria.
Claim;;Segment / claim;;Statement;;Finding|A specific assertion or observation being recorded. Make it narrow enough to support or challenge with evidence.
Source / URL;;Source;;Source reference;;Data source;;Evidence reference;;Claim source;;Quantification source;;Quoted source|The traceable location of the evidence: a URL, document, transcript or identifiable record. A source reference alone does not make a claim verified.
Source / date|The evidence source together with its relevant publication or access date, allowing a reviewer to check freshness.
Date;;Published date|The date associated with the source or observation. Use it to judge whether the information is still applicable.
Fact or estimate|Whether the statement is verified information or an approximation based on assumptions. Keep estimated numbers explicitly labeled.
Reliability;;Credibility|How trustworthy the source or claim is and why. Consider directness, authority, corroboration and recency.
Criterion|The factor being evaluated, such as market size, fit or accessibility. Its score needs an explanation and a clear direction.
Score (1–5);;Score / 5|A rating from 1 to 5 against the named criterion, where higher is better. Include the reasoning rather than presenting the number as an objective fact.
Weight|The importance assigned to this scoring criterion. In the market comparison, weights for each segment must total 100.
Issue;;Weak spot;;Gap;;Remaining gap;;Missing evidence|An unresolved weakness or missing fact. State precisely what prevents confidence or advancement.
Severity|How serious the issue is if left unresolved, usually low, medium or high. Consider its effect on the decision or delivery.
Requested action;;Required action;;Action;;Next action;;Question / action;;Correction needed;;Closure plan;;Response plan|The concrete action needed to resolve an issue or move work forward. Make it specific enough to assign and verify.
Resolution|How a finding was addressed, including what changed, the evidence used or why the concern remains open.
Tier A/B/C;;Tier|Priority classification: A means pursue now, B means watch or investigate later, and C means drop. Keep a reason for the classification.
Filters / query|The actual keywords, filters or industry codes to use in this source so another researcher can repeat the search.
Expected coverage|Which parts of the target population this source is expected to reach and where gaps may remain.
Company;;Canonical company;;Account|The account this record belongs to. A canonical company is the agreed identity retained after resolving duplicates.
Website;;Official domain|The company's web address or verified domain used to identify it. Similar names do not prove two records are the same company.
Aliases merged;;Aliases|Alternate names or profiles combined into a canonical identity. Preserve them so the merge can be reviewed later.
Employees|The known or estimated employee count, with the source and uncertainty retained in the record.
HQ|The company's headquarters location, used to check geography and identify the correct account.
Must-have evidence|Evidence that the company meets a mandatory targeting requirement. Unknown or unverified information is not a pass.
Filter result|Whether a record passes the hard eligibility rules, fails them or still needs verification.
Fit / 5;;Solution fit / 5;;Non-functional fit / 5|A 1–5 rating of how well the item meets the relevant offering, solution or non-functional needs. Higher is better; justify the rating.
Buying signal|An observable event suggesting potential need or timing, such as hiring or system change. It is not proof of budget or intent.
Confidence;;Estimate confidence;;Identity confidence|How certain the team is about this claim, estimate or identity match and the basis for that confidence.
Operating?|Whether the company appears to be actively operating, based on a current check rather than an old listing.
Segment fit?;;Role fit|Whether the company or person actually matches the required segment or responsibility, based on evidence rather than a name or title alone.
Freshness;;Fresh?|How current the record's information is, including whether a recent check is needed before acting on it.
Known facts|The verified account information available for handoff. Distinguish facts from inferences and missing data.
Preferred source|The source most likely to answer this research question, chosen for coverage and credibility.
Owner;;Next owner;;Action owner;;Risk owner;;Delivery owner|The person or role accountable for the action, risk or deliverable. Name responsibility clearly enough for a handoff.
Source type|The kind of evidence source, such as official website, filing, job ad, news item or interview.
Dossier area;;Dossier section|The part of the company profile this finding belongs to, such as business model, operations, technology or organization.
Fact / inference;;Fact / assumption;;Customer said / inference|Whether this is a direct, supported statement or the team's interpretation or assumption. Preserve that distinction for downstream decisions.
Conflicting claim|The specific fact on which sources disagree. Keep both source statements visible before choosing an interpretation.
Source A;;Source B|One side of a source comparison. Capture the conflicting statement and its origin so the reviewer can weigh both sides.
Operational area;;Operational hook|The business process or clue worth investigating for a problem the offering might solve.
Offering relevance;;Relevant capability|How the finding connects to something the team can actually solve. State the capability and its practical limits.
Evidence strength;;Strength|How strongly the available evidence supports the claim, or, in option comparison, the approach's advantage. Explain the basis in the record.
Next question|The next non-leading question needed to understand the operational clue or close a research gap.
Source exists?|Whether a traceable source is actually available to support the claim. A placeholder or fictional example is not real verification.
Fact/inference correct?|Whether the finding has been honestly classified as a fact or an inference and whether its wording matches the evidence.
Readiness|Whether the material is complete and reliable enough for the next activity, with any limitations retained.
Handoff note;;Next-stage caveat|Important context or uncertainty the next owner must retain so a draft, estimate or limited finding is not treated as certain.
Hypothesis;;Original hypothesis|A testable guess about a customer problem. It remains a hypothesis until customer evidence confirms or refines it.
Category|The type of pain or idea, such as manual work, cost, cash flow, compliance or scaling.
Clue;;Supporting signal|An observable sign supporting the hypothesis. Explain how it relates rather than treating the clue as proof.
Alternative explanation;;Contradicting signal|Another plausible interpretation or evidence that weakens the hypothesis. Retain it to avoid confirmation bias.
Pain;;Problem|The specific customer difficulty being assessed. Describe the workflow and impact rather than naming a product feature.
Root mechanism|The cause-and-effect explanation for why the pain happens, not just a restatement of the symptom.
Evidence / 5;;Confirmation / 5|A 1–5 rating of the strength of support or confirmation. Higher requires clearer, more direct evidence, not stronger sales preference.
Impact / 5|A 1–5 rating of the size of the customer consequence or potential improvement, grounded in the stated impact assumptions.
Urgency / 5|A 1–5 rating of how soon the customer needs this resolved, based on deadlines or direct evidence.
Confidence / 5|A 1–5 rating of certainty in the assessment. A high score should have stronger sources and fewer unresolved contradictions.
Speculation risk;;Inference risk;;Bias risk|How likely the conclusion is to come from unsupported inference or wishful thinking rather than evidence.
Impact adjustment|A change to the estimated consequence or savings after review, with the reason for the correction.
Retain / reject|Whether a pain remains worth investigating or is removed from consideration. State why in the associated review notes.
Hypothesis label|An explicit marker that this pain is unconfirmed, preventing later users from treating it as an established fact.
Pain ID;;Hypothesis ID;;ID|A stable reference used to link this item to sources, decisions and downstream artifacts. Keep it consistent when the wording changes.
Evidence;;Evidence / benchmark;;Evidence / caveat|The information supporting the claim, including comparisons and limitations where relevant. Record traceable support rather than an unsupported assertion.
Estimated impact;;Quantified impact|The size of the problem or benefit in stated units and a timeframe. Mark estimates and retain the assumptions behind them.
Status;;Final status|The current disposition of this item, such as pending, confirmed, refined or rejected. It must reflect the evidence and the workflow's allowed next action.
Opportunity|The potential commercial engagement arising from a customer problem, rather than the problem alone.
Linked pain|The pain ID or problem that makes this opportunity relevant, preserving the connection to earlier evidence.
Customer value|The practical benefit the customer could gain if the problem is solved, with its assumptions retained.
Commercial shape|What a potential deal would look like, such as pilot, implementation, subscription or phased engagement.
Assumption|A belief used in the estimate or recommendation that has not yet been verified. State how it affects the conclusion.
Capability|The product, skill or delivery capability needed to solve this part of the problem.
Fit|The qualitative assessment of whether the capability or approach meets the relevant need and constraints.
Effort;;Effort days|The estimated amount of work required, in a stated unit; person-days are not necessarily calendar days.
Risk;;Main risk|A possible problem that could prevent success or increase cost or delay. State its consequence, not just its name.
Mitigation|The concrete action that reduces a risk's likelihood or impact, including ownership where known.
Cost component|A separate part of the delivery or service cost, such as implementation or support.
Amount (EUR);;Cost (EUR);;Price (EUR)|The monetary amount for this record in euros. Distinguish your internal cost from the price charged to the customer.
Basis|The assumption, rate, quantity or evidence used to arrive at this amount.
Feasibility / 5|A 1–5 rating of how realistically the team can deliver the solution within the known constraints. Higher is more feasible.
Commercial / 5|A 1–5 rating of the commercial attractiveness of the opportunity, considering value, margin and the effort needed to win it.
Decision|The chosen outcome for this item after evaluating evidence and trade-offs. Keep the rationale and any conditions alongside it.
Original|The previous assumption or value before the reviewer challenged it, retained for comparison.
Conservative case|A less optimistic value or scenario used to test whether the opportunity still makes sense under uncertainty.
Target role;;Committee role;;Likely role|The buying function being sought or assigned, such as economic buyer, champion, evaluator or blocker. It may differ from the person's job title.
Likely title;;Title|The person's job title or the title expected to hold a needed responsibility. Verify role fit instead of assuming title proves authority.
Reason needed|Why this stakeholder's participation or approval is necessary for this particular deal.
Name;;Person;;Canonical person;;Contact;;Recipient;;Responder;;Stakeholder|The individual involved in this record. Attach them to the correct account and avoid treating a fictional demo identity as a verified person.
Channel|The means of communication, such as work email, phone or a professional network, subject to verification and permission.
Address|The email address or other channel identifier used to reach this person. Recording it does not verify deliverability or permission.
Verification|What has been checked about the contact details or record and the result. Demo data is not real verification.
Permission|The recorded contact permission or legal-basis review for this channel. Do not infer permission from merely possessing an address.
Suppressed?|Whether this person must not be contacted because of an opt-out or another suppression rule. Unknown must not be treated as No.
Authority / 5|A 1–5 assessment of this person's decision-making power for the deal. Higher means greater authority, not simply a more impressive title.
Champion / 5|A 1–5 assessment of willingness and ability to advocate internally. A friendly user is not necessarily an influential champion.
Reachability / 5|A 1–5 assessment of whether the target can realistically be reached through appropriate, permitted channels.
Sequence|The contact's position in the entry strategy, such as primary or secondary. Explain who should be approached first.
Current employer checked|The evidence or outcome of checking that the person still works at this account.
Channel review|The result of checking whether the proposed communication channel is current, appropriate and permitted.
Follow-up|The additional action or answer owed after this interaction or review, with an owner and due date where possible.
Priority|The relative order of attention for this target or action, based on relevance and urgency rather than row order alone.
Value angle|The benefit most relevant to this person's responsibilities and the problem under discussion.
Allowed demo channel|The channel permitted for the local outreach simulation. It does not authorize or perform real contact.
Touch|The numbered attempt in an outreach cadence, such as first contact or a later follow-up.
Day|The planned day in the outreach cadence. It is relative to the sequence start, not a calendar date.
Purpose|What this action is intended to achieve and why it belongs in the sequence or plan.
Professional hook|A relevant professional fact used to personalize the message, with a source and without intrusive personal information.
Pain connection|How the personalization detail connects to the suspected problem being discussed.
CTA|Call to action: the specific response or next step requested from the recipient.
Message|The message or sequence item this record refers to. It should identify the corresponding copy clearly.
Claims checked|The outcome of reviewing message assertions against supporting evidence so unverified claims are not sent as facts.
Opt-out present|Whether the message includes a clear way to stop further contact. Inclusion does not itself operate a real unsubscribe service.
Reviewer;;Approver|The person or role responsible for checking or approving this item. The prototype records a simulated review, not enforced authorization.
Send status|The recorded state of a simulated send, such as queued or completed locally. No real message is delivered by this application.
Event|The observed reply, bounce, opt-out or other outreach event being logged.
Sequence action|What happens to the remaining outreach after an event. Replies and opt-outs stop further sequence touches.
Intent|The customer's apparent willingness to engage, grounded in their actual response rather than inferred from silence or politeness.
Conversation context;;Relationship context|Relevant prior discussion and relationship history needed by the next owner to continue appropriately.
Attendee|A person participating in the meeting or demo, with their role and expected contribution.
Role|The person's responsibility in this meeting, process or engagement, not application access permissions.
Contribution|What this participant is expected to add to the session, such as process detail, technical input or decision authority.
Availability|The times the attendee has offered or accepted, interpreted using the meeting timezone.
Response|The attendee's response or the team's answer to an objection, depending on this record. Retain the actual response and its context.
Topic|The subject to discuss or investigate during preparation or the meeting.
Agenda item|A specific part of the meeting running order, with allocated time and an owner.
Minutes|The number of minutes allocated to this agenda item. Check that the agenda fits the overall meeting duration.
Due date;;Trigger / due date|When an action should be completed or the event that triggers it. Include an explicit date or clearly defined trigger.
Signal|An observation supporting the engagement assessment. Explain its meaning separately instead of assuming it proves buying intent.
Interpretation|The team's meaning assigned to the observed signal. Separate the inference from what the customer actually said or did.
Discovery focus|The process or problem the next discovery conversation should investigate.
Process perspective|The part of the workflow this stakeholder can describe from direct experience.
Session objective|The information or understanding this interview or workshop should produce.
Speaker|Who made the quoted statement or observation. Attribution helps assess whether they have direct knowledge of the process.
Quote / observation;;Supporting quote|The customer's exact words or a directly observed event supporting the case, attributed to its source.
Process|The customer workflow this evidence belongs to, such as invoice matching or approval.
Session reference|The meeting, transcript location or dated notes where this evidence was captured, so it can be checked later.
Order|The recorded sequence of the current-state process activities. It does not by itself create canvas connections.
Activity|A concrete action performed in the current workflow, described as something a person or system does.
System|The tool or application used for the activity, including manual tools such as spreadsheets or email.
Handoff / delay|What passes to the next person or system and where waiting occurs. Capture delay duration and its source when known.
Requirement / problem;;Requirement|A need the solution must address or a problem the customer has described, linked to its source and acceptance measure.
Must / nice / constraint|Whether the requirement is mandatory, a preference or a boundary that the solution must respect.
Success measure;;Success criterion;;Acceptance criterion;;Acceptance|The observable condition that determines success or acceptance. State a measurable or testable result rather than general satisfaction.
Current state|How the process works now, including relevant baseline behavior or performance.
Desired state|How the customer wants the process to work after improvement, including the intended outcome.
Customer priority / 5|A 1–5 assessment of how much this problem matters to the customer, using their priorities rather than your preferred solution.
Missing stakeholder|A person or role whose perspective has not yet been heard and could change the team's understanding.
Customer evidence;;Discovery evidence|Statements, observations or documents obtained during discovery that support or contradict the hypothesis.
Case|The hypothesis-evidence pairing being reviewed. Use a stable reference so the decision can be traced back to the original claim.
Contradicting quote / absence|Customer wording or missing evidence that weakens the case. Lack of contradiction is not automatically proof of the pain.
Customer wording|The customer's own description of the problem, kept distinct from seller language or assumed benefits.
Confirmed by|The stakeholder who supported the claim and their relevant authority or process knowledge.
Counter-evidence retained?|Whether contradictory evidence has been preserved and considered rather than removed to support a preferred conclusion.
Dimension|A qualification category from MEDDICC or BANT, such as economic buyer, budget, champion or timeline.
Known answer|The current answer for this qualification dimension, with evidence and confidence kept alongside it.
Blocking?|Whether this gap prevents the deal from proceeding safely or commercially until it is resolved.
Workstream;;Stream|A distinct delivery area, such as configuration, integration or training, with its own owner and progress.
In scope?|Whether the proposed work is included in the intended deal. Explicit exclusions help prevent scope creep.
Commitment|A promise or obligation that the next owner must honor, including conditions or caveats where applicable.
Option|The alternative solution approach being compared or designed. Use a consistent identifier across architecture, estimate and recommendation.
Approach|The main implementation strategy for this option, such as configure, custom build, integration or phased rollout.
Trade-off|What is gained and sacrificed by choosing this option, especially when requirements, speed, cost and risk conflict.
Component|A functional part of the proposed architecture, with its inputs, outputs and dependencies.
Input|The information or material this component receives to perform its role.
Output / integration|What this component produces or passes to another system, including the integration boundary.
Dependency|Another system, resource, decision or access requirement this component needs to work.
Coverage / 5|A 1–5 rating of how completely the option meets the requirements. Higher means more relevant requirements are covered.
Cost / 5|A 1–5 comparison of cost attractiveness. Higher means better affordability or cost fit, not a larger absolute spend.
Time-to-value / 5|A 1–5 rating of how quickly the option can deliver useful customer value. Higher means faster or better aligned with the needed timing.
Low risk / 5|A 1–5 rating where a higher value means lower delivery or technical risk. Do not invert the direction by awarding a high score to a risky option.
Spike / test|A focused experiment or test intended to resolve a technical uncertainty before committing to the design.
Result|The actual outcome of the check or test, including any limitations. Do not describe an unexecuted test as a pass.
Design artifact|The architecture, option design or technical document being packaged for the demonstration team.
Demo proof needed|The specific behavior the demonstration must show to support confidence in the design.
Audience|The stakeholder group the demonstration is designed for and whose success criteria it must address.
Proof that matters|The outcome or evidence this audience needs to see for the solution to be relevant to them.
Scenario|The situation or example used to demonstrate the workflow and test a success criterion.
Artifact|A concrete item to create for the demo, such as sample data, a working prototype or presentation material.
Build state|The current preparation or implementation status of this demo artifact. It does not imply production deployment.
Safety check|How the demonstration artifact or data has been checked for privacy, access and environment safety.
Expected|The required test outcome or acceptance threshold defined before the rehearsal.
Observed|What actually happened during the test or demonstration, recorded with evidence and test conditions.
Pass / fail / partial|Whether the observed result met the acceptance criterion fully, failed it or met only part of it. Record remaining defects or actions.
Defect|A concrete failure or bug discovered during rehearsal that needs correction before the customer demonstration.
Reaction / question|An observed audience response or question, captured without interpreting politeness as proof of fit.
Proof shown|The functionality or evidence actually demonstrated during the session.
Feedback|The customer's response to the demonstration, including positive reactions, concerns, gaps or objections.
Proven?|Whether the criterion was actually demonstrated under the stated conditions. Keep simulation or sample-data limits explicit.
Remaining objection;;Open objection;;Objection|An unresolved concern preventing confidence or advancement. State the concern and what would resolve it.
Proof|The demonstrated result used to support the outcome report, with a reference to the test or session evidence.
Commercial implication|How the demo finding affects scope, acceptance, price or conditions in the proposal.
Package|The proposed offer tier or bundle of deliverables, such as a core or expanded option.
Scope|The included work and boundaries for this package or deliverable. Make exclusions explicit where relevant.
Area|The aspect of the deal the approver checks, such as pricing, legal terms or financial margin.
Term|The contract provision under negotiation, such as payment, liability or acceptance.
Customer request|The customer's requested change, recorded separately from your approved position.
Our position|Your current response or proposed term, kept within the approved commercial and legal boundaries.
Concession|What your side would give up or change to reach agreement. New concessions may require reapproval.
Approval reference|The prior approval record authorizing the concession or term. A demo reference is not real legal authorization.
Check|The final validation being performed, such as matching scope to the design or checking required clauses.
Due / acceptance|The delivery timing and conditions that define completion of the commitment.
Milestone|A meaningful delivery checkpoint with a target time, accountable owner and acceptance evidence.
Target week|The planned week in the implementation timeline when the milestone should be achieved.
Acceptance evidence|The test result, customer acknowledgment or other evidence supporting that the stream meets its acceptance conditions.
Blocker|An issue preventing progress on a workstream or milestone. Record who can resolve it and the next action.
User group|The category of users being onboarded or measured, such as finance analysts.
Enabled|The number of users in this group who have been granted access or onboarded.
Active|The number of enabled users actually using the solution during the measured period.
Adoption barrier|The reason users are not using the solution effectively, such as lack of training or a workflow mismatch.
KPI|Key performance indicator: the metric used to compare outcomes with the promised success criteria.
Baseline|The pre-implementation value of the metric, measured on a comparable basis to the current value.
Current|The latest measured value of the metric. Keep the period and measurement method consistent with the baseline.
Target|The agreed success value for the metric, not a substitute for the actual measured result.
Health signal|An observation about account health, such as usage, sentiment, value or support load.
Trend|The direction of change over a stated period, such as improving, stable or declining, backed by the data source.
Type|Whether this record concerns a risk or an expansion idea. Keep these separate because they require different next actions.
Signal / idea|The specific churn indicator or potential new customer problem being investigated.
Destination|The stage or account activity that should receive this next action, such as Stage 4 for a new pain hypothesis.
''')


def enrich(step):
    for field in step['fields']:
        label = field['label']
        assert label in FIELDS, 'Missing field help: '+label
        field['help'] = FIELDS[label]
    missing = [c for c in step['columns'] if c not in COLUMNS]
    assert not missing, 'Missing record help: '+str(missing)
    step['columnHelp'] = [COLUMNS[c] for c in step['columns']]
    step['outputHelp'] = (f"The output from “{step['title']}”, prepared by {step['owner']}. "
                          f"It captures {step['output']}. {step['editor']['instructions']} "
                          "It becomes a handoff only after explicit human review and approval.")
    step['recordsHelp'] = (f"The structured items included in {step['editor']['title']}. "
                           "Each record captures "+', '.join(step['columns'])+
                           ". These records are passed with the approved artifact to the next owner.")
    return step