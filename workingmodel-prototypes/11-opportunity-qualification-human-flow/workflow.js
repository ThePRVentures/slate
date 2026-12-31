window.WORKFLOW = {
  "number": 11,
  "slug": "11-opportunity-qualification-human-flow",
  "title": "Opportunity Qualification",
  "goal": "Humans decide if this confirmed problem is really worth pursuing as a deal - checking budget, authority, decision process, competition and fit, using a sales framework like MEDDICC or BANT.",
  "sourceFile": "11-opportunity-qualification-human-flow.md",
  "source": "# Opportunity Qualification - The Human Working Model\n\n> **Stage 11 of the Complete Customer Lifecycle**\n> **What it achieves:** Humans **decide if this confirmed problem is really worth pursuing as a deal** - checking budget, authority, decision process, competition and fit, using a sales framework like MEDDICC or BANT.\n\nDescribed so each human role can later become an independent agent.\n\n---\n\n## 1. The humans involved (roles)\n\n| Role | Who they are | What they own |\n|------|--------------|---------------|\n| **Account exec (AE)** | Owns the deal | Fills the framework, drives the go/no-go |\n| **Sales manager** | The qualifier | Pressure-tests the deal |\n| **Solutions engineer** (optional) | Technical/scope read | Rough scope and effort |\n| **Reviewer/manager** | Deal gatekeeper | Stops the team chasing dead deals |\n\n---\n\n## 2. Trigger & inputs\n\n**What starts the work:** the confirmed, quantified pains from Pain-Point Validation (Stage 10).\n\n**What humans gather first:**\n- The confirmed pains and their impact.\n- A qualification framework (MEDDICC/BANT).\n- Known budget/authority/timeline signals.\n- How the customer buys (procurement, security review, approvals).\n\n---\n\n## 3. The human workflow, step by step\n\n### Step 1 - Frame against the method (AE)\n- Maps what we know onto the framework: Metrics, Economic buyer, Decision criteria, Decision process, Identified pain, Champion, Competition.\n- **Produces:** a qualification frame (with blanks). **Hands to:** gap hunting.\n\n### Step 2 - Spot the gaps (AE + Manager)\n- Identifies what's unknown (\"we don't know who signs\" / \"no budget confirmed\") and how to find out.\n- **Judgment call:** which gaps are deal-breakers if unresolved.\n- **Produces:** a list of gaps + how to close them. **Hands to:** evidence gathering.\n\n### Step 3 - Fill the gaps (AE)\n- Gets answers from the customer, CRM, prior calls, or research. Records the source for each.\n- **Judgment call:** when an answer is solid vs. a hopeful assumption.\n- **Produces:** a completed frame. **Hands to:** deal shaping.\n\n### Step 4 - Shape the deal (AE + SE)\n- Drafts the rough deal: scope, likely solution, price band, timeline, risks.\n- **Produces:** a deal shape. **Hands to:** scoring.\n\n### Step 5 - Score & decide pursue (AE + Manager)\n- Rates pain severity, budget/authority, decision clarity, champion strength, competitive position, and fit vs. effort. Compares to a \"worth pursuing\" bar.\n- **Judgment call:** is the juice worth the squeeze?\n- **Produces:** a qualified deal with go/no-go. **Hands to:** the reviewer.\n\n### Step 6 - Pressure-test (Reviewer / Manager)\n- Attacks the weak spots: \"You don't actually have the economic buyer. Your champion is junior. There's a real no-decision risk. Can we even win against the incumbent?\"\n- Demands the gaps be closed before \"go\".\n- **Produces:** a validated deal + risk list. **Hands to:** planning.\n\n### Step 7 - Plan next steps & hand off (AE)\n- Writes a short qualification summary and a plan to advance the deal.\n- Packages scope + success criteria for the next stage (Solution Engineering).\n- **Produces:** the qualification summary for Stage 12.\n\n---\n\n## 4. Handoffs (who passes what to whom)\n\n```\nAE --(qualification frame)--> AE+Manager --(gaps + how to close)-->\nAE --(completed frame)--> AE+SE --(deal shape)-->\nAE+Manager --(qualified go/no-go)--> Reviewer --(validated deal + risks)-->\nAE --(qualification summary)--> STAGE 12\n```\n\n- **Into this stage:** confirmed, quantified pains (from Pain-Point Validation).\n- **Out of this stage:** a qualified deal with go/no-go, scope and success criteria, delivered to **Solution Engineering**.\n\n---\n\n## 5. The judgment calls (the hard-to-automate core)\n\n1. **Which gaps are deal-breakers.**\n2. **Solid answer vs. hopeful assumption.**\n3. **Is the juice worth the squeeze?**\n4. **Do we actually have the economic buyer and a real champion?**\n5. **No-decision and competitive risk.**\n6. **Where to set the pursue bar.**\n\n---\n\n## 6. Tools humans use & artifacts they produce\n\n| Tools | Artifacts produced |\n|-------|--------------------|\n| CRM, MEDDICC/BANT template | Qualification frame |\n| Deal review | Gaps + closure plan |\n| Customer calls, CRM | Completed frame |\n| Pricing, scoping notes | Deal shape |\n| Scorecard | Qualified go/no-go |\n| Qualification summary | Qualification summary + plan |\n\n---\n\n## 7. How humans catch mistakes (quality checks / failure modes)\n\n- **Economic-buyer check** - \"no access to the buyer\" is the classic silent killer.\n- **Champion strength test** - a junior fan is not a champion.\n- **No-decision risk** - the biggest competitor is often \"do nothing\".\n- **Common failure modes:** happy-ears qualification, assuming budget, single-threading, ignoring the incumbent, pursuing because effort was already spent (sunk cost).\n\n---\n\n## 8. Agent-conversion map\n\n| Human activity | Could become agent |\n|----------------|--------------------|\n| Framing to the method | Intake agent |\n| Spotting gaps | Gap agents |\n| Filling gaps | Evidence agent |\n| Shaping the deal | Deal-shaping agent |\n| Scoring/deciding | Scoring agent |\n| Pressure-testing | Critic agent |\n| Planning/packaging | Reporting agent + human sign-off |\n\n> The framework-driven \"fill the fields, find the gaps, score, pressure-test\" routine is a deterministic qualification pipeline with a mandatory human gate.\n\n",
  "steps": [
    {
      "number": 1,
      "title": "Frame against the method",
      "owner": "AE",
      "output": "a qualification frame (with blanks)",
      "activities": [
        "Maps what we know onto the framework: Metrics, Economic buyer, Decision criteria, Decision process, Identified pain, Champion, Competition."
      ],
      "sourceLine": 35,
      "editor": {
        "kind": "qualification",
        "title": "MEDDICC / BANT evidence canvas",
        "instructions": "Choose a framework and complete each dimension with evidence and confidence; switch views without deleting prior answers.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "MEDDICC / BANT qualification canvas",
      "fields": [
        {
          "label": "Qualification framework",
          "example": "MEDDICC",
          "type": "select",
          "options": [
            "MEDDICC",
            "BANT"
          ],
          "help": "The sales method used to assess the deal. MEDDICC covers metrics, buyer, decision criteria/process, pain, champion and competition; BANT covers budget, authority, need and timeline."
        },
        {
          "label": "Confirmed pain & metrics",
          "example": "Manual exception matching; provisional 60 hours/week.",
          "type": "textarea",
          "options": [],
          "help": "The validated customer problem and the quantified impact or targets used in qualification, retaining any measurement limitations."
        }
      ],
      "columns": [
        "Dimension",
        "Known answer",
        "Evidence",
        "Confidence"
      ],
      "examples": [
        [
          "Metrics",
          "Target 50% effort reduction",
          "Demo discovery",
          "Medium"
        ],
        [
          "Economic buyer",
          "CFO Riley Chen",
          "Demo stakeholder map",
          "Low"
        ],
        [
          "Decision criteria",
          "Accuracy and human review",
          "Demo requirements",
          "Medium"
        ],
        [
          "Decision process",
          "IT then CFO approval",
          "Demo assumption",
          "Low"
        ],
        [
          "Identified pain",
          "Manual exceptions",
          "Demo validation",
          "Medium"
        ],
        [
          "Champion",
          "Morgan Vale",
          "Demo engagement",
          "Medium"
        ],
        [
          "Competition",
          "Incumbent ERP workflow",
          "Demo assumption",
          "Low"
        ]
      ],
      "action": "Publish qualification frame",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "A qualification category from MEDDICC or BANT, such as economic buyer, budget, champion or timeline.",
        "The current answer for this qualification dimension, with evidence and confidence kept alongside it.",
        "The information supporting the claim, including comparisons and limitations where relevant. Record traceable support rather than an unsupported assertion.",
        "How certain the team is about this claim, estimate or identity match and the basis for that confidence."
      ],
      "outputHelp": "The output from “Frame against the method”, prepared by AE. It captures a qualification frame (with blanks). Choose a framework and complete each dimension with evidence and confidence; switch views without deleting prior answers. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in MEDDICC / BANT evidence canvas. Each record captures Dimension, Known answer, Evidence, Confidence. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S11-P01",
        "actions": [
          "Choose MEDDICC or BANT with the manager and write the dimension definitions so ratings are consistent.",
          "Map the validated pains and known buying facts into the framework, linking sources for every populated answer.",
          "Leave budget, authority or timing blank/unknown when not supported; distinguish direct buyer statements from champion guesses.",
          "Record evidence confidence and create a list of unknown dimensions for the next gap review."
        ],
        "completion": "The framework reflects knowledge, not completeness theater. A populated field without evidence remains an assumption.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 10,
            "step": 7,
            "title": "the validation report for Stage 11",
            "fields": [
              "Validation summary",
              "Rejected & pending cases"
            ],
            "columns": [
              "Pain",
              "Final status",
              "Quantified impact",
              "Reason",
              "Next-stage caveat"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          }
        ],
        "supplies": "Chosen MEDDICC/BANT rubric; real customer budget/authority/decision evidence; internal pursuit bar and delivery capacity.",
        "tools": [
          "crm",
          "docs",
          "sheets"
        ],
        "future": "Add dimension-level source/confidence/state and framework switching without deleting earlier evidence or treating a filled template as qualified."
      },
      "input": "What starts the work: the confirmed, quantified pains from Pain-Point Validation (Stage 10).\n\nWhat humans gather first:\n- The confirmed pains and their impact.\n- A qualification framework (MEDDICC/BANT).\n- Known budget/authority/timeline signals.\n- How the customer buys (procurement, security review, approvals)."
    },
    {
      "number": 2,
      "title": "Spot the gaps",
      "owner": "AE + Manager",
      "output": "a list of gaps + how to close them",
      "activities": [
        "Identifies what's unknown (\"we don't know who signs\" / \"no budget confirmed\") and how to find out.",
        "Judgment call: which gaps are deal-breakers if unresolved."
      ],
      "sourceLine": 39,
      "editor": {
        "kind": "planner",
        "title": "Qualification gap action plan",
        "instructions": "Schedule gap-closing actions with blocking status, owners and dates.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Deal gap closure planner",
      "fields": [
        {
          "label": "Deal-breaker gaps",
          "example": "No confirmed budget or access to economic buyer.",
          "type": "textarea",
          "options": [],
          "help": "Unknowns that could make the opportunity unviable, such as no budget, no buyer access or an impossible technical constraint."
        },
        {
          "label": "Closure priority",
          "example": "Validate buying process before detailed solution investment.",
          "type": "textarea",
          "options": [],
          "help": "The order in which qualification gaps should be resolved, prioritizing those that could stop the deal."
        }
      ],
      "columns": [
        "Gap",
        "Blocking?",
        "Question / action",
        "Owner",
        "Due date"
      ],
      "examples": [
        [
          "Budget",
          "Yes",
          "Ask CFO for budget band",
          "AE",
          "2027-01-18"
        ],
        [
          "Security process",
          "Yes",
          "Meet IT evaluator",
          "SE",
          "2027-01-19"
        ]
      ],
      "action": "Publish gap closure plan",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "An unresolved weakness or missing fact. State precisely what prevents confidence or advancement.",
        "Whether this gap prevents the deal from proceeding safely or commercially until it is resolved.",
        "The concrete action needed to resolve an issue or move work forward. Make it specific enough to assign and verify.",
        "The person or role accountable for the action, risk or deliverable. Name responsibility clearly enough for a handoff.",
        "When an action should be completed or the event that triggers it. Include an explicit date or clearly defined trigger."
      ],
      "outputHelp": "The output from “Spot the gaps”, prepared by AE + Manager. It captures a list of gaps + how to close them. Schedule gap-closing actions with blocking status, owners and dates. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Qualification gap action plan. Each record captures Gap, Blocking?, Question / action, Owner, Due date. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S11-P02",
        "actions": [
          "Review the frame with the manager, identifying gaps that could stop purchasing or delivery.",
          "For each gap write the question, the stakeholder who can answer, the owner and the deadline.",
          "Mark blocking versus non-blocking and identify dependencies between questions, such as buyer introduction before budget confirmation.",
          "Schedule closure actions and hold further investment when a material gap cannot be resolved."
        ],
        "completion": "Every blocking gap has an accountable next action or an explicit no-go/hold decision; sunk effort is not a reason to ignore it.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 10,
            "step": 7,
            "title": "the validation report for Stage 11",
            "fields": [
              "Validation summary",
              "Rejected & pending cases"
            ],
            "columns": [
              "Pain",
              "Final status",
              "Quantified impact",
              "Reason",
              "Next-stage caveat"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 11,
            "step": 1,
            "title": "a qualification frame (with blanks)",
            "fields": [
              "Qualification framework",
              "Confirmed pain & metrics"
            ],
            "columns": [
              "Dimension",
              "Known answer",
              "Evidence",
              "Confidence"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Chosen MEDDICC/BANT rubric; real customer budget/authority/decision evidence; internal pursuit bar and delivery capacity.",
        "tools": [
          "crm",
          "docs",
          "issues",
          "meeting"
        ],
        "future": "Add gap tasks with blocker severity, target stakeholder, due date and evidence-of-closure requirements."
      },
      "input": "a qualification frame (with blanks)"
    },
    {
      "number": 3,
      "title": "Fill the gaps",
      "owner": "AE",
      "output": "a completed frame",
      "activities": [
        "Gets answers from the customer, CRM, prior calls, or research. Records the source for each.",
        "Judgment call: when an answer is solid vs. a hopeful assumption."
      ],
      "sourceLine": 44,
      "editor": {
        "kind": "evidence",
        "title": "Qualification answer library",
        "instructions": "Attribute every budget, authority and process answer and preserve remaining gaps.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Qualification evidence register",
      "fields": [
        {
          "label": "Solid-answer threshold",
          "example": "Attribute each answer; distinguish authorization from speculation.",
          "type": "textarea",
          "options": [],
          "help": "What makes a qualification answer sufficiently reliable. State the source, authority and evidence needed instead of accepting assumptions."
        }
      ],
      "columns": [
        "Dimension",
        "Answer",
        "Source",
        "Fact / assumption",
        "Remaining gap"
      ],
      "examples": [
        [
          "Budget",
          "EUR 40k–60k considered",
          "Fictional CFO conversation",
          "Demo statement",
          "Formal approval pending"
        ],
        [
          "Decision process",
          "IT review then CFO sign-off",
          "Fictional IT meeting",
          "Demo statement",
          "Security review"
        ]
      ],
      "action": "Update qualification evidence",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "A qualification category from MEDDICC or BANT, such as economic buyer, budget, champion or timeline.",
        "The current response to the qualification question, attributed to a source and marked with its confidence or remaining uncertainty.",
        "The traceable location of the evidence: a URL, document, transcript or identifiable record. A source reference alone does not make a claim verified.",
        "Whether this is a direct, supported statement or the team's interpretation or assumption. Preserve that distinction for downstream decisions.",
        "An unresolved weakness or missing fact. State precisely what prevents confidence or advancement."
      ],
      "outputHelp": "The output from “Fill the gaps”, prepared by AE. It captures a completed frame. Attribute every budget, authority and process answer and preserve remaining gaps. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Qualification answer library. Each record captures Dimension, Answer, Source, Fact / assumption, Remaining gap. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S11-P03",
        "actions": [
          "Use prior call notes and CRM history first, checking whether the information is still current.",
          "Ask the appropriate customer stakeholder about budget ownership, approval sequence, criteria and timing through a permitted conversation.",
          "Record the actual answer, speaker, date and reference. Mark claims like probably has budget as assumptions.",
          "Update the frame and close a gap only when the agreed evidence threshold is met; keep disputed answers open."
        ],
        "completion": "The answer comes from someone able to know or decide; research cannot invent internal budget or approval facts.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 10,
            "step": 7,
            "title": "the validation report for Stage 11",
            "fields": [
              "Validation summary",
              "Rejected & pending cases"
            ],
            "columns": [
              "Pain",
              "Final status",
              "Quantified impact",
              "Reason",
              "Next-stage caveat"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 11,
            "step": 1,
            "title": "a qualification frame (with blanks)",
            "fields": [
              "Qualification framework",
              "Confirmed pain & metrics"
            ],
            "columns": [
              "Dimension",
              "Known answer",
              "Evidence",
              "Confidence"
            ],
            "purpose": "Reference the original MEDDICC / BANT evidence canvas so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-2",
            "kind": "local",
            "stage": 11,
            "step": 2,
            "title": "a list of gaps + how to close them",
            "fields": [
              "Deal-breaker gaps",
              "Closure priority"
            ],
            "columns": [
              "Gap",
              "Blocking?",
              "Question / action",
              "Owner",
              "Due date"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Chosen MEDDICC/BANT rubric; real customer budget/authority/decision evidence; internal pursuit bar and delivery capacity.",
        "tools": [
          "meeting",
          "mail",
          "crm",
          "search",
          "docs"
        ],
        "future": "Add question-to-answer lineage and customer-source references; a CRM connector should show when/where answers originated."
      },
      "input": "a list of gaps + how to close them"
    },
    {
      "number": 4,
      "title": "Shape the deal",
      "owner": "AE + SE",
      "output": "a deal shape",
      "activities": [
        "Drafts the rough deal: scope, likely solution, price band, timeline, risks."
      ],
      "sourceLine": 49,
      "editor": {
        "kind": "document",
        "title": "Deal scope & success charter",
        "instructions": "Write scope, price band, timeline and risks with clear in/out boundaries.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Deal shaping studio",
      "fields": [
        {
          "label": "Scope",
          "example": "Invoice matching pilot, ERP export integration and exception review.",
          "type": "textarea",
          "options": [],
          "help": "The intended boundaries of the deal or work package: what is included and what is explicitly excluded."
        },
        {
          "label": "Price low (EUR)",
          "example": 40000,
          "type": "number",
          "options": [],
          "help": "The lower or upper end of the estimated customer price range in euros. Together they describe a provisional band, not a signed quote."
        },
        {
          "label": "Price high (EUR)",
          "example": 60000,
          "type": "number",
          "options": [],
          "help": "The lower or upper end of the estimated customer price range in euros. Together they describe a provisional band, not a signed quote."
        },
        {
          "label": "Timeline (weeks)",
          "example": 8,
          "type": "number",
          "options": [],
          "help": "The estimated duration of delivery or the deal plan in weeks. Include scheduling constraints and dependencies in the associated notes."
        },
        {
          "label": "Delivery risks",
          "example": "Access delays and unfamiliar ERP exports.",
          "type": "textarea",
          "options": [],
          "help": "Conditions that could cause implementation to fail, exceed cost or miss its timeline. State the consequence and mitigation."
        }
      ],
      "columns": [
        "Workstream",
        "In scope?",
        "Success criterion"
      ],
      "examples": [
        [
          "Invoice matching",
          "Yes",
          "95% test accuracy"
        ],
        [
          "Payroll automation",
          "No",
          "Outside this opportunity"
        ]
      ],
      "action": "Publish deal shape",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "A distinct delivery area, such as configuration, integration or training, with its own owner and progress.",
        "Whether the proposed work is included in the intended deal. Explicit exclusions help prevent scope creep.",
        "The observable condition that determines success or acceptance. State a measurable or testable result rather than general satisfaction."
      ],
      "outputHelp": "The output from “Shape the deal”, prepared by AE + SE. It captures a deal shape. Write scope, price band, timeline and risks with clear in/out boundaries. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Deal scope & success charter. Each record captures Workstream, In scope?, Success criterion. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S11-P04",
        "actions": [
          "Use validated requirements to outline a bounded solution and its in/out scope.",
          "Consult an SE on feasible shape and timeline, and pricing/finance on a justified provisional price band.",
          "Write measurable success criteria, dependencies and risks; flag what awaits detailed design.",
          "Save the shape as a provisional qualification artifact, not a contractual commitment."
        ],
        "completion": "Scope, price range and timeline are internally consistent; success criteria are measurable and major risks are explicit.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 10,
            "step": 7,
            "title": "the validation report for Stage 11",
            "fields": [
              "Validation summary",
              "Rejected & pending cases"
            ],
            "columns": [
              "Pain",
              "Final status",
              "Quantified impact",
              "Reason",
              "Next-stage caveat"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 11,
            "step": 1,
            "title": "a qualification frame (with blanks)",
            "fields": [
              "Qualification framework",
              "Confirmed pain & metrics"
            ],
            "columns": [
              "Dimension",
              "Known answer",
              "Evidence",
              "Confidence"
            ],
            "purpose": "Reference the original MEDDICC / BANT evidence canvas so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-2",
            "kind": "local",
            "stage": 11,
            "step": 2,
            "title": "a list of gaps + how to close them",
            "fields": [
              "Deal-breaker gaps",
              "Closure priority"
            ],
            "columns": [
              "Gap",
              "Blocking?",
              "Question / action",
              "Owner",
              "Due date"
            ],
            "purpose": "Reference the original Qualification gap action plan so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-3",
            "kind": "local",
            "stage": 11,
            "step": 3,
            "title": "a completed frame",
            "fields": [
              "Solid-answer threshold"
            ],
            "columns": [
              "Dimension",
              "Answer",
              "Source",
              "Fact / assumption",
              "Remaining gap"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Chosen MEDDICC/BANT rubric; real customer budget/authority/decision evidence; internal pursuit bar and delivery capacity.",
        "tools": [
          "docs",
          "sheets",
          "cost",
          "draw"
        ],
        "future": "Add deal-shape objects with scope items, acceptance metrics, price range and preliminary delivery review."
      },
      "input": "a completed frame"
    },
    {
      "number": 5,
      "title": "Score & decide pursue",
      "owner": "AE + Manager",
      "output": "a qualified deal with go/no-go",
      "activities": [
        "Rates pain severity, budget/authority, decision clarity, champion strength, competitive position, and fit vs. effort. Compares to a \"worth pursuing\" bar.",
        "Judgment call: is the juice worth the squeeze?"
      ],
      "sourceLine": 53,
      "editor": {
        "kind": "scorecard",
        "title": "Qualification decision scorecards",
        "instructions": "Score pain, budget/authority, champion and competitive fit with evidence and explicit risk.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Qualification go / no-go",
      "fields": [
        {
          "label": "Pursuit bar",
          "example": "Budget band, buyer access and measurable pain; close remaining security gap.",
          "type": "textarea",
          "options": [],
          "help": "The minimum evidence and commercial conditions required to invest more effort in the deal. Include resource limits and any deal-breaking gaps."
        },
        {
          "label": "Decision rationale",
          "example": "Pursue bounded design work in the demo scenario.",
          "type": "textarea",
          "options": [],
          "help": "The evidence and trade-offs supporting the deal decision. Explain why to pursue, hold or reject rather than simply restating the selected status."
        }
      ],
      "columns": [
        "Dimension",
        "Score / 5",
        "Evidence",
        "Risk"
      ],
      "examples": [
        [
          "Pain",
          "4",
          "Demo validation",
          "Baseline estimate"
        ],
        [
          "Budget / authority",
          "3",
          "Demo CFO conversation",
          "Formal approval pending"
        ],
        [
          "Champion",
          "4",
          "Demo process owner",
          "Influence untested"
        ],
        [
          "Competitive fit",
          "3",
          "Demo alternatives",
          "Incumbent remains"
        ]
      ],
      "action": "Record qualified decision",
      "choices": [
        "Pursue",
        "No-go",
        "Hold",
        "Needs rework"
      ],
      "columnHelp": [
        "A qualification category from MEDDICC or BANT, such as economic buyer, budget, champion or timeline.",
        "A rating from 1 to 5 against the named criterion, where higher is better. Include the reasoning rather than presenting the number as an objective fact.",
        "The information supporting the claim, including comparisons and limitations where relevant. Record traceable support rather than an unsupported assertion.",
        "A possible problem that could prevent success or increase cost or delay. State its consequence, not just its name."
      ],
      "outputHelp": "The output from “Score & decide pursue”, prepared by AE + Manager. It captures a qualified deal with go/no-go. Score pain, budget/authority, champion and competitive fit with evidence and explicit risk. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Qualification decision scorecards. Each record captures Dimension, Score / 5, Evidence, Risk. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S11-P05",
        "actions": [
          "Rate pain severity, budget/authority evidence, decision clarity, champion influence, competitive fit and effort.",
          "Apply hard blockers before comparing overall score. Do not assume a friendly contact is the economic buyer.",
          "Compare the proposed investment against the pursuit bar and choose pursue/no-go/hold with conditions.",
          "Record the manager’s decision and the evidence version used; do not move CRM stage simply because the template is complete."
        ],
        "completion": "The decision has buying evidence and respects blockers/capacity. Unconfirmed budget or inaccessible authority remains a risk.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 10,
            "step": 7,
            "title": "the validation report for Stage 11",
            "fields": [
              "Validation summary",
              "Rejected & pending cases"
            ],
            "columns": [
              "Pain",
              "Final status",
              "Quantified impact",
              "Reason",
              "Next-stage caveat"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 11,
            "step": 1,
            "title": "a qualification frame (with blanks)",
            "fields": [
              "Qualification framework",
              "Confirmed pain & metrics"
            ],
            "columns": [
              "Dimension",
              "Known answer",
              "Evidence",
              "Confidence"
            ],
            "purpose": "Reference the original MEDDICC / BANT evidence canvas so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-2",
            "kind": "local",
            "stage": 11,
            "step": 2,
            "title": "a list of gaps + how to close them",
            "fields": [
              "Deal-breaker gaps",
              "Closure priority"
            ],
            "columns": [
              "Gap",
              "Blocking?",
              "Question / action",
              "Owner",
              "Due date"
            ],
            "purpose": "Reference the original Qualification gap action plan so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-3",
            "kind": "local",
            "stage": 11,
            "step": 3,
            "title": "a completed frame",
            "fields": [
              "Solid-answer threshold"
            ],
            "columns": [
              "Dimension",
              "Answer",
              "Source",
              "Fact / assumption",
              "Remaining gap"
            ],
            "purpose": "Reference the original Qualification answer library so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-4",
            "kind": "local",
            "stage": 11,
            "step": 4,
            "title": "a deal shape",
            "fields": [
              "Scope",
              "Price low (EUR)",
              "Price high (EUR)",
              "Timeline (weeks)",
              "Delivery risks"
            ],
            "columns": [
              "Workstream",
              "In scope?",
              "Success criterion"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Chosen MEDDICC/BANT rubric; real customer budget/authority/decision evidence; internal pursuit bar and delivery capacity.",
        "tools": [
          "sheets",
          "crm",
          "meeting"
        ],
        "future": "Add qualification gates beyond averages, with dimension completeness, buyer-access evidence and approved next investment."
      },
      "input": "a deal shape"
    },
    {
      "number": 6,
      "title": "Pressure-test",
      "owner": "Reviewer / Manager",
      "output": "a validated deal + risk list",
      "activities": [
        "Attacks the weak spots: \"You don't actually have the economic buyer. Your champion is junior. There's a real no-decision risk. Can we even win against the incumbent?\"",
        "Demands the gaps be closed before \"go\"."
      ],
      "sourceLine": 58,
      "editor": {
        "kind": "review",
        "title": "Deal pressure-test desk",
        "instructions": "Challenge buyer access, champion influence and no-decision risk; capture accountable mitigations.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Deal pressure-test room",
      "fields": [
        {
          "label": "Economic buyer test",
          "example": "Confirm direct access rather than assuming champion can secure approval.",
          "type": "textarea",
          "options": [],
          "help": "Evidence that the team has identified and can reach the person who controls the budget or final commercial approval."
        },
        {
          "label": "No-decision & competition test",
          "example": "Customer could retain existing ERP workflow; prove incremental value.",
          "type": "textarea",
          "options": [],
          "help": "A check of whether the customer may do nothing or choose an alternative, and how that affects your ability to win."
        }
      ],
      "columns": [
        "Weak spot",
        "Challenge",
        "Risk owner",
        "Mitigation"
      ],
      "examples": [
        [
          "Security gap",
          "Do we know the approval timeline?",
          "SE",
          "Schedule IT review"
        ]
      ],
      "action": "Validate deal & risks",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "An unresolved weakness or missing fact. State precisely what prevents confidence or advancement.",
        "The skeptical question testing this weak point. Specify what evidence would make the deal or recommendation more credible.",
        "The person or role accountable for the action, risk or deliverable. Name responsibility clearly enough for a handoff.",
        "The concrete action that reduces a risk's likelihood or impact, including ownership where known."
      ],
      "outputHelp": "The output from “Pressure-test”, prepared by Reviewer / Manager. It captures a validated deal + risk list. Challenge buyer access, champion influence and no-decision risk; capture accountable mitigations. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Deal pressure-test desk. Each record captures Weak spot, Challenge, Risk owner, Mitigation. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S11-P06",
        "actions": [
          "Pressure-test buyer access, the champion’s real influence and the customer’s ability to decide.",
          "Compare the incumbent and doing nothing to the proposed solution; ask what event would force a decision.",
          "Challenge optimistic budget/timing claims using the quoted sources and customer process.",
          "Assign mitigations and reopen gaps; hold the deal where a critical gap remains unresolved."
        ],
        "completion": "No-decision and competitive risk are explicitly considered. A high aggregate score cannot waive a blocker.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 10,
            "step": 7,
            "title": "the validation report for Stage 11",
            "fields": [
              "Validation summary",
              "Rejected & pending cases"
            ],
            "columns": [
              "Pain",
              "Final status",
              "Quantified impact",
              "Reason",
              "Next-stage caveat"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 11,
            "step": 1,
            "title": "a qualification frame (with blanks)",
            "fields": [
              "Qualification framework",
              "Confirmed pain & metrics"
            ],
            "columns": [
              "Dimension",
              "Known answer",
              "Evidence",
              "Confidence"
            ],
            "purpose": "Reference the original MEDDICC / BANT evidence canvas so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-2",
            "kind": "local",
            "stage": 11,
            "step": 2,
            "title": "a list of gaps + how to close them",
            "fields": [
              "Deal-breaker gaps",
              "Closure priority"
            ],
            "columns": [
              "Gap",
              "Blocking?",
              "Question / action",
              "Owner",
              "Due date"
            ],
            "purpose": "Reference the original Qualification gap action plan so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-3",
            "kind": "local",
            "stage": 11,
            "step": 3,
            "title": "a completed frame",
            "fields": [
              "Solid-answer threshold"
            ],
            "columns": [
              "Dimension",
              "Answer",
              "Source",
              "Fact / assumption",
              "Remaining gap"
            ],
            "purpose": "Reference the original Qualification answer library so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-4",
            "kind": "local",
            "stage": 11,
            "step": 4,
            "title": "a deal shape",
            "fields": [
              "Scope",
              "Price low (EUR)",
              "Price high (EUR)",
              "Timeline (weeks)",
              "Delivery risks"
            ],
            "columns": [
              "Workstream",
              "In scope?",
              "Success criterion"
            ],
            "purpose": "Reference the original Deal scope & success charter so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-5",
            "kind": "local",
            "stage": 11,
            "step": 5,
            "title": "a qualified deal with go/no-go",
            "fields": [
              "Pursuit bar",
              "Decision rationale"
            ],
            "columns": [
              "Dimension",
              "Score / 5",
              "Evidence",
              "Risk"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Chosen MEDDICC/BANT rubric; real customer budget/authority/decision evidence; internal pursuit bar and delivery capacity.",
        "tools": [
          "crm",
          "docs",
          "meeting"
        ],
        "future": "Add manager findings linked to dimensions with closure evidence and a requalification trigger when buying conditions change."
      },
      "input": "a qualified deal with go/no-go"
    },
    {
      "number": 7,
      "title": "Plan next steps & hand off",
      "owner": "AE",
      "output": "the qualification summary for Stage 12",
      "activities": [
        "Writes a short qualification summary and a plan to advance the deal.",
        "Packages scope + success criteria for the next stage (Solution Engineering)."
      ],
      "sourceLine": 63,
      "editor": {
        "kind": "document",
        "title": "Qualification handoff document",
        "instructions": "Publish scope, success criteria, commitments and the plan for solution engineering.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Qualified solution handoff",
      "fields": [
        {
          "label": "Qualification summary",
          "example": "Demo deal has a process owner, provisional budget and bounded pilot scope.",
          "type": "textarea",
          "options": [],
          "help": "The current qualification outcome, scope, buying evidence and unresolved risks that solution engineering needs to know."
        },
        {
          "label": "Success criteria",
          "example": "95% accuracy on agreed test set; 50% effort reduction target; human exceptions.",
          "type": "textarea",
          "options": [],
          "help": "The observable result that would make this activity successful. Specify measurable or testable conditions rather than vague enthusiasm."
        },
        {
          "label": "Advance plan",
          "example": "Design two options; confirm security requirements and baseline.",
          "type": "textarea",
          "options": [],
          "help": "The concrete actions required to move the qualified deal forward, with owners and key dependencies where known."
        }
      ],
      "columns": [
        "Commitment",
        "Owner",
        "Evidence / caveat"
      ],
      "examples": [
        [
          "Budget band",
          "CFO",
          "Fictional conversation; formal approval pending"
        ]
      ],
      "action": "Publish qualification summary",
      "choices": [
        "Pursue",
        "No-go",
        "Hold",
        "Needs rework"
      ],
      "columnHelp": [
        "A promise or obligation that the next owner must honor, including conditions or caveats where applicable.",
        "The person or role accountable for the action, risk or deliverable. Name responsibility clearly enough for a handoff.",
        "The information supporting the claim, including comparisons and limitations where relevant. Record traceable support rather than an unsupported assertion."
      ],
      "outputHelp": "The output from “Plan next steps & hand off”, prepared by AE. It captures the qualification summary for Stage 12. Publish scope, success criteria, commitments and the plan for solution engineering. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Qualification handoff document. Each record captures Commitment, Owner, Evidence / caveat. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S11-P07",
        "actions": [
          "Summarize the current qualification frame, validated pain, buyer context and go/no-go decision.",
          "Include scope, success criteria, provisional budget/timeline and unresolved conditions for design.",
          "Define the next actions and roles needed from customer/SE; record manager sign-off.",
          "Pass only a current pursued deal to Stage 12, keeping no-go/hold cases in the pipeline history."
        ],
        "completion": "The SE receives clear requirements and buying constraints, not an unexplained green score.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 10,
            "step": 7,
            "title": "the validation report for Stage 11",
            "fields": [
              "Validation summary",
              "Rejected & pending cases"
            ],
            "columns": [
              "Pain",
              "Final status",
              "Quantified impact",
              "Reason",
              "Next-stage caveat"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 11,
            "step": 1,
            "title": "a qualification frame (with blanks)",
            "fields": [
              "Qualification framework",
              "Confirmed pain & metrics"
            ],
            "columns": [
              "Dimension",
              "Known answer",
              "Evidence",
              "Confidence"
            ],
            "purpose": "Reference the original MEDDICC / BANT evidence canvas so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-3",
            "kind": "local",
            "stage": 11,
            "step": 3,
            "title": "a completed frame",
            "fields": [
              "Solid-answer threshold"
            ],
            "columns": [
              "Dimension",
              "Answer",
              "Source",
              "Fact / assumption",
              "Remaining gap"
            ],
            "purpose": "Reference the original Qualification answer library so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-4",
            "kind": "local",
            "stage": 11,
            "step": 4,
            "title": "a deal shape",
            "fields": [
              "Scope",
              "Price low (EUR)",
              "Price high (EUR)",
              "Timeline (weeks)",
              "Delivery risks"
            ],
            "columns": [
              "Workstream",
              "In scope?",
              "Success criterion"
            ],
            "purpose": "Reference the original Deal scope & success charter so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-5",
            "kind": "local",
            "stage": 11,
            "step": 5,
            "title": "a qualified deal with go/no-go",
            "fields": [
              "Pursuit bar",
              "Decision rationale"
            ],
            "columns": [
              "Dimension",
              "Score / 5",
              "Evidence",
              "Risk"
            ],
            "purpose": "Reference the original Qualification decision scorecards so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-6",
            "kind": "local",
            "stage": 11,
            "step": 6,
            "title": "a validated deal + risk list",
            "fields": [
              "Economic buyer test",
              "No-decision & competition test"
            ],
            "columns": [
              "Weak spot",
              "Challenge",
              "Risk owner",
              "Mitigation"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Chosen MEDDICC/BANT rubric; real customer budget/authority/decision evidence; internal pursuit bar and delivery capacity.",
        "tools": [
          "docs",
          "crm",
          "storage"
        ],
        "future": "Add versioned engineering briefs linked to pain, buyer and decision evidence plus recipient acceptance."
      },
      "input": "a validated deal + risk list"
    }
  ],
  "sections": {
    "1": "| Role | Who they are | What they own |\n|------|--------------|---------------|\n| **Account exec (AE)** | Owns the deal | Fills the framework, drives the go/no-go |\n| **Sales manager** | The qualifier | Pressure-tests the deal |\n| **Solutions engineer** (optional) | Technical/scope read | Rough scope and effort |\n| **Reviewer/manager** | Deal gatekeeper | Stops the team chasing dead deals |",
    "2": "**What starts the work:** the confirmed, quantified pains from Pain-Point Validation (Stage 10).\n\n**What humans gather first:**\n- The confirmed pains and their impact.\n- A qualification framework (MEDDICC/BANT).\n- Known budget/authority/timeline signals.\n- How the customer buys (procurement, security review, approvals).",
    "4": "```\nAE --(qualification frame)--> AE+Manager --(gaps + how to close)-->\nAE --(completed frame)--> AE+SE --(deal shape)-->\nAE+Manager --(qualified go/no-go)--> Reviewer --(validated deal + risks)-->\nAE --(qualification summary)--> STAGE 12\n```\n\n- **Into this stage:** confirmed, quantified pains (from Pain-Point Validation).\n- **Out of this stage:** a qualified deal with go/no-go, scope and success criteria, delivered to **Solution Engineering**.",
    "5": "1. **Which gaps are deal-breakers.**\n2. **Solid answer vs. hopeful assumption.**\n3. **Is the juice worth the squeeze?**\n4. **Do we actually have the economic buyer and a real champion?**\n5. **No-decision and competitive risk.**\n6. **Where to set the pursue bar.**",
    "6": "| Tools | Artifacts produced |\n|-------|--------------------|\n| CRM, MEDDICC/BANT template | Qualification frame |\n| Deal review | Gaps + closure plan |\n| Customer calls, CRM | Completed frame |\n| Pricing, scoping notes | Deal shape |\n| Scorecard | Qualified go/no-go |\n| Qualification summary | Qualification summary + plan |",
    "7": "**Economic-buyer check** - \"no access to the buyer\" is the classic silent killer.\n- **Champion strength test** - a junior fan is not a champion.\n- **No-decision risk** - the biggest competitor is often \"do nothing\".\n- **Common failure modes:** happy-ears qualification, assuming budget, single-threading, ignoring the incumbent, pursuing because effort was already spent (sunk cost).",
    "8": "| Human activity | Could become agent |\n|----------------|--------------------|\n| Framing to the method | Intake agent |\n| Spotting gaps | Gap agents |\n| Filling gaps | Evidence agent |\n| Shaping the deal | Deal-shaping agent |\n| Scoring/deciding | Scoring agent |\n| Pressure-testing | Critic agent |\n| Planning/packaging | Reporting agent + human sign-off |\n\n> The framework-driven \"fill the fields, find the gaps, score, pressure-test\" routine is a deterministic qualification pipeline with a mandatory human gate."
  },
  "branches": [
    {
      "fromStep": 6,
      "to": "S3",
      "condition": "Unresolved buying gaps: obtain evidence"
    },
    {
      "fromStep": 5,
      "to": "STOP",
      "condition": "No-go: archive or nurture"
    }
  ]
};
