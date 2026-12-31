# 01. Market Discovery — concise manual guide

Seven practical steps: what to open, what to inspect or ask, what to record, and what to hand off. Tool names are examples; use your approved equivalent. Website layouts, access and subscription features vary. These are recommended procedures, not an audit of your team's current practice.

**Source model:** `01-market-discovery-human-flow.md`. Keep one document for narrative, one spreadsheet for repeated records, and source links/dates beside important claims. Save a dated version for review. Numerical examples and search phrases below are illustrative, not verified findings.

**Access rules:** Use licensed/permitted sources and minimum necessary data. Do not bypass private access or treat public contact details as permission to send. Engineering, legal/compliance and signing decisions require the responsible authorized person.

## Step 1 — Kickoff & briefing

**Who:** Commercial lead  
**Start with:** Leadership goal, actual offering/capabilities, existing customer examples and known constraints.  
**Tools:** [Google Docs / approved document editor](https://docs.google.com/); [Google Sheets / approved spreadsheet](https://sheets.google.com/); [Microsoft Teams / approved video meeting tool](https://www.microsoft.com/microsoft-teams).

**How to do it:**

1. Open a blank Google Doc or Word file with headings Offering, Customer, Goal and Constraints. Read your product page and two existing customer cases or completed deals; write what you actually delivered and who used it.
2. Ask the commercial lead: “What outcome do we sell? What deal size is worthwhile? Where can we deliver? What must we exclude?” Write the answers, separating firm limits from preferences.
3. Reduce this to one page and read it back to the lead. For example, “Find EU logistics firms of 50–500 staff needing invoice matching” is actionable; “sell to everyone” is not.

**Save / pass on:** a one-page brief. Give the editable file or record link, source references, review date and unresolved caveats to **Step 2 — Brainstorm candidate markets**.

**Check before moving on:** The analyst can explain the offering, target objective and exclusions without asking for hidden context. Return to the lead if the offering or constraints remain contradictory.

---

## Step 2 — Brainstorm candidate markets

**Who:** Analyst + Strategist, together  
**Start with:** Step 1: a one-page brief; retain earlier sources and constraints.  
**Tools:** [Google Search](https://www.google.com/); Target company website and careers/investor pages (use the actual company/vendor URL); [Miro / physical whiteboard](https://miro.com/); [Google Sheets / approved spreadsheet](https://sheets.google.com/).

**How to do it:**

1. Start with existing customers: open their websites and your case studies/CRM notes, and list the industry, buyer function and job your product helped them do. This creates the first look-alike ideas without searching blindly.
2. To discover adjacent markets, Google phrases such as “invoice reconciliation manual process industries” and “invoice automation customer case study”. Open original vendor case studies, association pages and relevant job ads; note which industries and roles perform the task. These pages suggest ideas, not proof of demand.
3. Put one idea per Miro sticky or spreadsheet row under Industry, Function, Problem/use-case or Look-alike. Record Candidate market, Angle, Why relevant and Source URL. Discuss which groups could use the offering and generate broadly before ranking.
4. For example, repeated examples involving freight finance and distributor accounts-payable teams suggest two candidate markets. Keep both until you define their membership; aim for roughly 20–40 useful ideas, not a mandatory count.

**Save / pass on:** a long raw list (20-40 ideas). Give the editable file or record link, source references, review date and unresolved caveats to **Step 3 — Cluster & tidy into real segments**.

**Check before moving on:** Each idea has a relevance explanation; the board contains more than a single favored industry and has not silently become a shortlist. Counts are guidance, not a completion rule.

---

## Step 3 — Cluster & tidy into real segments

**Who:** Analyst  
**Start with:** Step 2: a long raw list (20-40 ideas); retain earlier sources and constraints.  
**Tools:** [Google Sheets / approved spreadsheet](https://sheets.google.com/); [Miro / physical whiteboard](https://miro.com/); [Google Docs / approved document editor](https://docs.google.com/).

**How to do it:**

1. Copy the raw ideas into a spreadsheet and add Buyer, Problem, Industry, Geography and Size columns. Fill them from the brief and the source that prompted each idea; mark unknowns.
2. Sort the whole table by buyer/problem. Group ideas only when they describe substantially the same buying population; retain their original idea IDs in a Merged from column.
3. Write an inclusion sentence per group, plus an exclusion: “EU freight operators, 50–500 employees, central finance team”; exclude micro owner-drivers if they do not share the buyer/workflow.
4. Google “EU freight association members” or inspect a relevant directory to test whether you can actually find this segment. Record the directory/filter, not just “search online”.

**Save / pass on:** a clean list of ~8-15 defined segments. Give the editable file or record link, source references, review date and unresolved caveats to **Step 4 — Research each segment**.

**Check before moving on:** Every surviving segment has a definition, merged-idea lineage and a practical find method. Split broad groups or return to ideation when membership cannot be determined.

---

## Step 4 — Research each segment

**Who:** Analyst + Data analyst, in parallel  
**Start with:** Step 3: a clean list of ~8-15 defined segments; retain earlier sources and constraints.  
**Tools:** [Google Search](https://www.google.com/); [Eurostat / relevant official statistics portal](https://ec.europa.eu/eurostat/); [Statista / IBISWorld](https://www.statista.com/); Industry association / trade-event directory (use the actual company/vendor URL); [LinkedIn / Sales Navigator where licensed](https://www.linkedin.com/); Target company website and careers/investor pages (use the actual company/vendor URL); [Google Sheets / approved spreadsheet](https://sheets.google.com/).

**How to do it:**

1. For each defined segment create spreadsheet tabs for Size, Demand, Trends and Alternatives. In Eurostat or the relevant national statistics site, find enterprise counts, select year/country/industry/size and save the table ID and units. If filters do not match your segment, label the number a proxy.
2. Search company careers pages for terms such as “invoice matching”, “reconciliation” and “manual processing”; inspect trade news, customer forums and public reports for supporting and opposing signals. Copy a short quote, URL, date and interpretation per finding.
3. Search “[process] software [industry]” and inspect vendor product/pricing pages to list competitors and substitutes, including spreadsheets and existing systems.
4. Record confidence and gaps. A broad transport-company count is not automatically your segment count, and several copies of one press release are one source, not independent evidence.

**Save / pass on:** a short evidence sheet per segment. Give the editable file or record link, source references, review date and unresolved caveats to **Step 5 — Compare & score the segments**.

**Check before moving on:** No size or demand claim lacks a traceable source or an estimate label; weak or single-source conclusions return for research. Conflicting observations remain visible.

---

## Step 5 — Compare & score the segments

**Who:** Strategist + Lead  
**Start with:** Step 4: a short evidence sheet per segment; retain earlier sources and constraints.  
**Tools:** [Google Sheets / approved spreadsheet](https://sheets.google.com/); [Google Docs / approved document editor](https://docs.google.com/); [Microsoft Teams / approved video meeting tool](https://www.microsoft.com/microsoft-teams).

**How to do it:**

1. In Sheets/Excel make columns Segment, Criterion, Score, Weight, Reason and Evidence link. Agree what 1–5 means before scoring; use the same criteria and weights for every segment.
2. Score size, urgency, offering fit, accessibility, competition, strategy and risk using the research sheets. Make higher always better: “Low competition” and “Low risk” avoid reversing those dimensions.
3. With scores in C2:C8 and whole-number weights in D2:D8, use `=SUMPRODUCT(C2:C8,D2:D8)/SUM(D2:D8)`; check weights total 100. Ratings 3,4,5,4,2,5,4 at weights 10,20,25,15,10,10,10 give 4.05/5.
4. Sort the complete table by total, discuss ties and change a weight to see whether the winner is fragile. Do not supply a flattering score where evidence is missing.

**Save / pass on:** a ranked table. Give the editable file or record link, source references, review date and unresolved caveats to **Step 6 — Challenge the conclusions**.

**Check before moving on:** Weights, direction and formulas are visible and consistent; scores are not invented by the spreadsheet. Return unsupported criteria to research before treating the ranking as defensible.

---

## Step 6 — Challenge the conclusions

**Who:** Reviewer / skeptic  
**Start with:** Step 5: a ranked table; retain earlier sources and constraints.  
**Tools:** [Google Docs / approved document editor](https://docs.google.com/); [Google Sheets / approved spreadsheet](https://sheets.google.com/); [Microsoft Teams / approved video meeting tool](https://www.microsoft.com/microsoft-teams).

**How to do it:**

1. Open the ranking and cited sources side by side. For each top segment, ask whether the population/date matches, whether the buyer can be reached, and whether a real substitute was overlooked.
2. Reopen the source behind the largest number. Inspect the page/table and calculation rather than trusting the analyst’s summary.
3. Log Segment, Claim, Problem, Severity, Required evidence, Owner and Due date. Return a size issue to research and a weighting issue to scoring; preserve the old ranking.
4. Meet the analyst briefly to resolve each material finding. Do not approve while a decision-changing objection remains unanswered.

**Save / pass on:** a critiqued, adjusted ranking. Give the editable file or record link, source references, review date and unresolved caveats to **Step 7 — Decide & commit**.

**Check before moving on:** High-severity unresolved findings block commitment. A review checkbox is not evidence that a concern was resolved.

---

## Step 7 — Decide & commit

**Who:** Commercial lead  
**Start with:** Step 6: a critiqued, adjusted ranking; retain earlier sources and constraints.  
**Tools:** [Google Docs / approved document editor](https://docs.google.com/); [Google Sheets / approved spreadsheet](https://sheets.google.com/); [Existing approved CRM (example: HubSpot)](https://www.hubspot.com/products/crm).

**How to do it:**

1. Open the reviewed ranking and its outstanding findings. Assign A = pursue now, B = watch/research later, C = drop; write a reason and any condition for changing the tier.
2. Copy selected segment definitions into a target brief with hard filters, exclusions, directory/query examples and unresolved assumptions.
3. Include how to recognize a matching company, not merely an attractive market label. Send the dated brief and selected segment IDs to the company researcher and confirm access.

**Save / pass on:** the Market Discovery decision + a target brief for Stage 2. Give the editable file or record link, source references, review date and unresolved caveats to **Stage 2 — Company Discovery**.

**Check before moving on:** Each chosen segment is findable, eligible and reviewed; unsupported Tier A decisions return to research/review. No real company discovery begins from a vague label alone.

---

