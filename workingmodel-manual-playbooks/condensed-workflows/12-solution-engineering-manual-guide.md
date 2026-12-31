# 12. Solution Engineering — concise manual guide

Seven practical steps: what to open, what to inspect or ask, what to record, and what to hand off. Tool names are examples; use your approved equivalent. Website layouts, access and subscription features vary. These are recommended procedures, not an audit of your team's current practice.

**Source model:** `12-solution-engineering-human-flow.md`. Keep one document for narrative, one spreadsheet for repeated records, and source links/dates beside important claims. Save a dated version for review. Numerical examples and search phrases below are illustrative, not verified findings.

**Access rules:** Use licensed/permitted sources and minimum necessary data. Do not bypass private access or treat public contact details as permission to send. Engineering, legal/compliance and signing decisions require the responsible authorized person.

## Step 1 — Assemble the brief

**Who:** SE + AE  
**Start with:** Stage 11 — Opportunity Qualification: the qualification summary for Stage 12.  
**Tools:** [Google Docs / approved document editor](https://docs.google.com/); [Existing approved CRM (example: HubSpot)](https://www.hubspot.com/products/crm); [Approved document repository (example: SharePoint)](https://www.microsoft.com/microsoft-365/sharepoint/collaboration).

**How to do it:**

1. Open the qualified deal, requirement register and capability catalog.
2. Make separate sections for functional behavior, security/performance/residency constraints, acceptance thresholds and customer environment.
3. Link each requirement to its evidence and identify available reusable modules/integrations.
4. Confirm budget, timing and missing access with the AE and technical owner before designing.

**Save / pass on:** a solution brief. Give the editable file or record link, source references, review date and unresolved caveats to **Step 2 — Generate options**.

**Check before moving on:** The design team can trace requirements to the qualified deal and distinguish confirmed constraints from assumptions.

---

## Step 2 — Generate options

**Who:** SE / architect  
**Start with:** Step 1: a solution brief; retain earlier sources and constraints.  
**Tools:** [Miro / physical whiteboard](https://miro.com/); [draw.io / diagrams.net](https://app.diagrams.net/); [Google Docs / approved document editor](https://docs.google.com/).

**How to do it:**

1. Sketch configure-only, custom-build, integrate/partner and phased-rollout alternatives in a board/document.
2. For each option record reused components, new work, customer changes, constraints and main trade-off.
3. Eliminate infeasible options with a reason but retain them in the comparison history.
4. Assign option IDs and send survivors to architecture; considering only your favorite implementation is not option generation.

**Save / pass on:** candidate options. Give the editable file or record link, source references, review date and unresolved caveats to **Step 3 — Design the architecture**.

**Check before moving on:** More than one plausible approach is considered unless a documented constraint truly leaves one; rejected alternatives are recorded.

---

## Step 3 — Design the architecture

**Who:** Architect  
**Start with:** Step 2: candidate options; retain earlier sources and constraints.  
**Tools:** [draw.io / diagrams.net](https://app.diagrams.net/); [Google Docs / approved document editor](https://docs.google.com/); [Postman API Client](https://www.postman.com/product/api-client/); [Approved document repository (example: SharePoint)](https://www.microsoft.com/microsoft-365/sharepoint/collaboration).

**How to do it:**

1. Open draw.io, create a diagram per option and place components, users, data stores and external systems.
2. Draw directed flows labeled with payload/protocol and show trust boundaries, authentication and ownership. For matching, include both matched and exception-review paths.
3. Read the approved API/schema documentation to identify real dependencies; record unknown interfaces as test tasks, not drawn guarantees.
4. Walk requirements through the diagram, adding failure/recovery, retention and performance assumptions. Save editable .drawio source plus SVG/PDF preview and a dependency list.

**Save / pass on:** architectures per option. Give the editable file or record link, source references, review date and unresolved caveats to **Step 4 — Estimate effort, cost & risk**.

**Check before moving on:** The architecture covers non-functionals and exceptions, not only the happy path. Unknown interfaces are explicit investigation tasks.

---

## Step 4 — Estimate effort, cost & risk

**Who:** Delivery lead  
**Start with:** Step 3: architectures per option; retain earlier sources and constraints.  
**Tools:** [Google Sheets / approved spreadsheet](https://sheets.google.com/); Official vendor price list / calculator (use the actual company/vendor URL); [Jira / approved project tracker](https://www.atlassian.com/software/jira); [Microsoft Teams / approved video meeting tool](https://www.microsoft.com/microsoft-teams).

**How to do it:**

1. Break each option into build, integration, test, training and support work packages in Sheets. Ask delivery engineers for person-day estimates based on comparable work.
2. Enter rate, effort, non-labor costs and contingency separately. Example: 25 days × EUR 600/day × 1.20 = EUR 18k before other costs.
3. Build a schedule using people and dependencies; 25 person-days is not automatically 25 calendar days.
4. Compare conservative/base estimates with budget and deadline, recording source/rate date and major uncertainty.

**Save / pass on:** estimated options. Give the editable file or record link, source references, review date and unresolved caveats to **Step 5 — Score & recommend**.

**Check before moving on:** Estimates are traceable and include integration, test, training and support work; contingency is not an excuse to omit known tasks.

---

## Step 5 — Score & recommend

**Who:** SE + AE  
**Start with:** Step 4: estimated options; retain earlier sources and constraints.  
**Tools:** [Google Sheets / approved spreadsheet](https://sheets.google.com/); [Google Docs / approved document editor](https://docs.google.com/); [Microsoft Teams / approved video meeting tool](https://www.microsoft.com/microsoft-teams).

**How to do it:**

1. Use one score row per option/criterion: requirement coverage, non-functional fit, cost, time-to-value, low risk and differentiation.
2. Define ratings and weights, then score from the architecture and estimate—not which tool the engineer prefers.
3. Exclude options violating hard constraints before comparing totals. A flexible custom design missing the deadline is not feasible.
4. Recommend one option and a runner-up, documenting what condition would change the choice.

**Save / pass on:** a recommendation. Give the editable file or record link, source references, review date and unresolved caveats to **Step 6 — Technical review**.

**Check before moving on:** A high total does not excuse failure of a hard non-functional requirement. The recommendation fits what the customer values.

---

## Step 6 — Technical review

**Who:** Senior architect  
**Start with:** Step 5: a recommendation; retain earlier sources and constraints.  
**Tools:** [draw.io / diagrams.net](https://app.diagrams.net/); [Google Docs / approved document editor](https://docs.google.com/); [VS Code / approved development environment](https://code.visualstudio.com/); [Postman API Client](https://www.postman.com/product/api-client/); [Approved Git repository (example: GitHub)](https://github.com/); [Jira / approved project tracker](https://www.atlassian.com/software/jira).

**How to do it:**

1. Senior architect walks security, data quality, throughput, failure recovery and estimate assumptions through the design.
2. For a risky interface, ask the engineer to run a small approved sandbox spike: use Postman against the authorized test endpoint or the project’s documented test command, with synthetic data.
3. Record request/schema, build or commit, test dataset and expected/actual outcome; a 200 response alone does not prove the business requirement.
4. File blockers and revise design/estimate before approval. Missing schema/access requires the responsible engineer, not a guessed implementation.

**Save / pass on:** a validated solution + technical risks. Give the editable file or record link, source references, review date and unresolved caveats to **Step 7 — Package the design & hand off**.

**Check before moving on:** No proof is asserted from a mock screen. Production data/credentials are not put in uncontrolled tools; unresolved security blockers remain blocking.

---

## Step 7 — Package the design & hand off

**Who:** SE  
**Start with:** Step 6: a validated solution + technical risks; retain earlier sources and constraints.  
**Tools:** [Google Docs / approved document editor](https://docs.google.com/); [draw.io / diagrams.net](https://app.diagrams.net/); [Google Sheets / approved spreadsheet](https://sheets.google.com/); [Approved document repository (example: SharePoint)](https://www.microsoft.com/microsoft-365/sharepoint/collaboration); [Existing approved CRM (example: HubSpot)](https://www.hubspot.com/products/crm).

**How to do it:**

1. Assemble a design document containing the options, chosen architecture, requirement coverage, estimates, assumptions and review findings.
2. Attach editable diagrams and reproducible spike/test references, not only screenshots.
3. Specify exactly what the demo must prove and which production/security questions remain outside its scope.
4. Freeze the reviewed version and hand the builder its acceptance criteria and safe-data/environment requirements.

**Save / pass on:** the solution design doc for Stage 13. Give the editable file or record link, source references, review date and unresolved caveats to **Stage 13 — Solution Demonstration**.

**Check before moving on:** The demo team can tell exactly what to prove, with known risks visible and alternative options retained.

---

