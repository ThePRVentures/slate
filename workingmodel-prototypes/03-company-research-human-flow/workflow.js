window.WORKFLOW = {
  "number": 3,
  "slug": "03-company-research-human-flow",
  "title": "Company Research",
  "goal": "Humans build a deep, structured understanding of each target company - its business, operations, technology and structure - so the team knows what they're walking into.",
  "sourceFile": "03-company-research-human-flow.md",
  "source": "# Company Research - The Human Working Model\n\n> **Stage 3 of the Complete Customer Lifecycle**\n> **What it achieves:** Humans build a **deep, structured understanding of each target company** - its business, operations, technology and structure - so the team knows what they're walking into.\n\nDescribed so each human role can later become an independent agent.\n\n---\n\n## 1. The humans involved (roles)\n\n| Role | Who they are | What they own |\n|------|--------------|---------------|\n| **Account researcher** | The investigator | Gathers everything knowable about the company |\n| **Sales/account owner** | The user of the research | Says what matters, uses the dossier |\n| **Technical/SME** (optional) | Reads the tech | Interprets tech stack, systems, complexity |\n| **Reviewer** | The fact-checker | Challenges shaky claims before they're trusted |\n\n---\n\n## 2. Trigger & inputs\n\n**What starts the work:** a company (or list) handed over from Company Discovery, with basic facts already attached.\n\n**What humans gather first:**\n- The company name + website.\n- How deep to go (quick scan for Tier-C vs. full dossier for Tier-A).\n- Which angles matter for *our* offering (e.g., \"focus on their finance operations and tech stack\").\n\n---\n\n## 3. The human workflow, step by step\n\n### Step 1 - Plan the research (Researcher + Account owner)\n- Decide what questions the dossier must answer: What do they do? How do they make money? How are they structured? What tech do they run? Where are the likely pain points?\n- Decide depth and which sources to use.\n- **Judgment call:** how much time this company is worth.\n- **Produces:** a short research plan. **Hands to:** themselves.\n\n### Step 2 - Gather sources (Researcher, across many places)\n- Reads the company website (products, about, careers, blog).\n- Reads news, press releases, filings/annual reports.\n- Scans job ads (reveal tools, team structure, pain - \"hiring 5 people to do manual reconciliation\").\n- Checks review sites, social media, and tech-detection (what software their site uses).\n- **Saves the source** of each finding.\n- **Judgment call:** which sources are credible; when they have enough coverage.\n- **Produces:** a pile of raw findings with links. **Hands to:** themselves for structuring.\n\n### Step 3 - Structure the facts (Researcher)\n- Organizes findings into a dossier: business model, products/markets, operations, tech stack, org structure, size/headcount, financial signals.\n- Separates \"confirmed fact\" from \"my inference\".\n- **Produces:** a draft dossier. **Hands to:** synthesis.\n\n### Step 4 - Make sense of it (Researcher + SME)\n- Resolves contradictions (\"one source says 200 staff, another says 500 - which is right?\").\n- Fills gaps with clearly-labeled educated guesses.\n- Writes a short narrative: \"Here's who this company is and how they operate.\"\n- Maps dependencies and complexity (useful for spotting pain later).\n- **Judgment call:** which source to trust when they conflict; how confident to be in a guess.\n- **Produces:** an enriched dossier. **Hands to:** relevance assessment.\n\n### Step 5 - Assess relevance to us (Account owner)\n- Reads the dossier through the lens of the offering: \"How complete is this? How confident are we? How relevant is it to what we sell? Where are the hooks?\"\n- Highlights the operational areas most likely to hide a problem we can solve.\n- **Produces:** a dossier with a relevance read. **Hands to:** the reviewer.\n\n### Step 6 - Fact-check (Reviewer)\n- Challenges anything that looks made up, stale, or over-confident: \"Where did this number come from? Is this still true? Is this a fact or a guess?\"\n- Sends weak areas back for a second look.\n- **Produces:** a validated dossier. **Hands to:** the account owner.\n\n### Step 7 - Finalize the dossier (Account owner)\n- Confirms the dossier is complete and trustworthy enough to act on.\n- Packages it for the next stage (Pain-Point Identification), flagging the operational hooks worth probing.\n- **Produces:** the company dossier for Stage 4.\n\n---\n\n## 4. Handoffs (who passes what to whom)\n\n```\nAccount owner --(company + focus)--> Researcher --(research plan)-->\nResearcher --(raw findings)--> Researcher --(draft dossier)-->\nResearcher+SME --(enriched dossier)--> Account owner --(relevance read)-->\nReviewer --(validated dossier)--> Account owner --(final dossier)--> STAGE 4\n```\n\n- **Into this stage:** target company + known facts (from Company Discovery).\n- **Out of this stage:** a structured, source-backed company dossier with operational hooks, delivered to **Pain-Point Identification**.\n\n---\n\n## 5. The judgment calls (the hard-to-automate core)\n\n1. **How much effort a company deserves.**\n2. **Which sources are credible** and when coverage is sufficient.\n3. **Fact vs. inference** - keeping them separate.\n4. **Which source wins** when they contradict.\n5. **How confident to be** in an educated guess.\n6. **Where the exploitable operational hooks are.**\n\n---\n\n## 6. Tools humans use & artifacts they produce\n\n| Tools | Artifacts produced |\n|-------|--------------------|\n| Company website, Google, news | Research plan |\n| Filings/annual reports, job boards | Raw findings with sources |\n| Tech-detection (e.g., builtwith), review sites, social | Draft dossier |\n| Notes/doc template | Enriched dossier + narrative |\n| Dossier doc / CRM record | Validated company dossier |\n\n---\n\n## 7. How humans catch mistakes (quality checks / failure modes)\n\n- **\"Fact or guess?\"** labeling prevents inferences being treated as truth.\n- **Contradiction resolution** stops conflicting numbers going unnoticed.\n- **Freshness check** - old data misleads later stages.\n- **Common failure modes:** hallucinating details, trusting one source, presenting guesses as facts, missing the operationally-relevant hooks.\n\n---\n\n## 8. Agent-conversion map\n\n| Human activity | Could become agent |\n|----------------|--------------------|\n| Planning the research | Planning/intake agent |\n| Gathering sources | Collector agents (website/news/jobs/tech) |\n| Structuring facts | Extraction agent |\n| Making sense / resolving conflicts | Synthesis agent |\n| Assessing relevance | Scoring agent |\n| Fact-checking | Critic agent |\n| Finalizing | Reporting agent |\n\n> The researcher's instinct of \"gather -> structure -> reconcile -> judge relevance -> verify\" is a direct blueprint for a research agent pipeline.\n\n",
  "steps": [
    {
      "number": 1,
      "title": "Plan the research",
      "owner": "Researcher + Account owner",
      "output": "a short research plan",
      "activities": [
        "Decide what questions the dossier must answer: What do they do? How do they make money? How are they structured? What tech do they run? Where are the likely pain points?",
        "Decide depth and which sources to use.",
        "Judgment call: how much time this company is worth."
      ],
      "sourceLine": 34,
      "editor": {
        "kind": "planner",
        "title": "Account research agenda",
        "instructions": "Assign research angles to sources and owners, then sequence the investigation within the time budget.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Account research planner",
      "fields": [
        {
          "label": "Target company",
          "example": "Northstar Freight",
          "type": "text",
          "options": [],
          "help": "The company being researched. Use its canonical name and ensure the research is attached to the correct account."
        },
        {
          "label": "Research depth",
          "example": "Full dossier",
          "type": "select",
          "options": [
            "Quick scan",
            "Full dossier"
          ],
          "help": "The amount of investigation warranted for this account: a quick scan or a full dossier. Match effort to the account's priority."
        },
        {
          "label": "Time budget (hours)",
          "example": 4,
          "type": "number",
          "options": [],
          "help": "The number of researcher hours allocated to this account. It limits effort and helps prioritize the most important questions."
        },
        {
          "label": "Key questions",
          "example": "How do invoices move between operations and finance?",
          "type": "textarea",
          "options": [],
          "help": "The questions the research must answer to support later decisions. Capture actionable unknowns, not general topics alone."
        }
      ],
      "columns": [
        "Research angle",
        "Preferred source",
        "Owner"
      ],
      "examples": [
        [
          "Business model",
          "Official website",
          "Researcher"
        ],
        [
          "Finance systems",
          "Careers pages / discovery later",
          "Technical SME"
        ]
      ],
      "action": "Publish research plan",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The lens used to investigate or generate the idea, such as industry, function, use case or resemblance to a successful customer.",
        "The source most likely to answer this research question, chosen for coverage and credibility.",
        "The person or role accountable for the action, risk or deliverable. Name responsibility clearly enough for a handoff."
      ],
      "outputHelp": "The output from “Plan the research”, prepared by Researcher + Account owner. It captures a short research plan. Assign research angles to sources and owners, then sequence the investigation within the time budget. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Account research agenda. Each record captures Research angle, Preferred source, Owner. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S03-P01",
        "actions": [
          "Open the approved target account and confirm the official domain, segment and research priority.",
          "Write the questions the dossier must answer under business, operations, technology, organization and financial signals.",
          "Assign depth/time budget and a preferred source for each question; mark which answers matter most for the offering.",
          "Review the plan with the account owner and explicitly defer lower-priority areas if the time budget is limited."
        ],
        "completion": "The research scope is account-specific and time-boxed, with a source route for each important question.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 2,
            "step": 7,
            "title": "the approved target company list for Stage 3",
            "fields": [
              "Approval rationale",
              "Research instructions"
            ],
            "columns": [
              "Company",
              "Tier",
              "Known facts",
              "Why chosen"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          }
        ],
        "supplies": "Canonical company domain and entity identifiers; permitted source/filing access; account owner research depth and time budget.",
        "tools": [
          "docs",
          "crm",
          "sheets"
        ],
        "future": "Add question-level tasks and time budget, linked to the canonical account and intended dossier sections."
      },
      "input": "What starts the work: a company (or list) handed over from Company Discovery, with basic facts already attached.\n\nWhat humans gather first:\n- The company name + website.\n- How deep to go (quick scan for Tier-C vs. full dossier for Tier-A).\n- Which angles matter for our offering (e.g., \"focus on their finance operations and tech stack\")."
    },
    {
      "number": 2,
      "title": "Gather sources",
      "owner": "Researcher, across many places",
      "output": "a pile of raw findings with links",
      "activities": [
        "Reads the company website (products, about, careers, blog).",
        "Reads news, press releases, filings/annual reports.",
        "Scans job ads (reveal tools, team structure, pain - \"hiring 5 people to do manual reconciliation\").",
        "Checks review sites, social media, and tech-detection (what software their site uses).",
        "Saves the source of each finding.",
        "Judgment call: which sources are credible; when they have enough coverage."
      ],
      "sourceLine": 40,
      "editor": {
        "kind": "evidence",
        "title": "Source-backed finding cards",
        "instructions": "Build a searchable finding library with source, publication date, type and credibility.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Source collection library",
      "fields": [
        {
          "label": "Coverage goal",
          "example": "Cover business, operations, technology and organization.",
          "type": "textarea",
          "options": [],
          "help": "The business, operations, technology and organizational areas that the evidence collection should cover."
        },
        {
          "label": "Credibility rule",
          "example": "Official sources first; label third-party claims and dates.",
          "type": "textarea",
          "options": [],
          "help": "How source trustworthiness will be assessed. Consider authority, recency, directness and corroboration rather than treating every claim equally."
        }
      ],
      "columns": [
        "Finding",
        "Source / URL",
        "Published date",
        "Source type",
        "Credibility"
      ],
      "examples": [
        [
          "Finance team uses spreadsheet matching",
          "Fictional careers-page excerpt",
          "2026-12-01",
          "Demo job advertisement",
          "Unverified example"
        ]
      ],
      "action": "Capture source-backed findings",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "A specific assertion or observation being recorded. Make it narrow enough to support or challenge with evidence.",
        "The traceable location of the evidence: a URL, document, transcript or identifiable record. A source reference alone does not make a claim verified.",
        "The date associated with the source or observation. Use it to judge whether the information is still applicable.",
        "The kind of evidence source, such as official website, filing, job ad, news item or interview.",
        "How trustworthy the source or claim is and why. Consider directness, authority, corroboration and recency."
      ],
      "outputHelp": "The output from “Gather sources”, prepared by Researcher, across many places. It captures a pile of raw findings with links. Build a searchable finding library with source, publication date, type and credibility. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Source-backed finding cards. Each record captures Finding, Source / URL, Published date, Source type, Credibility. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S03-P02",
        "actions": [
          "Read official product, about, careers and investor pages; save a source row for every relevant finding.",
          "Search news and filings using the canonical entity and date range. Keep parent-company and subsidiary claims distinct.",
          "Inspect careers requirements and public-web technology reports as clues, explicitly labeling inference about internal systems.",
          "Capture title, URL, publication/access dates, excerpt and credibility; note corroborating or contradicting sources.",
          "Check the plan for uncovered sections and stop only when coverage or the timebox is reached, listing remaining gaps."
        ],
        "completion": "Findings remain source-linked and contextual; anonymous reviews or detection tools cannot alone establish company facts.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 2,
            "step": 7,
            "title": "the approved target company list for Stage 3",
            "fields": [
              "Approval rationale",
              "Research instructions"
            ],
            "columns": [
              "Company",
              "Tier",
              "Known facts",
              "Why chosen"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 3,
            "step": 1,
            "title": "a short research plan",
            "fields": [
              "Target company",
              "Research depth",
              "Time budget (hours)",
              "Key questions"
            ],
            "columns": [
              "Research angle",
              "Preferred source",
              "Owner"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Canonical company domain and entity identifiers; permitted source/filing access; account owner research depth and time budget.",
        "tools": [
          "website",
          "search",
          "filings",
          "linkedin",
          "builtwith",
          "reviews",
          "sheets"
        ],
        "future": "Add a source inbox with fact extraction fields, document citations, source duplication checks and account-specific coverage tracking."
      },
      "input": "a short research plan"
    },
    {
      "number": 3,
      "title": "Structure the facts",
      "owner": "Researcher",
      "output": "a draft dossier",
      "activities": [
        "Organizes findings into a dossier: business model, products/markets, operations, tech stack, org structure, size/headcount, financial signals.",
        "Separates \"confirmed fact\" from \"my inference\"."
      ],
      "sourceLine": 49,
      "editor": {
        "kind": "document",
        "title": "Company dossier editor",
        "instructions": "Write business, operations and organization sections. The fact register remains attached to the dossier.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Structured company dossier",
      "fields": [
        {
          "label": "Business model",
          "example": "Fictional freight operator serving multi-site retail customers.",
          "type": "textarea",
          "options": [],
          "help": "How the company creates value and earns revenue, including its customers, products or services and main commercial activities."
        },
        {
          "label": "Operations & technology",
          "example": "Regional dispatch teams hand invoices to central finance.",
          "type": "textarea",
          "options": [],
          "help": "How the company's work is organized and which systems support it. Capture workflows, handoffs, tools and known technology constraints."
        },
        {
          "label": "Organization & financial signals",
          "example": "180 employees; finance team size not confirmed.",
          "type": "textarea",
          "options": [],
          "help": "Known team structure, company size and financial indicators. Label information as unknown or inferred when it is not verified."
        }
      ],
      "columns": [
        "Dossier area",
        "Statement",
        "Fact / inference",
        "Source reference"
      ],
      "examples": [
        [
          "Finance operations",
          "Spreadsheet matching likely",
          "Inference",
          "Demo job advertisement"
        ]
      ],
      "action": "Publish draft dossier",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The part of the company profile this finding belongs to, such as business model, operations, technology or organization.",
        "A specific assertion or observation being recorded. Make it narrow enough to support or challenge with evidence.",
        "Whether this is a direct, supported statement or the team's interpretation or assumption. Preserve that distinction for downstream decisions.",
        "The traceable location of the evidence: a URL, document, transcript or identifiable record. A source reference alone does not make a claim verified."
      ],
      "outputHelp": "The output from “Structure the facts”, prepared by Researcher. It captures a draft dossier. Write business, operations and organization sections. The fact register remains attached to the dossier. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Company dossier editor. Each record captures Dossier area, Statement, Fact / inference, Source reference. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S03-P03",
        "actions": [
          "Create the dossier from a template with business model, products, operations, technology, organization, size and financial sections.",
          "Move each finding into its section using its original evidence ID and quote/reference, not a newly untraceable paraphrase.",
          "Label every statement Fact, Inference or Unknown; identify the supporting evidence and confidence.",
          "Attach a fact register and list unresolved contradictions rather than choosing a convenient number."
        ],
        "completion": "Readers can trace each material sentence to evidence and distinguish narrative from verified facts.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 2,
            "step": 7,
            "title": "the approved target company list for Stage 3",
            "fields": [
              "Approval rationale",
              "Research instructions"
            ],
            "columns": [
              "Company",
              "Tier",
              "Known facts",
              "Why chosen"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 3,
            "step": 1,
            "title": "a short research plan",
            "fields": [
              "Target company",
              "Research depth",
              "Time budget (hours)",
              "Key questions"
            ],
            "columns": [
              "Research angle",
              "Preferred source",
              "Owner"
            ],
            "purpose": "Reference the original Account research agenda so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-2",
            "kind": "local",
            "stage": 3,
            "step": 2,
            "title": "a pile of raw findings with links",
            "fields": [
              "Coverage goal",
              "Credibility rule"
            ],
            "columns": [
              "Finding",
              "Source / URL",
              "Published date",
              "Source type",
              "Credibility"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Canonical company domain and entity identifiers; permitted source/filing access; account owner research depth and time budget.",
        "tools": [
          "docs",
          "sheets",
          "storage"
        ],
        "future": "Add dossier sections backed by normalized evidence links and fact/inference status; a rich-text narrative alone is insufficient."
      },
      "input": "a pile of raw findings with links"
    },
    {
      "number": 4,
      "title": "Make sense of it",
      "owner": "Researcher + SME",
      "output": "an enriched dossier",
      "activities": [
        "Resolves contradictions (\"one source says 200 staff, another says 500 - which is right?\").",
        "Fills gaps with clearly-labeled educated guesses.",
        "Writes a short narrative: \"Here's who this company is and how they operate.\"",
        "Maps dependencies and complexity (useful for spotting pain later).",
        "Judgment call: which source to trust when they conflict; how confident to be in a guess."
      ],
      "sourceLine": 54,
      "editor": {
        "kind": "compare",
        "title": "Conflicting-source comparison",
        "instructions": "Keep Source A and Source B visible together, record the chosen interpretation and retain uncertainty.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Contradiction resolution desk",
      "fields": [
        {
          "label": "Company narrative",
          "example": "Growing operator with fragmented finance handoffs.",
          "type": "textarea",
          "options": [],
          "help": "A concise explanation of how the company operates, synthesized from the dossier. Preserve uncertainty instead of presenting guesses as facts."
        },
        {
          "label": "Dependencies & complexity",
          "example": "ERP exports, invoice PDFs and dispatch approvals.",
          "type": "textarea",
          "options": [],
          "help": "The systems, teams and external conditions the company's workflow depends on, and what makes that workflow difficult to change."
        }
      ],
      "columns": [
        "Conflicting claim",
        "Source A",
        "Source B",
        "Resolution",
        "Confidence"
      ],
      "examples": [
        [
          "Headcount",
          "180 in fictional profile",
          "200 in fictional news",
          "Use range 180–200 pending confirmation",
          "Medium"
        ]
      ],
      "action": "Publish reconciled dossier",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The specific fact on which sources disagree. Keep both source statements visible before choosing an interpretation.",
        "One side of a source comparison. Capture the conflicting statement and its origin so the reviewer can weigh both sides.",
        "One side of a source comparison. Capture the conflicting statement and its origin so the reviewer can weigh both sides.",
        "How a finding was addressed, including what changed, the evidence used or why the concern remains open.",
        "How certain the team is about this claim, estimate or identity match and the basis for that confidence."
      ],
      "outputHelp": "The output from “Make sense of it”, prepared by Researcher + SME. It captures an enriched dossier. Keep Source A and Source B visible together, record the chosen interpretation and retain uncertainty. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Conflicting-source comparison. Each record captures Conflicting claim, Source A, Source B, Resolution, Confidence. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S03-P04",
        "actions": [
          "Open conflicting facts side by side and compare entity scope, date, metric definition and first-party authority.",
          "Prefer the most relevant source with an explanation; when unresolved, retain the range or Unknown rather than forcing one answer.",
          "Ask the SME to interpret likely system dependencies and label that interpretation as inference.",
          "Write a short company narrative consistent with the reconciled register and save a decision log of changed claims."
        ],
        "completion": "The selected source fits the right entity and period; the alternative claim remains visible with a resolution or open question.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 2,
            "step": 7,
            "title": "the approved target company list for Stage 3",
            "fields": [
              "Approval rationale",
              "Research instructions"
            ],
            "columns": [
              "Company",
              "Tier",
              "Known facts",
              "Why chosen"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 3,
            "step": 1,
            "title": "a short research plan",
            "fields": [
              "Target company",
              "Research depth",
              "Time budget (hours)",
              "Key questions"
            ],
            "columns": [
              "Research angle",
              "Preferred source",
              "Owner"
            ],
            "purpose": "Reference the original Account research agenda so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-2",
            "kind": "local",
            "stage": 3,
            "step": 2,
            "title": "a pile of raw findings with links",
            "fields": [
              "Coverage goal",
              "Credibility rule"
            ],
            "columns": [
              "Finding",
              "Source / URL",
              "Published date",
              "Source type",
              "Credibility"
            ],
            "purpose": "Reference the original Source-backed finding cards so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-3",
            "kind": "local",
            "stage": 3,
            "step": 3,
            "title": "a draft dossier",
            "fields": [
              "Business model",
              "Operations & technology",
              "Organization & financial signals"
            ],
            "columns": [
              "Dossier area",
              "Statement",
              "Fact / inference",
              "Source reference"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Canonical company domain and entity identifiers; permitted source/filing access; account owner research depth and time budget.",
        "tools": [
          "docs",
          "sheets",
          "meeting"
        ],
        "future": "Add contradiction cases with source A/B links, chosen interpretation, reviewer rationale and retained superseded values."
      },
      "input": "a draft dossier"
    },
    {
      "number": 5,
      "title": "Assess relevance to us",
      "owner": "Account owner",
      "output": "a dossier with a relevance read",
      "activities": [
        "Reads the dossier through the lens of the offering: \"How complete is this? How confident are we? How relevant is it to what we sell? Where are the hooks?\"",
        "Highlights the operational areas most likely to hide a problem we can solve."
      ],
      "sourceLine": 62,
      "editor": {
        "kind": "board",
        "title": "Operational relevance board",
        "instructions": "Organize operational hooks and next questions without implying that customer pain is confirmed.",
        "groupColumn": 1,
        "lanes": [],
        "merge": false
      },
      "workspace": "Offering relevance map",
      "fields": [
        {
          "label": "Completeness assessment",
          "example": "Strong operational clues; missing actual transaction volumes.",
          "type": "textarea",
          "options": [],
          "help": "How well the dossier answers the research questions. Identify uncovered areas and distinguish complete coverage from confident evidence."
        },
        {
          "label": "Commercial hooks",
          "example": "Explore exception-handling effort without assuming a confirmed pain.",
          "type": "textarea",
          "options": [],
          "help": "Operational clues that could lead to a relevant conversation about your offering. They are investigation starting points, not confirmed customer pains."
        }
      ],
      "columns": [
        "Operational area",
        "Offering relevance",
        "Evidence strength",
        "Next question"
      ],
      "examples": [
        [
          "Invoice reconciliation",
          "Automated matching",
          "Hypothesis only",
          "How many hours does matching take?"
        ]
      ],
      "action": "Attach relevance assessment",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The business process or clue worth investigating for a problem the offering might solve.",
        "How the finding connects to something the team can actually solve. State the capability and its practical limits.",
        "How strongly the available evidence supports the claim, or, in option comparison, the approach's advantage. Explain the basis in the record.",
        "The next non-leading question needed to understand the operational clue or close a research gap."
      ],
      "outputHelp": "The output from “Assess relevance to us”, prepared by Account owner. It captures a dossier with a relevance read. Organize operational hooks and next questions without implying that customer pain is confirmed. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Operational relevance board. Each record captures Operational area, Offering relevance, Evidence strength, Next question. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S03-P05",
        "actions": [
          "Read the dossier beside the current capability sheet and identify operational areas where the offering could plausibly matter.",
          "For each hook record the supporting account fact, relevant capability and a non-leading question for later validation.",
          "Assess coverage and confidence separately from relevance; an interesting hook may still have weak evidence.",
          "Highlight the strongest hooks without turning them into confirmed pains or a promised solution."
        ],
        "completion": "Each hook has both an account signal and an actual capability; uncertainty is not hidden by an attractive fit story.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 2,
            "step": 7,
            "title": "the approved target company list for Stage 3",
            "fields": [
              "Approval rationale",
              "Research instructions"
            ],
            "columns": [
              "Company",
              "Tier",
              "Known facts",
              "Why chosen"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 3,
            "step": 1,
            "title": "a short research plan",
            "fields": [
              "Target company",
              "Research depth",
              "Time budget (hours)",
              "Key questions"
            ],
            "columns": [
              "Research angle",
              "Preferred source",
              "Owner"
            ],
            "purpose": "Reference the original Account research agenda so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-2",
            "kind": "local",
            "stage": 3,
            "step": 2,
            "title": "a pile of raw findings with links",
            "fields": [
              "Coverage goal",
              "Credibility rule"
            ],
            "columns": [
              "Finding",
              "Source / URL",
              "Published date",
              "Source type",
              "Credibility"
            ],
            "purpose": "Reference the original Source-backed finding cards so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-4",
            "kind": "local",
            "stage": 3,
            "step": 4,
            "title": "an enriched dossier",
            "fields": [
              "Company narrative",
              "Dependencies & complexity"
            ],
            "columns": [
              "Conflicting claim",
              "Source A",
              "Source B",
              "Resolution",
              "Confidence"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Canonical company domain and entity identifiers; permitted source/filing access; account owner research depth and time budget.",
        "tools": [
          "docs",
          "crm",
          "board"
        ],
        "future": "Add capability-to-evidence mapping, coverage warnings and linked next questions ready for Stage 4."
      },
      "input": "an enriched dossier"
    },
    {
      "number": 6,
      "title": "Fact-check",
      "owner": "Reviewer",
      "output": "a validated dossier",
      "activities": [
        "Challenges anything that looks made up, stale, or over-confident: \"Where did this number come from? Is this still true? Is this a fact or a guess?\"",
        "Sends weak areas back for a second look."
      ],
      "sourceLine": 67,
      "editor": {
        "kind": "review",
        "title": "Fact-check queue",
        "instructions": "Review each claim against sources and freshness. Mark each check only after inspecting its evidence.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Dossier fact-check desk",
      "fields": [
        {
          "label": "Reviewer verdict",
          "example": "Keep finance workflow statements explicitly labeled as inferences.",
          "type": "textarea",
          "options": [],
          "help": "The reviewer's reasoned judgment on the output's trustworthiness and readiness. State unresolved issues and what must happen next."
        },
        {
          "label": "Second-look requests",
          "example": "Confirm volumes and systems directly with customer.",
          "type": "textarea",
          "options": [],
          "help": "Claims or gaps that require another source check. Explain the concern and what additional information is needed."
        }
      ],
      "columns": [
        "Claim",
        "Source exists?",
        "Fresh?",
        "Fact/inference correct?",
        "Action"
      ],
      "examples": [
        [
          "Spreadsheet matching",
          "Demo source only",
          "Illustrative",
          "Inference label retained",
          "Customer confirmation required"
        ]
      ],
      "action": "Validate dossier quality",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "A specific assertion or observation being recorded. Make it narrow enough to support or challenge with evidence.",
        "Whether a traceable source is actually available to support the claim. A placeholder or fictional example is not real verification.",
        "How current the record's information is, including whether a recent check is needed before acting on it.",
        "Whether the finding has been honestly classified as a fact or an inference and whether its wording matches the evidence.",
        "The concrete action needed to resolve an issue or move work forward. Make it specific enough to assign and verify."
      ],
      "outputHelp": "The output from “Fact-check”, prepared by Reviewer. It captures a validated dossier. Review each claim against sources and freshness. Mark each check only after inspecting its evidence. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Fact-check queue. Each record captures Claim, Source exists?, Fresh?, Fact/inference correct?, Action. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S03-P06",
        "actions": [
          "Sample key claims and reopen their cited sources, checking date, entity and exact meaning.",
          "Inspect all high-impact claims and inferences affecting the pain hypotheses; check for missing or contradictory evidence.",
          "Create a finding with severity, requested correction and owner. Return source problems to Step 2 and interpretation problems to Step 4.",
          "Record resolution evidence and the reviewer decision on the new dossier version."
        ],
        "completion": "No unresolved material fabrication/staleness issue; reviewers verify citations rather than merely checking that URLs exist.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 2,
            "step": 7,
            "title": "the approved target company list for Stage 3",
            "fields": [
              "Approval rationale",
              "Research instructions"
            ],
            "columns": [
              "Company",
              "Tier",
              "Known facts",
              "Why chosen"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-2",
            "kind": "local",
            "stage": 3,
            "step": 2,
            "title": "a pile of raw findings with links",
            "fields": [
              "Coverage goal",
              "Credibility rule"
            ],
            "columns": [
              "Finding",
              "Source / URL",
              "Published date",
              "Source type",
              "Credibility"
            ],
            "purpose": "Reference the original Source-backed finding cards so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-3",
            "kind": "local",
            "stage": 3,
            "step": 3,
            "title": "a draft dossier",
            "fields": [
              "Business model",
              "Operations & technology",
              "Organization & financial signals"
            ],
            "columns": [
              "Dossier area",
              "Statement",
              "Fact / inference",
              "Source reference"
            ],
            "purpose": "Reference the original Company dossier editor so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-4",
            "kind": "local",
            "stage": 3,
            "step": 4,
            "title": "an enriched dossier",
            "fields": [
              "Company narrative",
              "Dependencies & complexity"
            ],
            "columns": [
              "Conflicting claim",
              "Source A",
              "Source B",
              "Resolution",
              "Confidence"
            ],
            "purpose": "Reference the original Conflicting-source comparison so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-5",
            "kind": "local",
            "stage": 3,
            "step": 5,
            "title": "a dossier with a relevance read",
            "fields": [
              "Completeness assessment",
              "Commercial hooks"
            ],
            "columns": [
              "Operational area",
              "Offering relevance",
              "Evidence strength",
              "Next question"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Canonical company domain and entity identifiers; permitted source/filing access; account owner research depth and time budget.",
        "tools": [
          "docs",
          "website",
          "filings",
          "sheets"
        ],
        "future": "Add claim-level findings and resolution workflow linked to source versions and the amended dossier."
      },
      "input": "a dossier with a relevance read"
    },
    {
      "number": 7,
      "title": "Finalize the dossier",
      "owner": "Account owner",
      "output": "the company dossier for Stage 4",
      "activities": [
        "Confirms the dossier is complete and trustworthy enough to act on.",
        "Packages it for the next stage (Pain-Point Identification), flagging the operational hooks worth probing."
      ],
      "sourceLine": 72,
      "editor": {
        "kind": "document",
        "title": "Final research dossier",
        "instructions": "Publish an executive summary, operational hooks and known unknowns backed by the research records.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Research handoff pack",
      "fields": [
        {
          "label": "Executive summary",
          "example": "Northstar is a fictional mid-market logistics account with finance workflow hypotheses.",
          "type": "textarea",
          "options": [],
          "help": "A short, decision-oriented account of the research findings. Highlight the most relevant facts, implications and limitations."
        },
        {
          "label": "Operational hooks to probe",
          "example": "Manual matching, exception queues and approval handoffs.",
          "type": "textarea",
          "options": [],
          "help": "Processes or signals worth questioning in pain identification. Describe what to investigate without assuming that a problem is already proven."
        },
        {
          "label": "Known unknowns",
          "example": "Actual costs, transaction volumes and systems remain unconfirmed.",
          "type": "textarea",
          "options": [],
          "help": "Important facts the team still does not know. Record gaps explicitly so downstream users do not mistake missing information for certainty."
        }
      ],
      "columns": [
        "Dossier section",
        "Readiness",
        "Handoff note"
      ],
      "examples": [
        [
          "Finance operations",
          "Hypothesis-ready",
          "Do not present inference as fact"
        ]
      ],
      "action": "Finalize company dossier",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The part of the company profile this finding belongs to, such as business model, operations, technology or organization.",
        "Whether the material is complete and reliable enough for the next activity, with any limitations retained.",
        "Important context or uncertainty the next owner must retain so a draft, estimate or limited finding is not treated as certain."
      ],
      "outputHelp": "The output from “Finalize the dossier”, prepared by Account owner. It captures the company dossier for Stage 4. Publish an executive summary, operational hooks and known unknowns backed by the research records. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Final research dossier. Each record captures Dossier section, Readiness, Handoff note. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S03-P07",
        "actions": [
          "Confirm the reviewed dossier matches the latest source register and no blocking findings remain.",
          "Write an executive summary, operational hooks, confidence and known unknowns.",
          "Package the dossier, source manifest and review history under the same account ID and immutable version.",
          "Pass that version to Stage 4 with the specific areas to probe and the warning that inferred pains are not yet customer facts."
        ],
        "completion": "Stage 4 can identify the company and reuse the actual evidence without re-researching undocumented assertions.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 2,
            "step": 7,
            "title": "the approved target company list for Stage 3",
            "fields": [
              "Approval rationale",
              "Research instructions"
            ],
            "columns": [
              "Company",
              "Tier",
              "Known facts",
              "Why chosen"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 3,
            "step": 1,
            "title": "a short research plan",
            "fields": [
              "Target company",
              "Research depth",
              "Time budget (hours)",
              "Key questions"
            ],
            "columns": [
              "Research angle",
              "Preferred source",
              "Owner"
            ],
            "purpose": "Reference the original Account research agenda so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-4",
            "kind": "local",
            "stage": 3,
            "step": 4,
            "title": "an enriched dossier",
            "fields": [
              "Company narrative",
              "Dependencies & complexity"
            ],
            "columns": [
              "Conflicting claim",
              "Source A",
              "Source B",
              "Resolution",
              "Confidence"
            ],
            "purpose": "Reference the original Conflicting-source comparison so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-5",
            "kind": "local",
            "stage": 3,
            "step": 5,
            "title": "a dossier with a relevance read",
            "fields": [
              "Completeness assessment",
              "Commercial hooks"
            ],
            "columns": [
              "Operational area",
              "Offering relevance",
              "Evidence strength",
              "Next question"
            ],
            "purpose": "Reference the original Operational relevance board so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-6",
            "kind": "local",
            "stage": 3,
            "step": 6,
            "title": "a validated dossier",
            "fields": [
              "Reviewer verdict",
              "Second-look requests"
            ],
            "columns": [
              "Claim",
              "Source exists?",
              "Fresh?",
              "Fact/inference correct?",
              "Action"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Canonical company domain and entity identifiers; permitted source/filing access; account owner research depth and time budget.",
        "tools": [
          "docs",
          "crm",
          "storage"
        ],
        "future": "Add an account dossier bundle containing source records, narrative and review decisions; preserve the bundle when the narrative is edited later."
      },
      "input": "a validated dossier"
    }
  ],
  "sections": {
    "1": "| Role | Who they are | What they own |\n|------|--------------|---------------|\n| **Account researcher** | The investigator | Gathers everything knowable about the company |\n| **Sales/account owner** | The user of the research | Says what matters, uses the dossier |\n| **Technical/SME** (optional) | Reads the tech | Interprets tech stack, systems, complexity |\n| **Reviewer** | The fact-checker | Challenges shaky claims before they're trusted |",
    "2": "**What starts the work:** a company (or list) handed over from Company Discovery, with basic facts already attached.\n\n**What humans gather first:**\n- The company name + website.\n- How deep to go (quick scan for Tier-C vs. full dossier for Tier-A).\n- Which angles matter for *our* offering (e.g., \"focus on their finance operations and tech stack\").",
    "4": "```\nAccount owner --(company + focus)--> Researcher --(research plan)-->\nResearcher --(raw findings)--> Researcher --(draft dossier)-->\nResearcher+SME --(enriched dossier)--> Account owner --(relevance read)-->\nReviewer --(validated dossier)--> Account owner --(final dossier)--> STAGE 4\n```\n\n- **Into this stage:** target company + known facts (from Company Discovery).\n- **Out of this stage:** a structured, source-backed company dossier with operational hooks, delivered to **Pain-Point Identification**.",
    "5": "1. **How much effort a company deserves.**\n2. **Which sources are credible** and when coverage is sufficient.\n3. **Fact vs. inference** - keeping them separate.\n4. **Which source wins** when they contradict.\n5. **How confident to be** in an educated guess.\n6. **Where the exploitable operational hooks are.**",
    "6": "| Tools | Artifacts produced |\n|-------|--------------------|\n| Company website, Google, news | Research plan |\n| Filings/annual reports, job boards | Raw findings with sources |\n| Tech-detection (e.g., builtwith), review sites, social | Draft dossier |\n| Notes/doc template | Enriched dossier + narrative |\n| Dossier doc / CRM record | Validated company dossier |",
    "7": "**\"Fact or guess?\"** labeling prevents inferences being treated as truth.\n- **Contradiction resolution** stops conflicting numbers going unnoticed.\n- **Freshness check** - old data misleads later stages.\n- **Common failure modes:** hallucinating details, trusting one source, presenting guesses as facts, missing the operationally-relevant hooks.",
    "8": "| Human activity | Could become agent |\n|----------------|--------------------|\n| Planning the research | Planning/intake agent |\n| Gathering sources | Collector agents (website/news/jobs/tech) |\n| Structuring facts | Extraction agent |\n| Making sense / resolving conflicts | Synthesis agent |\n| Assessing relevance | Scoring agent |\n| Fact-checking | Critic agent |\n| Finalizing | Reporting agent |\n\n> The researcher's instinct of \"gather -> structure -> reconcile -> judge relevance -> verify\" is a direct blueprint for a research agent pipeline."
  },
  "branches": [
    {
      "fromStep": 6,
      "to": "S2",
      "condition": "Unsupported claims: gather sources again"
    }
  ]
};
