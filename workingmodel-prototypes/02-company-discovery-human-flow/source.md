# Company Discovery - The Human Working Model

> **Stage 2 of the Complete Customer Lifecycle**
> **What it achieves:** Humans take the chosen market segments and turn them into an **actual list of named, real companies** to pursue - cleaned of duplicates and junk, with basic facts on each.

Described so each human role can later become an independent agent.

---

## 1. The humans involved (roles)

| Role | Who they are | What they own |
|------|--------------|---------------|
| **Sales/GTM lead** | Owns the target | Confirms the criteria, approves the final list |
| **Lead researcher / SDR** | The hunter | Searches sources and pulls company names |
| **Data/ops person** | The cleaner | Dedupes, merges, fills in missing details |
| **Reviewer** | The gatekeeper | Checks the list is real, relevant, and worth the team's time |

---

## 2. Trigger & inputs

**What starts the work:** the approved target segments from Market Discovery (Stage 1), or a manual ask ("get me 200 mid-size EU logistics firms").

**What humans gather first:**
- The segment definitions (industry, size, geography).
- Must-have traits ("must use SAP") and nice-to-haves ("recently funded").
- A target number ("about 200 per segment").
- Any companies they already know are good fits (to find look-alikes).

---

## 3. The human workflow, step by step

### Step 1 - Turn the segment into a search plan (Sales lead + Researcher)
- They translate "mid-size EU logistics firms" into concrete searches: which directory, which filters, which keywords, which industry codes.
- They decide which sources to use (LinkedIn, Crunchbase, Google, trade directories, maps).
- **Judgment call:** which sources are likely to contain these companies at all.
- **Produces:** a list of searches to run. **Hands to:** the researcher.

### Step 2 - Hunt for candidate companies (Researcher, across many sources)
- Runs each search, copies company names/URLs into a spreadsheet.
- Follows look-alike trails: "companies similar to Acme", competitor customer lists, event attendee lists, industry association members.
- Keeps noting *where each name came from* (so it can be trusted/verified later).
- **Judgment call:** when a search has given enough; when a result is obviously off-target and should be skipped.
- **Produces:** a raw, messy list of candidates (often with duplicates). **Hands to:** the data person.

### Step 3 - Clean up & dedupe (Data/ops person)
- Spots the same company appearing twice (different spelling, URL vs. name) and merges them.
- Removes closed/irrelevant/wrong-country entries.
- Standardizes names and captures the official domain.
- **Judgment call:** "are these two entries the same company?" (the classic entity-resolution decision).
- **Produces:** a clean, unique company list. **Hands to:** enrichment.

### Step 4 - Fill in the facts (Data person + Researcher)
- For each company adds: size (employees/revenue), industry, HQ/location, website, maybe tech used, funding, notable news.
- Checks the must-have traits are actually true ("do they really use SAP?").
- Flags companies where key info can't be found.
- **Produces:** an enriched company list. **Hands to:** filtering/scoring.

### Step 5 - Filter & prioritize (Sales lead)
- Applies the hard filters (drop anything missing a must-have or hitting an exclusion).
- Ranks the survivors by fit: how well they match the criteria, strength of buying signals, how reachable they look, data confidence, and which segment they came from.
- **Judgment call:** the trade-off between a bigger list (more shots) and a tighter list (higher quality).
- **Produces:** a ranked, filtered list. **Hands to:** the reviewer.

### Step 6 - Sanity-check the list (Reviewer)
- Spot-checks entries: "Is this company real and still operating? Is it actually in our segment? Is this data stale?"
- Pushes back on dead companies, wrong matches, and old data; sends specific ones for re-checking.
- **Produces:** a verified list. **Hands to:** the lead.

### Step 7 - Approve & package (Sales lead)
- Caps the list to the target counts, tags Tier A/B/C.
- Confirms it's ready to research deeply.
- Packages for the next stage (Company Research): the company list + known facts + why each was chosen.
- **Produces:** the approved target company list for Stage 3.

---

## 4. Handoffs (who passes what to whom)

```
Sales lead --(segments + criteria)--> Researcher --(search plan)-->
Researcher --(raw candidates)--> Data person --(clean unique list)-->
Data person --(enriched list)--> Sales lead --(ranked filtered list)-->
Reviewer --(verified list)--> Sales lead --(approved company list)--> STAGE 3
```

- **Into this stage:** target segments + find-criteria (from Market Discovery).
- **Out of this stage:** a ranked, deduplicated, enriched list of real companies, delivered to **Company Research**.

---

## 5. The judgment calls (the hard-to-automate core)

1. **Which sources will actually contain these companies.**
2. **When a search has yielded enough** (coverage vs. effort).
3. **"Are these two records the same company?"** (entity resolution).
4. **Is a result genuinely in-segment or a false positive?**
5. **Breadth vs. quality** of the final list.
6. **Is this data fresh/true enough to act on?**

---

## 6. Tools humans use & artifacts they produce

| Tools | Artifacts produced |
|-------|--------------------|
| LinkedIn, Crunchbase, Google, trade directories, maps | Search plan |
| Spreadsheets / CRM import | Raw candidate list |
| Dedupe/merge in spreadsheet or CRM | Clean unique company list |
| Enrichment tools, company websites | Enriched company list |
| Scoring spreadsheet / CRM scoring | Ranked filtered list |
| Spot-check review | Approved target company list |

---

## 7. How humans catch mistakes (quality checks / failure modes)

- **"Is it still in business?"** - humans catch defunct companies a filter would miss.
- **Duplicate hunt** - the same firm under two names inflates the list.
- **Staleness check** - old headcount/funding data leads to bad targeting.
- **Common failure modes:** duplicate bloat, wrong-country/wrong-size slip-throughs, trusting one source, keeping companies with unverifiable must-haves.

---

## 8. Agent-conversion map

| Human activity | Could become agent |
|----------------|--------------------|
| Building the search plan | Query-build agent |
| Hunting across sources | Harvester agents (one per source) |
| Dedupe & merge | Entity-resolution agent |
| Filling in facts | Enrichment agents |
| Filtering & scoring | Scoring agent |
| Sanity-checking | Critic agent |
| Approving & packaging | Reporting agent + human approval |

> The human process is literally "search -> clean -> enrich -> rank -> check" - a clean pipeline that maps one-to-one onto agents.

