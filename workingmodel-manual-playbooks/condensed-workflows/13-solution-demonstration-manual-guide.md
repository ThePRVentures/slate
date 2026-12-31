# 13. Solution Demonstration — concise manual guide

Seven practical steps: what to open, what to inspect or ask, what to record, and what to hand off. Tool names are examples; use your approved equivalent. Website layouts, access and subscription features vary. These are recommended procedures, not an audit of your team's current practice.

**Source model:** `13-solution-demonstration-human-flow.md`. Keep one document for narrative, one spreadsheet for repeated records, and source links/dates beside important claims. Save a dated version for review. Numerical examples and search phrases below are illustrative, not verified findings.

**Access rules:** Use licensed/permitted sources and minimum necessary data. Do not bypass private access or treat public contact details as permission to send. Engineering, legal/compliance and signing decisions require the responsible authorized person.

## Step 1 — Plan the demo

**Who:** SE + AE  
**Start with:** Stage 12 — Solution Engineering: the solution design doc for Stage 13.  
**Tools:** [Google Docs / approved document editor](https://docs.google.com/); [Google Slides / approved presentation tool](https://slides.google.com/); [Approved shared calendar](https://calendar.google.com/); [Existing approved CRM (example: HubSpot)](https://www.hubspot.com/products/crm).

**How to do it:**

1. Read the recommended solution and ask what each audience needs to see: finance may need value proof while IT needs control/integration evidence.
2. Choose one or two observable proof scenarios, the baseline/target and the allowed dataset.
3. Decide click-through versus working proof of concept or pilot; label the difference explicitly.
4. Write presenters, timing, environment and measurement method before building a generic feature tour.

**Save / pass on:** a demo plan. Give the editable file or record link, source references, review date and unresolved caveats to **Step 2 — Build the prototype & materials**.

**Check before moving on:** A click-through is labeled design demonstration; a performance claim requires a functioning PoC and a defined test method.

---

## Step 2 — Build the prototype & materials

**Who:** SE + Dev  
**Start with:** Step 1: a demo plan; retain earlier sources and constraints.  
**Tools:** [Figma](https://www.figma.com/); [VS Code / approved development environment](https://code.visualstudio.com/); [Postman API Client](https://www.postman.com/product/api-client/); [Approved Git repository (example: GitHub)](https://github.com/); [Google Slides / approved presentation tool](https://slides.google.com/); [Jira / approved project tracker](https://www.atlassian.com/software/jira).

**How to do it:**

1. For a click-through open Figma, create frames such as Upload, Match review and Exception approval, and connect buttons using prototype interactions. Label mock behavior and test a back/error path.
2. For functional proof, the engineer uses the approved repository/runtime to implement the scoped behavior and authorized test integrations; record the commit/environment.
3. Load synthetic or approved anonymized fixtures including exceptions, never uncontrolled production personal data.
4. Prepare slides/talk track matching what actually works and package run instructions, source/build version and fixture IDs for QA.

**Save / pass on:** demo artifacts. Give the editable file or record link, source references, review date and unresolved caveats to **Step 3 — Dry run & QA**.

**Check before moving on:** The artifact explicitly says which functions are real versus mocked. A locally generated page is not an accepted implementation.

---

## Step 3 — Dry run & QA

**Who:** SE + Reviewer  
**Start with:** Step 2: demo artifacts; retain earlier sources and constraints.  
**Tools:** [Jira / approved project tracker](https://www.atlassian.com/software/jira); [Postman API Client](https://www.postman.com/product/api-client/); [VS Code / approved development environment](https://code.visualstudio.com/); [Approved Git repository (example: GitHub)](https://github.com/); [Google Docs / approved document editor](https://docs.google.com/).

**How to do it:**

1. Create a test table with Requirement, Input fixture, Expected result, Actual result and Pass/Fail/Partial.
2. Run the exact build on the agreed dataset. For example, 960 correct matches of 1,000 is 96% only if an agreed reference set defines correctness.
3. Check exception/human-review paths as well as the happy path; file defects in Jira, fix and rerun them on the new version.
4. Rehearse live timing and prepare a disclosed fallback. Reviewer approves only the tested build/data version with mandatory criteria met.

**Save / pass on:** a validated demo. Give the editable file or record link, source references, review date and unresolved caveats to **Step 4 — Deliver the demo**.

**Check before moving on:** All mandatory tests pass on the version being shown; partial/fail results are not relabeled as success. Any fallback remains honest about limitations.

---

## Step 4 — Deliver the demo

**Who:** AE + SE, with the customer  
**Start with:** Step 3: a validated demo; retain earlier sources and constraints.  
**Tools:** [Microsoft Teams / approved video meeting tool](https://www.microsoft.com/microsoft-teams); [Google Slides / approved presentation tool](https://slides.google.com/); [Google Docs / approved document editor](https://docs.google.com/).

**How to do it:**

1. Join the approved meeting, confirm proof goals and permission for recording or use notes-only.
2. Explain the customer’s current process, then run the tested scenario on safe data, showing actual results rather than merely clicking slides.
3. Capture audience questions and reactions with speaker/time. If the demo fails, say so and label any recorded fallback honestly.
4. Close with next actions and limits; do not promise untested production behavior to maintain enthusiasm.

**Save / pass on:** session notes (reactions + questions). Give the editable file or record link, source references, review date and unresolved caveats to **Step 5 — Capture & analyze feedback**.

**Check before moving on:** The presented build matches QA and scope. Engagement is observed but not treated as proof of performance or purchase intent.

---

## Step 5 — Capture & analyze feedback

**Who:** SE + AE  
**Start with:** Step 4: session notes (reactions + questions); retain earlier sources and constraints.  
**Tools:** [Google Docs / approved document editor](https://docs.google.com/); [Google Sheets / approved spreadsheet](https://sheets.google.com/); [Existing approved CRM (example: HubSpot)](https://www.hubspot.com/products/crm).

**How to do it:**

1. Read session notes beside the requirement/test table.
2. Create one feedback row for liked behavior, concern, missing feature or objection; retain the customer’s wording.
3. Map each to a requirement/criterion and Pass/Fail/Partial where evidence allows. Distinguish a defect from a changed requirement or misunderstanding.
4. Assign an action/owner for gaps. Positive UI feedback cannot cancel a missing mandatory approval trail.

**Save / pass on:** a feedback analysis. Give the editable file or record link, source references, review date and unresolved caveats to **Step 6 — Judge real fit**.

**Check before moving on:** Customer praise is not substituted for acceptance evidence; each blocking concern has a mapped owner/action.

---

## Step 6 — Judge real fit

**Who:** Reviewer + AE  
**Start with:** Step 5: a feedback analysis; retain earlier sources and constraints.  
**Tools:** [Google Docs / approved document editor](https://docs.google.com/); [Google Sheets / approved spreadsheet](https://sheets.google.com/); [Existing approved CRM (example: HubSpot)](https://www.hubspot.com/products/crm); [Microsoft Teams / approved video meeting tool](https://www.microsoft.com/microsoft-teams).

**How to do it:**

1. Review test results, customer feedback and the stated proof conditions together.
2. Ask what was genuinely working versus mocked and whether unresolved gaps block the proposed use.
3. Choose Advance, Re-demo, Redesign or Hold and state the evidence supporting it.
4. Return a mandatory partial result for correction even if the audience was enthusiastic; enthusiasm is not proof of fit.

**Save / pass on:** a demo outcome + open objections. Give the editable file or record link, source references, review date and unresolved caveats to **Step 7 — Report & hand off**.

**Check before moving on:** Only adequately proven fit advances; scope limitations follow into the proposal and unresolved blockers cannot be hidden by enthusiasm.

---

## Step 7 — Report & hand off

**Who:** AE  
**Start with:** Step 6: a demo outcome + open objections; retain earlier sources and constraints.  
**Tools:** [Google Docs / approved document editor](https://docs.google.com/); [Existing approved CRM (example: HubSpot)](https://www.hubspot.com/products/crm); [Approved document repository (example: SharePoint)](https://www.microsoft.com/microsoft-365/sharepoint/collaboration).

**How to do it:**

1. Write the outcome report with tested conditions, demonstrated benefits, build/data versions and customer feedback references.
2. Carry unresolved objections and production/security caveats into the commercial packet.
3. If fit is unproven, route the exact failing requirement to rebuild/re-demo or back to engineering.
4. Otherwise hand the proposal writer the supported scope; synthetic proof must not become an unconditional production guarantee.

**Save / pass on:** the demo outcome for Stage 14. Give the editable file or record link, source references, review date and unresolved caveats to **Stage 14 — Commercial Conversion**.

**Check before moving on:** No production guarantee is inferred from a synthetic demo; commercially important caveats are included in the handoff.

---

