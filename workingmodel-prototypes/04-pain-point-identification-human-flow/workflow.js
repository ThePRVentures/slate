window.WORKFLOW = {
  "number": 4,
  "slug": "04-pain-point-identification-human-flow",
  "title": "Pain-Point Identification",
  "goal": "Humans study the company dossier and generate smart hypotheses about the problems and inefficiencies that company likely has - the ones we could help with.",
  "sourceFile": "04-pain-point-identification-human-flow.md",
  "source": "# Pain-Point Identification - The Human Working Model\n\n> **Stage 4 of the Complete Customer Lifecycle**\n> **What it achieves:** Humans study the company dossier and **generate smart hypotheses about the problems and inefficiencies** that company likely has - the ones we could help with.\n\nDescribed so each human role can later become an independent agent.\n\n---\n\n## 1. The humans involved (roles)\n\n| Role | Who they are | What they own |\n|------|--------------|---------------|\n| **Solution/domain expert** | Knows the problem space | Spots likely pains from experience |\n| **Account owner / sales** | Knows the account | Ties pains to this specific company |\n| **Analyst** | Evidence finder | Hunts for signals that confirm a pain is real |\n| **Reviewer** | Reality-checker | Kills speculative or inflated pains |\n\n---\n\n## 2. Trigger & inputs\n\n**What starts the work:** the company dossier from Company Research (Stage 3).\n\n**What humans gather first:**\n- The dossier (business, ops, tech, structure) and flagged hooks.\n- A list of what *we* can actually solve (our capabilities).\n- Known industry pain patterns (\"logistics firms usually struggle with X\").\n- Any direct hints (a complaint in a review, a telling job ad).\n\n---\n\n## 3. The human workflow, step by step\n\n### Step 1 - Load the context (Account owner + Expert)\n- They combine three things in their heads: what this company does, what problems we're good at solving, and what pains are typical in this industry.\n- **Judgment call:** which parts of the dossier are most problem-rich.\n- **Produces:** a shared understanding of where to look. **Hands to:** the brainstorm.\n\n### Step 2 - Brainstorm likely pains (Expert + Account owner)\n- They hypothesize problems across categories: slow/manual processes, wasted cost, lost revenue, compliance/risk, old tech, bad customer experience, scaling bottlenecks.\n- They reason from clues: \"They're hiring 5 people to key in invoices -> they probably have a manual data-entry pain.\"\n- They over-generate, then narrow.\n- **Judgment call:** which hypotheses are plausible vs. a stretch.\n- **Produces:** a list of candidate pains. **Hands to:** evidence hunting.\n\n### Step 3 - Find evidence for each pain (Analyst)\n- For each hypothesized pain, hunts for supporting signals: job ads, Glassdoor complaints, news, tech gaps, public metrics.\n- Notes which pains have real support and which are pure guesswork.\n- Drops the ones with no evidence at all.\n- **Judgment call:** how strong the evidence needs to be to keep a hypothesis alive.\n- **Produces:** pains with evidence attached. **Hands to:** impact thinking.\n\n### Step 4 - Estimate the mechanism & size (Expert)\n- For each surviving pain: explains *why* it happens and roughly *how big* it is (\"about 3 FTEs of manual work, maybe EUR 150k/yr\").\n- Labels every number as an estimate with its assumption.\n- **Judgment call:** order-of-magnitude impact without real data yet.\n- **Produces:** pains with mechanism + rough impact. **Hands to:** prioritization.\n\n### Step 5 - Prioritize (Expert + Account owner)\n- Rank pains by: how strong the evidence is, how big the impact, how well we can solve it, how urgent it looks, and confidence.\n- **Judgment call:** balancing \"big but speculative\" vs. \"small but certain\".\n- **Produces:** a ranked pain list. **Hands to:** the reviewer.\n\n### Step 6 - Challenge the list (Reviewer)\n- Attacks speculation and inflated numbers: \"You're guessing they have this pain. Where's the signal? That impact number is optimistic.\"\n- Marks which pains are still *hypotheses to confirm with the customer later* (crucial - these aren't facts yet).\n- **Produces:** a validated, flagged pain list. **Hands to:** the account owner.\n\n### Step 7 - Record & package (Account owner)\n- Writes the pain register: each pain, its evidence, estimated impact, and confidence.\n- Packages for the next stage (Opportunity Assessment).\n- **Produces:** the pain register for Stage 5.\n\n---\n\n## 4. Handoffs (who passes what to whom)\n\n```\nAccount owner+Expert --(context)--> Expert+Owner --(candidate pains)-->\nAnalyst --(pains + evidence)--> Expert --(pains + impact)-->\nExpert+Owner --(ranked pains)--> Reviewer --(validated pains)-->\nAccount owner --(pain register)--> STAGE 5\n```\n\n- **Into this stage:** company dossier + our capabilities + industry pain patterns.\n- **Out of this stage:** a ranked, evidence-backed pain register (flagged as hypotheses to confirm), delivered to **Opportunity Assessment**.\n\n---\n\n## 5. The judgment calls (the hard-to-automate core)\n\n1. **Which parts of the business are problem-rich.**\n2. **Plausible pain vs. a stretch.**\n3. **How much evidence is enough** to keep a hypothesis.\n4. **Order-of-magnitude impact** with incomplete data.\n5. **Big-but-speculative vs. small-but-certain.**\n6. **Knowing these are still guesses** that need customer confirmation.\n\n---\n\n## 6. Tools humans use & artifacts they produce\n\n| Tools | Artifacts produced |\n|-------|--------------------|\n| Dossier, capability sheet, industry knowledge | Shared context |\n| Whiteboard / notes | Candidate pain list |\n| Job boards, Glassdoor, news, tech signals | Pains + evidence |\n| Back-of-envelope math | Pains + mechanism + impact |\n| Scoring spreadsheet | Ranked pain list |\n| Pain register doc / CRM | Pain register |\n\n---\n\n## 7. How humans catch mistakes (quality checks / failure modes)\n\n- **\"Where's the signal?\"** - forces evidence, not imagination.\n- **Hypothesis flagging** - keeps the team honest that pains are unconfirmed.\n- **Impact reality check** - stops inflated savings claims.\n- **Common failure modes:** inventing pains that fit our product, over-stating impact, treating guesses as confirmed, ignoring contradicting signals.\n\n---\n\n## 8. Agent-conversion map\n\n| Human activity | Could become agent |\n|----------------|--------------------|\n| Loading context | Intake agent |\n| Brainstorming pains | Hypothesis agent |\n| Finding evidence | Evidence agents |\n| Estimating impact | Impact agent |\n| Prioritizing | Scoring agent |\n| Challenging | Critic agent |\n| Recording | Reporting agent |\n\n> The expert's \"guess from clues, then demand evidence, then size it\" routine is exactly a hypothesis-then-evidence agent loop.\n\n",
  "steps": [
    {
      "number": 1,
      "title": "Load the context",
      "owner": "Account owner + Expert",
      "output": "a shared understanding of where to look",
      "activities": [
        "They combine three things in their heads: what this company does, what problems we're good at solving, and what pains are typical in this industry.",
        "Judgment call: which parts of the dossier are most problem-rich."
      ],
      "sourceLine": 35,
      "editor": {
        "kind": "canvas",
        "title": "Problem context map",
        "instructions": "Place company context, capabilities and operational hooks on a canvas; connect clues to areas worth investigating.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Problem context canvas",
      "fields": [
        {
          "label": "Company context",
          "example": "Northstar has regional dispatch and central finance.",
          "type": "textarea",
          "options": [],
          "help": "The relevant account facts and operating environment that frame problem discovery. Draw from the company dossier rather than inventing new claims."
        },
        {
          "label": "Our capabilities",
          "example": "Invoice extraction, matching and human exception review.",
          "type": "textarea",
          "options": [],
          "help": "The problems your team can realistically solve with its products, skills and delivery capacity. Include practical limits."
        },
        {
          "label": "Industry patterns",
          "example": "ERP fragmentation can create manual handoffs.",
          "type": "textarea",
          "options": [],
          "help": "Common problems or workflows seen in the industry. Use them to guide investigation, not as proof that this customer has the same pain."
        }
      ],
      "columns": [
        "Operational hook",
        "Relevant capability",
        "Why investigate"
      ],
      "examples": [
        [
          "Spreadsheet reconciliation",
          "Automated matching",
          "Potential recurring manual effort"
        ]
      ],
      "action": "Publish investigation context",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The business process or clue worth investigating for a problem the offering might solve.",
        "How the finding connects to something the team can actually solve. State the capability and its practical limits.",
        "How this item connects to the offering, customer problem or stakeholder's responsibilities. Record the link that makes investigation worthwhile."
      ],
      "outputHelp": "The output from “Load the context”, prepared by Account owner + Expert. It captures a shared understanding of where to look. Place company context, capabilities and operational hooks on a canvas; connect clues to areas worth investigating. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Problem context map. Each record captures Operational hook, Relevant capability, Why investigate. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S04-P01",
        "actions": [
          "Read the latest company dossier and capability catalog, then list relevant processes on a board.",
          "For each process place the observed company clue beside the capability and any known industry pattern.",
          "Draw only relationships the team can explain; mark inferred relationships and missing facts.",
          "Choose problem-rich areas for brainstorming and save the shared context map with source references."
        ],
        "completion": "Company evidence, general industry patterns and offering capabilities remain distinct; a market pattern is not proof of this account pain.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 3,
            "step": 7,
            "title": "the company dossier for Stage 4",
            "fields": [
              "Executive summary",
              "Operational hooks to probe",
              "Known unknowns"
            ],
            "columns": [
              "Dossier section",
              "Readiness",
              "Handoff note"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          }
        ],
        "supplies": "Current capability sheet and relevant industry experience; original company sources; customer confirmation is not yet available.",
        "tools": [
          "docs",
          "board",
          "crm"
        ],
        "future": "Add reusable capability records and source-linked nodes in the context canvas, with fact/inference labels."
      },
      "input": "What starts the work: the company dossier from Company Research (Stage 3).\n\nWhat humans gather first:\n- The dossier (business, ops, tech, structure) and flagged hooks.\n- A list of what we can actually solve (our capabilities).\n- Known industry pain patterns (\"logistics firms usually struggle with X\").\n- Any direct hints (a complaint in a review, a telling job ad)."
    },
    {
      "number": 2,
      "title": "Brainstorm likely pains",
      "owner": "Expert + Account owner",
      "output": "a list of candidate pains",
      "activities": [
        "They hypothesize problems across categories: slow/manual processes, wasted cost, lost revenue, compliance/risk, old tech, bad customer experience, scaling bottlenecks.",
        "They reason from clues: \"They're hiring 5 people to key in invoices -> they probably have a manual data-entry pain.\"",
        "They over-generate, then narrow.",
        "Judgment call: which hypotheses are plausible vs. a stretch."
      ],
      "sourceLine": 40,
      "editor": {
        "kind": "board",
        "title": "Pain hypothesis wall",
        "instructions": "Create category-based hypothesis cards with a clue and an alternative explanation.",
        "groupColumn": 1,
        "lanes": [
          "Manual process",
          "Cash flow",
          "Compliance",
          "Scaling"
        ],
        "merge": false
      },
      "workspace": "Pain hypothesis board",
      "fields": [
        {
          "label": "Reasoning boundaries",
          "example": "Generate plausible hypotheses, not declarations of customer pain.",
          "type": "textarea",
          "options": [],
          "help": "Rules that keep hypotheses plausible and honest. State how speculation, alternative explanations and unsupported claims should be handled."
        }
      ],
      "columns": [
        "Hypothesis",
        "Category",
        "Clue",
        "Alternative explanation"
      ],
      "examples": [
        [
          "Manual invoice matching slows finance",
          "Manual process",
          "Fictional job ad",
          "Hiring could support growth"
        ],
        [
          "Approval delays defer payment",
          "Cash flow",
          "Multi-site structure",
          "Existing workflow may already work"
        ]
      ],
      "action": "Capture candidate pains",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "A testable guess about a customer problem. It remains a hypothesis until customer evidence confirms or refines it.",
        "The type of pain or idea, such as manual work, cost, cash flow, compliance or scaling.",
        "An observable sign supporting the hypothesis. Explain how it relates rather than treating the clue as proof.",
        "Another plausible interpretation or evidence that weakens the hypothesis. Retain it to avoid confirmation bias."
      ],
      "outputHelp": "The output from “Brainstorm likely pains”, prepared by Expert + Account owner. It captures a list of candidate pains. Create category-based hypothesis cards with a clue and an alternative explanation. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Pain hypothesis wall. Each record captures Hypothesis, Category, Clue, Alternative explanation. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S04-P02",
        "actions": [
          "Create hypothesis cards across manual process, cost, revenue, compliance, technology, experience and scaling categories.",
          "Write each as If [observed clue], then [possible mechanism/problem], affecting [role/process].",
          "Add an alternative explanation and a question that could falsify the hypothesis.",
          "Discuss plausibility, retain a broad raw list, then mark candidates for evidence gathering without labeling any confirmed."
        ],
        "completion": "Each candidate can be tested and traces to a clue; product-first invented pains are removed or explicitly marked unsupported.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 3,
            "step": 7,
            "title": "the company dossier for Stage 4",
            "fields": [
              "Executive summary",
              "Operational hooks to probe",
              "Known unknowns"
            ],
            "columns": [
              "Dossier section",
              "Readiness",
              "Handoff note"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 4,
            "step": 1,
            "title": "a shared understanding of where to look",
            "fields": [
              "Company context",
              "Our capabilities",
              "Industry patterns"
            ],
            "columns": [
              "Operational hook",
              "Relevant capability",
              "Why investigate"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Current capability sheet and relevant industry experience; original company sources; customer confirmation is not yet available.",
        "tools": [
          "board",
          "docs"
        ],
        "future": "Add hypothesis IDs, categories, falsification questions, alternative explanations and lineage to the context map."
      },
      "input": "a shared understanding of where to look"
    },
    {
      "number": 3,
      "title": "Find evidence for each pain",
      "owner": "Analyst",
      "output": "pains with evidence attached",
      "activities": [
        "For each hypothesized pain, hunts for supporting signals: job ads, Glassdoor complaints, news, tech gaps, public metrics.",
        "Notes which pains have real support and which are pure guesswork.",
        "Drops the ones with no evidence at all.",
        "Judgment call: how strong the evidence needs to be to keep a hypothesis alive."
      ],
      "sourceLine": 47,
      "editor": {
        "kind": "compare",
        "title": "Pain evidence balance",
        "instructions": "Keep supporting and contradicting signals side by side for every hypothesis.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Pain evidence matrix",
      "fields": [
        {
          "label": "Minimum evidence bar",
          "example": "Keep a traceable signal; drop purely imagined pains.",
          "type": "textarea",
          "options": [],
          "help": "The least supporting evidence required to keep a pain hypothesis under consideration. Define what counts as a credible signal."
        },
        {
          "label": "Rejected hypotheses",
          "example": "No supported compliance failure; do not imply one.",
          "type": "textarea",
          "options": [],
          "help": "Pain ideas removed from consideration and the reasons, including missing support or contradicting evidence."
        }
      ],
      "columns": [
        "Pain",
        "Supporting signal",
        "Contradicting signal",
        "Source",
        "Strength"
      ],
      "examples": [
        [
          "Manual invoice matching",
          "Fictional reconciliation job ad",
          "No direct confirmation",
          "Demo careers note",
          "Low"
        ]
      ],
      "action": "Attach evidence to pains",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The specific customer difficulty being assessed. Describe the workflow and impact rather than naming a product feature.",
        "An observable sign supporting the hypothesis. Explain how it relates rather than treating the clue as proof.",
        "Another plausible interpretation or evidence that weakens the hypothesis. Retain it to avoid confirmation bias.",
        "The traceable location of the evidence: a URL, document, transcript or identifiable record. A source reference alone does not make a claim verified.",
        "How strongly the available evidence supports the claim, or, in option comparison, the approach's advantage. Explain the basis in the record."
      ],
      "outputHelp": "The output from “Find evidence for each pain”, prepared by Analyst. It captures pains with evidence attached. Keep supporting and contradicting signals side by side for every hypothesis. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Pain evidence balance. Each record captures Pain, Supporting signal, Contradicting signal, Source, Strength. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S04-P03",
        "actions": [
          "For each hypothesis search the relevant company careers/news pages and public discussions using its process and company name.",
          "Record supporting AND contradicting observations with date, quote and source; assess whether the source has direct knowledge.",
          "Map each signal to the exact hypothesis ID. Mark no-evidence hypotheses excluded or parked with a reason.",
          "Summarize strength and the unanswered customer question for each surviving pain."
        ],
        "completion": "At least one credible traceable signal supports every retained pain; a review snippet or job ad alone remains a hypothesis, not confirmation.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 3,
            "step": 7,
            "title": "the company dossier for Stage 4",
            "fields": [
              "Executive summary",
              "Operational hooks to probe",
              "Known unknowns"
            ],
            "columns": [
              "Dossier section",
              "Readiness",
              "Handoff note"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 4,
            "step": 1,
            "title": "a shared understanding of where to look",
            "fields": [
              "Company context",
              "Our capabilities",
              "Industry patterns"
            ],
            "columns": [
              "Operational hook",
              "Relevant capability",
              "Why investigate"
            ],
            "purpose": "Reference the original Problem context map so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-2",
            "kind": "local",
            "stage": 4,
            "step": 2,
            "title": "a list of candidate pains",
            "fields": [
              "Reasoning boundaries"
            ],
            "columns": [
              "Hypothesis",
              "Category",
              "Clue",
              "Alternative explanation"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Current capability sheet and relevant industry experience; original company sources; customer confirmation is not yet available.",
        "tools": [
          "website",
          "linkedin",
          "reviews",
          "search",
          "sheets"
        ],
        "future": "Add pain-to-evidence relationships and a source sidebar. Make absence of evidence explicit and keep parked hypotheses searchable."
      },
      "input": "a list of candidate pains"
    },
    {
      "number": 4,
      "title": "Estimate the mechanism & size",
      "owner": "Expert",
      "output": "pains with mechanism + rough impact",
      "activities": [
        "For each surviving pain: explains why it happens and roughly how big it is (\"about 3 FTEs of manual work, maybe EUR 150k/yr\").",
        "Labels every number as an estimate with its assumption.",
        "Judgment call: order-of-magnitude impact without real data yet."
      ],
      "sourceLine": 54,
      "editor": {
        "kind": "calculator",
        "title": "Pain impact worksheet",
        "instructions": "Adjust people, time, hourly cost and working weeks. The formula exposes the assumptions behind annual effort cost.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Impact estimation lab",
      "fields": [
        {
          "label": "People affected",
          "example": 3,
          "type": "number",
          "options": [],
          "help": "The number of people whose time is affected by this workflow. Used with weekly hours, hourly cost and working weeks to estimate annual effort cost."
        },
        {
          "label": "Hours per person per week",
          "example": 20,
          "type": "number",
          "options": [],
          "help": "Average weekly hours each affected person spends on the problem. Avoid entering the whole team's total here, which would double-count people."
        },
        {
          "label": "Loaded hourly cost (EUR)",
          "example": 50,
          "type": "number",
          "options": [],
          "help": "The estimated cost of one staff hour in euros, including relevant employer overhead. It is not necessarily the employee's wage or billable rate."
        },
        {
          "label": "Working weeks per year",
          "example": 46,
          "type": "number",
          "options": [],
          "help": "The number of working weeks assumed in annualizing weekly effort. Account for holidays or downtime rather than automatically using 52."
        },
        {
          "label": "Mechanism & assumptions",
          "example": "Illustrative manual matching workload; not customer-confirmed.",
          "type": "textarea",
          "options": [],
          "help": "Why the pain happens and the assumptions behind the impact estimate. Connect the proposed cause to the measured or estimated workload."
        }
      ],
      "columns": [
        "Pain",
        "Root mechanism",
        "Estimate confidence"
      ],
      "examples": [
        [
          "Manual matching",
          "Disconnected invoice and dispatch data",
          "Low until discovery"
        ]
      ],
      "action": "Calculate estimated pain impact",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The specific customer difficulty being assessed. Describe the workflow and impact rather than naming a product feature.",
        "The cause-and-effect explanation for why the pain happens, not just a restatement of the symptom.",
        "How certain the team is about this claim, estimate or identity match and the basis for that confidence."
      ],
      "outputHelp": "The output from “Estimate the mechanism & size”, prepared by Expert. It captures pains with mechanism + rough impact. Adjust people, time, hourly cost and working weeks. The formula exposes the assumptions behind annual effort cost. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Pain impact worksheet. Each record captures Pain, Root mechanism, Estimate confidence. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S04-P04",
        "actions": [
          "Sketch the causal chain from system/process condition to repeated effort or business consequence.",
          "Enter affected people, hours/person/week, loaded hourly cost and working weeks as separate spreadsheet inputs with their source or assumption.",
          "Calculate annual effort cost = people × hours × hourly cost × working weeks. Build low/base/high estimates where the inputs are uncertain.",
          "Separate potential recoverable capacity from cash savings and do not also count the same hours as a second revenue benefit.",
          "Record mechanism, range and confidence; ask an SME to sanity-check the order of magnitude."
        ],
        "completion": "Units and period are explicit; team hours are not multiplied by people twice. Unconfirmed estimates cannot be presented as customer-measured savings.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 3,
            "step": 7,
            "title": "the company dossier for Stage 4",
            "fields": [
              "Executive summary",
              "Operational hooks to probe",
              "Known unknowns"
            ],
            "columns": [
              "Dossier section",
              "Readiness",
              "Handoff note"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 4,
            "step": 1,
            "title": "a shared understanding of where to look",
            "fields": [
              "Company context",
              "Our capabilities",
              "Industry patterns"
            ],
            "columns": [
              "Operational hook",
              "Relevant capability",
              "Why investigate"
            ],
            "purpose": "Reference the original Problem context map so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-3",
            "kind": "local",
            "stage": 4,
            "step": 3,
            "title": "pains with evidence attached",
            "fields": [
              "Minimum evidence bar",
              "Rejected hypotheses"
            ],
            "columns": [
              "Pain",
              "Supporting signal",
              "Contradicting signal",
              "Source",
              "Strength"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Current capability sheet and relevant industry experience; original company sources; customer confirmation is not yet available.",
        "tools": [
          "sheets",
          "docs"
        ],
        "future": "Add unit-aware inputs, assumption/source links, sensitivity ranges and double-counting warnings to the existing calculator."
      },
      "input": "pains with evidence attached"
    },
    {
      "number": 5,
      "title": "Prioritize",
      "owner": "Expert + Account owner",
      "output": "a ranked pain list",
      "activities": [
        "Rank pains by: how strong the evidence is, how big the impact, how well we can solve it, how urgent it looks, and confidence.",
        "Judgment call: balancing \"big but speculative\" vs. \"small but certain\"."
      ],
      "sourceLine": 60,
      "editor": {
        "kind": "scorecard",
        "title": "Pain prioritization matrix",
        "instructions": "Compare evidence, impact, fit, urgency and confidence; retain each score rather than only a total.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Pain priority matrix",
      "fields": [
        {
          "label": "Trade-off rationale",
          "example": "Prefer supported, solvable pain over large speculative savings.",
          "type": "textarea",
          "options": [],
          "help": "Why the team prefers one alternative over another when criteria conflict. Explain the factors that matter most rather than repeating the overall score."
        }
      ],
      "columns": [
        "Pain",
        "Evidence / 5",
        "Impact / 5",
        "Solution fit / 5",
        "Urgency / 5",
        "Confidence / 5"
      ],
      "examples": [
        [
          "Manual matching",
          "2",
          "4",
          "5",
          "3",
          "2"
        ],
        [
          "Approval delays",
          "1",
          "3",
          "3",
          "2",
          "1"
        ]
      ],
      "action": "Rank pain hypotheses",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The specific customer difficulty being assessed. Describe the workflow and impact rather than naming a product feature.",
        "A 1–5 rating of the strength of support or confirmation. Higher requires clearer, more direct evidence, not stronger sales preference.",
        "A 1–5 rating of the size of the customer consequence or potential improvement, grounded in the stated impact assumptions.",
        "A 1–5 rating of how well the item meets the relevant offering, solution or non-functional needs. Higher is better; justify the rating.",
        "A 1–5 rating of how soon the customer needs this resolved, based on deadlines or direct evidence.",
        "A 1–5 rating of certainty in the assessment. A high score should have stronger sources and fewer unresolved contradictions."
      ],
      "outputHelp": "The output from “Prioritize”, prepared by Expert + Account owner. It captures a ranked pain list. Compare evidence, impact, fit, urgency and confidence; retain each score rather than only a total. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Pain prioritization matrix. Each record captures Pain, Evidence / 5, Impact / 5, Solution fit / 5, Urgency / 5, Confidence / 5. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S04-P05",
        "actions": [
          "Build one pain row linked to evidence and impact estimate, with evidence, impact, fit, urgency and confidence ratings.",
          "Agree rubric/direction before scoring, then write a reason for each score.",
          "Compare big/speculative versus small/well-supported pains and check that uncertain impact does not dominate the rank.",
          "Record the ordered list and which pains merit customer discovery first."
        ],
        "completion": "Ranking uses current evidence and realistic impact; unsupported urgency or capability claims return to prior steps.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 3,
            "step": 7,
            "title": "the company dossier for Stage 4",
            "fields": [
              "Executive summary",
              "Operational hooks to probe",
              "Known unknowns"
            ],
            "columns": [
              "Dossier section",
              "Readiness",
              "Handoff note"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-3",
            "kind": "local",
            "stage": 4,
            "step": 3,
            "title": "pains with evidence attached",
            "fields": [
              "Minimum evidence bar",
              "Rejected hypotheses"
            ],
            "columns": [
              "Pain",
              "Supporting signal",
              "Contradicting signal",
              "Source",
              "Strength"
            ],
            "purpose": "Reference the original Pain evidence balance so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-4",
            "kind": "local",
            "stage": 4,
            "step": 4,
            "title": "pains with mechanism + rough impact",
            "fields": [
              "People affected",
              "Hours per person per week",
              "Loaded hourly cost (EUR)",
              "Working weeks per year",
              "Mechanism & assumptions"
            ],
            "columns": [
              "Pain",
              "Root mechanism",
              "Estimate confidence"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Current capability sheet and relevant industry experience; original company sources; customer confirmation is not yet available.",
        "tools": [
          "sheets",
          "crm"
        ],
        "future": "Add score explanations, weight configuration, evidence drill-down and account-scoped pain ranking."
      },
      "input": "pains with mechanism + rough impact"
    },
    {
      "number": 6,
      "title": "Challenge the list",
      "owner": "Reviewer",
      "output": "a validated, flagged pain list",
      "activities": [
        "Attacks speculation and inflated numbers: \"You're guessing they have this pain. Where's the signal? That impact number is optimistic.\"",
        "Marks which pains are still hypotheses to confirm with the customer later (crucial - these aren't facts yet)."
      ],
      "sourceLine": 65,
      "editor": {
        "kind": "review",
        "title": "Hypothesis challenge queue",
        "instructions": "Challenge inflated impact and speculation. Retain or reject each pain explicitly and keep the hypothesis label.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Hypothesis challenge room",
      "fields": [
        {
          "label": "Reviewer challenge",
          "example": "Could hiring mean growth rather than inefficiency?",
          "type": "textarea",
          "options": [],
          "help": "The skeptical questions raised against the team's conclusions. Identify optimistic assumptions, weak sources or overlooked alternatives."
        },
        {
          "label": "Required customer confirmation",
          "example": "Ask the finance owner to describe matching effort and exceptions.",
          "type": "textarea",
          "options": [],
          "help": "What must be asked or observed directly with the customer before a hypothesis can be treated as a real problem."
        }
      ],
      "columns": [
        "Pain",
        "Speculation risk",
        "Impact adjustment",
        "Retain / reject",
        "Hypothesis label"
      ],
      "examples": [
        [
          "Manual matching",
          "High",
          "Keep estimate range only",
          "Retain for discovery",
          "Unconfirmed hypothesis"
        ]
      ],
      "action": "Record challenged pain list",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The specific customer difficulty being assessed. Describe the workflow and impact rather than naming a product feature.",
        "How likely the conclusion is to come from unsupported inference or wishful thinking rather than evidence.",
        "A change to the estimated consequence or savings after review, with the reason for the correction.",
        "Whether a pain remains worth investigating or is removed from consideration. State why in the associated review notes.",
        "An explicit marker that this pain is unconfirmed, preventing later users from treating it as an established fact."
      ],
      "outputHelp": "The output from “Challenge the list”, prepared by Reviewer. It captures a validated, flagged pain list. Challenge inflated impact and speculation. Retain or reject each pain explicitly and keep the hypothesis label. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Hypothesis challenge queue. Each record captures Pain, Speculation risk, Impact adjustment, Retain / reject, Hypothesis label. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S04-P06",
        "actions": [
          "Read top pains with the original sources and mechanism estimates rather than only the ranked summary.",
          "Challenge whether clues could be explained by growth, replacement hiring or normal operations instead of pain.",
          "Revise inflated estimates and record retain/reject decisions with explicit Hypothesis labels.",
          "Assign missing evidence or confirmation questions and route rework to the source or sizing step."
        ],
        "completion": "No retained pre-discovery pain is labeled customer-confirmed; every rejection and adjustment remains traceable.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 3,
            "step": 7,
            "title": "the company dossier for Stage 4",
            "fields": [
              "Executive summary",
              "Operational hooks to probe",
              "Known unknowns"
            ],
            "columns": [
              "Dossier section",
              "Readiness",
              "Handoff note"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-2",
            "kind": "local",
            "stage": 4,
            "step": 2,
            "title": "a list of candidate pains",
            "fields": [
              "Reasoning boundaries"
            ],
            "columns": [
              "Hypothesis",
              "Category",
              "Clue",
              "Alternative explanation"
            ],
            "purpose": "Reference the original Pain hypothesis wall so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-3",
            "kind": "local",
            "stage": 4,
            "step": 3,
            "title": "pains with evidence attached",
            "fields": [
              "Minimum evidence bar",
              "Rejected hypotheses"
            ],
            "columns": [
              "Pain",
              "Supporting signal",
              "Contradicting signal",
              "Source",
              "Strength"
            ],
            "purpose": "Reference the original Pain evidence balance so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-4",
            "kind": "local",
            "stage": 4,
            "step": 4,
            "title": "pains with mechanism + rough impact",
            "fields": [
              "People affected",
              "Hours per person per week",
              "Loaded hourly cost (EUR)",
              "Working weeks per year",
              "Mechanism & assumptions"
            ],
            "columns": [
              "Pain",
              "Root mechanism",
              "Estimate confidence"
            ],
            "purpose": "Reference the original Pain impact worksheet so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-5",
            "kind": "local",
            "stage": 4,
            "step": 5,
            "title": "a ranked pain list",
            "fields": [
              "Trade-off rationale"
            ],
            "columns": [
              "Pain",
              "Evidence / 5",
              "Impact / 5",
              "Solution fit / 5",
              "Urgency / 5",
              "Confidence / 5"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Current capability sheet and relevant industry experience; original company sources; customer confirmation is not yet available.",
        "tools": [
          "docs",
          "sheets",
          "meeting"
        ],
        "future": "Add reviewer findings tied to a pain and estimate version; prevent confirmation labels at this early stage without customer evidence."
      },
      "input": "a ranked pain list"
    },
    {
      "number": 7,
      "title": "Record & package",
      "owner": "Account owner",
      "output": "the pain register for Stage 5",
      "activities": [
        "Writes the pain register: each pain, its evidence, estimated impact, and confidence.",
        "Packages for the next stage (Opportunity Assessment)."
      ],
      "sourceLine": 70,
      "editor": {
        "kind": "document",
        "title": "Pain register & handoff brief",
        "instructions": "Write the register summary and validation questions alongside each evidence-linked pain.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Pain register handoff",
      "fields": [
        {
          "label": "Register summary",
          "example": "One supported but unconfirmed finance hypothesis for commercial assessment.",
          "type": "textarea",
          "options": [],
          "help": "A concise overview of the pain register, its strongest hypotheses and their evidence status. It introduces the detailed pain records."
        },
        {
          "label": "Validation questions",
          "example": "What is the actual workflow, effort and cost of exceptions?",
          "type": "textarea",
          "options": [],
          "help": "Open questions that could confirm, refine or reject the pain hypotheses. Avoid questions that lead the customer toward a preferred answer."
        }
      ],
      "columns": [
        "Pain ID",
        "Pain",
        "Evidence",
        "Estimated impact",
        "Confidence",
        "Status"
      ],
      "examples": [
        [
          "PAIN-01",
          "Manual invoice matching",
          "Fictional careers note",
          "EUR 138,000/year estimate",
          "Low",
          "Hypothesis — not confirmed"
        ]
      ],
      "action": "Publish pain register",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "A stable reference used to link this item to sources, decisions and downstream artifacts. Keep it consistent when the wording changes.",
        "The specific customer difficulty being assessed. Describe the workflow and impact rather than naming a product feature.",
        "The information supporting the claim, including comparisons and limitations where relevant. Record traceable support rather than an unsupported assertion.",
        "The size of the problem or benefit in stated units and a timeframe. Mark estimates and retain the assumptions behind them.",
        "How certain the team is about this claim, estimate or identity match and the basis for that confidence.",
        "The current disposition of this item, such as pending, confirmed, refined or rejected. It must reflect the evidence and the workflow's allowed next action."
      ],
      "outputHelp": "The output from “Record & package”, prepared by Account owner. It captures the pain register for Stage 5. Write the register summary and validation questions alongside each evidence-linked pain. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Pain register & handoff brief. Each record captures Pain ID, Pain, Evidence, Estimated impact, Confidence, Status. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S04-P07",
        "actions": [
          "Assemble the pain register with pain IDs, wording, mechanism, source references, impact range and confidence.",
          "Attach reviewer conclusions and the questions that must later be answered by the customer.",
          "Freeze the reviewed version and pass it to Stage 5 with the company ID and relevant capability links.",
          "Retain rejected hypotheses so future discovery can show why the original idea changed."
        ],
        "completion": "The handoff is an evidence-backed hypothesis register, not a list of asserted customer problems.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 3,
            "step": 7,
            "title": "the company dossier for Stage 4",
            "fields": [
              "Executive summary",
              "Operational hooks to probe",
              "Known unknowns"
            ],
            "columns": [
              "Dossier section",
              "Readiness",
              "Handoff note"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-2",
            "kind": "local",
            "stage": 4,
            "step": 2,
            "title": "a list of candidate pains",
            "fields": [
              "Reasoning boundaries"
            ],
            "columns": [
              "Hypothesis",
              "Category",
              "Clue",
              "Alternative explanation"
            ],
            "purpose": "Reference the original Pain hypothesis wall so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-3",
            "kind": "local",
            "stage": 4,
            "step": 3,
            "title": "pains with evidence attached",
            "fields": [
              "Minimum evidence bar",
              "Rejected hypotheses"
            ],
            "columns": [
              "Pain",
              "Supporting signal",
              "Contradicting signal",
              "Source",
              "Strength"
            ],
            "purpose": "Reference the original Pain evidence balance so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-4",
            "kind": "local",
            "stage": 4,
            "step": 4,
            "title": "pains with mechanism + rough impact",
            "fields": [
              "People affected",
              "Hours per person per week",
              "Loaded hourly cost (EUR)",
              "Working weeks per year",
              "Mechanism & assumptions"
            ],
            "columns": [
              "Pain",
              "Root mechanism",
              "Estimate confidence"
            ],
            "purpose": "Reference the original Pain impact worksheet so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-5",
            "kind": "local",
            "stage": 4,
            "step": 5,
            "title": "a ranked pain list",
            "fields": [
              "Trade-off rationale"
            ],
            "columns": [
              "Pain",
              "Evidence / 5",
              "Impact / 5",
              "Solution fit / 5",
              "Urgency / 5",
              "Confidence / 5"
            ],
            "purpose": "Reference the original Pain prioritization matrix so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-6",
            "kind": "local",
            "stage": 4,
            "step": 6,
            "title": "a validated, flagged pain list",
            "fields": [
              "Reviewer challenge",
              "Required customer confirmation"
            ],
            "columns": [
              "Pain",
              "Speculation risk",
              "Impact adjustment",
              "Retain / reject",
              "Hypothesis label"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Current capability sheet and relevant industry experience; original company sources; customer confirmation is not yet available.",
        "tools": [
          "docs",
          "sheets",
          "crm"
        ],
        "future": "Add a versioned pain register consumed again by Stage 10, preserving original hypotheses rather than replacing them with later wording."
      },
      "input": "a validated, flagged pain list"
    }
  ],
  "sections": {
    "1": "| Role | Who they are | What they own |\n|------|--------------|---------------|\n| **Solution/domain expert** | Knows the problem space | Spots likely pains from experience |\n| **Account owner / sales** | Knows the account | Ties pains to this specific company |\n| **Analyst** | Evidence finder | Hunts for signals that confirm a pain is real |\n| **Reviewer** | Reality-checker | Kills speculative or inflated pains |",
    "2": "**What starts the work:** the company dossier from Company Research (Stage 3).\n\n**What humans gather first:**\n- The dossier (business, ops, tech, structure) and flagged hooks.\n- A list of what *we* can actually solve (our capabilities).\n- Known industry pain patterns (\"logistics firms usually struggle with X\").\n- Any direct hints (a complaint in a review, a telling job ad).",
    "4": "```\nAccount owner+Expert --(context)--> Expert+Owner --(candidate pains)-->\nAnalyst --(pains + evidence)--> Expert --(pains + impact)-->\nExpert+Owner --(ranked pains)--> Reviewer --(validated pains)-->\nAccount owner --(pain register)--> STAGE 5\n```\n\n- **Into this stage:** company dossier + our capabilities + industry pain patterns.\n- **Out of this stage:** a ranked, evidence-backed pain register (flagged as hypotheses to confirm), delivered to **Opportunity Assessment**.",
    "5": "1. **Which parts of the business are problem-rich.**\n2. **Plausible pain vs. a stretch.**\n3. **How much evidence is enough** to keep a hypothesis.\n4. **Order-of-magnitude impact** with incomplete data.\n5. **Big-but-speculative vs. small-but-certain.**\n6. **Knowing these are still guesses** that need customer confirmation.",
    "6": "| Tools | Artifacts produced |\n|-------|--------------------|\n| Dossier, capability sheet, industry knowledge | Shared context |\n| Whiteboard / notes | Candidate pain list |\n| Job boards, Glassdoor, news, tech signals | Pains + evidence |\n| Back-of-envelope math | Pains + mechanism + impact |\n| Scoring spreadsheet | Ranked pain list |\n| Pain register doc / CRM | Pain register |",
    "7": "**\"Where's the signal?\"** - forces evidence, not imagination.\n- **Hypothesis flagging** - keeps the team honest that pains are unconfirmed.\n- **Impact reality check** - stops inflated savings claims.\n- **Common failure modes:** inventing pains that fit our product, over-stating impact, treating guesses as confirmed, ignoring contradicting signals.",
    "8": "| Human activity | Could become agent |\n|----------------|--------------------|\n| Loading context | Intake agent |\n| Brainstorming pains | Hypothesis agent |\n| Finding evidence | Evidence agents |\n| Estimating impact | Impact agent |\n| Prioritizing | Scoring agent |\n| Challenging | Critic agent |\n| Recording | Reporting agent |\n\n> The expert's \"guess from clues, then demand evidence, then size it\" routine is exactly a hypothesis-then-evidence agent loop."
  },
  "branches": [
    {
      "fromStep": 6,
      "to": "S3",
      "condition": "Speculation or inflated impact: revisit evidence"
    }
  ]
};
