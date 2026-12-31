window.WORKFLOW = {
  "number": 2,
  "slug": "02-company-discovery-human-flow",
  "title": "Company Discovery",
  "goal": "Humans take the chosen market segments and turn them into an actual list of named, real companies to pursue - cleaned of duplicates and junk, with basic facts on each.",
  "sourceFile": "02-company-discovery-human-flow.md",
  "source": "# Company Discovery - The Human Working Model\n\n> **Stage 2 of the Complete Customer Lifecycle**\n> **What it achieves:** Humans take the chosen market segments and turn them into an **actual list of named, real companies** to pursue - cleaned of duplicates and junk, with basic facts on each.\n\nDescribed so each human role can later become an independent agent.\n\n---\n\n## 1. The humans involved (roles)\n\n| Role | Who they are | What they own |\n|------|--------------|---------------|\n| **Sales/GTM lead** | Owns the target | Confirms the criteria, approves the final list |\n| **Lead researcher / SDR** | The hunter | Searches sources and pulls company names |\n| **Data/ops person** | The cleaner | Dedupes, merges, fills in missing details |\n| **Reviewer** | The gatekeeper | Checks the list is real, relevant, and worth the team's time |\n\n---\n\n## 2. Trigger & inputs\n\n**What starts the work:** the approved target segments from Market Discovery (Stage 1), or a manual ask (\"get me 200 mid-size EU logistics firms\").\n\n**What humans gather first:**\n- The segment definitions (industry, size, geography).\n- Must-have traits (\"must use SAP\") and nice-to-haves (\"recently funded\").\n- A target number (\"about 200 per segment\").\n- Any companies they already know are good fits (to find look-alikes).\n\n---\n\n## 3. The human workflow, step by step\n\n### Step 1 - Turn the segment into a search plan (Sales lead + Researcher)\n- They translate \"mid-size EU logistics firms\" into concrete searches: which directory, which filters, which keywords, which industry codes.\n- They decide which sources to use (LinkedIn, Crunchbase, Google, trade directories, maps).\n- **Judgment call:** which sources are likely to contain these companies at all.\n- **Produces:** a list of searches to run. **Hands to:** the researcher.\n\n### Step 2 - Hunt for candidate companies (Researcher, across many sources)\n- Runs each search, copies company names/URLs into a spreadsheet.\n- Follows look-alike trails: \"companies similar to Acme\", competitor customer lists, event attendee lists, industry association members.\n- Keeps noting *where each name came from* (so it can be trusted/verified later).\n- **Judgment call:** when a search has given enough; when a result is obviously off-target and should be skipped.\n- **Produces:** a raw, messy list of candidates (often with duplicates). **Hands to:** the data person.\n\n### Step 3 - Clean up & dedupe (Data/ops person)\n- Spots the same company appearing twice (different spelling, URL vs. name) and merges them.\n- Removes closed/irrelevant/wrong-country entries.\n- Standardizes names and captures the official domain.\n- **Judgment call:** \"are these two entries the same company?\" (the classic entity-resolution decision).\n- **Produces:** a clean, unique company list. **Hands to:** enrichment.\n\n### Step 4 - Fill in the facts (Data person + Researcher)\n- For each company adds: size (employees/revenue), industry, HQ/location, website, maybe tech used, funding, notable news.\n- Checks the must-have traits are actually true (\"do they really use SAP?\").\n- Flags companies where key info can't be found.\n- **Produces:** an enriched company list. **Hands to:** filtering/scoring.\n\n### Step 5 - Filter & prioritize (Sales lead)\n- Applies the hard filters (drop anything missing a must-have or hitting an exclusion).\n- Ranks the survivors by fit: how well they match the criteria, strength of buying signals, how reachable they look, data confidence, and which segment they came from.\n- **Judgment call:** the trade-off between a bigger list (more shots) and a tighter list (higher quality).\n- **Produces:** a ranked, filtered list. **Hands to:** the reviewer.\n\n### Step 6 - Sanity-check the list (Reviewer)\n- Spot-checks entries: \"Is this company real and still operating? Is it actually in our segment? Is this data stale?\"\n- Pushes back on dead companies, wrong matches, and old data; sends specific ones for re-checking.\n- **Produces:** a verified list. **Hands to:** the lead.\n\n### Step 7 - Approve & package (Sales lead)\n- Caps the list to the target counts, tags Tier A/B/C.\n- Confirms it's ready to research deeply.\n- Packages for the next stage (Company Research): the company list + known facts + why each was chosen.\n- **Produces:** the approved target company list for Stage 3.\n\n---\n\n## 4. Handoffs (who passes what to whom)\n\n```\nSales lead --(segments + criteria)--> Researcher --(search plan)-->\nResearcher --(raw candidates)--> Data person --(clean unique list)-->\nData person --(enriched list)--> Sales lead --(ranked filtered list)-->\nReviewer --(verified list)--> Sales lead --(approved company list)--> STAGE 3\n```\n\n- **Into this stage:** target segments + find-criteria (from Market Discovery).\n- **Out of this stage:** a ranked, deduplicated, enriched list of real companies, delivered to **Company Research**.\n\n---\n\n## 5. The judgment calls (the hard-to-automate core)\n\n1. **Which sources will actually contain these companies.**\n2. **When a search has yielded enough** (coverage vs. effort).\n3. **\"Are these two records the same company?\"** (entity resolution).\n4. **Is a result genuinely in-segment or a false positive?**\n5. **Breadth vs. quality** of the final list.\n6. **Is this data fresh/true enough to act on?**\n\n---\n\n## 6. Tools humans use & artifacts they produce\n\n| Tools | Artifacts produced |\n|-------|--------------------|\n| LinkedIn, Crunchbase, Google, trade directories, maps | Search plan |\n| Spreadsheets / CRM import | Raw candidate list |\n| Dedupe/merge in spreadsheet or CRM | Clean unique company list |\n| Enrichment tools, company websites | Enriched company list |\n| Scoring spreadsheet / CRM scoring | Ranked filtered list |\n| Spot-check review | Approved target company list |\n\n---\n\n## 7. How humans catch mistakes (quality checks / failure modes)\n\n- **\"Is it still in business?\"** - humans catch defunct companies a filter would miss.\n- **Duplicate hunt** - the same firm under two names inflates the list.\n- **Staleness check** - old headcount/funding data leads to bad targeting.\n- **Common failure modes:** duplicate bloat, wrong-country/wrong-size slip-throughs, trusting one source, keeping companies with unverifiable must-haves.\n\n---\n\n## 8. Agent-conversion map\n\n| Human activity | Could become agent |\n|----------------|--------------------|\n| Building the search plan | Query-build agent |\n| Hunting across sources | Harvester agents (one per source) |\n| Dedupe & merge | Entity-resolution agent |\n| Filling in facts | Enrichment agents |\n| Filtering & scoring | Scoring agent |\n| Sanity-checking | Critic agent |\n| Approving & packaging | Reporting agent + human approval |\n\n> The human process is literally \"search -> clean -> enrich -> rank -> check\" - a clean pipeline that maps one-to-one onto agents.\n\n",
  "steps": [
    {
      "number": 1,
      "title": "Turn the segment into a search plan",
      "owner": "Sales lead + Researcher",
      "output": "a list of searches to run",
      "activities": [
        "They translate \"mid-size EU logistics firms\" into concrete searches: which directory, which filters, which keywords, which industry codes.",
        "They decide which sources to use (LinkedIn, Crunchbase, Google, trade directories, maps).",
        "Judgment call: which sources are likely to contain these companies at all."
      ],
      "sourceLine": 35,
      "editor": {
        "kind": "planner",
        "title": "Source-by-source search plan",
        "instructions": "Plan queries and expected coverage for each source. Reorder searches to focus effort.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Company search planner",
      "fields": [
        {
          "label": "Target company count",
          "example": 200,
          "type": "number",
          "options": [],
          "help": "The desired number of eligible companies to identify. This is a search target, not a verified count of companies already found."
        },
        {
          "label": "Must-have & exclusions",
          "example": "EU HQ; 50–500 employees; exclude closed businesses.",
          "type": "textarea",
          "options": [],
          "help": "Mandatory company attributes and disqualifying conditions. Make these precise enough to use as hard filters."
        },
        {
          "label": "Coverage strategy",
          "example": "Combine associations and official websites, then look-alikes.",
          "type": "textarea",
          "options": [],
          "help": "How multiple sources will be combined to find a representative set of companies and reduce gaps or source bias."
        }
      ],
      "columns": [
        "Source",
        "Filters / query",
        "Expected coverage"
      ],
      "examples": [
        [
          "Trade association",
          "EU logistics members",
          "Regional operators"
        ],
        [
          "Search engine",
          "logistics careers invoice reconciliation",
          "Operational signals"
        ]
      ],
      "action": "Publish search plan",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The traceable location of the evidence: a URL, document, transcript or identifiable record. A source reference alone does not make a claim verified.",
        "The actual keywords, filters or industry codes to use in this source so another researcher can repeat the search.",
        "Which parts of the target population this source is expected to reach and where gaps may remain."
      ],
      "outputHelp": "The output from “Turn the segment into a search plan”, prepared by Sales lead + Researcher. It captures a list of searches to run. Plan queries and expected coverage for each source. Reorder searches to focus effort. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Source-by-source search plan. Each record captures Source, Filters / query, Expected coverage. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S02-P01",
        "actions": [
          "Read the approved segment definitions and convert each hard criterion into a search filter or verification question.",
          "Create one search-plan row per source with query/filter, segment ID, geography, target count and expected limitations.",
          "Try a small manual search in each source to see whether its filters cover the intended market; refine title/industry synonyms and exclusions.",
          "Assign searches and a stopping rule. Prioritize sources with useful coverage rather than assuming one global directory is complete."
        ],
        "completion": "Every must-have has either an available search filter or a later verification action. Missing filters must not be silently dropped.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 1,
            "step": 7,
            "title": "the Market Discovery decision + a target brief for Stage 2",
            "fields": [
              "Overall rationale",
              "Stage 2 target brief",
              "Assumptions & risks"
            ],
            "columns": [
              "Segment",
              "Tier A/B/C",
              "Selection rationale",
              "Company identification method"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          }
        ],
        "supplies": "Approved search sources or directory access; company-identification criteria and desired counts; current official company pages.",
        "tools": [
          "sheets",
          "search",
          "linkedin",
          "crunchbase",
          "directory",
          "registry"
        ],
        "future": "Add configurable source launchers, saved queries and source-specific filter fields. Keep search plans independent of any single data vendor."
      },
      "input": "What starts the work: the approved target segments from Market Discovery (Stage 1), or a manual ask (\"get me 200 mid-size EU logistics firms\").\n\nWhat humans gather first:\n- The segment definitions (industry, size, geography).\n- Must-have traits (\"must use SAP\") and nice-to-haves (\"recently funded\").\n- A target number (\"about 200 per segment\").\n- Any companies they already know are good fits (to find look-alikes)."
    },
    {
      "number": 2,
      "title": "Hunt for candidate companies",
      "owner": "Researcher, across many sources",
      "output": "a raw, messy list of candidates (often with duplicates)",
      "activities": [
        "Runs each search, copies company names/URLs into a spreadsheet.",
        "Follows look-alike trails: \"companies similar to Acme\", competitor customer lists, event attendee lists, industry association members.",
        "Keeps noting where each name came from (so it can be trusted/verified later).",
        "Judgment call: when a search has given enough; when a result is obviously off-target and should be skipped."
      ],
      "sourceLine": 41,
      "editor": {
        "kind": "evidence",
        "title": "Company candidate capture",
        "instructions": "Record company, website, source and segment. Add multiple candidates without losing where they came from.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Candidate harvesting board",
      "fields": [
        {
          "label": "Search stopping rule",
          "example": "Stop each source after two pages without new relevant companies.",
          "type": "textarea",
          "options": [],
          "help": "When to stop searching a source. Capture a coverage, relevance or diminishing-returns rule instead of searching indefinitely."
        },
        {
          "label": "Coverage notes",
          "example": "Sample search only; no live scraping.",
          "type": "textarea",
          "options": [],
          "help": "What the searches did and did not cover, including inaccessible sources, geography gaps and limitations of the candidate list."
        }
      ],
      "columns": [
        "Company",
        "Website",
        "Source",
        "Segment"
      ],
      "examples": [
        [
          "Northstar Freight",
          "https://northstar.example",
          "Fictional association",
          "EU mid-market logistics"
        ],
        [
          "Northstar Freight Ltd",
          "https://northstar.example",
          "Fictional search result",
          "EU mid-market logistics"
        ],
        [
          "Harbor Logistics",
          "https://harbor.example",
          "Fictional directory",
          "EU mid-market logistics"
        ]
      ],
      "action": "Capture raw candidates",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The account this record belongs to. A canonical company is the agreed identity retained after resolving duplicates.",
        "The company's web address or verified domain used to identify it. Similar names do not prove two records are the same company.",
        "The traceable location of the evidence: a URL, document, transcript or identifiable record. A source reference alone does not make a claim verified.",
        "A defined group of companies sharing meaningful traits such as industry, size, geography and problem."
      ],
      "outputHelp": "The output from “Hunt for candidate companies”, prepared by Researcher, across many sources. It captures a raw, messy list of candidates (often with duplicates). Record company, website, source and segment. Add multiple candidates without losing where they came from. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Company candidate capture. Each record captures Company, Website, Source, Segment. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S02-P02",
        "actions": [
          "Open a planned source search and inspect candidate results one at a time. Follow the official company website to confirm basic relevance.",
          "Copy legal/trading name, domain, segment ID and exact discovery source into the raw sheet; retain source edition and retrieval date.",
          "Follow public look-alike trails such as association members or published customer case studies. Apply the same criteria to those candidates.",
          "Record obvious rejections with reasons, stop according to the search plan and preserve duplicates for the cleanup person.",
          "Export only permitted source data and save the raw list as a dated version before cleaning."
        ],
        "completion": "Each candidate has an origin; raw count is not presented as unique verified companies. Restricted exports must be replaced with permitted manual references.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 1,
            "step": 7,
            "title": "the Market Discovery decision + a target brief for Stage 2",
            "fields": [
              "Overall rationale",
              "Stage 2 target brief",
              "Assumptions & risks"
            ],
            "columns": [
              "Segment",
              "Tier A/B/C",
              "Selection rationale",
              "Company identification method"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 2,
            "step": 1,
            "title": "a list of searches to run",
            "fields": [
              "Target company count",
              "Must-have & exclusions",
              "Coverage strategy"
            ],
            "columns": [
              "Source",
              "Filters / query",
              "Expected coverage"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Approved search sources or directory access; company-identification criteria and desired counts; current official company pages.",
        "tools": [
          "search",
          "linkedin",
          "crunchbase",
          "directory",
          "website",
          "sheets"
        ],
        "future": "Add source-linked candidate capture and raw-batch import with duplicate preview. The browser UI must not claim a saved candidate is researched or verified automatically."
      },
      "input": "a list of searches to run"
    },
    {
      "number": 3,
      "title": "Clean up & dedupe",
      "owner": "Data/ops person",
      "output": "a clean, unique company list",
      "activities": [
        "Spots the same company appearing twice (different spelling, URL vs. name) and merges them.",
        "Removes closed/irrelevant/wrong-country entries.",
        "Standardizes names and captures the official domain.",
        "Judgment call: \"are these two entries the same company?\" (the classic entity-resolution decision)."
      ],
      "sourceLine": 48,
      "editor": {
        "kind": "compare",
        "title": "Company merge workbench",
        "instructions": "Compare identities side by side. Merge selected records into a canonical company while retaining aliases and reasons.",
        "groupColumn": 0,
        "lanes": [],
        "merge": true
      },
      "workspace": "Entity resolution workbench",
      "fields": [
        {
          "label": "Merge strategy",
          "example": "Normalize domain and confirm legal identity before merging.",
          "type": "textarea",
          "options": [],
          "help": "How duplicate company records will be identified and consolidated. Describe identity checks and how names, domains and source provenance will be retained."
        },
        {
          "label": "Excluded records & reasons",
          "example": "Remove inactive or non-EU entries; preserve provenance.",
          "type": "textarea",
          "options": [],
          "help": "Companies removed during cleanup and why, such as inactivity, wrong geography or failed criteria. Preserve the reasoning rather than silently deleting context."
        }
      ],
      "columns": [
        "Canonical company",
        "Official domain",
        "Aliases merged",
        "Decision reason"
      ],
      "examples": [
        [
          "Northstar Freight",
          "northstar.example",
          "Northstar Freight Ltd",
          "Same fictional legal identity"
        ],
        [
          "Harbor Logistics",
          "harbor.example",
          "None",
          "Unique domain"
        ]
      ],
      "action": "Publish unique company list",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The account this record belongs to. A canonical company is the agreed identity retained after resolving duplicates.",
        "The company's web address or verified domain used to identify it. Similar names do not prove two records are the same company.",
        "Alternate names or profiles combined into a canonical identity. Preserve them so the merge can be reviewed later.",
        "The evidence or reasoning supporting this record's decision. Explain why, not just which option was chosen."
      ],
      "outputHelp": "The output from “Clean up & dedupe”, prepared by Data/ops person. It captures a clean, unique company list. Compare identities side by side. Merge selected records into a canonical company while retaining aliases and reasons. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Company merge workbench. Each record captures Canonical company, Official domain, Aliases merged, Decision reason. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S02-P03",
        "actions": [
          "Keep the raw sheet read-only and create a cleanup copy. Normalize URL scheme, trailing slash and common name suffixes into separate helper columns.",
          "Group likely duplicates by domain and legal ID. Compare official pages/registry records before merging; parent companies, branches and subsidiaries may differ.",
          "Choose a canonical account, attach aliases and all original source row IDs, and record the merge reason.",
          "Mark closed or off-target records excluded with reasons. Export canonical records plus a reversible merge/exclusion ledger."
        ],
        "completion": "No fuzzy-name-only merge; legal entities and websites have been inspected. Uncertain pairs stay separate for review.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 1,
            "step": 7,
            "title": "the Market Discovery decision + a target brief for Stage 2",
            "fields": [
              "Overall rationale",
              "Stage 2 target brief",
              "Assumptions & risks"
            ],
            "columns": [
              "Segment",
              "Tier A/B/C",
              "Selection rationale",
              "Company identification method"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 2,
            "step": 1,
            "title": "a list of searches to run",
            "fields": [
              "Target company count",
              "Must-have & exclusions",
              "Coverage strategy"
            ],
            "columns": [
              "Source",
              "Filters / query",
              "Expected coverage"
            ],
            "purpose": "Reference the original Source-by-source search plan so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-2",
            "kind": "local",
            "stage": 2,
            "step": 2,
            "title": "a raw, messy list of candidates (often with duplicates)",
            "fields": [
              "Search stopping rule",
              "Coverage notes"
            ],
            "columns": [
              "Company",
              "Website",
              "Source",
              "Segment"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Approved search sources or directory access; company-identification criteria and desired counts; current official company pages.",
        "tools": [
          "sheets",
          "registry",
          "website",
          "crm"
        ],
        "future": "Add canonical account IDs, duplicate suggestions, survivor selection and reversible merges retaining sources. Current conflict-preserving text merge is only a demonstration."
      },
      "input": "a raw, messy list of candidates (often with duplicates)"
    },
    {
      "number": 4,
      "title": "Fill in the facts",
      "owner": "Data person + Researcher",
      "output": "an enriched company list",
      "activities": [
        "For each company adds: size (employees/revenue), industry, HQ/location, website, maybe tech used, funding, notable news.",
        "Checks the must-have traits are actually true (\"do they really use SAP?\").",
        "Flags companies where key info can't be found."
      ],
      "sourceLine": 55,
      "editor": {
        "kind": "evidence",
        "title": "Company fact cards",
        "instructions": "Fill one profile per company with size, location and must-have evidence; use Unknown when facts are unavailable.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Company enrichment grid",
      "fields": [
        {
          "label": "Verification policy",
          "example": "Record unknown must-have traits rather than inventing them.",
          "type": "textarea",
          "options": [],
          "help": "What evidence is needed to trust an enriched company fact. Explain how unknown or conflicting facts will be marked."
        },
        {
          "label": "Freshness window",
          "example": "Recheck company data older than 90 days.",
          "type": "textarea",
          "options": [],
          "help": "How old information may be before it needs rechecking. State the acceptable age and any facts that require more frequent verification."
        }
      ],
      "columns": [
        "Company",
        "Employees",
        "HQ",
        "Industry",
        "Must-have evidence",
        "Source / date"
      ],
      "examples": [
        [
          "Northstar Freight",
          "180",
          "Rotterdam",
          "Logistics",
          "Demo finance workflow notes",
          "Fictional profile / 2026-12-01"
        ]
      ],
      "action": "Publish enriched company list",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The account this record belongs to. A canonical company is the agreed identity retained after resolving duplicates.",
        "The known or estimated employee count, with the source and uncertainty retained in the record.",
        "The company's headquarters location, used to check geography and identify the correct account.",
        "The sector the company or segment operates in, stated consistently enough to support filtering.",
        "Evidence that the company meets a mandatory targeting requirement. Unknown or unverified information is not a pass.",
        "The evidence source together with its relevant publication or access date, allowing a reviewer to check freshness."
      ],
      "outputHelp": "The output from “Fill in the facts”, prepared by Data person + Researcher. It captures an enriched company list. Fill one profile per company with size, location and must-have evidence; use Unknown when facts are unavailable. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Company fact cards. Each record captures Company, Employees, HQ, Industry, Must-have evidence, Source / date. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S02-P04",
        "actions": [
          "Open the canonical account domain and registry/filings. Capture geography, employee/revenue estimate, products and recent events in defined columns.",
          "For a must-have such as SAP usage, seek explicit documentation or a relevant current job ad; website technology detection is not proof of internal ERP usage.",
          "Record source/date/confidence per fact, using a range when sources disagree; mark unverified must-haves as unknown.",
          "Separate legal-entity facts from group-wide figures and flag stale data for rechecking before ranking."
        ],
        "completion": "A populated cell is not a verified fact. Unverifiable must-haves must be excluded or held, not interpreted as meeting eligibility.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 1,
            "step": 7,
            "title": "the Market Discovery decision + a target brief for Stage 2",
            "fields": [
              "Overall rationale",
              "Stage 2 target brief",
              "Assumptions & risks"
            ],
            "columns": [
              "Segment",
              "Tier A/B/C",
              "Selection rationale",
              "Company identification method"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 2,
            "step": 1,
            "title": "a list of searches to run",
            "fields": [
              "Target company count",
              "Must-have & exclusions",
              "Coverage strategy"
            ],
            "columns": [
              "Source",
              "Filters / query",
              "Expected coverage"
            ],
            "purpose": "Reference the original Source-by-source search plan so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-3",
            "kind": "local",
            "stage": 2,
            "step": 3,
            "title": "a clean, unique company list",
            "fields": [
              "Merge strategy",
              "Excluded records & reasons"
            ],
            "columns": [
              "Canonical company",
              "Official domain",
              "Aliases merged",
              "Decision reason"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Approved search sources or directory access; company-identification criteria and desired counts; current official company pages.",
        "tools": [
          "website",
          "registry",
          "filings",
          "linkedin",
          "builtwith",
          "sheets"
        ],
        "future": "Add field-level evidence, freshness dates and required-trait verification. Keep external profile values separate from human-confirmed account facts."
      },
      "input": "a clean, unique company list"
    },
    {
      "number": 5,
      "title": "Filter & prioritize",
      "owner": "Sales lead",
      "output": "a ranked, filtered list",
      "activities": [
        "Applies the hard filters (drop anything missing a must-have or hitting an exclusion).",
        "Ranks the survivors by fit: how well they match the criteria, strength of buying signals, how reachable they look, data confidence, and which segment they came from.",
        "Judgment call: the trade-off between a bigger list (more shots) and a tighter list (higher quality)."
      ],
      "sourceLine": 61,
      "editor": {
        "kind": "scorecard",
        "title": "Company fit scorecards",
        "instructions": "Review filters and buying signals while rating fit. Comparison scores do not substitute for hard eligibility checks.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Account prioritization",
      "fields": [
        {
          "label": "Hard-filter logic",
          "example": "Require geography and size; mark missing traits for checking.",
          "type": "textarea",
          "options": [],
          "help": "The mandatory eligibility tests that decide whether a company stays in the list. Missing must-have evidence should not be treated as a pass."
        },
        {
          "label": "Breadth vs. quality",
          "example": "Choose fewer well-supported accounts over inflated coverage.",
          "type": "textarea",
          "options": [],
          "help": "The chosen balance between many possible accounts and fewer well-supported matches. Explain the impact on the final target list."
        }
      ],
      "columns": [
        "Company",
        "Filter result",
        "Fit / 5",
        "Buying signal",
        "Confidence"
      ],
      "examples": [
        [
          "Northstar Freight",
          "Pass in simulation",
          "4",
          "Finance hiring — fictional",
          "Medium"
        ]
      ],
      "action": "Rank eligible companies",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The account this record belongs to. A canonical company is the agreed identity retained after resolving duplicates.",
        "Whether a record passes the hard eligibility rules, fails them or still needs verification.",
        "A 1–5 rating of how well the item meets the relevant offering, solution or non-functional needs. Higher is better; justify the rating.",
        "An observable event suggesting potential need or timing, such as hiring or system change. It is not proof of budget or intent.",
        "How certain the team is about this claim, estimate or identity match and the basis for that confidence."
      ],
      "outputHelp": "The output from “Filter & prioritize”, prepared by Sales lead. It captures a ranked, filtered list. Review filters and buying signals while rating fit. Comparison scores do not substitute for hard eligibility checks. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Company fit scorecards. Each record captures Company, Filter result, Fit / 5, Buying signal, Confidence. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S02-P05",
        "actions": [
          "Apply hard filters first in a copy of the enriched list, preserving rejection reasons and source account IDs.",
          "Score survivors using the agreed fit, buying signal, reachability and confidence rubric; do not let a high score override a hard exclusion.",
          "Sort within each segment, review concentration in a single source/country and select enough credible accounts for the target count.",
          "Save the ranked list with filter results and scoring rationale, not just a top-N view."
        ],
        "completion": "Unknown mandatory attributes cannot pass; list size is reduced rather than padded with ineligible accounts. Reviewer can reproduce filtering.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 1,
            "step": 7,
            "title": "the Market Discovery decision + a target brief for Stage 2",
            "fields": [
              "Overall rationale",
              "Stage 2 target brief",
              "Assumptions & risks"
            ],
            "columns": [
              "Segment",
              "Tier A/B/C",
              "Selection rationale",
              "Company identification method"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 2,
            "step": 1,
            "title": "a list of searches to run",
            "fields": [
              "Target company count",
              "Must-have & exclusions",
              "Coverage strategy"
            ],
            "columns": [
              "Source",
              "Filters / query",
              "Expected coverage"
            ],
            "purpose": "Reference the original Source-by-source search plan so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-4",
            "kind": "local",
            "stage": 2,
            "step": 4,
            "title": "an enriched company list",
            "fields": [
              "Verification policy",
              "Freshness window"
            ],
            "columns": [
              "Company",
              "Employees",
              "HQ",
              "Industry",
              "Must-have evidence",
              "Source / date"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Approved search sources or directory access; company-identification criteria and desired counts; current official company pages.",
        "tools": [
          "sheets",
          "crm"
        ],
        "future": "Add configurable hard filters, eligibility evidence and per-segment ranking/counts. Store excluded items and the reasons alongside retained records."
      },
      "input": "an enriched company list"
    },
    {
      "number": 6,
      "title": "Sanity-check the list",
      "owner": "Reviewer",
      "output": "a verified list",
      "activities": [
        "Spot-checks entries: \"Is this company real and still operating? Is it actually in our segment? Is this data stale?\"",
        "Pushes back on dead companies, wrong matches, and old data; sends specific ones for re-checking."
      ],
      "sourceLine": 67,
      "editor": {
        "kind": "review",
        "title": "Company spot-check desk",
        "instructions": "Check company reality, segment fit and freshness against incoming records; preserve corrections.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Company verification queue",
      "fields": [
        {
          "label": "Sampling approach",
          "example": "Review every Tier A candidate; spot-check lower tiers.",
          "type": "textarea",
          "options": [],
          "help": "Which records the reviewer will inspect and how they are selected. State whether high-priority records receive full review and how other records are sampled."
        },
        {
          "label": "Reviewer conclusion",
          "example": "Demo company is coherent; real verification still required.",
          "type": "textarea",
          "options": [],
          "help": "The reviewer's summary of what was checked, which issues remain and whether the current records can be used for the next activity."
        }
      ],
      "columns": [
        "Company",
        "Operating?",
        "Segment fit?",
        "Freshness",
        "Correction needed"
      ],
      "examples": [
        [
          "Northstar Freight",
          "Fictional active company",
          "Matches sample criteria",
          "2026-12-01",
          "None in demo"
        ]
      ],
      "action": "Record verified list",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The account this record belongs to. A canonical company is the agreed identity retained after resolving duplicates.",
        "Whether the company appears to be actively operating, based on a current check rather than an old listing.",
        "Whether the company or person actually matches the required segment or responsibility, based on evidence rather than a name or title alone.",
        "How current the record's information is, including whether a recent check is needed before acting on it.",
        "The concrete action needed to resolve an issue or move work forward. Make it specific enough to assign and verify."
      ],
      "outputHelp": "The output from “Sanity-check the list”, prepared by Reviewer. It captures a verified list. Check company reality, segment fit and freshness against incoming records; preserve corrections. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Company spot-check desk. Each record captures Company, Operating?, Segment fit?, Freshness, Correction needed. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S02-P06",
        "actions": [
          "Review every highest-priority account and a documented sample of lower tiers; state the sampling rule.",
          "Reopen official pages and check active operations, location, size and required traits against the captured sources.",
          "Create a correction finding for a stale fact, wrong entity or doubtful match and send that account back to the relevant search/enrichment step.",
          "Record reviewer, check date, checked sources and result; recalculate the list after corrections."
        ],
        "completion": "Verified means the documented checks passed at a stated time, not a universal guarantee. Unresolved identity or mandatory-trait issues block release.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 1,
            "step": 7,
            "title": "the Market Discovery decision + a target brief for Stage 2",
            "fields": [
              "Overall rationale",
              "Stage 2 target brief",
              "Assumptions & risks"
            ],
            "columns": [
              "Segment",
              "Tier A/B/C",
              "Selection rationale",
              "Company identification method"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 2,
            "step": 1,
            "title": "a list of searches to run",
            "fields": [
              "Target company count",
              "Must-have & exclusions",
              "Coverage strategy"
            ],
            "columns": [
              "Source",
              "Filters / query",
              "Expected coverage"
            ],
            "purpose": "Reference the original Source-by-source search plan so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-3",
            "kind": "local",
            "stage": 2,
            "step": 3,
            "title": "a clean, unique company list",
            "fields": [
              "Merge strategy",
              "Excluded records & reasons"
            ],
            "columns": [
              "Canonical company",
              "Official domain",
              "Aliases merged",
              "Decision reason"
            ],
            "purpose": "Reference the original Company merge workbench so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-4",
            "kind": "local",
            "stage": 2,
            "step": 4,
            "title": "an enriched company list",
            "fields": [
              "Verification policy",
              "Freshness window"
            ],
            "columns": [
              "Company",
              "Employees",
              "HQ",
              "Industry",
              "Must-have evidence",
              "Source / date"
            ],
            "purpose": "Reference the original Company fact cards so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-5",
            "kind": "local",
            "stage": 2,
            "step": 5,
            "title": "a ranked, filtered list",
            "fields": [
              "Hard-filter logic",
              "Breadth vs. quality"
            ],
            "columns": [
              "Company",
              "Filter result",
              "Fit / 5",
              "Buying signal",
              "Confidence"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Approved search sources or directory access; company-identification criteria and desired counts; current official company pages.",
        "tools": [
          "website",
          "registry",
          "sheets",
          "crm"
        ],
        "future": "Add a verification checklist per account with source evidence and explicit recheck dates; use audit history, not a single global verified flag."
      },
      "input": "a ranked, filtered list"
    },
    {
      "number": 7,
      "title": "Approve & package",
      "owner": "Sales lead",
      "output": "the approved target company list for Stage 3",
      "activities": [
        "Caps the list to the target counts, tags Tier A/B/C.",
        "Confirms it's ready to research deeply.",
        "Packages for the next stage (Company Research): the company list + known facts + why each was chosen."
      ],
      "sourceLine": 72,
      "editor": {
        "kind": "document",
        "title": "Approved target account pack",
        "instructions": "Write research instructions and include the chosen companies with tiers and reasons.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Target account handoff",
      "fields": [
        {
          "label": "Approval rationale",
          "example": "Prioritize Northstar for a full operational dossier.",
          "type": "textarea",
          "options": [],
          "help": "Why the target account list is ready to hand off. Include selection criteria, exceptions and any remaining limitations."
        },
        {
          "label": "Research instructions",
          "example": "Focus on finance systems, manual processes and scaling constraints.",
          "type": "textarea",
          "options": [],
          "help": "The specific company questions, operational areas and depth the next researcher should investigate."
        }
      ],
      "columns": [
        "Company",
        "Tier",
        "Known facts",
        "Why chosen"
      ],
      "examples": [
        [
          "Northstar Freight",
          "A",
          "180 staff; Rotterdam; fictional",
          "Clear fit for the demo offering"
        ]
      ],
      "action": "Approve company-research queue",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The account this record belongs to. A canonical company is the agreed identity retained after resolving duplicates.",
        "Priority classification: A means pursue now, B means watch or investigate later, and C means drop. Keep a reason for the classification.",
        "The verified account information available for handoff. Distinguish facts from inferences and missing data.",
        "The evidence or reasoning supporting this record's decision. Explain why, not just which option was chosen."
      ],
      "outputHelp": "The output from “Approve & package”, prepared by Sales lead. It captures the approved target company list for Stage 3. Write research instructions and include the chosen companies with tiers and reasons. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Approved target account pack. Each record captures Company, Tier, Known facts, Why chosen. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S02-P07",
        "actions": [
          "Confirm all chosen accounts passed review, then cap per-segment counts and assign Tier A/B/C with reasons.",
          "Package canonical account IDs, official domains, known facts, source references and research focus.",
          "Save an approved account-list version and import/link it into the CRM without creating a second account for the same canonical identity.",
          "Hand the Stage 3 researcher the list and depth/priority instructions, retaining watchlist and excluded-account records."
        ],
        "completion": "The approved count is reproducible and free of unresolved duplicates; Stage 3 receives identities, not only display names.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 1,
            "step": 7,
            "title": "the Market Discovery decision + a target brief for Stage 2",
            "fields": [
              "Overall rationale",
              "Stage 2 target brief",
              "Assumptions & risks"
            ],
            "columns": [
              "Segment",
              "Tier A/B/C",
              "Selection rationale",
              "Company identification method"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 2,
            "step": 1,
            "title": "a list of searches to run",
            "fields": [
              "Target company count",
              "Must-have & exclusions",
              "Coverage strategy"
            ],
            "columns": [
              "Source",
              "Filters / query",
              "Expected coverage"
            ],
            "purpose": "Reference the original Source-by-source search plan so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-5",
            "kind": "local",
            "stage": 2,
            "step": 5,
            "title": "a ranked, filtered list",
            "fields": [
              "Hard-filter logic",
              "Breadth vs. quality"
            ],
            "columns": [
              "Company",
              "Filter result",
              "Fit / 5",
              "Buying signal",
              "Confidence"
            ],
            "purpose": "Reference the original Company fit scorecards so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-6",
            "kind": "local",
            "stage": 2,
            "step": 6,
            "title": "a verified list",
            "fields": [
              "Sampling approach",
              "Reviewer conclusion"
            ],
            "columns": [
              "Company",
              "Operating?",
              "Segment fit?",
              "Freshness",
              "Correction needed"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Approved search sources or directory access; company-identification criteria and desired counts; current official company pages.",
        "tools": [
          "sheets",
          "docs",
          "crm"
        ],
        "future": "Add account-scoped Stage 3 workspaces created from selected canonical records. A production CRM adapter must reconcile external IDs and ownership."
      },
      "input": "a verified list"
    }
  ],
  "sections": {
    "1": "| Role | Who they are | What they own |\n|------|--------------|---------------|\n| **Sales/GTM lead** | Owns the target | Confirms the criteria, approves the final list |\n| **Lead researcher / SDR** | The hunter | Searches sources and pulls company names |\n| **Data/ops person** | The cleaner | Dedupes, merges, fills in missing details |\n| **Reviewer** | The gatekeeper | Checks the list is real, relevant, and worth the team's time |",
    "2": "**What starts the work:** the approved target segments from Market Discovery (Stage 1), or a manual ask (\"get me 200 mid-size EU logistics firms\").\n\n**What humans gather first:**\n- The segment definitions (industry, size, geography).\n- Must-have traits (\"must use SAP\") and nice-to-haves (\"recently funded\").\n- A target number (\"about 200 per segment\").\n- Any companies they already know are good fits (to find look-alikes).",
    "4": "```\nSales lead --(segments + criteria)--> Researcher --(search plan)-->\nResearcher --(raw candidates)--> Data person --(clean unique list)-->\nData person --(enriched list)--> Sales lead --(ranked filtered list)-->\nReviewer --(verified list)--> Sales lead --(approved company list)--> STAGE 3\n```\n\n- **Into this stage:** target segments + find-criteria (from Market Discovery).\n- **Out of this stage:** a ranked, deduplicated, enriched list of real companies, delivered to **Company Research**.",
    "5": "1. **Which sources will actually contain these companies.**\n2. **When a search has yielded enough** (coverage vs. effort).\n3. **\"Are these two records the same company?\"** (entity resolution).\n4. **Is a result genuinely in-segment or a false positive?**\n5. **Breadth vs. quality** of the final list.\n6. **Is this data fresh/true enough to act on?**",
    "6": "| Tools | Artifacts produced |\n|-------|--------------------|\n| LinkedIn, Crunchbase, Google, trade directories, maps | Search plan |\n| Spreadsheets / CRM import | Raw candidate list |\n| Dedupe/merge in spreadsheet or CRM | Clean unique company list |\n| Enrichment tools, company websites | Enriched company list |\n| Scoring spreadsheet / CRM scoring | Ranked filtered list |\n| Spot-check review | Approved target company list |",
    "7": "**\"Is it still in business?\"** - humans catch defunct companies a filter would miss.\n- **Duplicate hunt** - the same firm under two names inflates the list.\n- **Staleness check** - old headcount/funding data leads to bad targeting.\n- **Common failure modes:** duplicate bloat, wrong-country/wrong-size slip-throughs, trusting one source, keeping companies with unverifiable must-haves.",
    "8": "| Human activity | Could become agent |\n|----------------|--------------------|\n| Building the search plan | Query-build agent |\n| Hunting across sources | Harvester agents (one per source) |\n| Dedupe & merge | Entity-resolution agent |\n| Filling in facts | Enrichment agents |\n| Filtering & scoring | Scoring agent |\n| Sanity-checking | Critic agent |\n| Approving & packaging | Reporting agent + human approval |\n\n> The human process is literally \"search -> clean -> enrich -> rank -> check\" - a clean pipeline that maps one-to-one onto agents."
  },
  "branches": [
    {
      "fromStep": 6,
      "to": "S2",
      "condition": "Bad or stale candidates: recheck sources"
    }
  ]
};
