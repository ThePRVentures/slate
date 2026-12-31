# 02. Company Discovery — concise manual guide

Seven practical steps: what to open, what to inspect or ask, what to record, and what to hand off. Tool names are examples; use your approved equivalent. Website layouts, access and subscription features vary. These are recommended procedures, not an audit of your team's current practice.

**Source model:** `02-company-discovery-human-flow.md`. Keep one document for narrative, one spreadsheet for repeated records, and source links/dates beside important claims. Save a dated version for review. Numerical examples and search phrases below are illustrative, not verified findings.

**Access rules:** Use licensed/permitted sources and minimum necessary data. Do not bypass private access or treat public contact details as permission to send. Engineering, legal/compliance and signing decisions require the responsible authorized person.

## Step 1 — Turn the segment into a search plan

**Who:** Sales lead + Researcher  
**Start with:** Stage 1 — Market Discovery: the Market Discovery decision + a target brief for Stage 2.  
**Tools:** [Google Sheets / approved spreadsheet](https://sheets.google.com/); [Google Search](https://www.google.com/); [LinkedIn / Sales Navigator where licensed](https://www.linkedin.com/); [Crunchbase](https://www.crunchbase.com/); Industry association / trade-event directory (use the actual company/vendor URL); [Companies House / local official company register](https://find-and-update.company-information.service.gov.uk/).

**How to do it:**

1. Read each approved segment and translate its definition into searchable attributes: industry, country, employee band and mandatory technology or workflow.
2. Open LinkedIn company search, an industry directory or Crunchbase if licensed. Try available filters and record the exact query/filter combination in a search-plan sheet.
3. If a source lacks a mandatory filter, create a verification task instead of dropping the criterion. Write Source, Query, Segment ID, Expected coverage, Target count and Stopping rule.
4. Test a few results on their official sites before assigning the full search; a directory that mostly returns microbusinesses may be unsuitable for a mid-market segment.

**Save / pass on:** a list of searches to run. Give the editable file or record link, source references, review date and unresolved caveats to **Step 2 — Hunt for candidate companies**.

**Check before moving on:** Every must-have has either an available search filter or a later verification action. Missing filters must not be silently dropped.

---

## Step 2 — Hunt for candidate companies

**Who:** Researcher, across many sources  
**Start with:** Step 1: a list of searches to run; retain earlier sources and constraints.  
**Tools:** [Google Search](https://www.google.com/); [LinkedIn / Sales Navigator where licensed](https://www.linkedin.com/); [Crunchbase](https://www.crunchbase.com/); Industry association / trade-event directory (use the actual company/vendor URL); Target company website and careers/investor pages (use the actual company/vendor URL); [Google Sheets / approved spreadsheet](https://sheets.google.com/).

**How to do it:**

1. Run each planned query. For every plausible result open the official website, read About/Services and check that the company operates in the relevant industry and region.
2. Copy Company name, Website, Segment ID, Discovery source URL and Date into a raw sheet. Preserve the original name and source even if the same firm appears elsewhere.
3. Follow association-member lists, published vendor customer stories and event exhibitor lists for more candidates, then verify their official domains.
4. Stop when the planned source/coverage limit is met and record obvious exclusions. This is a raw candidate list, not yet a count of unique verified accounts.

**Save / pass on:** a raw, messy list of candidates (often with duplicates). Give the editable file or record link, source references, review date and unresolved caveats to **Step 3 — Clean up & dedupe**.

**Check before moving on:** Each candidate has an origin; raw count is not presented as unique verified companies. Restricted exports must be replaced with permitted manual references.

---

## Step 3 — Clean up & dedupe

**Who:** Data/ops person  
**Start with:** Step 2: a raw, messy list of candidates (often with duplicates); retain earlier sources and constraints.  
**Tools:** [Google Sheets / approved spreadsheet](https://sheets.google.com/); [Companies House / local official company register](https://find-and-update.company-information.service.gov.uk/); Target company website and careers/investor pages (use the actual company/vendor URL); [Existing approved CRM (example: HubSpot)](https://www.hubspot.com/products/crm).

**How to do it:**

1. Duplicate the raw sheet into a Clean tab; never edit away the original discoveries. Add normalized domain and legal registration ID where available.
2. Sort by domain, then inspect candidate duplicate pairs on official websites and the applicable registry. Compare legal name, address and parent/subsidiary relationships.
3. Choose one canonical row only when identity matches. Add aliases and all original row/source IDs; keep conflicting facts for enrichment.
4. Mark closed, wrong-country or irrelevant entries Excluded with a reason. Keep uncertain pairs separate rather than merging on similar spelling.

**Save / pass on:** a clean, unique company list. Give the editable file or record link, source references, review date and unresolved caveats to **Step 4 — Fill in the facts**.

**Check before moving on:** No fuzzy-name-only merge; legal entities and websites have been inspected. Uncertain pairs stay separate for review.

---

## Step 4 — Fill in the facts

**Who:** Data person + Researcher  
**Start with:** Step 3: a clean, unique company list; retain earlier sources and constraints.  
**Tools:** Target company website and careers/investor pages (use the actual company/vendor URL); [Companies House / local official company register](https://find-and-update.company-information.service.gov.uk/); [SEC EDGAR / issuer investor-relations filings](https://www.sec.gov/edgar/search/); [LinkedIn / Sales Navigator where licensed](https://www.linkedin.com/); [BuiltWith](https://builtwith.com/); [Google Sheets / approved spreadsheet](https://sheets.google.com/).

**How to do it:**

1. Open each canonical company’s official About, Careers and Investor pages; use registry/filings for legal identity and size where available. Enter employee/revenue figures with period, currency and source.
2. For a mandatory trait such as SAP, search `site:company-domain SAP careers` and read the actual role/document. Treat job ads as dated signals, not certainty about every department.
3. BuiltWith can show public website technology; do not use a website tag to infer an internal ERP. Record technology separately as Fact, Inference or Unknown.
4. Add a source/date/confidence for every important fact and flag missing must-haves for clarification.

**Save / pass on:** an enriched company list. Give the editable file or record link, source references, review date and unresolved caveats to **Step 5 — Filter & prioritize**.

**Check before moving on:** A populated cell is not a verified fact. Unverifiable must-haves must be excluded or held, not interpreted as meeting eligibility.

---

## Step 5 — Filter & prioritize

**Who:** Sales lead  
**Start with:** Step 4: an enriched company list; retain earlier sources and constraints.  
**Tools:** [Google Sheets / approved spreadsheet](https://sheets.google.com/); [Existing approved CRM (example: HubSpot)](https://www.hubspot.com/products/crm).

**How to do it:**

1. In the enriched spreadsheet apply mandatory filters first. Keep a Rejected tab with the original account ID and failure reason.
2. For eligible accounts score fit, buying signals, reachability and confidence using an agreed 1–5 rubric; attach a reason and source for each rating.
3. Sort within each segment and check source/geography concentration. Choose fewer supported accounts rather than padding the list to a target.
4. A high fit score cannot rescue an account outside the required country or missing a mandatory capability.

**Save / pass on:** a ranked, filtered list. Give the editable file or record link, source references, review date and unresolved caveats to **Step 6 — Sanity-check the list**.

**Check before moving on:** Unknown mandatory attributes cannot pass; list size is reduced rather than padded with ineligible accounts. Reviewer can reproduce filtering.

---

## Step 6 — Sanity-check the list

**Who:** Reviewer  
**Start with:** Step 5: a ranked, filtered list; retain earlier sources and constraints.  
**Tools:** Target company website and careers/investor pages (use the actual company/vendor URL); [Companies House / local official company register](https://find-and-update.company-information.service.gov.uk/); [Google Sheets / approved spreadsheet](https://sheets.google.com/); [Existing approved CRM (example: HubSpot)](https://www.hubspot.com/products/crm).

**How to do it:**

1. Review all top-tier companies and a documented sample of the others. Reopen their official sites and registry records to check entity, operations, location and evidence freshness.
2. Compare the reviewer’s result with the enrichment sheet; record mismatched facts, source links and correction owners.
3. Send incorrect identities back to cleanup and missing mandatory facts back to enrichment. Recount the eligible list after changes.
4. Date the check and describe what was verified; an active registration alone does not prove current trading or segment fit.

**Save / pass on:** a verified list. Give the editable file or record link, source references, review date and unresolved caveats to **Step 7 — Approve & package**.

**Check before moving on:** Verified means the documented checks passed at a stated time, not a universal guarantee. Unresolved identity or mandatory-trait issues block release.

---

## Step 7 — Approve & package

**Who:** Sales lead  
**Start with:** Step 6: a verified list; retain earlier sources and constraints.  
**Tools:** [Google Sheets / approved spreadsheet](https://sheets.google.com/); [Google Docs / approved document editor](https://docs.google.com/); [Existing approved CRM (example: HubSpot)](https://www.hubspot.com/products/crm).

**How to do it:**

1. Take the current reviewed eligible list, cap it by segment capacity and assign A/B/C priority with reasons.
2. Package canonical company ID, official domain, known facts, source references and the research questions for each account.
3. If only 143 companies meet a target of 200, report 143 plus the gap and another search action; do not invent or dilute the remainder.
4. Save the CSV and readable summary, link them to the correct CRM account records and hand them to Company Research without creating duplicate accounts.

**Save / pass on:** the approved target company list for Stage 3. Give the editable file or record link, source references, review date and unresolved caveats to **Stage 3 — Company Research**.

**Check before moving on:** The approved count is reproducible and free of unresolved duplicates; Stage 3 receives identities, not only display names.

---

