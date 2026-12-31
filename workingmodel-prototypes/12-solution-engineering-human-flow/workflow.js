window.WORKFLOW = {
  "number": 12,
  "slug": "12-solution-engineering-human-flow",
  "title": "Solution Engineering",
  "goal": "Humans design how we'd actually solve the customer's confirmed problem - exploring options, drafting an architecture, estimating effort/cost, and recommending the best approach.",
  "sourceFile": "12-solution-engineering-human-flow.md",
  "source": "# Solution Engineering - The Human Working Model\n\n> **Stage 12 of the Complete Customer Lifecycle**\n> **What it achieves:** Humans **design how we'd actually solve the customer's confirmed problem** - exploring options, drafting an architecture, estimating effort/cost, and recommending the best approach.\n\nDescribed so each human role can later become an independent agent.\n\n---\n\n## 1. The humans involved (roles)\n\n| Role | Who they are | What they own |\n|------|--------------|---------------|\n| **Solutions engineer / architect** | The designer | Designs options and architecture |\n| **Account exec** | The deal context | Keeps the solution tied to value and budget |\n| **Delivery/tech lead** | The estimator | Effort, cost, risk, feasibility |\n| **Reviewer / senior architect** | The checker | Validates feasibility and estimates |\n\n---\n\n## 2. Trigger & inputs\n\n**What starts the work:** the qualified deal - scope, requirements, success criteria - from Opportunity Qualification (Stage 11).\n\n**What humans gather first:**\n- The requirements, constraints, and success criteria.\n- Our building blocks (products, modules, integrations).\n- The customer's tech environment and non-functionals (security, performance, compliance).\n- Budget and delivery constraints.\n\n---\n\n## 3. The human workflow, step by step\n\n### Step 1 - Assemble the brief (SE + AE)\n- Pull together requirements, constraints, success criteria, and what we have to build with.\n- **Produces:** a solution brief. **Hands to:** option generation.\n\n### Step 2 - Generate options (SE / architect)\n- Sketches several ways to solve it: configure-only, custom build, integrate/partner, phased rollout.\n- **Judgment call:** which approaches are even viable here.\n- **Produces:** candidate options. **Hands to:** architecture.\n\n### Step 3 - Design the architecture (Architect)\n- For each option, drafts the components, data flows, integrations; checks it meets the non-functionals; notes assumptions and dependencies.\n- **Produces:** architectures per option. **Hands to:** estimation.\n\n### Step 4 - Estimate effort, cost & risk (Delivery lead)\n- Estimates build effort, timeline, cost, and technical risks for each; checks against budget/timeline.\n- Labels every estimate's assumptions.\n- **Judgment call:** realistic effort vs. optimistic effort.\n- **Produces:** estimated options. **Hands to:** recommendation.\n\n### Step 5 - Score & recommend (SE + AE)\n- Rates options on requirement coverage, non-functional fit, cost, time-to-value, risk, and differentiation; recommends one (with a runner-up).\n- **Judgment call:** the trade-off the customer will actually prefer.\n- **Produces:** a recommendation. **Hands to:** the reviewer.\n\n### Step 6 - Technical review (Senior architect)\n- Red-teams the recommended design: \"Is this really feasible? Any hidden dependency? Security gap? Are these estimates fantasy?\" May build a small spike/prototype to de-risk.\n- **Produces:** a validated solution + technical risks. **Hands to:** packaging.\n\n### Step 7 - Package the design & hand off (SE)\n- Writes the solution design doc: options, recommendation, architecture, effort/cost, risks.\n- Decides what to prototype/demo and packages for the next stage (Solution Demonstration).\n- **Produces:** the solution design doc for Stage 13.\n\n---\n\n## 4. Handoffs (who passes what to whom)\n\n```\nSE+AE --(solution brief)--> SE --(candidate options)-->\nArchitect --(architectures)--> Delivery lead --(estimated options)-->\nSE+AE --(recommendation)--> Senior architect --(validated solution + risks)-->\nSE --(solution design doc)--> STAGE 13\n```\n\n- **Into this stage:** qualified deal (scope + requirements + success criteria).\n- **Out of this stage:** a validated, costed solution design with a recommendation, delivered to **Solution Demonstration**.\n\n---\n\n## 5. The judgment calls (the hard-to-automate core)\n\n1. **Which approaches are viable** for this customer.\n2. **Does the design meet the non-functionals** (security/perf/compliance).\n3. **Realistic vs. optimistic effort.**\n4. **The trade-off the customer will actually prefer.**\n5. **Hidden dependencies and feasibility risks.**\n6. **What's worth prototyping** to de-risk.\n\n---\n\n## 6. Tools humans use & artifacts they produce\n\n| Tools | Artifacts produced |\n|-------|--------------------|\n| Requirements, capability catalog | Solution brief |\n| Whiteboard / design docs | Candidate options |\n| Architecture/diagram tools | Architectures per option |\n| Estimation models/spreadsheets | Estimated options |\n| Scoring spreadsheet | Recommendation |\n| Prototype/spike sandbox | Validated solution + risks |\n| Design doc | Solution design doc |\n\n---\n\n## 7. How humans catch mistakes (quality checks / failure modes)\n\n- **Senior architect review** - catches infeasible designs and fantasy estimates.\n- **Non-functional check** - security/compliance gaps found before the customer finds them.\n- **Spike to de-risk** - prove the hard part works before committing.\n- **Common failure modes:** one option considered (anchoring), under-estimating effort, ignoring constraints, over-engineering, missing security/compliance needs.\n\n---\n\n## 8. Agent-conversion map\n\n| Human activity | Could become agent |\n|----------------|--------------------|\n| Assembling the brief | Intake agent |\n| Generating options | Design agents |\n| Designing architecture | Architecture agent |\n| Estimating | Estimation agent |\n| Scoring/recommending | Scoring agent |\n| Technical review / spikes | Critic/architect-review agent |\n| Packaging | Reporting agent |\n\n> The architect's \"diverge into options, then converge on one, then have a senior review it\" is a divergent-then-convergent agent pipeline with an expert critic.\n\n",
  "steps": [
    {
      "number": 1,
      "title": "Assemble the brief",
      "owner": "SE + AE",
      "output": "a solution brief",
      "activities": [
        "Pull together requirements, constraints, success criteria, and what we have to build with."
      ],
      "sourceLine": 35,
      "editor": {
        "kind": "document",
        "title": "Solution design brief",
        "instructions": "Write functional/non-functional requirements, available components and acceptance criteria.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Solution brief assembler",
      "fields": [
        {
          "label": "Functional requirements",
          "example": "Extract invoices, match shipment data, route exceptions.",
          "type": "textarea",
          "options": [],
          "help": "The operations the solution must perform, such as extracting data, matching records or routing exceptions."
        },
        {
          "label": "Non-functional constraints",
          "example": "EU data residency; role-based access; audit trail.",
          "type": "textarea",
          "options": [],
          "help": "Requirements for qualities such as security, performance, availability, residency and compliance, beyond what the system does functionally."
        },
        {
          "label": "Available building blocks",
          "example": "Existing extraction module and configurable matching rules.",
          "type": "textarea",
          "options": [],
          "help": "Products, modules, integrations and reusable capabilities already available to construct the solution."
        },
        {
          "label": "Budget & success criteria",
          "example": "EUR 48k annual target; 95% test accuracy; 8-week pilot.",
          "type": "textarea",
          "options": [],
          "help": "The spending/delivery limits and the measurable outcomes the solution must achieve within them."
        }
      ],
      "columns": [
        "Requirement",
        "Source",
        "Acceptance criterion"
      ],
      "examples": [
        [
          "Human exception review",
          "REQ-01",
          "Low-confidence items require approval"
        ]
      ],
      "action": "Publish solution brief",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "A need the solution must address or a problem the customer has described, linked to its source and acceptance measure.",
        "The traceable location of the evidence: a URL, document, transcript or identifiable record. A source reference alone does not make a claim verified.",
        "The observable condition that determines success or acceptance. State a measurable or testable result rather than general satisfaction."
      ],
      "outputHelp": "The output from “Assemble the brief”, prepared by SE + AE. It captures a solution brief. Write functional/non-functional requirements, available components and acceptance criteria. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Solution design brief. Each record captures Requirement, Source, Acceptance criterion. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S12-P01",
        "actions": [
          "Collect the qualified deal, customer requirements and current-state constraints in one design brief.",
          "List functional and non-functional requirements separately, with measurable acceptance thresholds and source IDs.",
          "Inventory approved products/modules/integrations and record the customer technology environment.",
          "Confirm budget, delivery constraints and unresolved access/security questions with AE and technical owner."
        ],
        "completion": "The design team can trace requirements to the qualified deal and distinguish confirmed constraints from assumptions.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 11,
            "step": 7,
            "title": "the qualification summary for Stage 12",
            "fields": [
              "Qualification summary",
              "Success criteria",
              "Advance plan"
            ],
            "columns": [
              "Commitment",
              "Owner",
              "Evidence / caveat"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          }
        ],
        "supplies": "Approved capability catalog; customer technology/non-functional constraints; delivery rates and authorized test environment.",
        "tools": [
          "docs",
          "crm",
          "storage"
        ],
        "future": "Add requirement/capability catalogs, environment facts and explicit constraint-to-acceptance links."
      },
      "input": "What starts the work: the qualified deal - scope, requirements, success criteria - from Opportunity Qualification (Stage 11).\n\nWhat humans gather first:\n- The requirements, constraints, and success criteria.\n- Our building blocks (products, modules, integrations).\n- The customer's tech environment and non-functionals (security, performance, compliance).\n- Budget and delivery constraints."
    },
    {
      "number": 2,
      "title": "Generate options",
      "owner": "SE / architect",
      "output": "candidate options",
      "activities": [
        "Sketches several ways to solve it: configure-only, custom build, integrate/partner, phased rollout.",
        "Judgment call: which approaches are even viable here."
      ],
      "sourceLine": 39,
      "editor": {
        "kind": "board",
        "title": "Solution option board",
        "instructions": "Compare configuration, custom and phased approaches with strengths and trade-offs on separate cards.",
        "groupColumn": 1,
        "lanes": [
          "Configure existing module",
          "Custom integration service",
          "Phased hybrid"
        ],
        "merge": false
      },
      "workspace": "Solution option explorer",
      "fields": [
        {
          "label": "Viability boundaries",
          "example": "Avoid a bespoke platform where configuration can meet requirements.",
          "type": "textarea",
          "options": [],
          "help": "Constraints that determine which design approaches are realistic. Exclude options that cannot meet requirements, budget or delivery limits."
        }
      ],
      "columns": [
        "Option",
        "Approach",
        "Strength",
        "Trade-off"
      ],
      "examples": [
        [
          "A",
          "Configure existing module",
          "Fast pilot",
          "Limited custom rules"
        ],
        [
          "B",
          "Custom integration service",
          "Flexible mapping",
          "Higher build cost"
        ],
        [
          "C",
          "Phased hybrid",
          "De-risk incrementally",
          "More rollout coordination"
        ]
      ],
      "action": "Publish candidate options",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The alternative solution approach being compared or designed. Use a consistent identifier across architecture, estimate and recommendation.",
        "The main implementation strategy for this option, such as configure, custom build, integration or phased rollout.",
        "How strongly the available evidence supports the claim, or, in option comparison, the approach's advantage. Explain the basis in the record.",
        "What is gained and sacrificed by choosing this option, especially when requirements, speed, cost and risk conflict."
      ],
      "outputHelp": "The output from “Generate options”, prepared by SE / architect. It captures candidate options. Compare configuration, custom and phased approaches with strengths and trade-offs on separate cards. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Solution option board. Each record captures Option, Approach, Strength, Trade-off. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S12-P02",
        "actions": [
          "Sketch several viable approaches: configure existing capability, custom build, partner/integrate or phase delivery.",
          "For each option list what is reused, what changes for the customer and what must be built.",
          "Eliminate options violating hard requirements with a documented reason; retain alternatives long enough to avoid anchoring.",
          "Assign an option ID and initial trade-offs, then send surviving options to architecture."
        ],
        "completion": "More than one plausible approach is considered unless a documented constraint truly leaves one; rejected alternatives are recorded.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 11,
            "step": 7,
            "title": "the qualification summary for Stage 12",
            "fields": [
              "Qualification summary",
              "Success criteria",
              "Advance plan"
            ],
            "columns": [
              "Commitment",
              "Owner",
              "Evidence / caveat"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 12,
            "step": 1,
            "title": "a solution brief",
            "fields": [
              "Functional requirements",
              "Non-functional constraints",
              "Available building blocks",
              "Budget & success criteria"
            ],
            "columns": [
              "Requirement",
              "Source",
              "Acceptance criterion"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Approved capability catalog; customer technology/non-functional constraints; delivery rates and authorized test environment.",
        "tools": [
          "board",
          "draw",
          "docs"
        ],
        "future": "Add option entities with requirement coverage and configurable decision gates, not only free-floating idea cards."
      },
      "input": "a solution brief"
    },
    {
      "number": 3,
      "title": "Design the architecture",
      "owner": "Architect",
      "output": "architectures per option",
      "activities": [
        "For each option, drafts the components, data flows, integrations; checks it meets the non-functionals; notes assumptions and dependencies."
      ],
      "sourceLine": 44,
      "editor": {
        "kind": "canvas",
        "title": "Architecture & integration designer",
        "instructions": "Add components and labeled connections, reposition nodes and inspect dependencies. Build a design artifact, not just a description.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Architecture & data-flow canvas",
      "fields": [
        {
          "label": "Trust boundaries",
          "example": "Customer exports enter isolated demo workspace; no production data.",
          "type": "textarea",
          "options": [],
          "help": "Where data or responsibility crosses between systems, users or security zones. Identify what must be protected at each boundary."
        },
        {
          "label": "Security & performance design",
          "example": "Encrypted transfer, access control and audit events; test throughput.",
          "type": "textarea",
          "options": [],
          "help": "How the architecture will meet access, protection, audit and throughput requirements, including what must be tested."
        }
      ],
      "columns": [
        "Option",
        "Component",
        "Input",
        "Output / integration",
        "Dependency"
      ],
      "examples": [
        [
          "A",
          "Invoice extractor",
          "Synthetic invoice PDF",
          "Structured invoice",
          "Extraction module"
        ],
        [
          "A",
          "Matcher",
          "Invoice + ERP export",
          "Match / exception",
          "Schema agreement"
        ],
        [
          "A",
          "Review queue",
          "Low-confidence match",
          "Human approval",
          "Finance owner"
        ]
      ],
      "action": "Publish option architectures",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The alternative solution approach being compared or designed. Use a consistent identifier across architecture, estimate and recommendation.",
        "A functional part of the proposed architecture, with its inputs, outputs and dependencies.",
        "The information or material this component receives to perform its role.",
        "What this component produces or passes to another system, including the integration boundary.",
        "Another system, resource, decision or access requirement this component needs to work."
      ],
      "outputHelp": "The output from “Design the architecture”, prepared by Architect. It captures architectures per option. Add components and labeled connections, reposition nodes and inspect dependencies. Build a design artifact, not just a description. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Architecture & integration designer. Each record captures Option, Component, Input, Output / integration, Dependency. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S12-P03",
        "actions": [
          "Create a separate diagram per option with components, users, data stores and external systems.",
          "Draw directed data flows, payloads, protocols, trust boundaries and authentication responsibilities.",
          "Document error paths, human review, retention, performance assumptions and dependency ownership.",
          "Walk each requirement through the diagram, noting where it is fulfilled or remains uncertain.",
          "Save the editable diagram and an SVG/PDF review view; attach interface references rather than copying credentials into the design."
        ],
        "completion": "The architecture covers non-functionals and exceptions, not only the happy path. Unknown interfaces are explicit investigation tasks.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 11,
            "step": 7,
            "title": "the qualification summary for Stage 12",
            "fields": [
              "Qualification summary",
              "Success criteria",
              "Advance plan"
            ],
            "columns": [
              "Commitment",
              "Owner",
              "Evidence / caveat"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 12,
            "step": 1,
            "title": "a solution brief",
            "fields": [
              "Functional requirements",
              "Non-functional constraints",
              "Available building blocks",
              "Budget & success criteria"
            ],
            "columns": [
              "Requirement",
              "Source",
              "Acceptance criterion"
            ],
            "purpose": "Reference the original Solution design brief so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-2",
            "kind": "local",
            "stage": 12,
            "step": 2,
            "title": "candidate options",
            "fields": [
              "Viability boundaries"
            ],
            "columns": [
              "Option",
              "Approach",
              "Strength",
              "Trade-off"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Approved capability catalog; customer technology/non-functional constraints; delivery rates and authorized test environment.",
        "tools": [
          "draw",
          "docs",
          "api",
          "storage"
        ],
        "future": "Extend Slate canvas with typed nodes, option/requirement links, connection metadata and attachments. Use draw.io as an external editor/import until embed/security/licensing are reviewed."
      },
      "input": "candidate options"
    },
    {
      "number": 4,
      "title": "Estimate effort, cost & risk",
      "owner": "Delivery lead",
      "output": "estimated options",
      "activities": [
        "Estimates build effort, timeline, cost, and technical risks for each; checks against budget/timeline.",
        "Labels every estimate's assumptions.",
        "Judgment call: realistic effort vs. optimistic effort."
      ],
      "sourceLine": 48,
      "editor": {
        "kind": "calculator",
        "title": "Delivery effort & cost estimator",
        "instructions": "Adjust days, daily rate, contingency and schedule; save and compare estimation scenarios.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Delivery estimation workbench",
      "fields": [
        {
          "label": "Engineering days",
          "example": 25,
          "type": "number",
          "options": [],
          "help": "Estimated total person-days of engineering work. It measures effort, not necessarily elapsed calendar days."
        },
        {
          "label": "Daily cost (EUR)",
          "example": 600,
          "type": "number",
          "options": [],
          "help": "The estimated cost of one engineering person-day in euros. Used with effort and contingency to estimate delivery cost."
        },
        {
          "label": "Contingency (%)",
          "example": 20,
          "type": "number",
          "options": [],
          "help": "A percentage allowance added to the base cost for uncertainty. It is not the same as a customer discount or profit margin."
        },
        {
          "label": "Timeline (weeks)",
          "example": 8,
          "type": "number",
          "options": [],
          "help": "The estimated duration of delivery or the deal plan in weeks. Include scheduling constraints and dependencies in the associated notes."
        },
        {
          "label": "Estimate assumptions",
          "example": "Customer supplies sample export in week 1; existing module is reusable.",
          "type": "textarea",
          "options": [],
          "help": "Conditions the effort and cost estimate depends on, including availability, reuse, customer inputs and unknown technical work."
        }
      ],
      "columns": [
        "Option",
        "Effort days",
        "Cost (EUR)",
        "Main risk",
        "Mitigation"
      ],
      "examples": [
        [
          "A",
          "25",
          "18000 incl. contingency",
          "Unknown export schema",
          "Early integration spike"
        ],
        [
          "B",
          "50",
          "36000 incl. contingency",
          "Build scope",
          "Phase delivery"
        ]
      ],
      "action": "Publish costed options",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The alternative solution approach being compared or designed. Use a consistent identifier across architecture, estimate and recommendation.",
        "The estimated amount of work required, in a stated unit; person-days are not necessarily calendar days.",
        "The monetary amount for this record in euros. Distinguish your internal cost from the price charged to the customer.",
        "A possible problem that could prevent success or increase cost or delay. State its consequence, not just its name.",
        "The concrete action that reduces a risk's likelihood or impact, including ownership where known."
      ],
      "outputHelp": "The output from “Estimate effort, cost & risk”, prepared by Delivery lead. It captures estimated options. Adjust days, daily rate, contingency and schedule; save and compare estimation scenarios. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Delivery effort & cost estimator. Each record captures Option, Effort days, Cost (EUR), Main risk, Mitigation. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S12-P04",
        "actions": [
          "Break each option into work packages with engineering effort, customer tasks and schedule dependencies.",
          "Use comparable delivery history and actual vendor rates; record currency, date, usage assumptions and exclusions.",
          "Calculate person-days × rate plus explicit contingency and non-labor costs. Separate elapsed timeline from summed effort.",
          "Create conservative/base cases for uncertain integrations and list risks with mitigation owners.",
          "Review whether the estimate fits qualified budget and the customer’s needed time-to-value."
        ],
        "completion": "Estimates are traceable and include integration, test, training and support work; contingency is not an excuse to omit known tasks.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 11,
            "step": 7,
            "title": "the qualification summary for Stage 12",
            "fields": [
              "Qualification summary",
              "Success criteria",
              "Advance plan"
            ],
            "columns": [
              "Commitment",
              "Owner",
              "Evidence / caveat"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 12,
            "step": 1,
            "title": "a solution brief",
            "fields": [
              "Functional requirements",
              "Non-functional constraints",
              "Available building blocks",
              "Budget & success criteria"
            ],
            "columns": [
              "Requirement",
              "Source",
              "Acceptance criterion"
            ],
            "purpose": "Reference the original Solution design brief so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-2",
            "kind": "local",
            "stage": 12,
            "step": 2,
            "title": "candidate options",
            "fields": [
              "Viability boundaries"
            ],
            "columns": [
              "Option",
              "Approach",
              "Strength",
              "Trade-off"
            ],
            "purpose": "Reference the original Solution option board so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-3",
            "kind": "local",
            "stage": 12,
            "step": 3,
            "title": "architectures per option",
            "fields": [
              "Trust boundaries",
              "Security & performance design"
            ],
            "columns": [
              "Option",
              "Component",
              "Input",
              "Output / integration",
              "Dependency"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Approved capability catalog; customer technology/non-functional constraints; delivery rates and authorized test environment.",
        "tools": [
          "sheets",
          "cost",
          "issues",
          "meeting"
        ],
        "future": "Add work breakdown, resource calendars, cost-line items, linked calculator snapshots and estimate versioning around current scenario tools."
      },
      "input": "architectures per option"
    },
    {
      "number": 5,
      "title": "Score & recommend",
      "owner": "SE + AE",
      "output": "a recommendation",
      "activities": [
        "Rates options on requirement coverage, non-functional fit, cost, time-to-value, risk, and differentiation; recommends one (with a runner-up).",
        "Judgment call: the trade-off the customer will actually prefer."
      ],
      "sourceLine": 54,
      "editor": {
        "kind": "scorecard",
        "title": "Architecture trade-off matrix",
        "instructions": "Score requirement fit, non-functionals, cost, time-to-value and risk for each option.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Solution trade-off scorecard",
      "fields": [
        {
          "label": "Recommended approach",
          "example": "Option A with a time-boxed integration spike.",
          "type": "textarea",
          "options": [],
          "help": "The preferred solution option and how it addresses the customer's confirmed problem and constraints."
        },
        {
          "label": "Runner-up & rationale",
          "example": "Option C if source schema is inconsistent.",
          "type": "textarea",
          "options": [],
          "help": "The alternative option to use if the preferred design cannot meet a key condition, with the reason it remains viable."
        }
      ],
      "columns": [
        "Option",
        "Coverage / 5",
        "Non-functional fit / 5",
        "Cost / 5",
        "Time-to-value / 5",
        "Low risk / 5"
      ],
      "examples": [
        [
          "A",
          "4",
          "4",
          "5",
          "5",
          "4"
        ],
        [
          "B",
          "5",
          "4",
          "2",
          "2",
          "2"
        ],
        [
          "C",
          "4",
          "4",
          "3",
          "4",
          "4"
        ]
      ],
      "action": "Publish solution recommendation",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The alternative solution approach being compared or designed. Use a consistent identifier across architecture, estimate and recommendation.",
        "A 1–5 rating of how completely the option meets the requirements. Higher means more relevant requirements are covered.",
        "A 1–5 rating of how well the item meets the relevant offering, solution or non-functional needs. Higher is better; justify the rating.",
        "A 1–5 comparison of cost attractiveness. Higher means better affordability or cost fit, not a larger absolute spend.",
        "A 1–5 rating of how quickly the option can deliver useful customer value. Higher means faster or better aligned with the needed timing.",
        "A 1–5 rating where a higher value means lower delivery or technical risk. Do not invert the direction by awarding a high score to a risky option."
      ],
      "outputHelp": "The output from “Score & recommend”, prepared by SE + AE. It captures a recommendation. Score requirement fit, non-functionals, cost, time-to-value and risk for each option. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Architecture trade-off matrix. Each record captures Option, Coverage / 5, Non-functional fit / 5, Cost / 5, Time-to-value / 5, Low risk / 5. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S12-P05",
        "actions": [
          "Compare options against requirement coverage, non-functional fit, cost, time-to-value, risk and differentiation.",
          "Agree weights and score direction; rate each criterion with evidence from architecture/estimate, not preference.",
          "Recommend a primary option and a runner-up, stating the conditions that would switch the choice.",
          "Present the trade-off in customer terms and save both detailed scores and recommendation rationale."
        ],
        "completion": "A high total does not excuse failure of a hard non-functional requirement. The recommendation fits what the customer values.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 11,
            "step": 7,
            "title": "the qualification summary for Stage 12",
            "fields": [
              "Qualification summary",
              "Success criteria",
              "Advance plan"
            ],
            "columns": [
              "Commitment",
              "Owner",
              "Evidence / caveat"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 12,
            "step": 1,
            "title": "a solution brief",
            "fields": [
              "Functional requirements",
              "Non-functional constraints",
              "Available building blocks",
              "Budget & success criteria"
            ],
            "columns": [
              "Requirement",
              "Source",
              "Acceptance criterion"
            ],
            "purpose": "Reference the original Solution design brief so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-2",
            "kind": "local",
            "stage": 12,
            "step": 2,
            "title": "candidate options",
            "fields": [
              "Viability boundaries"
            ],
            "columns": [
              "Option",
              "Approach",
              "Strength",
              "Trade-off"
            ],
            "purpose": "Reference the original Solution option board so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-3",
            "kind": "local",
            "stage": 12,
            "step": 3,
            "title": "architectures per option",
            "fields": [
              "Trust boundaries",
              "Security & performance design"
            ],
            "columns": [
              "Option",
              "Component",
              "Input",
              "Output / integration",
              "Dependency"
            ],
            "purpose": "Reference the original Architecture & integration designer so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-4",
            "kind": "local",
            "stage": 12,
            "step": 4,
            "title": "estimated options",
            "fields": [
              "Engineering days",
              "Daily cost (EUR)",
              "Contingency (%)",
              "Timeline (weeks)",
              "Estimate assumptions"
            ],
            "columns": [
              "Option",
              "Effort days",
              "Cost (EUR)",
              "Main risk",
              "Mitigation"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Approved capability catalog; customer technology/non-functional constraints; delivery rates and authorized test environment.",
        "tools": [
          "sheets",
          "docs",
          "meeting"
        ],
        "future": "Add requirement-level coverage and mandatory NFR gates, comparable estimates and reversible recommendation decisions."
      },
      "input": "estimated options"
    },
    {
      "number": 6,
      "title": "Technical review",
      "owner": "Senior architect",
      "output": "a validated solution + technical risks",
      "activities": [
        "Red-teams the recommended design: \"Is this really feasible? Any hidden dependency? Security gap? Are these estimates fantasy?\" May build a small spike/prototype to de-risk."
      ],
      "sourceLine": 59,
      "editor": {
        "kind": "review",
        "title": "Architecture review & spike checks",
        "instructions": "Review technical risks with severity, spike results and owners; unresolved risks remain visible.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Technical red-team review",
      "fields": [
        {
          "label": "Feasibility verdict",
          "example": "Configuration approach plausible; demonstrate export parsing before commitment.",
          "type": "textarea",
          "options": [],
          "help": "The technical reviewer's conclusion on whether the design is deliverable, including limitations and de-risking work still required."
        },
        {
          "label": "Security & hidden dependencies",
          "example": "Validate retention, access, failure recovery and schema evolution.",
          "type": "textarea",
          "options": [],
          "help": "Security gaps or overlooked dependencies that could invalidate the design or estimate. Record the check and required mitigation."
        }
      ],
      "columns": [
        "Risk",
        "Severity",
        "Spike / test",
        "Result",
        "Owner"
      ],
      "examples": [
        [
          "ERP export parsing",
          "High",
          "Synthetic schema spike",
          "Pass in simulation only",
          "Architect"
        ]
      ],
      "action": "Validate technical solution",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "A possible problem that could prevent success or increase cost or delay. State its consequence, not just its name.",
        "How serious the issue is if left unresolved, usually low, medium or high. Consider its effect on the decision or delivery.",
        "A focused experiment or test intended to resolve a technical uncertainty before committing to the design.",
        "The actual outcome of the check or test, including any limitations. Do not describe an unexecuted test as a pass.",
        "The person or role accountable for the action, risk or deliverable. Name responsibility clearly enough for a handoff."
      ],
      "outputHelp": "The output from “Technical review”, prepared by Senior architect. It captures a validated solution + technical risks. Review technical risks with severity, spike results and owners; unresolved risks remain visible. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Architecture review & spike checks. Each record captures Risk, Severity, Spike / test, Result, Owner. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S12-P06",
        "actions": [
          "Senior architect walks the recommended design through security, data quality, failure recovery and scale scenarios.",
          "Inspect effort assumptions and customer dependencies; create risks with severity and acceptance/mitigation owner.",
          "Where necessary, run a small sandbox spike against synthetic or approved test data using the actual integration interface.",
          "Record request/configuration, code commit, environment and expected/actual outcome so another engineer can reproduce the test.",
          "Revise architecture/estimates or hold the option if the spike exposes a blocking constraint."
        ],
        "completion": "No proof is asserted from a mock screen. Production data/credentials are not put in uncontrolled tools; unresolved security blockers remain blocking.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 11,
            "step": 7,
            "title": "the qualification summary for Stage 12",
            "fields": [
              "Qualification summary",
              "Success criteria",
              "Advance plan"
            ],
            "columns": [
              "Commitment",
              "Owner",
              "Evidence / caveat"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 12,
            "step": 1,
            "title": "a solution brief",
            "fields": [
              "Functional requirements",
              "Non-functional constraints",
              "Available building blocks",
              "Budget & success criteria"
            ],
            "columns": [
              "Requirement",
              "Source",
              "Acceptance criterion"
            ],
            "purpose": "Reference the original Solution design brief so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-2",
            "kind": "local",
            "stage": 12,
            "step": 2,
            "title": "candidate options",
            "fields": [
              "Viability boundaries"
            ],
            "columns": [
              "Option",
              "Approach",
              "Strength",
              "Trade-off"
            ],
            "purpose": "Reference the original Solution option board so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-3",
            "kind": "local",
            "stage": 12,
            "step": 3,
            "title": "architectures per option",
            "fields": [
              "Trust boundaries",
              "Security & performance design"
            ],
            "columns": [
              "Option",
              "Component",
              "Input",
              "Output / integration",
              "Dependency"
            ],
            "purpose": "Reference the original Architecture & integration designer so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-4",
            "kind": "local",
            "stage": 12,
            "step": 4,
            "title": "estimated options",
            "fields": [
              "Engineering days",
              "Daily cost (EUR)",
              "Contingency (%)",
              "Timeline (weeks)",
              "Estimate assumptions"
            ],
            "columns": [
              "Option",
              "Effort days",
              "Cost (EUR)",
              "Main risk",
              "Mitigation"
            ],
            "purpose": "Reference the original Delivery effort & cost estimator so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-5",
            "kind": "local",
            "stage": 12,
            "step": 5,
            "title": "a recommendation",
            "fields": [
              "Recommended approach",
              "Runner-up & rationale"
            ],
            "columns": [
              "Option",
              "Coverage / 5",
              "Non-functional fit / 5",
              "Cost / 5",
              "Time-to-value / 5",
              "Low risk / 5"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Approved capability catalog; customer technology/non-functional constraints; delivery rates and authorized test environment.",
        "tools": [
          "draw",
          "docs",
          "code",
          "api",
          "git",
          "issues"
        ],
        "future": "Add risk-to-spike links and sanitized test artifacts. Keep execution in an approved development environment, not arbitrary browser scripts."
      },
      "input": "a recommendation"
    },
    {
      "number": 7,
      "title": "Package the design & hand off",
      "owner": "SE",
      "output": "the solution design doc for Stage 13",
      "activities": [
        "Writes the solution design doc: options, recommendation, architecture, effort/cost, risks.",
        "Decides what to prototype/demo and packages for the next stage (Solution Demonstration)."
      ],
      "sourceLine": 63,
      "editor": {
        "kind": "document",
        "title": "Solution design document",
        "instructions": "Package the design, demo proof scope and remaining assumptions together with the architecture artifacts.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Solution design handoff",
      "fields": [
        {
          "label": "Design summary",
          "example": "Configure matching module with explicit human exception review.",
          "type": "textarea",
          "options": [],
          "help": "A concise explanation of the recommended architecture and the decisions behind it, suitable for the demo or delivery team."
        },
        {
          "label": "Demo scope",
          "example": "Synthetic invoice set, export integration and exception handling.",
          "type": "textarea",
          "options": [],
          "help": "What the prototype or demonstration will prove and what it will not cover. Keep it narrower than a full production implementation when appropriate."
        },
        {
          "label": "Risks & assumptions",
          "example": "Real system access and security approval remain production prerequisites.",
          "type": "textarea",
          "options": [],
          "help": "Outstanding design risks and the unproven conditions behind the recommendation. Carry them into the next stage instead of implying certainty."
        }
      ],
      "columns": [
        "Design artifact",
        "Decision",
        "Demo proof needed"
      ],
      "examples": [
        [
          "Option A architecture",
          "Recommended",
          "Match and route exceptions end to end"
        ]
      ],
      "action": "Publish solution design document",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The architecture, option design or technical document being packaged for the demonstration team.",
        "The chosen outcome for this item after evaluating evidence and trade-offs. Keep the rationale and any conditions alongside it.",
        "The specific behavior the demonstration must show to support confidence in the design."
      ],
      "outputHelp": "The output from “Package the design & hand off”, prepared by SE. It captures the solution design doc for Stage 13. Package the design, demo proof scope and remaining assumptions together with the architecture artifacts. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Solution design document. Each record captures Design artifact, Decision, Demo proof needed. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S12-P07",
        "actions": [
          "Assemble options, selected design, coverage matrix, diagrams, estimate and technical-review outcomes into one design document.",
          "Define the narrow demonstration scope and the proof required for the major risks/success criteria.",
          "Record open assumptions and customer inputs needed before production work.",
          "Freeze the validated design version and give Stage 13 artifact links and acceptance tests, not just architecture prose."
        ],
        "completion": "The demo team can tell exactly what to prove, with known risks visible and alternative options retained.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 11,
            "step": 7,
            "title": "the qualification summary for Stage 12",
            "fields": [
              "Qualification summary",
              "Success criteria",
              "Advance plan"
            ],
            "columns": [
              "Commitment",
              "Owner",
              "Evidence / caveat"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 12,
            "step": 1,
            "title": "a solution brief",
            "fields": [
              "Functional requirements",
              "Non-functional constraints",
              "Available building blocks",
              "Budget & success criteria"
            ],
            "columns": [
              "Requirement",
              "Source",
              "Acceptance criterion"
            ],
            "purpose": "Reference the original Solution design brief so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-2",
            "kind": "local",
            "stage": 12,
            "step": 2,
            "title": "candidate options",
            "fields": [
              "Viability boundaries"
            ],
            "columns": [
              "Option",
              "Approach",
              "Strength",
              "Trade-off"
            ],
            "purpose": "Reference the original Solution option board so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-3",
            "kind": "local",
            "stage": 12,
            "step": 3,
            "title": "architectures per option",
            "fields": [
              "Trust boundaries",
              "Security & performance design"
            ],
            "columns": [
              "Option",
              "Component",
              "Input",
              "Output / integration",
              "Dependency"
            ],
            "purpose": "Reference the original Architecture & integration designer so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-4",
            "kind": "local",
            "stage": 12,
            "step": 4,
            "title": "estimated options",
            "fields": [
              "Engineering days",
              "Daily cost (EUR)",
              "Contingency (%)",
              "Timeline (weeks)",
              "Estimate assumptions"
            ],
            "columns": [
              "Option",
              "Effort days",
              "Cost (EUR)",
              "Main risk",
              "Mitigation"
            ],
            "purpose": "Reference the original Delivery effort & cost estimator so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-5",
            "kind": "local",
            "stage": 12,
            "step": 5,
            "title": "a recommendation",
            "fields": [
              "Recommended approach",
              "Runner-up & rationale"
            ],
            "columns": [
              "Option",
              "Coverage / 5",
              "Non-functional fit / 5",
              "Cost / 5",
              "Time-to-value / 5",
              "Low risk / 5"
            ],
            "purpose": "Reference the original Architecture trade-off matrix so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-6",
            "kind": "local",
            "stage": 12,
            "step": 6,
            "title": "a validated solution + technical risks",
            "fields": [
              "Feasibility verdict",
              "Security & hidden dependencies"
            ],
            "columns": [
              "Risk",
              "Severity",
              "Spike / test",
              "Result",
              "Owner"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Approved capability catalog; customer technology/non-functional constraints; delivery rates and authorized test environment.",
        "tools": [
          "docs",
          "draw",
          "sheets",
          "storage",
          "crm"
        ],
        "future": "Add design bundles with editable diagram sources, acceptance tests and evidence manifest carried into the demo workspace."
      },
      "input": "a validated solution + technical risks"
    }
  ],
  "sections": {
    "1": "| Role | Who they are | What they own |\n|------|--------------|---------------|\n| **Solutions engineer / architect** | The designer | Designs options and architecture |\n| **Account exec** | The deal context | Keeps the solution tied to value and budget |\n| **Delivery/tech lead** | The estimator | Effort, cost, risk, feasibility |\n| **Reviewer / senior architect** | The checker | Validates feasibility and estimates |",
    "2": "**What starts the work:** the qualified deal - scope, requirements, success criteria - from Opportunity Qualification (Stage 11).\n\n**What humans gather first:**\n- The requirements, constraints, and success criteria.\n- Our building blocks (products, modules, integrations).\n- The customer's tech environment and non-functionals (security, performance, compliance).\n- Budget and delivery constraints.",
    "4": "```\nSE+AE --(solution brief)--> SE --(candidate options)-->\nArchitect --(architectures)--> Delivery lead --(estimated options)-->\nSE+AE --(recommendation)--> Senior architect --(validated solution + risks)-->\nSE --(solution design doc)--> STAGE 13\n```\n\n- **Into this stage:** qualified deal (scope + requirements + success criteria).\n- **Out of this stage:** a validated, costed solution design with a recommendation, delivered to **Solution Demonstration**.",
    "5": "1. **Which approaches are viable** for this customer.\n2. **Does the design meet the non-functionals** (security/perf/compliance).\n3. **Realistic vs. optimistic effort.**\n4. **The trade-off the customer will actually prefer.**\n5. **Hidden dependencies and feasibility risks.**\n6. **What's worth prototyping** to de-risk.",
    "6": "| Tools | Artifacts produced |\n|-------|--------------------|\n| Requirements, capability catalog | Solution brief |\n| Whiteboard / design docs | Candidate options |\n| Architecture/diagram tools | Architectures per option |\n| Estimation models/spreadsheets | Estimated options |\n| Scoring spreadsheet | Recommendation |\n| Prototype/spike sandbox | Validated solution + risks |\n| Design doc | Solution design doc |",
    "7": "**Senior architect review** - catches infeasible designs and fantasy estimates.\n- **Non-functional check** - security/compliance gaps found before the customer finds them.\n- **Spike to de-risk** - prove the hard part works before committing.\n- **Common failure modes:** one option considered (anchoring), under-estimating effort, ignoring constraints, over-engineering, missing security/compliance needs.",
    "8": "| Human activity | Could become agent |\n|----------------|--------------------|\n| Assembling the brief | Intake agent |\n| Generating options | Design agents |\n| Designing architecture | Architecture agent |\n| Estimating | Estimation agent |\n| Scoring/recommending | Scoring agent |\n| Technical review / spikes | Critic/architect-review agent |\n| Packaging | Reporting agent |\n\n> The architect's \"diverge into options, then converge on one, then have a senior review it\" is a divergent-then-convergent agent pipeline with an expert critic."
  },
  "branches": [
    {
      "fromStep": 6,
      "to": "S3",
      "condition": "Technical risk: redesign / spike"
    }
  ]
};
