window.WORKFLOW = {
  "number": 15,
  "slug": "15-solution-delivery-relationship-management-human-flow",
  "title": "Solution Delivery & Relationship Management",
  "goal": "Humans implement the solution, prove it delivered value, keep the relationship healthy, and find the next opportunity - turning a one-time sale into a lasting, growing account. This stage never really \"ends\" - it loops back to Stage 4/5 for the existing customer.",
  "sourceFile": "15-solution-delivery-relationship-management-human-flow.md",
  "source": "# Solution Delivery & Relationship Management - The Human Working Model\n\n> **Stage 15 of the Complete Customer Lifecycle**\n> **What it achieves:** Humans **implement the solution, prove it delivered value, keep the relationship healthy, and find the next opportunity** - turning a one-time sale into a lasting, growing account. This stage never really \"ends\" - it loops back to Stage 4/5 for the existing customer.\n\nDescribed so each human role can later become an independent agent.\n\n---\n\n## 1. The humans involved (roles)\n\n| Role | Who they are | What they own |\n|------|--------------|---------------|\n| **Project manager / delivery lead** | Runs implementation | On-time, on-scope delivery |\n| **Delivery team (engineers/consultants)** | Build & deploy | Configure, integrate, train |\n| **Customer success manager (CSM)** | Owns the relationship | Adoption, health, renewal |\n| **Account exec** | Owns growth | Expansion and references |\n| **Reviewer / account team** | The health check | Spots churn risk and real value |\n\n---\n\n## 2. Trigger & inputs\n\n**What starts the work:** the signed contract + commitments from Commercial Conversion (Stage 14).\n\n**What humans gather first:**\n- The agreed scope and success metrics.\n- A delivery method and plan; the team and roles.\n- Governance cadence (standups, QBRs) and the support model/SLA.\n\n---\n\n## 3. The human workflow, step by step\n\n### Step 1 - Plan delivery & the account (PM + CSM)\n- Build the implementation plan (milestones, resources, governance) and the account plan (KPIs, health model, ideas for future expansion).\n- **Produces:** delivery plan + account plan. **Hands to:** implementation.\n\n### Step 2 - Implement (Delivery team, in parallel streams)\n- Configure/build, integrate, migrate data, test, and train users against milestones; track status and unblock issues.\n- **Judgment call:** trade-offs when reality differs from the plan.\n- **Produces:** a working, accepted implementation. **Hands to:** go-live.\n\n### Step 3 - Go live & drive adoption (PM + CSM)\n- Cut over to production, onboard users, push adoption, watch early usage.\n- **Judgment call:** is adoption real or are people quietly not using it?\n- **Produces:** a live solution + adoption state. **Hands to:** measurement.\n\n### Step 4 - Measure outcomes (CSM + analyst)\n- Measure the KPIs against the promised success criteria and the original value case; compute realized value from real data.\n- **Produces:** an outcome report. **Hands to:** relationship management.\n\n### Step 5 - Manage the relationship & health (CSM)\n- Score account health (value realized, adoption, sentiment/NPS, support load, engagement); run QBRs; handle support and escalations.\n- **Judgment call:** reading early churn signals under a polite surface.\n- **Produces:** an account health read. **Hands to:** risk/expansion review.\n\n### Step 6 - Spot risk & find expansion (Reviewer + AE)\n- Challenges optimistic health (\"usage is dropping; value isn't landing; this account is quietly at risk\") and simultaneously mines usage + new pains for upsell/cross-sell.\n- **Judgment call:** honest health vs. wishful health; which new pains are real opportunities.\n- **Produces:** risk flags + expansion ideas. **Hands to:** renewal/loop-back.\n\n### Step 7 - Renew, get advocacy & loop back (AE + CSM)\n- Drive renewal, ask happy customers for references/case studies, and **feed real expansion opportunities back into Stage 4/5** (Pain-Point Identification / Opportunity Assessment) for this existing account.\n- **Produces:** a relationship report + expansion hand-back that restarts the lifecycle.\n\n---\n\n## 4. Handoffs (who passes what to whom)\n\n```\nPM+CSM --(delivery + account plan)--> Delivery team --(accepted implementation)-->\nPM+CSM --(live + adoption)--> CSM+analyst --(outcome report)-->\nCSM --(account health)--> Reviewer+AE --(risk flags + expansion ideas)-->\nAE+CSM --(relationship report + expansion)--> LOOP BACK TO STAGE 4/5\n```\n\n- **Into this stage:** signed contract + commitments (from Commercial Conversion).\n- **Out of this stage:** delivered solution, measured value, healthy relationship - and expansion opportunities that **re-enter the lifecycle at Stage 4/5** for the existing customer.\n\n---\n\n## 5. The judgment calls (the hard-to-automate core)\n\n1. **Trade-offs when reality differs from the plan.**\n2. **Is adoption real** or quiet non-use?\n3. **Honest health vs. wishful health.**\n4. **Reading churn signals** under a polite surface.\n5. **Which new pains are genuine expansion opportunities.**\n6. **When to escalate** an at-risk account.\n\n---\n\n## 6. Tools humans use & artifacts they produce\n\n| Tools | Artifacts produced |\n|-------|--------------------|\n| Project tool (Jira/PSA), CRM | Delivery plan + account plan |\n| Build/deploy tooling | Accepted implementation |\n| Product analytics | Live solution + adoption state |\n| Usage data, data warehouse | Outcome report |\n| CSM platform, surveys (NPS/CSAT) | Account health |\n| Support/ticketing, QBR | Risk flags + expansion ideas |\n| CRM | Relationship report + expansion hand-back |\n\n---\n\n## 7. How humans catch mistakes (quality checks / failure modes)\n\n- **Data-backed outcomes** - value is measured, not claimed.\n- **Health review** - catches \"green on paper, red in reality\" accounts.\n- **Expansion goes through validation** - new ideas re-enter Stage 4/5, not shortcut to a sale.\n- **Common failure modes:** declaring success without data, missing silent churn, over-reporting health, pushing upsell before value is proven, letting the relationship go quiet after go-live.\n\n---\n\n## 8. Agent-conversion map\n\n| Human activity | Could become agent |\n|----------------|--------------------|\n| Planning delivery & account | Intake agent |\n| Implementation streams | Delivery agents |\n| Go-live & adoption | Adoption agent |\n| Measuring outcomes | Measurement agent |\n| Health & relationship | Relationship agent |\n| Risk + expansion mining | Critic/expansion agent |\n| Renewal & loop-back | Reporting agent + human CSM/AE |\n\n> This stage becomes a long-running loop: agents monitor usage, measure value, and surface risks/expansion continuously - but humans own the relationship, renewals, and the decision to re-enter the lifecycle.\n\n---\n\n## The lifecycle closes the loop\n\nThe expansion hand-back from this stage feeds **Stage 4 (Pain-Point Identification)** / **Stage 5 (Opportunity Assessment)** for the existing customer - turning the 15-stage line into a **continuous flywheel** where every delivered customer becomes a source of the next opportunity.\n\n",
  "steps": [
    {
      "number": 1,
      "title": "Plan delivery & the account",
      "owner": "PM + CSM",
      "output": "delivery plan + account plan",
      "activities": [
        "Build the implementation plan (milestones, resources, governance) and the account plan (KPIs, health model, ideas for future expansion)."
      ],
      "sourceLine": 35,
      "editor": {
        "kind": "planner",
        "title": "Delivery & account milestone plan",
        "instructions": "Sequence milestones and assign owners, target weeks and acceptance criteria.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Delivery & account planning",
      "fields": [
        {
          "label": "Implementation scope",
          "example": "Configure invoice matching, integrate exports and train finance.",
          "type": "textarea",
          "options": [],
          "help": "The configuration, build, integration, migration and training work included in delivery, aligned with the contract commitments."
        },
        {
          "label": "Governance & support",
          "example": "Weekly delivery review; monthly adoption check; quarterly value review.",
          "type": "textarea",
          "options": [],
          "help": "The delivery-review cadence, decision responsibilities, support model and escalation routes used to run the account."
        },
        {
          "label": "Account success plan",
          "example": "Measure baseline first; drive adoption before expansion.",
          "type": "textarea",
          "options": [],
          "help": "How adoption, measurable value and relationship health will be managed after implementation, before seeking expansion."
        }
      ],
      "columns": [
        "Milestone",
        "Owner",
        "Target week",
        "Acceptance"
      ],
      "examples": [
        [
          "Baseline & access",
          "PM",
          "1",
          "Agreed baseline and sample export"
        ],
        [
          "Pilot ready",
          "Delivery lead",
          "6",
          "Acceptance tests passed"
        ],
        [
          "Go live",
          "PM + CSM",
          "8",
          "Customer acceptance"
        ]
      ],
      "action": "Publish delivery & account plans",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "A meaningful delivery checkpoint with a target time, accountable owner and acceptance evidence.",
        "The person or role accountable for the action, risk or deliverable. Name responsibility clearly enough for a handoff.",
        "The planned week in the implementation timeline when the milestone should be achieved.",
        "The observable condition that determines success or acceptance. State a measurable or testable result rather than general satisfaction."
      ],
      "outputHelp": "The output from “Plan delivery & the account”, prepared by PM + CSM. It captures delivery plan + account plan. Sequence milestones and assign owners, target weeks and acceptance criteria. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Delivery & account milestone plan. Each record captures Milestone, Owner, Target week, Acceptance. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S15-P01",
        "actions": [
          "Read the executed contract and list commitments, acceptance metrics, dependencies and support obligations.",
          "Build milestones and workstreams with owners, estimates, target dates and acceptance evidence.",
          "Agree governance cadence, change control and escalation routes with the customer.",
          "Create the account success plan with baseline/KPIs, adoption measures and relationship owners; capture expansion ideas as hypotheses only."
        ],
        "completion": "The plan covers all contracted obligations and has owners/customer dependencies; no guessed success baseline is silently accepted.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 14,
            "step": 7,
            "title": "the signed contract for Stage 15",
            "fields": [
              "Seller signature",
              "Customer signature",
              "Delivery commitments",
              "Contract note"
            ],
            "columns": [
              "Commitment",
              "Delivery owner",
              "Due / acceptance"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          }
        ],
        "supplies": "Delivery team and approved engineering environment; real baseline/current measurements; customer acceptance, support and renewal policy.",
        "tools": [
          "issues",
          "crm",
          "docs",
          "sheets"
        ],
        "future": "Add project/account-plan entities, milestone dependencies, capacity and contractual obligation links."
      },
      "input": "What starts the work: the signed contract + commitments from Commercial Conversion (Stage 14).\n\nWhat humans gather first:\n- The agreed scope and success metrics.\n- A delivery method and plan; the team and roles.\n- Governance cadence (standups, QBRs) and the support model/SLA."
    },
    {
      "number": 2,
      "title": "Implement",
      "owner": "Delivery team, in parallel streams",
      "output": "a working, accepted implementation",
      "activities": [
        "Configure/build, integrate, migrate data, test, and train users against milestones; track status and unblock issues.",
        "Judgment call: trade-offs when reality differs from the plan."
      ],
      "sourceLine": 39,
      "editor": {
        "kind": "board",
        "title": "Implementation stream board",
        "instructions": "Track build, integration and training streams by status, with blockers and acceptance evidence.",
        "groupColumn": 2,
        "lanes": [
          "Not started",
          "In progress",
          "Blocked",
          "Accepted in demo",
          "Completed in demo"
        ],
        "merge": false
      },
      "workspace": "Implementation stream tracker",
      "fields": [
        {
          "label": "Blockers & trade-offs",
          "example": "Keep scope bounded; escalate unexpected schema work.",
          "type": "textarea",
          "options": [],
          "help": "Problems delaying delivery and the choices being made to resolve them without silently changing agreed scope or acceptance criteria."
        },
        {
          "label": "Customer acceptance notes",
          "example": "Fictional pilot accepted subject to documented test results.",
          "type": "textarea",
          "options": [],
          "help": "What the customer accepted, the evidence used and any conditions or exceptions still attached to acceptance."
        }
      ],
      "columns": [
        "Stream",
        "Owner",
        "Status",
        "Acceptance evidence",
        "Blocker"
      ],
      "examples": [
        [
          "Configuration",
          "Engineer",
          "Accepted in demo",
          "Synthetic tests",
          "None"
        ],
        [
          "Integration",
          "Engineer",
          "Accepted in demo",
          "Export mapping test",
          "None"
        ],
        [
          "Training",
          "CSM",
          "Completed in demo",
          "Fictional attendance",
          "None"
        ]
      ],
      "action": "Record accepted implementation",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "A distinct delivery area, such as configuration, integration or training, with its own owner and progress.",
        "The person or role accountable for the action, risk or deliverable. Name responsibility clearly enough for a handoff.",
        "The current disposition of this item, such as pending, confirmed, refined or rejected. It must reflect the evidence and the workflow's allowed next action.",
        "The test result, customer acknowledgment or other evidence supporting that the stream meets its acceptance conditions.",
        "An issue preventing progress on a workstream or milestone. Record who can resolve it and the next action."
      ],
      "outputHelp": "The output from “Implement”, prepared by Delivery team, in parallel streams. It captures a working, accepted implementation. Track build, integration and training streams by status, with blockers and acceptance evidence. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Implementation stream board. Each record captures Stream, Owner, Status, Acceptance evidence, Blocker. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S15-P02",
        "actions": [
          "Create parallel configuration, integration, migration, testing and training tasks from the approved plan.",
          "Engineers implement in the actual approved stack and environment, review code/configuration and run functional/security/data checks.",
          "Record changes, blockers and scope deviations in the project tracker; request change approval before expanding commitments.",
          "Rehearse migration and rollback on permitted data; train users and retain attendance/material references.",
          "Collect customer acceptance against the agreed criteria for the exact delivered version."
        ],
        "completion": "A completed task or board status is not an implementation. Working build, test evidence and customer acceptance must exist outside the prototype.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 14,
            "step": 7,
            "title": "the signed contract for Stage 15",
            "fields": [
              "Seller signature",
              "Customer signature",
              "Delivery commitments",
              "Contract note"
            ],
            "columns": [
              "Commitment",
              "Delivery owner",
              "Due / acceptance"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 15,
            "step": 1,
            "title": "delivery plan + account plan",
            "fields": [
              "Implementation scope",
              "Governance & support",
              "Account success plan"
            ],
            "columns": [
              "Milestone",
              "Owner",
              "Target week",
              "Acceptance"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Delivery team and approved engineering environment; real baseline/current measurements; customer acceptance, support and renewal policy.",
        "tools": [
          "issues",
          "code",
          "git",
          "api",
          "storage"
        ],
        "future": "Add release/build evidence, issue linkage, change control and acceptance records. Integrate actual delivery tools only after repo/deployment permission and secret handling are established."
      },
      "input": "delivery plan + account plan"
    },
    {
      "number": 3,
      "title": "Go live & drive adoption",
      "owner": "PM + CSM",
      "output": "a live solution + adoption state",
      "activities": [
        "Cut over to production, onboard users, push adoption, watch early usage.",
        "Judgment call: is adoption real or are people quietly not using it?"
      ],
      "sourceLine": 44,
      "editor": {
        "kind": "calculator",
        "title": "Go-live & adoption worksheet",
        "instructions": "Check rollout readiness and licensed/active users, then record adoption actions.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Go-live & adoption cockpit",
      "fields": [
        {
          "label": "Go-live state",
          "example": "Live in simulation",
          "type": "select",
          "options": [
            "Not ready",
            "Live in simulation",
            "Rolled back"
          ],
          "help": "Whether the solution is not ready, live in simulation or rolled back. This local status does not deploy software."
        },
        {
          "label": "Licensed users",
          "example": 20,
          "type": "number",
          "options": [],
          "help": "The number of users entitled to use the solution. It is the denominator for the active-adoption calculation."
        },
        {
          "label": "Active users",
          "example": 16,
          "type": "number",
          "options": [],
          "help": "The number of licensed users actually using the solution during the measured period. It must not exceed licensed users."
        },
        {
          "label": "Cutover & rollback plan",
          "example": "Controlled rollout; retain prior workflow until acceptance.",
          "type": "textarea",
          "options": [],
          "help": "How to switch to the new workflow safely and how to revert if the rollout fails acceptance or operational checks."
        },
        {
          "label": "Adoption actions",
          "example": "Coach inactive users and review exception queue daily.",
          "type": "textarea",
          "options": [],
          "help": "Specific coaching, onboarding or workflow changes intended to help users make effective use of the solution."
        }
      ],
      "columns": [
        "User group",
        "Enabled",
        "Active",
        "Adoption barrier"
      ],
      "examples": [
        [
          "Finance analysts",
          "20",
          "16",
          "Four users need follow-up training"
        ]
      ],
      "action": "Publish go-live & adoption state",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The category of users being onboarded or measured, such as finance analysts.",
        "The number of users in this group who have been granted access or onboarded.",
        "The number of enabled users actually using the solution during the measured period.",
        "The reason users are not using the solution effectively, such as lack of training or a workflow mismatch."
      ],
      "outputHelp": "The output from “Go live & drive adoption”, prepared by PM + CSM. It captures a live solution + adoption state. Check rollout readiness and licensed/active users, then record adoption actions. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Go-live & adoption worksheet. Each record captures User group, Enabled, Active, Adoption barrier. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S15-P03",
        "actions": [
          "Review cutover prerequisites and rollback triggers with the customer and accountable operations owner.",
          "Deploy through the approved external release process; record release/environment identifiers and monitor early errors.",
          "Provision approved user access, onboard the intended cohorts and define what counts as active use.",
          "Measure licensed/enabled/active users over a named period, investigate non-use and schedule training or workflow changes.",
          "Keep rollback available and record whether the system is actually live, held or reverted."
        ],
        "completion": "Production go-live requires a real deployment/acceptance record. Adoption percentage has a valid denominator and is not a guess from training attendance.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 14,
            "step": 7,
            "title": "the signed contract for Stage 15",
            "fields": [
              "Seller signature",
              "Customer signature",
              "Delivery commitments",
              "Contract note"
            ],
            "columns": [
              "Commitment",
              "Delivery owner",
              "Due / acceptance"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 15,
            "step": 1,
            "title": "delivery plan + account plan",
            "fields": [
              "Implementation scope",
              "Governance & support",
              "Account success plan"
            ],
            "columns": [
              "Milestone",
              "Owner",
              "Target week",
              "Acceptance"
            ],
            "purpose": "Reference the original Delivery & account milestone plan so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-2",
            "kind": "local",
            "stage": 15,
            "step": 2,
            "title": "a working, accepted implementation",
            "fields": [
              "Blockers & trade-offs",
              "Customer acceptance notes"
            ],
            "columns": [
              "Stream",
              "Owner",
              "Status",
              "Acceptance evidence",
              "Blocker"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Delivery team and approved engineering environment; real baseline/current measurements; customer acceptance, support and renewal policy.",
        "tools": [
          "issues",
          "analytics",
          "docs",
          "meeting"
        ],
        "future": "Add controlled release references, cohort/period definitions and aggregate analytics input. Slate must not deploy production merely by changing status."
      },
      "input": "a working, accepted implementation"
    },
    {
      "number": 4,
      "title": "Measure outcomes",
      "owner": "CSM + analyst",
      "output": "an outcome report",
      "activities": [
        "Measure the KPIs against the promised success criteria and the original value case; compute realized value from real data."
      ],
      "sourceLine": 49,
      "editor": {
        "kind": "calculator",
        "title": "Measured value worksheet",
        "instructions": "Compare baseline and current effort from actual measurement inputs; label fictional samples clearly.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Realized value measurement",
      "fields": [
        {
          "label": "Baseline hours per week",
          "example": 60,
          "type": "number",
          "options": [],
          "help": "Weekly effort before implementation, measured or explicitly estimated on a consistent basis. It is compared with current weekly effort."
        },
        {
          "label": "Current hours per week",
          "example": 28,
          "type": "number",
          "options": [],
          "help": "Weekly effort after implementation, measured on the same scope and basis as the baseline so the difference is meaningful."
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
          "label": "Measurement method",
          "example": "Fictional two-week time sample; actual deployment would need observed data.",
          "type": "textarea",
          "options": [],
          "help": "How outcomes were measured, including source, period, sample and baseline. State limitations so claimed value can be checked."
        }
      ],
      "columns": [
        "KPI",
        "Baseline",
        "Current",
        "Target",
        "Data source"
      ],
      "examples": [
        [
          "Matching effort",
          "60 h/week",
          "28 h/week",
          "30 h/week",
          "Fictional time sample"
        ],
        [
          "Accuracy",
          "Not measured",
          "96%",
          "95%",
          "Fictional acceptance tests"
        ]
      ],
      "action": "Calculate measured outcome",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "Key performance indicator: the metric used to compare outcomes with the promised success criteria.",
        "The pre-implementation value of the metric, measured on a comparable basis to the current value.",
        "The latest measured value of the metric. Keep the period and measurement method consistent with the baseline.",
        "The agreed success value for the metric, not a substitute for the actual measured result.",
        "The traceable location of the evidence: a URL, document, transcript or identifiable record. A source reference alone does not make a claim verified."
      ],
      "outputHelp": "The output from “Measure outcomes”, prepared by CSM + analyst. It captures an outcome report. Compare baseline and current effort from actual measurement inputs; label fictional samples clearly. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Measured value worksheet. Each record captures KPI, Baseline, Current, Target, Data source. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S15-P04",
        "actions": [
          "Obtain approved aggregate data for the baseline and current periods using the same process/cohort definition.",
          "Check units, sample size, exceptions, seasonality and missing data before comparing values.",
          "Compute actual KPI changes and capacity value; distinguish gross improvements, net benefits and cash savings.",
          "Compare with contracted success criteria and original value assumptions, documenting attribution limits.",
          "Publish an outcome report with query/dataset references, calculations and reviewer/customer confirmation where appropriate."
        ],
        "completion": "Value is measured from real comparable data; gaps remain Unknown rather than success. Query references make the report reproducible.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 14,
            "step": 7,
            "title": "the signed contract for Stage 15",
            "fields": [
              "Seller signature",
              "Customer signature",
              "Delivery commitments",
              "Contract note"
            ],
            "columns": [
              "Commitment",
              "Delivery owner",
              "Due / acceptance"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 15,
            "step": 1,
            "title": "delivery plan + account plan",
            "fields": [
              "Implementation scope",
              "Governance & support",
              "Account success plan"
            ],
            "columns": [
              "Milestone",
              "Owner",
              "Target week",
              "Acceptance"
            ],
            "purpose": "Reference the original Delivery & account milestone plan so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-2",
            "kind": "local",
            "stage": 15,
            "step": 2,
            "title": "a working, accepted implementation",
            "fields": [
              "Blockers & trade-offs",
              "Customer acceptance notes"
            ],
            "columns": [
              "Stream",
              "Owner",
              "Status",
              "Acceptance evidence",
              "Blocker"
            ],
            "purpose": "Reference the original Implementation stream board so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-3",
            "kind": "local",
            "stage": 15,
            "step": 3,
            "title": "a live solution + adoption state",
            "fields": [
              "Go-live state",
              "Licensed users",
              "Active users",
              "Cutover & rollback plan",
              "Adoption actions"
            ],
            "columns": [
              "User group",
              "Enabled",
              "Active",
              "Adoption barrier"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Delivery team and approved engineering environment; real baseline/current measurements; customer acceptance, support and renewal policy.",
        "tools": [
          "bi",
          "analytics",
          "sheets",
          "storage"
        ],
        "future": "Add metric definitions, baselines, periods, aggregate-source imports and formula provenance; no unrestricted warehouse credentials in local storage."
      },
      "input": "a live solution + adoption state"
    },
    {
      "number": 5,
      "title": "Manage the relationship & health",
      "owner": "CSM",
      "output": "an account health read",
      "activities": [
        "Score account health (value realized, adoption, sentiment/NPS, support load, engagement); run QBRs; handle support and escalations.",
        "Judgment call: reading early churn signals under a polite surface."
      ],
      "sourceLine": 53,
      "editor": {
        "kind": "scorecard",
        "title": "Account health review",
        "instructions": "Inspect adoption, value, sentiment and support evidence alongside the illustrative health index.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Account health & QBR desk",
      "fields": [
        {
          "label": "Adoption score (0–100)",
          "example": 80,
          "type": "number",
          "options": [],
          "help": "A 0–100 rating of actual user uptake based on the chosen health model. It is a judgment score, separate from the calculated active-user percentage."
        },
        {
          "label": "Value score (0–100)",
          "example": 85,
          "type": "number",
          "options": [],
          "help": "A 0–100 rating of how much promised value has been realized, supported by measured outcomes. Higher means stronger realized value."
        },
        {
          "label": "Sentiment score (0–100)",
          "example": 75,
          "type": "number",
          "options": [],
          "help": "A 0–100 rating of customer sentiment from surveys or conversations. Higher means more positive sentiment; it should not override usage evidence."
        },
        {
          "label": "QBR & escalation notes",
          "example": "Value trend positive in demo; investigate inactive users and unresolved tickets.",
          "type": "textarea",
          "options": [],
          "help": "Notes from quarterly business reviews and issues needing escalation, with account priorities, actions and accountable owners."
        }
      ],
      "columns": [
        "Health signal",
        "Trend",
        "Evidence",
        "Action owner"
      ],
      "examples": [
        [
          "Active usage",
          "Stable",
          "Fictional usage report",
          "CSM"
        ],
        [
          "Support backlog",
          "Two open issues",
          "Fictional tickets",
          "Support lead"
        ]
      ],
      "action": "Publish account health assessment",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "An observation about account health, such as usage, sentiment, value or support load.",
        "The direction of change over a stated period, such as improving, stable or declining, backed by the data source.",
        "The information supporting the claim, including comparisons and limitations where relevant. Record traceable support rather than an unsupported assertion.",
        "The person or role accountable for the action, risk or deliverable. Name responsibility clearly enough for a handoff."
      ],
      "outputHelp": "The output from “Manage the relationship & health”, prepared by CSM. It captures an account health read. Inspect adoption, value, sentiment and support evidence alongside the illustrative health index. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Account health review. Each record captures Health signal, Trend, Evidence, Action owner. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S15-P05",
        "actions": [
          "Review adoption, realized value, support load, engagement and customer sentiment for the same account period.",
          "Calculate or assess health using documented dimension weights and thresholds; show underlying evidence, not only a color.",
          "Run the QBR with customer goals, outcomes and unresolved issues; record disagreement or negative feedback honestly.",
          "Create follow-up/escalation actions with owner/date and track whether support issues are actually resolved."
        ],
        "completion": "Positive sentiment cannot conceal declining usage or missing value. Health is supported by current data and a real action plan.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 14,
            "step": 7,
            "title": "the signed contract for Stage 15",
            "fields": [
              "Seller signature",
              "Customer signature",
              "Delivery commitments",
              "Contract note"
            ],
            "columns": [
              "Commitment",
              "Delivery owner",
              "Due / acceptance"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 15,
            "step": 1,
            "title": "delivery plan + account plan",
            "fields": [
              "Implementation scope",
              "Governance & support",
              "Account success plan"
            ],
            "columns": [
              "Milestone",
              "Owner",
              "Target week",
              "Acceptance"
            ],
            "purpose": "Reference the original Delivery & account milestone plan so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-3",
            "kind": "local",
            "stage": 15,
            "step": 3,
            "title": "a live solution + adoption state",
            "fields": [
              "Go-live state",
              "Licensed users",
              "Active users",
              "Cutover & rollback plan",
              "Adoption actions"
            ],
            "columns": [
              "User group",
              "Enabled",
              "Active",
              "Adoption barrier"
            ],
            "purpose": "Reference the original Go-live & adoption worksheet so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-4",
            "kind": "local",
            "stage": 15,
            "step": 4,
            "title": "an outcome report",
            "fields": [
              "Baseline hours per week",
              "Current hours per week",
              "Loaded hourly cost (EUR)",
              "Working weeks per year",
              "Measurement method"
            ],
            "columns": [
              "KPI",
              "Baseline",
              "Current",
              "Target",
              "Data source"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Delivery team and approved engineering environment; real baseline/current measurements; customer acceptance, support and renewal policy.",
        "tools": [
          "csm",
          "crm",
          "support",
          "survey",
          "bi",
          "meeting"
        ],
        "future": "Add configurable health dimensions, trend periods, source links and account-review actions, with support/analytics adapters restricted to needed data."
      },
      "input": "an outcome report"
    },
    {
      "number": 6,
      "title": "Spot risk & find expansion",
      "owner": "Reviewer + AE",
      "output": "risk flags + expansion ideas",
      "activities": [
        "Challenges optimistic health (\"usage is dropping; value isn't landing; this account is quietly at risk\") and simultaneously mines usage + new pains for upsell/cross-sell.",
        "Judgment call: honest health vs. wishful health; which new pains are real opportunities."
      ],
      "sourceLine": 58,
      "editor": {
        "kind": "board",
        "title": "Risk & expansion board",
        "instructions": "Separate account risks from new expansion hypotheses and assign owners and next actions.",
        "groupColumn": 0,
        "lanes": [
          "Risk",
          "Expansion"
        ],
        "merge": false
      },
      "workspace": "Churn risk & expansion radar",
      "fields": [
        {
          "label": "Honest health challenge",
          "example": "Positive survey alone is insufficient; compare actual usage and outcomes.",
          "type": "textarea",
          "options": [],
          "help": "A check for contradictions between a positive account-health story and actual usage, outcomes or support problems."
        },
        {
          "label": "Expansion boundaries",
          "example": "Validate new pains before proposing an upsell.",
          "type": "textarea",
          "options": [],
          "help": "Conditions for considering upsell or cross-sell. Validate new pains and prove existing value before proposing additional sales."
        }
      ],
      "columns": [
        "Type",
        "Signal / idea",
        "Evidence",
        "Owner",
        "Next action"
      ],
      "examples": [
        [
          "Risk",
          "Four inactive users",
          "Demo usage report",
          "CSM",
          "Training check-in"
        ],
        [
          "Expansion",
          "Vendor onboarding friction",
          "Fictional QBR note",
          "AE",
          "Re-enter pain identification"
        ]
      ],
      "action": "Publish risk & expansion review",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "Whether this record concerns a risk or an expansion idea. Keep these separate because they require different next actions.",
        "The specific churn indicator or potential new customer problem being investigated.",
        "The information supporting the claim, including comparisons and limitations where relevant. Record traceable support rather than an unsupported assertion.",
        "The person or role accountable for the action, risk or deliverable. Name responsibility clearly enough for a handoff.",
        "The concrete action needed to resolve an issue or move work forward. Make it specific enough to assign and verify."
      ],
      "outputHelp": "The output from “Spot risk & find expansion”, prepared by Reviewer + AE. It captures risk flags + expansion ideas. Separate account risks from new expansion hypotheses and assign owners and next actions. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Risk & expansion board. Each record captures Type, Signal / idea, Evidence, Owner, Next action. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S15-P06",
        "actions": [
          "Reviewer compares the health story with actual usage, outcomes and unresolved support tickets.",
          "Identify churn risks with severity, likely cause, owner and recovery action.",
          "Separately record new pains from QBRs, usage or customer statements with evidence and a hypothesis label.",
          "Decide whether to prioritize recovery, validate expansion or both; do not propose upsell to cover unresolved delivery failure."
        ],
        "completion": "Risk and opportunity records remain separate. New pain is not treated as qualified simply because the customer already buys something.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 14,
            "step": 7,
            "title": "the signed contract for Stage 15",
            "fields": [
              "Seller signature",
              "Customer signature",
              "Delivery commitments",
              "Contract note"
            ],
            "columns": [
              "Commitment",
              "Delivery owner",
              "Due / acceptance"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 15,
            "step": 1,
            "title": "delivery plan + account plan",
            "fields": [
              "Implementation scope",
              "Governance & support",
              "Account success plan"
            ],
            "columns": [
              "Milestone",
              "Owner",
              "Target week",
              "Acceptance"
            ],
            "purpose": "Reference the original Delivery & account milestone plan so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-3",
            "kind": "local",
            "stage": 15,
            "step": 3,
            "title": "a live solution + adoption state",
            "fields": [
              "Go-live state",
              "Licensed users",
              "Active users",
              "Cutover & rollback plan",
              "Adoption actions"
            ],
            "columns": [
              "User group",
              "Enabled",
              "Active",
              "Adoption barrier"
            ],
            "purpose": "Reference the original Go-live & adoption worksheet so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-4",
            "kind": "local",
            "stage": 15,
            "step": 4,
            "title": "an outcome report",
            "fields": [
              "Baseline hours per week",
              "Current hours per week",
              "Loaded hourly cost (EUR)",
              "Working weeks per year",
              "Measurement method"
            ],
            "columns": [
              "KPI",
              "Baseline",
              "Current",
              "Target",
              "Data source"
            ],
            "purpose": "Reference the original Measured value worksheet so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-5",
            "kind": "local",
            "stage": 15,
            "step": 5,
            "title": "an account health read",
            "fields": [
              "Adoption score (0–100)",
              "Value score (0–100)",
              "Sentiment score (0–100)",
              "QBR & escalation notes"
            ],
            "columns": [
              "Health signal",
              "Trend",
              "Evidence",
              "Action owner"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Delivery team and approved engineering environment; real baseline/current measurements; customer acceptance, support and renewal policy.",
        "tools": [
          "crm",
          "csm",
          "support",
          "analytics",
          "docs"
        ],
        "future": "Add risk recovery plans and expansion hypotheses linked to the same account, each with evidence and distinct decision gates."
      },
      "input": "an account health read"
    },
    {
      "number": 7,
      "title": "Renew, get advocacy & loop back",
      "owner": "AE + CSM",
      "output": "a relationship report + expansion hand-back that restarts the lifecycle",
      "activities": [
        "Drive renewal, ask happy customers for references/case studies, and feed real expansion opportunities back into Stage 4/5 (Pain-Point Identification / Opportunity Assessment) for this existing account."
      ],
      "sourceLine": 63,
      "editor": {
        "kind": "document",
        "title": "Renewal & expansion hand-back",
        "instructions": "Document renewal status, advocacy permission and the approved Stage 4/5 expansion destination.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Renewal & lifecycle loop-back",
      "fields": [
        {
          "label": "Renewal state",
          "example": "Plan renewal",
          "type": "select",
          "options": [
            "Plan renewal",
            "Renewed in simulation",
            "At risk"
          ],
          "help": "Where the account stands in renewal planning, including whether renewal is simulated as completed or is at risk."
        },
        {
          "label": "Expansion destination",
          "example": "Stage 4 — Pain-Point Identification",
          "type": "select",
          "options": [
            "Stage 4 — Pain-Point Identification",
            "Stage 5 — Opportunity Assessment",
            "No expansion yet"
          ],
          "help": "Where a new expansion idea re-enters the lifecycle: Stage 4 for pain identification, Stage 5 for opportunity assessment, or no expansion yet."
        },
        {
          "label": "Advocacy permission",
          "example": "Ask permission before publishing any real case study.",
          "type": "textarea",
          "options": [],
          "help": "Whether permission has been requested or obtained to use the customer as a reference or case study. A demo note does not grant real publication rights."
        },
        {
          "label": "Relationship & expansion brief",
          "example": "Maintain adoption plan; investigate vendor onboarding as a new hypothesis.",
          "type": "textarea",
          "options": [],
          "help": "The continuing relationship plan and evidence-backed expansion context passed back into the lifecycle."
        }
      ],
      "columns": [
        "Next action",
        "Owner",
        "Trigger / due date",
        "Destination"
      ],
      "examples": [
        [
          "Validate vendor-onboarding pain",
          "AE",
          "Next QBR",
          "Stage 4"
        ],
        [
          "Renewal review",
          "CSM",
          "90 days before renewal",
          "Account plan"
        ]
      ],
      "action": "Publish relationship & expansion hand-back",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The concrete action needed to resolve an issue or move work forward. Make it specific enough to assign and verify.",
        "The person or role accountable for the action, risk or deliverable. Name responsibility clearly enough for a handoff.",
        "When an action should be completed or the event that triggers it. Include an explicit date or clearly defined trigger.",
        "The stage or account activity that should receive this next action, such as Stage 4 for a new pain hypothesis."
      ],
      "outputHelp": "The output from “Renew, get advocacy & loop back”, prepared by AE + CSM. It captures a relationship report + expansion hand-back that restarts the lifecycle. Document renewal status, advocacy permission and the approved Stage 4/5 expansion destination. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Renewal & expansion hand-back. Each record captures Next action, Owner, Trigger / due date, Destination. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S15-P07",
        "actions": [
          "Start renewal review early enough for the actual procurement timeline; confirm continuing scope, value and unresolved risks.",
          "Follow the appropriate commercial/legal/signature workflow for the real renewal, rather than flipping a renewal label.",
          "Ask for reference/case-study permission separately, recording exact allowed use and approval; do not publish before permission.",
          "Route a new pain hypothesis to Stage 4 or an already evidence-backed opportunity to Stage 5 with the existing account ID.",
          "Publish the relationship report and maintain the next review date even when no expansion is appropriate."
        ],
        "completion": "Renewal completion requires its real contractual evidence; advocacy requires permission; expansion re-enters validation rather than jumping to a sale.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 14,
            "step": 7,
            "title": "the signed contract for Stage 15",
            "fields": [
              "Seller signature",
              "Customer signature",
              "Delivery commitments",
              "Contract note"
            ],
            "columns": [
              "Commitment",
              "Delivery owner",
              "Due / acceptance"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 15,
            "step": 1,
            "title": "delivery plan + account plan",
            "fields": [
              "Implementation scope",
              "Governance & support",
              "Account success plan"
            ],
            "columns": [
              "Milestone",
              "Owner",
              "Target week",
              "Acceptance"
            ],
            "purpose": "Reference the original Delivery & account milestone plan so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-4",
            "kind": "local",
            "stage": 15,
            "step": 4,
            "title": "an outcome report",
            "fields": [
              "Baseline hours per week",
              "Current hours per week",
              "Loaded hourly cost (EUR)",
              "Working weeks per year",
              "Measurement method"
            ],
            "columns": [
              "KPI",
              "Baseline",
              "Current",
              "Target",
              "Data source"
            ],
            "purpose": "Reference the original Measured value worksheet so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-5",
            "kind": "local",
            "stage": 15,
            "step": 5,
            "title": "an account health read",
            "fields": [
              "Adoption score (0–100)",
              "Value score (0–100)",
              "Sentiment score (0–100)",
              "QBR & escalation notes"
            ],
            "columns": [
              "Health signal",
              "Trend",
              "Evidence",
              "Action owner"
            ],
            "purpose": "Reference the original Account health review so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-6",
            "kind": "local",
            "stage": 15,
            "step": 6,
            "title": "risk flags + expansion ideas",
            "fields": [
              "Honest health challenge",
              "Expansion boundaries"
            ],
            "columns": [
              "Type",
              "Signal / idea",
              "Evidence",
              "Owner",
              "Next action"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Delivery team and approved engineering environment; real baseline/current measurements; customer acceptance, support and renewal policy.",
        "tools": [
          "crm",
          "docs",
          "mail",
          "esign"
        ],
        "future": "Add recurring review/renewal tasks, permission-scoped advocacy records and an explicit cross-stage hand-back preserving account and pain/opportunity IDs."
      },
      "input": "risk flags + expansion ideas"
    }
  ],
  "sections": {
    "1": "| Role | Who they are | What they own |\n|------|--------------|---------------|\n| **Project manager / delivery lead** | Runs implementation | On-time, on-scope delivery |\n| **Delivery team (engineers/consultants)** | Build & deploy | Configure, integrate, train |\n| **Customer success manager (CSM)** | Owns the relationship | Adoption, health, renewal |\n| **Account exec** | Owns growth | Expansion and references |\n| **Reviewer / account team** | The health check | Spots churn risk and real value |",
    "2": "**What starts the work:** the signed contract + commitments from Commercial Conversion (Stage 14).\n\n**What humans gather first:**\n- The agreed scope and success metrics.\n- A delivery method and plan; the team and roles.\n- Governance cadence (standups, QBRs) and the support model/SLA.",
    "4": "```\nPM+CSM --(delivery + account plan)--> Delivery team --(accepted implementation)-->\nPM+CSM --(live + adoption)--> CSM+analyst --(outcome report)-->\nCSM --(account health)--> Reviewer+AE --(risk flags + expansion ideas)-->\nAE+CSM --(relationship report + expansion)--> LOOP BACK TO STAGE 4/5\n```\n\n- **Into this stage:** signed contract + commitments (from Commercial Conversion).\n- **Out of this stage:** delivered solution, measured value, healthy relationship - and expansion opportunities that **re-enter the lifecycle at Stage 4/5** for the existing customer.",
    "5": "1. **Trade-offs when reality differs from the plan.**\n2. **Is adoption real** or quiet non-use?\n3. **Honest health vs. wishful health.**\n4. **Reading churn signals** under a polite surface.\n5. **Which new pains are genuine expansion opportunities.**\n6. **When to escalate** an at-risk account.",
    "6": "| Tools | Artifacts produced |\n|-------|--------------------|\n| Project tool (Jira/PSA), CRM | Delivery plan + account plan |\n| Build/deploy tooling | Accepted implementation |\n| Product analytics | Live solution + adoption state |\n| Usage data, data warehouse | Outcome report |\n| CSM platform, surveys (NPS/CSAT) | Account health |\n| Support/ticketing, QBR | Risk flags + expansion ideas |\n| CRM | Relationship report + expansion hand-back |",
    "7": "**Data-backed outcomes** - value is measured, not claimed.\n- **Health review** - catches \"green on paper, red in reality\" accounts.\n- **Expansion goes through validation** - new ideas re-enter Stage 4/5, not shortcut to a sale.\n- **Common failure modes:** declaring success without data, missing silent churn, over-reporting health, pushing upsell before value is proven, letting the relationship go quiet after go-live.",
    "8": "| Human activity | Could become agent |\n|----------------|--------------------|\n| Planning delivery & account | Intake agent |\n| Implementation streams | Delivery agents |\n| Go-live & adoption | Adoption agent |\n| Measuring outcomes | Measurement agent |\n| Health & relationship | Relationship agent |\n| Risk + expansion mining | Critic/expansion agent |\n| Renewal & loop-back | Reporting agent + human CSM/AE |\n\n> This stage becomes a long-running loop: agents monitor usage, measure value, and surface risks/expansion continuously - but humans own the relationship, renewals, and the decision to re-enter the lifecycle."
  },
  "branches": [
    {
      "fromStep": 5,
      "to": "S3",
      "condition": "Low adoption: support and retrain"
    },
    {
      "fromStep": 6,
      "to": "S5",
      "condition": "Churn risk: recovery plan"
    },
    {
      "fromStep": 7,
      "to": "STAGE4",
      "condition": "Expansion hypothesis: re-enter pain identification"
    },
    {
      "fromStep": 7,
      "to": "STAGE5",
      "condition": "Evidence-backed expansion: reassess opportunity"
    }
  ]
};
