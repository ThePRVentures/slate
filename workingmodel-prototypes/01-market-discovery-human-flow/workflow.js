window.WORKFLOW = {
  "number": 1,
  "slug": "01-market-discovery-human-flow",
  "title": "Market Discovery",
  "goal": "A team of humans turns a vague business intent (\"we sell X\", \"we want more customers like Y\") into a shortlist of target market segments worth pursuing, with reasons.",
  "sourceFile": "01-market-discovery-human-flow.md",
  "source": "# Market Discovery - The Human Working Model\n\n> **Stage 1 of the Complete Customer Lifecycle**\n> **What it achieves:** A team of humans turns a vague business intent (\"we sell X\", \"we want more customers like Y\") into a **shortlist of target market segments worth pursuing**, with reasons.\n\nThis document describes **how real people do this work today**, decomposed so each distinct human role could later be handed to an independent agent. For each role we capture: what triggers them, what they look at, what they decide, what they produce, and who they hand it to.\n\n---\n\n## 1. The humans involved (roles)\n\n| Role | Who they are | What they own in this stage |\n|------|--------------|------------------------------|\n| **Commercial lead / founder** | Sets direction | Defines the offering, strategy, constraints; final pick of segments |\n| **Market analyst / researcher** | Does the digging | Researches industries, sizes markets, gathers evidence |\n| **Sales / GTM strategist** | Knows the buyers | Frames segments by how buyable they are |\n| **Data analyst** (optional) | Numbers person | Pulls company counts, spend data, trend data |\n| **Reviewer / skeptic** | Challenges findings | Sanity-checks the conclusions before commitment |\n\nIn a small company one person wears several hats; the *activities* still happen in the same order.\n\n---\n\n## 2. Trigger & inputs\n\n**What starts the work:**\n- A new product/service to sell, OR a growth target (\"we need 20 new customers\"), OR a strategy offsite decision.\n\n**What the humans gather before starting:**\n- A plain description of what the company sells and its value.\n- Any existing/ideal customers (\"we do well with mid-size logistics firms\").\n- Constraints they already know (geography, deal size, industries to avoid).\n- Strategic goals (grow fast vs. protect margin).\n\n---\n\n## 3. The human workflow, step by step\n\n### Step 1 - Kickoff & briefing (Commercial lead)\n- Lead writes/says the brief: \"Here's what we sell, here's who we think buys it, here's where we won't play.\"\n- Clarifies the goal with the team: are we after volume, high-value deals, or a strategic beachhead?\n- **Judgment call:** how broad to cast the net. Too broad wastes research; too narrow misses opportunity.\n- **Produces:** a one-page brief. **Hands to:** the analyst.\n\n### Step 2 - Brainstorm candidate markets (Analyst + Strategist, together)\n- They whiteboard every market the offering could serve, from several angles:\n  - By **industry** (healthcare, logistics, retail...).\n  - By **function** (finance teams, HR, operations...).\n  - By **problem/use-case** (\"anyone doing X manually\").\n  - By **look-alike** (\"companies that resemble our best customer\").\n- They deliberately over-generate first, then stop filtering mentally.\n- **Judgment call:** which angles are even relevant to the offering.\n- **Produces:** a long raw list (20-40 ideas). **Hands to:** themselves for the next step.\n\n### Step 3 - Cluster & tidy into real segments (Analyst)\n- Groups overlapping ideas, deletes duplicates, merges near-identical ones.\n- For each surviving segment writes a crisp definition: \"Mid-size (50-500 staff) EU logistics firms that still use spreadsheets for routing.\"\n- Notes *how you'd even find these companies* (a directory, an industry body, a search filter).\n- **Produces:** a clean list of ~8-15 defined segments. **Hands to:** the research effort.\n\n### Step 4 - Research each segment (Analyst + Data analyst, in parallel)\nThis is the heavy lifting. For each segment a human:\n- **Estimates size:** \"roughly how many such companies exist? how much do they spend on this?\" - using directories, reports, Google, industry stats.\n- **Checks demand:** are these firms actually hurting from this problem? Look for job ads, complaints, news, forum posts.\n- **Checks trends:** is this market growing, shrinking, being regulated, adopting new tech?\n- **Checks competition:** who already sells to them? how crowded is it?\n- **Writes down the source** of each claim (\"Statista 2024\", \"3 job ads on LinkedIn\") so it can be trusted later.\n- **Judgment call:** when is the evidence \"enough\" to move on vs. dig deeper.\n- **Produces:** a short evidence sheet per segment. **Hands to:** the scoring step.\n\n### Step 5 - Compare & score the segments (Strategist + Lead)\n- They lay all segments side by side and rate each on what matters:\n  - Market size / reach\n  - Strength/urgency of the problem\n  - How well our offering fits\n  - How easy it is to actually reach and sell to them\n  - Competition\n  - Fit with our strategy\n  - Risk\n- They talk through trade-offs (\"this one is big but crowded; this one is small but wide open\").\n- **Judgment call:** the weighting - which factors matter most *for us right now*.\n- **Produces:** a ranked table. **Hands to:** the reviewer.\n\n### Step 6 - Challenge the conclusions (Reviewer / skeptic)\n- Plays devil's advocate: \"Is that market-size number real or a guess? Can we actually reach these buyers? Are we just picking the segment we like?\"\n- Flags weakly-evidenced or over-optimistic entries; sends specific ones back for more research.\n- **Produces:** a critiqued, adjusted ranking. **Hands to:** the lead.\n\n### Step 7 - Decide & commit (Commercial lead)\n- Picks the segments to pursue now (Tier A), to watch (Tier B), to drop (Tier C).\n- Writes the rationale so the decision is defensible later.\n- Packages what the *next* stage (Company Discovery) needs: the segment definitions and how to find companies in them.\n- **Produces:** the Market Discovery decision + a target brief for Stage 2.\n\n---\n\n## 4. Handoffs (who passes what to whom)\n\n```\nLead --(brief)--> Analyst+Strategist --(raw ideas)--> Analyst --(clean segments)-->\nResearch team --(evidence sheets)--> Strategist+Lead --(ranked table)-->\nReviewer --(critiqued ranking)--> Lead --(final picks + target brief)--> STAGE 2\n```\n\n- **Into this stage:** business intent + offering + constraints (from leadership).\n- **Out of this stage:** a ranked list of target segments + how to find companies in them, delivered to **Company Discovery**.\n\n---\n\n## 5. The judgment calls (the hard-to-automate core)\n\nThese are the moments where a human \"thinks\", and therefore where an agent would need real reasoning:\n\n1. **How broad to search** (recall vs. focus).\n2. **Which framings are relevant** to the offering.\n3. **What counts as enough evidence** per segment.\n4. **How to weigh competing factors** (size vs. accessibility vs. competition).\n5. **Spotting their own bias** (picking the fun segment, not the right one).\n6. **When to commit vs. keep researching.**\n\n---\n\n## 6. Tools humans use & artifacts they produce\n\n| Tools | Artifacts produced |\n|-------|--------------------|\n| Whiteboard / docs, spreadsheets | The brief |\n| Google, industry reports, Statista/IBISWorld | Raw idea list |\n| LinkedIn, job boards, news, forums | Defined segment list |\n| Company directories (Crunchbase, registries) | Per-segment evidence sheets |\n| A scoring spreadsheet | Ranked segment table |\n| A review meeting | Final decision + Stage-2 target brief |\n\n---\n\n## 7. How humans catch mistakes (quality checks / failure modes)\n\n- **Peer review meeting** - the skeptic step exists precisely to catch wishful thinking.\n- **\"Show me the source\"** - unsupported numbers get challenged.\n- **Reachability test** - \"could we actually get a meeting here?\" kills pretty-but-unreachable markets.\n- **Common failure modes:** falling in love with one idea, trusting a single stat, ignoring competition, over-broad segments that can't be acted on.\n\n---\n\n## 8. Agent-conversion map\n\nEach human activity maps cleanly to a future independent agent:\n\n| Human activity | Could become agent |\n|----------------|--------------------|\n| Writing the brief | Intake agent |\n| Brainstorming markets | Hypothesis agent |\n| Clustering into segments | Segmentation agent |\n| Researching each segment | Research agents (one per segment) |\n| Scoring & comparing | Scoring agent |\n| Challenging conclusions | Critic agent |\n| Deciding & packaging | Reporting/decision agent + human approval |\n\n> The human flow is already a pipeline of specialized \"thinkers\" passing artifacts along - which is exactly why it decomposes into agents without changing the logic.\n\n",
  "steps": [
    {
      "number": 1,
      "title": "Kickoff & briefing",
      "owner": "Commercial lead",
      "output": "a one-page brief",
      "activities": [
        "Lead writes/says the brief: \"Here's what we sell, here's who we think buys it, here's where we won't play.\"",
        "Clarifies the goal with the team: are we after volume, high-value deals, or a strategic beachhead?",
        "Judgment call: how broad to cast the net. Too broad wastes research; too narrow misses opportunity."
      ],
      "sourceLine": 39,
      "editor": {
        "kind": "document",
        "title": "Market discovery brief",
        "instructions": "Write the offering, ideal customer and boundaries as a shareable one-page brief.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Strategy brief",
      "fields": [
        {
          "label": "Offering & value",
          "example": "Automate invoice reconciliation for logistics teams.",
          "type": "textarea",
          "options": [],
          "help": "The product or service you sell and the benefit it delivers. Describe what changes for the customer, not just the feature list."
        },
        {
          "label": "Ideal customer & known wins",
          "example": "EU logistics operators with 50–500 employees.",
          "type": "textarea",
          "options": [],
          "help": "The kinds of customers most likely to benefit. Capture their shared traits and any previous customer successes that support this profile."
        },
        {
          "label": "Geography & exclusions",
          "example": "EU; exclude public-sector procurement.",
          "type": "textarea",
          "options": [],
          "help": "Where the search is allowed to operate and which markets must be excluded. Record regions, industries and other boundaries explicitly."
        },
        {
          "label": "Strategic priority",
          "example": "High-value deals",
          "type": "select",
          "options": [
            "Volume",
            "High-value deals",
            "Strategic beachhead"
          ],
          "help": "The main business objective guiding market selection: customer volume, high-value deals or an initial foothold in a new market."
        },
        {
          "label": "Target deal value (EUR)",
          "example": 48000,
          "type": "number",
          "options": [],
          "help": "The desired revenue from one customer deal, in euros. It helps judge whether a segment can support your commercial goals."
        }
      ],
      "columns": [
        "Constraint",
        "Reason"
      ],
      "examples": [
        [
          "No production PII",
          "Demo safety"
        ],
        [
          "8-week time to value",
          "Small delivery team"
        ]
      ],
      "action": "Publish the brief",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "A limit the work must respect, such as data handling, geography, budget or delivery time.",
        "The evidence or reasoning supporting this record's decision. Explain why, not just which option was chosen."
      ],
      "outputHelp": "The output from “Kickoff & briefing”, prepared by Commercial lead. It captures a one-page brief. Write the offering, ideal customer and boundaries as a shareable one-page brief. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Market discovery brief. Each record captures Constraint, Reason. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S01-P01",
        "actions": [
          "Open a new brief in Docs. Copy the leadership objective, offering description and existing customer examples into separate sections; link the originating request.",
          "In a kickoff conversation ask what is sold, who benefits, what a typical purchase costs and which regions/industries are excluded. Record unresolved answers as unknown.",
          "Write one measurable search objective, select volume/high-value/beachhead priority, and list hard constraints separately from preferences.",
          "Read the brief back to the lead; resolve contradictions between deal size, market breadth and team capacity. Save the agreed version and record who approved the direction."
        ],
        "completion": "The analyst can explain the offering, target objective and exclusions without asking for hidden context. Return to the lead if the offering or constraints remain contradictory.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 0,
            "step": 0,
            "title": "Leadership brief / business intent",
            "fields": [
              "Offering",
              "Objective",
              "Constraints",
              "Ideal customers"
            ],
            "columns": [],
            "purpose": "Sets the commercial direction and boundaries for this workflow."
          }
        ],
        "supplies": "Leadership objective; offering/capability description; existing customer examples; geography, deal-size and industry exclusions.",
        "tools": [
          "docs",
          "sheets",
          "meeting"
        ],
        "future": "Add brief templates, explicit hard/soft constraints, participant comments and a versioned kickoff decision. Keep the lead responsible for selecting the search breadth."
      },
      "input": "What starts the work:\n- A new product/service to sell, OR a growth target (\"we need 20 new customers\"), OR a strategy offsite decision.\n\nWhat the humans gather before starting:\n- A plain description of what the company sells and its value.\n- Any existing/ideal customers (\"we do well with mid-size logistics firms\").\n- Constraints they already know (geography, deal size, industries to avoid).\n- Strategic goals (grow fast vs. protect margin)."
    },
    {
      "number": 2,
      "title": "Brainstorm candidate markets",
      "owner": "Analyst + Strategist, together",
      "output": "a long raw list (20-40 ideas)",
      "activities": [
        "They whiteboard every market the offering could serve, from several angles:",
        "By industry (healthcare, logistics, retail...).",
        "By function (finance teams, HR, operations...).",
        "By problem/use-case (\"anyone doing X manually\").",
        "By look-alike (\"companies that resemble our best customer\").",
        "They deliberately over-generate first, then stop filtering mentally.",
        "Judgment call: which angles are even relevant to the offering."
      ],
      "sourceLine": 45,
      "editor": {
        "kind": "board",
        "title": "Candidate market whiteboard",
        "instructions": "Add an idea card for each market; group by industry, function, use case or look-alike without filtering too early.",
        "groupColumn": 1,
        "lanes": [
          "Industry",
          "Function",
          "Problem/use case",
          "Look-alike"
        ],
        "merge": false
      },
      "workspace": "Market idea board",
      "fields": [
        {
          "label": "Framing angles",
          "example": "Industry, finance function, manual reconciliation, look-alike customers.",
          "type": "textarea",
          "options": [],
          "help": "The different lenses used to generate market ideas: industry, buyer function, problem/use case and similarity to successful customers. Capture which lenses the team will explore."
        },
        {
          "label": "Exploration boundary",
          "example": "Generate freely before filtering; keep adjacent industries.",
          "type": "textarea",
          "options": [],
          "help": "How broadly to brainstorm before filtering. Specify what is in or out of scope and how much room to allow for adjacent markets; it is not the final shortlist."
        }
      ],
      "columns": [
        "Candidate market",
        "Angle",
        "Why relevant"
      ],
      "examples": [
        [
          "EU logistics finance teams",
          "Industry",
          "High invoice volume"
        ],
        [
          "Multi-site distributors",
          "Problem/use case",
          "Manual matching"
        ],
        [
          "Freight forwarders",
          "Look-alike",
          "Fragmented systems"
        ]
      ],
      "action": "Capture candidate ideas",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "A possible group of customers worth exploring before the team narrows the market shortlist.",
        "The lens used to investigate or generate the idea, such as industry, function, use case or resemblance to a successful customer.",
        "How this item connects to the offering, customer problem or stakeholder's responsibilities. Record the link that makes investigation worthwhile."
      ],
      "outputHelp": "The output from “Brainstorm candidate markets”, prepared by Analyst + Strategist, together. It captures a long raw list (20-40 ideas). Add an idea card for each market; group by industry, function, use case or look-alike without filtering too early. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Candidate market whiteboard. Each record captures Candidate market, Angle, Why relevant. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S01-P02",
        "actions": [
          "Read the approved brief and draw four columns on Miro or a physical board: industry, function, problem/use-case and look-alike.",
          "Write one candidate market per card. Give each a temporary ID, framing angle, relevance statement and any observation that prompted it.",
          "Run a timed round per angle, deliberately aiming for roughly 20–40 ideas when useful; do not discard ideas merely because they are unfamiliar.",
          "Mark duplicates as related rather than deleting their origins. Transcribe the raw cards to a sheet with IDs and leave judgment about final segments to the next step."
        ],
        "completion": "Each idea has a relevance explanation; the board contains more than a single favored industry and has not silently become a shortlist. Counts are guidance, not a completion rule.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 0,
            "step": 0,
            "title": "Leadership brief / business intent",
            "fields": [
              "Offering",
              "Objective",
              "Constraints",
              "Ideal customers"
            ],
            "columns": [],
            "purpose": "Sets the commercial direction and boundaries for this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 1,
            "step": 1,
            "title": "a one-page brief",
            "fields": [
              "Offering & value",
              "Ideal customer & known wins",
              "Geography & exclusions",
              "Strategic priority",
              "Target deal value (EUR)"
            ],
            "columns": [
              "Constraint",
              "Reason"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Leadership objective; offering/capability description; existing customer examples; geography, deal-size and industry exclusions.",
        "tools": [
          "board",
          "docs",
          "sheets"
        ],
        "future": "Extend the idea board with multi-select clustering, idea IDs, contributor attribution and a preserved raw-idea snapshot. Optional external board links need versioned snapshots, not mandatory embedding."
      },
      "input": "a one-page brief"
    },
    {
      "number": 3,
      "title": "Cluster & tidy into real segments",
      "owner": "Analyst",
      "output": "a clean list of ~8-15 defined segments",
      "activities": [
        "Groups overlapping ideas, deletes duplicates, merges near-identical ones.",
        "For each surviving segment writes a crisp definition: \"Mid-size (50-500 staff) EU logistics firms that still use spreadsheets for routing.\"",
        "Notes how you'd even find these companies (a directory, an industry body, a search filter)."
      ],
      "sourceLine": 55,
      "editor": {
        "kind": "board",
        "title": "Segment clustering board",
        "instructions": "Bring in previous ideas, then group them into distinct, findable segments. Keep merged ideas in each segment card.",
        "groupColumn": 2,
        "lanes": [
          "Logistics",
          "Retail",
          "Healthcare"
        ],
        "merge": false
      },
      "workspace": "Segment definition studio",
      "fields": [
        {
          "label": "Grouping rules",
          "example": "Merge ideas with the same buyer, geography and workflow.",
          "type": "textarea",
          "options": [],
          "help": "The criteria for combining overlapping ideas into a segment. Explain when ideas share the same buyer, problem, size or geography and when they should remain separate."
        },
        {
          "label": "Distinct segment definition",
          "example": "EU logistics companies, 50–500 staff, with spreadsheet-based invoice reconciliation.",
          "type": "textarea",
          "options": [],
          "help": "A precise description of which companies belong in this segment. Include industry, geography, size, buyer and relevant problem so another person can apply it consistently."
        },
        {
          "label": "How to find companies",
          "example": "Trade-association directories and company careers pages.",
          "type": "textarea",
          "options": [],
          "help": "The directories, search filters or other practical methods used to locate companies matching the segment definition."
        }
      ],
      "columns": [
        "Segment",
        "Merged ideas",
        "Industry",
        "Size / geography",
        "Find method"
      ],
      "examples": [
        [
          "EU mid-market logistics",
          "Finance teams; freight forwarders",
          "Logistics",
          "50–500 / EU",
          "Association directory"
        ]
      ],
      "action": "Publish defined segments",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "A defined group of companies sharing meaningful traits such as industry, size, geography and problem.",
        "The original ideas combined into this segment. Retain their names or references so the grouping is traceable.",
        "The sector the company or segment operates in, stated consistently enough to support filtering.",
        "The company-size range and region defining membership in this segment.",
        "The source or search approach used to find companies meeting this segment's criteria."
      ],
      "outputHelp": "The output from “Cluster & tidy into real segments”, prepared by Analyst. It captures a clean list of ~8-15 defined segments. Bring in previous ideas, then group them into distinct, findable segments. Keep merged ideas in each segment card. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Segment clustering board. Each record captures Segment, Merged ideas, Industry, Size / geography, Find method. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S01-P03",
        "actions": [
          "Copy raw ideas into a working tab; keep an untouched raw tab. Sort by buyer, problem, geography and size rather than name alone.",
          "Select overlapping rows, assign a segment ID and record which idea IDs were merged. Reject only with a recorded reason.",
          "Write an inclusion definition and a near-miss exclusion for each segment so a researcher can distinguish companies that belong from those that do not.",
          "Add a feasible find method: named directory, industry code, query or association. Review whether the resulting roughly 8–15 segments are distinct and operationally searchable."
        ],
        "completion": "Every surviving segment has a definition, merged-idea lineage and a practical find method. Split broad groups or return to ideation when membership cannot be determined.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 0,
            "step": 0,
            "title": "Leadership brief / business intent",
            "fields": [
              "Offering",
              "Objective",
              "Constraints",
              "Ideal customers"
            ],
            "columns": [],
            "purpose": "Sets the commercial direction and boundaries for this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 1,
            "step": 1,
            "title": "a one-page brief",
            "fields": [
              "Offering & value",
              "Ideal customer & known wins",
              "Geography & exclusions",
              "Strategic priority",
              "Target deal value (EUR)"
            ],
            "columns": [
              "Constraint",
              "Reason"
            ],
            "purpose": "Reference the original Market discovery brief so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-2",
            "kind": "local",
            "stage": 1,
            "step": 2,
            "title": "a long raw list (20-40 ideas)",
            "fields": [
              "Framing angles",
              "Exploration boundary"
            ],
            "columns": [
              "Candidate market",
              "Angle",
              "Why relevant"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Leadership objective; offering/capability description; existing customer examples; geography, deal-size and industry exclusions.",
        "tools": [
          "sheets",
          "board",
          "docs"
        ],
        "future": "Add segment entities linked to original idea IDs, reversible merges, duplicate review and explicit inclusion/exclusion criteria. The existing category selector alone is not a full clustering workflow."
      },
      "input": "a long raw list (20-40 ideas)"
    },
    {
      "number": 4,
      "title": "Research each segment",
      "owner": "Analyst + Data analyst, in parallel",
      "output": "a short evidence sheet per segment",
      "activities": [
        "This is the heavy lifting. For each segment a human:",
        "Estimates size: \"roughly how many such companies exist? how much do they spend on this?\" - using directories, reports, Google, industry stats.",
        "Checks demand: are these firms actually hurting from this problem? Look for job ads, complaints, news, forum posts.",
        "Checks trends: is this market growing, shrinking, being regulated, adopting new tech?",
        "Checks competition: who already sells to them? how crowded is it?",
        "Writes down the source of each claim (\"Statista 2024\", \"3 job ads on LinkedIn\") so it can be trusted later.",
        "Judgment call: when is the evidence \"enough\" to move on vs. dig deeper."
      ],
      "sourceLine": 61,
      "editor": {
        "kind": "evidence",
        "title": "Per-segment evidence library",
        "instructions": "Capture a claim, source, date and reliability for each segment. Separate estimates from facts.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Research evidence desk",
      "fields": [
        {
          "label": "Estimated company count",
          "example": 1200,
          "type": "number",
          "options": [],
          "help": "The approximate number of companies in the defined segment. Record a defensible estimate, not the number of leads you hope to contact."
        },
        {
          "label": "Sizing assumptions",
          "example": "Illustrative count only; not verified market research.",
          "type": "textarea",
          "options": [],
          "help": "The scope, sources and estimation method behind market-size numbers. Include uncertainty, exclusions and any extrapolation."
        },
        {
          "label": "Demand, trends & competition",
          "example": "Demo hypothesis: fragmented ERP tools create demand; incumbent automation exists.",
          "type": "textarea",
          "options": [],
          "help": "Evidence that the problem matters, how the market is changing and which alternatives already serve it. Distinguish observed signals from guesses."
        }
      ],
      "columns": [
        "Segment",
        "Claim",
        "Source / URL",
        "Date",
        "Fact or estimate",
        "Reliability"
      ],
      "examples": [
        [
          "EU mid-market logistics",
          "Manual invoice work is common",
          "Fictional demo job-ad notes",
          "2026-12-01",
          "Estimate",
          "Low — example only"
        ]
      ],
      "action": "Publish evidence sheets",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "A defined group of companies sharing meaningful traits such as industry, size, geography and problem.",
        "A specific assertion or observation being recorded. Make it narrow enough to support or challenge with evidence.",
        "The traceable location of the evidence: a URL, document, transcript or identifiable record. A source reference alone does not make a claim verified.",
        "The date associated with the source or observation. Use it to judge whether the information is still applicable.",
        "Whether the statement is verified information or an approximation based on assumptions. Keep estimated numbers explicitly labeled.",
        "How trustworthy the source or claim is and why. Consider directness, authority, corroboration and recency."
      ],
      "outputHelp": "The output from “Research each segment”, prepared by Analyst + Data analyst, in parallel. It captures a short evidence sheet per segment. Capture a claim, source, date and reliability for each segment. Separate estimates from facts. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Per-segment evidence library. Each record captures Segment, Claim, Source / URL, Date, Fact or estimate, Reliability. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S01-P04",
        "actions": [
          "Create a separate evidence tab for each approved segment, with sections for size, demand, trend and competition. Assign a researcher and a time budget.",
          "Run concrete searches such as EU logistics company count 50 500 employees and invoice reconciliation logistics job. Open original pages rather than copying snippets.",
          "In official datasets select the geography, year, industry code and size bucket; record units and explain any proxy used when the published population differs from the segment.",
          "Read several independent demand signals from careers pages, news or public discussions. Record quote, URL, publication/access dates, affected workflow and whether the signal supports or contradicts the pain.",
          "List competitors and substitutes, including doing the work manually; read official product/pricing pages and document relevant limits rather than assuming an empty market.",
          "Save the evidence sheet with a confidence assessment and unanswered questions. Link source artifacts only where license and sharing rules permit."
        ],
        "completion": "No size or demand claim lacks a traceable source or an estimate label; weak or single-source conclusions return for research. Conflicting observations remain visible.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 0,
            "step": 0,
            "title": "Leadership brief / business intent",
            "fields": [
              "Offering",
              "Objective",
              "Constraints",
              "Ideal customers"
            ],
            "columns": [],
            "purpose": "Sets the commercial direction and boundaries for this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 1,
            "step": 1,
            "title": "a one-page brief",
            "fields": [
              "Offering & value",
              "Ideal customer & known wins",
              "Geography & exclusions",
              "Strategic priority",
              "Target deal value (EUR)"
            ],
            "columns": [
              "Constraint",
              "Reason"
            ],
            "purpose": "Reference the original Market discovery brief so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-3",
            "kind": "local",
            "stage": 1,
            "step": 3,
            "title": "a clean list of ~8-15 defined segments",
            "fields": [
              "Grouping rules",
              "Distinct segment definition",
              "How to find companies"
            ],
            "columns": [
              "Segment",
              "Merged ideas",
              "Industry",
              "Size / geography",
              "Find method"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Leadership objective; offering/capability description; existing customer examples; geography, deal-size and industry exclusions.",
        "tools": [
          "search",
          "stats",
          "reports",
          "directory",
          "linkedin",
          "website",
          "sheets"
        ],
        "future": "Add per-segment research sections, source metadata, reliable attachments, query history and evidence-to-claim links. Launch sites externally and capture results manually before considering search/data APIs."
      },
      "input": "a clean list of ~8-15 defined segments"
    },
    {
      "number": 5,
      "title": "Compare & score the segments",
      "owner": "Strategist + Lead",
      "output": "a ranked table",
      "activities": [
        "They lay all segments side by side and rate each on what matters:",
        "Market size / reach",
        "Strength/urgency of the problem",
        "How well our offering fits",
        "How easy it is to actually reach and sell to them",
        "Competition",
        "Fit with our strategy",
        "Risk",
        "They talk through trade-offs (\"this one is big but crowded; this one is small but wide open\").",
        "Judgment call: the weighting - which factors matter most for us right now."
      ],
      "sourceLine": 71,
      "editor": {
        "kind": "scorecard",
        "title": "Weighted segment comparison",
        "instructions": "Rate each criterion, explain the score and adjust weights; each segment must total 100.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Weighted market comparison",
      "fields": [
        {
          "label": "Trade-off rationale",
          "example": "Prefer reachable buyers and offering fit over raw market size.",
          "type": "textarea",
          "options": [],
          "help": "Why the team prefers one alternative over another when criteria conflict. Explain the factors that matter most rather than repeating the overall score."
        }
      ],
      "columns": [
        "Segment",
        "Criterion",
        "Score (1–5)",
        "Weight",
        "Reason"
      ],
      "examples": [
        [
          "EU mid-market logistics",
          "Market size / reach",
          "3",
          "10",
          "Manageable niche"
        ],
        [
          "EU mid-market logistics",
          "Problem urgency",
          "4",
          "20",
          "Recurring manual work"
        ],
        [
          "EU mid-market logistics",
          "Offering fit",
          "5",
          "25",
          "Core capability"
        ],
        [
          "EU mid-market logistics",
          "Accessibility",
          "4",
          "15",
          "Known associations"
        ],
        [
          "EU mid-market logistics",
          "Low competition",
          "2",
          "10",
          "Established alternatives"
        ],
        [
          "EU mid-market logistics",
          "Strategic fit",
          "5",
          "10",
          "Matches EU focus"
        ],
        [
          "EU mid-market logistics",
          "Low risk",
          "4",
          "10",
          "Bounded pilot"
        ]
      ],
      "action": "Publish ranked comparison",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "A defined group of companies sharing meaningful traits such as industry, size, geography and problem.",
        "The factor being evaluated, such as market size, fit or accessibility. Its score needs an explanation and a clear direction.",
        "A rating from 1 to 5 against the named criterion, where higher is better. Include the reasoning rather than presenting the number as an objective fact.",
        "The importance assigned to this scoring criterion. In the market comparison, weights for each segment must total 100.",
        "The evidence or reasoning supporting this record's decision. Explain why, not just which option was chosen."
      ],
      "outputHelp": "The output from “Compare & score the segments”, prepared by Strategist + Lead. It captures a ranked table. Rate each criterion, explain the score and adjust weights; each segment must total 100. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Weighted segment comparison. Each record captures Segment, Criterion, Score (1–5), Weight, Reason. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S01-P05",
        "actions": [
          "Create one scoring row per segment and criterion, linked to the segment evidence sheet. Agree a 1–5 rubric before assigning scores.",
          "Set weights totaling 100 for each segment using the same comparison scheme; score low competition and low risk positively so all criteria point in the same direction.",
          "Enter each score with a source-backed explanation. Leave missing evidence flagged rather than giving an attractive default score.",
          "Calculate SUMPRODUCT(score_range, weight_range)/SUM(weight_range), rank results and test whether a plausible weight change reverses the order.",
          "Discuss ties and trade-offs with the lead, preserve the workbook/version and pass both detailed scores and ranking to the reviewer."
        ],
        "completion": "Weights, direction and formulas are visible and consistent; scores are not invented by the spreadsheet. Return unsupported criteria to research before treating the ranking as defensible.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 0,
            "step": 0,
            "title": "Leadership brief / business intent",
            "fields": [
              "Offering",
              "Objective",
              "Constraints",
              "Ideal customers"
            ],
            "columns": [],
            "purpose": "Sets the commercial direction and boundaries for this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 1,
            "step": 1,
            "title": "a one-page brief",
            "fields": [
              "Offering & value",
              "Ideal customer & known wins",
              "Geography & exclusions",
              "Strategic priority",
              "Target deal value (EUR)"
            ],
            "columns": [
              "Constraint",
              "Reason"
            ],
            "purpose": "Reference the original Market discovery brief so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-3",
            "kind": "local",
            "stage": 1,
            "step": 3,
            "title": "a clean list of ~8-15 defined segments",
            "fields": [
              "Grouping rules",
              "Distinct segment definition",
              "How to find companies"
            ],
            "columns": [
              "Segment",
              "Merged ideas",
              "Industry",
              "Size / geography",
              "Find method"
            ],
            "purpose": "Reference the original Segment clustering board so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-4",
            "kind": "local",
            "stage": 1,
            "step": 4,
            "title": "a short evidence sheet per segment",
            "fields": [
              "Estimated company count",
              "Sizing assumptions",
              "Demand, trends & competition"
            ],
            "columns": [
              "Segment",
              "Claim",
              "Source / URL",
              "Date",
              "Fact or estimate",
              "Reliability"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Leadership objective; offering/capability description; existing customer examples; geography, deal-size and industry exclusions.",
        "tools": [
          "sheets",
          "docs",
          "meeting"
        ],
        "future": "Add editable rubrics, side-by-side segment comparison, evidence references per score and sensitivity scenarios. Preserve score revisions; never auto-fill scores from missing research."
      },
      "input": "a short evidence sheet per segment"
    },
    {
      "number": 6,
      "title": "Challenge the conclusions",
      "owner": "Reviewer / skeptic",
      "output": "a critiqued, adjusted ranking",
      "activities": [
        "Plays devil's advocate: \"Is that market-size number real or a guess? Can we actually reach these buyers? Are we just picking the segment we like?\"",
        "Flags weakly-evidenced or over-optimistic entries; sends specific ones back for more research."
      ],
      "sourceLine": 84,
      "editor": {
        "kind": "review",
        "title": "Market review findings",
        "instructions": "Inspect the ranking beside each finding. Record severity, requested action and resolution before passing it on.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Skeptic review queue",
      "fields": [
        {
          "label": "Review conclusion",
          "example": "Illustrative assumptions need real sources before a real investment.",
          "type": "textarea",
          "options": [],
          "help": "The reviewer's overall assessment of whether the research and ranking are credible enough to act on. Include limitations and necessary corrections."
        },
        {
          "label": "Research requests",
          "example": "Verify company count and test buyer reachability.",
          "type": "textarea",
          "options": [],
          "help": "Specific claims or questions needing further research. State what must be checked and what evidence would resolve the issue."
        }
      ],
      "columns": [
        "Segment / claim",
        "Issue",
        "Severity",
        "Requested action",
        "Resolution"
      ],
      "examples": [
        [
          "Market-size claim",
          "Demo estimate only",
          "High",
          "Obtain two independent sources",
          "Accepted only for simulation"
        ]
      ],
      "action": "Record reviewed ranking",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "A specific assertion or observation being recorded. Make it narrow enough to support or challenge with evidence.",
        "An unresolved weakness or missing fact. State precisely what prevents confidence or advancement.",
        "How serious the issue is if left unresolved, usually low, medium or high. Consider its effect on the decision or delivery.",
        "The concrete action needed to resolve an issue or move work forward. Make it specific enough to assign and verify.",
        "How a finding was addressed, including what changed, the evidence used or why the concern remains open."
      ],
      "outputHelp": "The output from “Challenge the conclusions”, prepared by Reviewer / skeptic. It captures a critiqued, adjusted ranking. Inspect the ranking beside each finding. Record severity, requested action and resolution before passing it on. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Market review findings. Each record captures Segment / claim, Issue, Severity, Requested action, Resolution. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S01-P06",
        "actions": [
          "Open the score workbook and cited evidence side by side. Select the largest claims and highest-priority segments first.",
          "Check whether market-size assumptions match the segment, whether buyers are reachable and whether competition has been overlooked.",
          "Add a finding with affected segment/criterion, concern, severity, requested evidence, owner and resolution state; quote the specific claim being challenged.",
          "Discuss findings with analyst and lead. Send named segments to Step 4 for evidence or Step 5 for rescoring; record the old and revised ranking rather than overwriting it."
        ],
        "completion": "High-severity unresolved findings block commitment. A review checkbox is not evidence that a concern was resolved.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 0,
            "step": 0,
            "title": "Leadership brief / business intent",
            "fields": [
              "Offering",
              "Objective",
              "Constraints",
              "Ideal customers"
            ],
            "columns": [],
            "purpose": "Sets the commercial direction and boundaries for this workflow."
          },
          {
            "id": "step-3",
            "kind": "local",
            "stage": 1,
            "step": 3,
            "title": "a clean list of ~8-15 defined segments",
            "fields": [
              "Grouping rules",
              "Distinct segment definition",
              "How to find companies"
            ],
            "columns": [
              "Segment",
              "Merged ideas",
              "Industry",
              "Size / geography",
              "Find method"
            ],
            "purpose": "Reference the original Segment clustering board so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-4",
            "kind": "local",
            "stage": 1,
            "step": 4,
            "title": "a short evidence sheet per segment",
            "fields": [
              "Estimated company count",
              "Sizing assumptions",
              "Demand, trends & competition"
            ],
            "columns": [
              "Segment",
              "Claim",
              "Source / URL",
              "Date",
              "Fact or estimate",
              "Reliability"
            ],
            "purpose": "Reference the original Per-segment evidence library so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-5",
            "kind": "local",
            "stage": 1,
            "step": 5,
            "title": "a ranked table",
            "fields": [
              "Trade-off rationale"
            ],
            "columns": [
              "Segment",
              "Criterion",
              "Score (1–5)",
              "Weight",
              "Reason"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Leadership objective; offering/capability description; existing customer examples; geography, deal-size and industry exclusions.",
        "tools": [
          "docs",
          "sheets",
          "meeting"
        ],
        "future": "Add findings linked to segment/evidence/score IDs, assigned actions, resolution evidence and reranking history. Manual external review meetings return minutes and decisions."
      },
      "input": "a ranked table"
    },
    {
      "number": 7,
      "title": "Decide & commit",
      "owner": "Commercial lead",
      "output": "the Market Discovery decision + a target brief for Stage 2",
      "activities": [
        "Picks the segments to pursue now (Tier A), to watch (Tier B), to drop (Tier C).",
        "Writes the rationale so the decision is defensible later.",
        "Packages what the next stage (Company Discovery) needs: the segment definitions and how to find companies in them."
      ],
      "sourceLine": 89,
      "editor": {
        "kind": "board",
        "title": "Tier decision board & target brief",
        "instructions": "Move segments into Tier A, B or C. Preserve a reason and a company-identification method for every decision.",
        "groupColumn": 1,
        "lanes": [
          "A",
          "B",
          "C"
        ],
        "merge": false
      },
      "workspace": "Segment investment decision",
      "fields": [
        {
          "label": "Overall rationale",
          "example": "Pursue a focused logistics pilot; keep adjacent segments on watch.",
          "type": "textarea",
          "options": [],
          "help": "The reasons behind the final segment choices. Explain what is pursued, watched or dropped and the most important trade-offs."
        },
        {
          "label": "Stage 2 target brief",
          "example": "Find EU logistics firms with 50–500 staff and manual finance workflows.",
          "type": "textarea",
          "options": [],
          "help": "The instructions passed to Company Discovery: selected segment definitions, must-have traits and how to identify suitable companies."
        },
        {
          "label": "Assumptions & risks",
          "example": "All sample evidence remains fictional; verify before actual outreach.",
          "type": "textarea",
          "options": [],
          "help": "Unproven beliefs and events that could change the decision. Describe their likely consequences and how they should be checked or managed."
        }
      ],
      "columns": [
        "Segment",
        "Tier A/B/C",
        "Selection rationale",
        "Company identification method"
      ],
      "examples": [
        [
          "EU mid-market logistics",
          "A",
          "Strong offering fit",
          "Trade association + careers pages"
        ],
        [
          "Multi-site distributors",
          "B",
          "Needs more research",
          "Industry registry"
        ]
      ],
      "action": "Commit target-market brief",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "A defined group of companies sharing meaningful traits such as industry, size, geography and problem.",
        "Priority classification: A means pursue now, B means watch or investigate later, and C means drop. Keep a reason for the classification.",
        "The evidence or reasoning supporting this record's decision. Explain why, not just which option was chosen.",
        "The source or search approach used to find companies meeting this segment's criteria."
      ],
      "outputHelp": "The output from “Decide & commit”, prepared by Commercial lead. It captures the Market Discovery decision + a target brief for Stage 2. Move segments into Tier A, B or C. Preserve a reason and a company-identification method for every decision. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Tier decision board & target brief. Each record captures Segment, Tier A/B/C, Selection rationale, Company identification method. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S01-P07",
        "actions": [
          "Read the current reviewed ranking and unresolved-findings list; do not use a superseded workbook.",
          "Assign Tier A/B/C to each segment with a reason and note any conditions for revisiting the decision.",
          "Write a target brief containing approved definitions, geographic/size filters, exclusions, search methods and key assumptions.",
          "Save the decision version and send the Stage 2 owner its link plus the selected segment IDs. Confirm receipt and retain non-selected segments with their reasons."
        ],
        "completion": "Each chosen segment is findable, eligible and reviewed; unsupported Tier A decisions return to research/review. No real company discovery begins from a vague label alone.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 0,
            "step": 0,
            "title": "Leadership brief / business intent",
            "fields": [
              "Offering",
              "Objective",
              "Constraints",
              "Ideal customers"
            ],
            "columns": [],
            "purpose": "Sets the commercial direction and boundaries for this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 1,
            "step": 1,
            "title": "a one-page brief",
            "fields": [
              "Offering & value",
              "Ideal customer & known wins",
              "Geography & exclusions",
              "Strategic priority",
              "Target deal value (EUR)"
            ],
            "columns": [
              "Constraint",
              "Reason"
            ],
            "purpose": "Reference the original Market discovery brief so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-3",
            "kind": "local",
            "stage": 1,
            "step": 3,
            "title": "a clean list of ~8-15 defined segments",
            "fields": [
              "Grouping rules",
              "Distinct segment definition",
              "How to find companies"
            ],
            "columns": [
              "Segment",
              "Merged ideas",
              "Industry",
              "Size / geography",
              "Find method"
            ],
            "purpose": "Reference the original Segment clustering board so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-4",
            "kind": "local",
            "stage": 1,
            "step": 4,
            "title": "a short evidence sheet per segment",
            "fields": [
              "Estimated company count",
              "Sizing assumptions",
              "Demand, trends & competition"
            ],
            "columns": [
              "Segment",
              "Claim",
              "Source / URL",
              "Date",
              "Fact or estimate",
              "Reliability"
            ],
            "purpose": "Reference the original Per-segment evidence library so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-5",
            "kind": "local",
            "stage": 1,
            "step": 5,
            "title": "a ranked table",
            "fields": [
              "Trade-off rationale"
            ],
            "columns": [
              "Segment",
              "Criterion",
              "Score (1–5)",
              "Weight",
              "Reason"
            ],
            "purpose": "Reference the original Weighted segment comparison so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-6",
            "kind": "local",
            "stage": 1,
            "step": 6,
            "title": "a critiqued, adjusted ranking",
            "fields": [
              "Review conclusion",
              "Research requests"
            ],
            "columns": [
              "Segment / claim",
              "Issue",
              "Severity",
              "Requested action",
              "Resolution"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Leadership objective; offering/capability description; existing customer examples; geography, deal-size and industry exclusions.",
        "tools": [
          "docs",
          "sheets",
          "crm"
        ],
        "future": "Add a reusable target-segment record set and explicit Stage 2 acceptance. Preserve decisions and rejected/watchlist items, not merely the final narrative."
      },
      "input": "a critiqued, adjusted ranking"
    }
  ],
  "sections": {
    "1": "| Role | Who they are | What they own in this stage |\n|------|--------------|------------------------------|\n| **Commercial lead / founder** | Sets direction | Defines the offering, strategy, constraints; final pick of segments |\n| **Market analyst / researcher** | Does the digging | Researches industries, sizes markets, gathers evidence |\n| **Sales / GTM strategist** | Knows the buyers | Frames segments by how buyable they are |\n| **Data analyst** (optional) | Numbers person | Pulls company counts, spend data, trend data |\n| **Reviewer / skeptic** | Challenges findings | Sanity-checks the conclusions before commitment |\n\nIn a small company one person wears several hats; the *activities* still happen in the same order.",
    "2": "**What starts the work:**\n- A new product/service to sell, OR a growth target (\"we need 20 new customers\"), OR a strategy offsite decision.\n\n**What the humans gather before starting:**\n- A plain description of what the company sells and its value.\n- Any existing/ideal customers (\"we do well with mid-size logistics firms\").\n- Constraints they already know (geography, deal size, industries to avoid).\n- Strategic goals (grow fast vs. protect margin).",
    "4": "```\nLead --(brief)--> Analyst+Strategist --(raw ideas)--> Analyst --(clean segments)-->\nResearch team --(evidence sheets)--> Strategist+Lead --(ranked table)-->\nReviewer --(critiqued ranking)--> Lead --(final picks + target brief)--> STAGE 2\n```\n\n- **Into this stage:** business intent + offering + constraints (from leadership).\n- **Out of this stage:** a ranked list of target segments + how to find companies in them, delivered to **Company Discovery**.",
    "5": "These are the moments where a human \"thinks\", and therefore where an agent would need real reasoning:\n\n1. **How broad to search** (recall vs. focus).\n2. **Which framings are relevant** to the offering.\n3. **What counts as enough evidence** per segment.\n4. **How to weigh competing factors** (size vs. accessibility vs. competition).\n5. **Spotting their own bias** (picking the fun segment, not the right one).\n6. **When to commit vs. keep researching.**",
    "6": "| Tools | Artifacts produced |\n|-------|--------------------|\n| Whiteboard / docs, spreadsheets | The brief |\n| Google, industry reports, Statista/IBISWorld | Raw idea list |\n| LinkedIn, job boards, news, forums | Defined segment list |\n| Company directories (Crunchbase, registries) | Per-segment evidence sheets |\n| A scoring spreadsheet | Ranked segment table |\n| A review meeting | Final decision + Stage-2 target brief |",
    "7": "**Peer review meeting** - the skeptic step exists precisely to catch wishful thinking.\n- **\"Show me the source\"** - unsupported numbers get challenged.\n- **Reachability test** - \"could we actually get a meeting here?\" kills pretty-but-unreachable markets.\n- **Common failure modes:** falling in love with one idea, trusting a single stat, ignoring competition, over-broad segments that can't be acted on.",
    "8": "Each human activity maps cleanly to a future independent agent:\n\n| Human activity | Could become agent |\n|----------------|--------------------|\n| Writing the brief | Intake agent |\n| Brainstorming markets | Hypothesis agent |\n| Clustering into segments | Segmentation agent |\n| Researching each segment | Research agents (one per segment) |\n| Scoring & comparing | Scoring agent |\n| Challenging conclusions | Critic agent |\n| Deciding & packaging | Reporting/decision agent + human approval |\n\n> The human flow is already a pipeline of specialized \"thinkers\" passing artifacts along - which is exactly why it decomposes into agents without changing the logic."
  },
  "branches": [
    {
      "fromStep": 6,
      "to": "S4",
      "condition": "Weak evidence: research again"
    }
  ]
};
