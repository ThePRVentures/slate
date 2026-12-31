window.WORKFLOW = {
  "number": 13,
  "slug": "13-solution-demonstration-human-flow",
  "title": "Solution Demonstration",
  "goal": "Humans build a prototype/demo and show the customer it works, then capture their feedback - proving the solution fits before anyone signs.",
  "sourceFile": "13-solution-demonstration-human-flow.md",
  "source": "# Solution Demonstration - The Human Working Model\n\n> **Stage 13 of the Complete Customer Lifecycle**\n> **What it achieves:** Humans **build a prototype/demo and show the customer it works**, then capture their feedback - proving the solution fits before anyone signs.\n\nDescribed so each human role can later become an independent agent.\n\n---\n\n## 1. The humans involved (roles)\n\n| Role | Who they are | What they own |\n|------|--------------|---------------|\n| **Solutions engineer (SE)** | The builder/presenter | Builds and runs the demo/PoC |\n| **Account exec** | The storyteller | Frames value, handles the room |\n| **Delivery/dev** (optional) | Build help | Configures/integrates the prototype |\n| **Reviewer / SE lead** | The QA | Makes sure it actually works before the customer sees it |\n\n---\n\n## 2. Trigger & inputs\n\n**What starts the work:** the recommended solution + demo scope from Solution Engineering (Stage 12).\n\n**What humans gather first:**\n- What to prove and to whom (CFO cares about ROI, IT cares about security).\n- Demo type: click-through, proof-of-concept on real data, or a pilot.\n- Sample data/assets and a safe environment (no production PII).\n- Clear success criteria (\"processes 1,000 invoices at 95% accuracy\").\n\n---\n\n## 3. The human workflow, step by step\n\n### Step 1 - Plan the demo (SE + AE)\n- Decide objectives, the before/after story tailored to the audience, success criteria, scope, and environment.\n- **Judgment call:** which one or two things will actually land for this audience.\n- **Produces:** a demo plan. **Hands to:** the build.\n\n### Step 2 - Build the prototype & materials (SE + Dev)\n- Configures/builds the prototype, wires integrations, loads sample data; prepares the slides/script/talk-track.\n- **Judgment call:** how much to build - enough to be convincing, not a full product.\n- **Produces:** demo artifacts. **Hands to:** internal QA.\n\n### Step 3 - Dry run & QA (SE + Reviewer)\n- Tests the prototype against the success criteria; runs a full rehearsal; fixes defects; prepares for likely questions.\n- **Judgment call:** is it solid enough to show live, or will it embarrass us?\n- **Produces:** a validated demo. **Hands to:** delivery.\n\n### Step 4 - Deliver the demo (AE + SE, with the customer)\n- Runs the live session: tells the story, shows the prototype doing the real thing, handles questions, watches reactions.\n- **Judgment call:** reading engagement, when to dig in, when to move on.\n- **Produces:** session notes (reactions + questions). **Hands to:** feedback analysis.\n\n### Step 5 - Capture & analyze feedback (SE + AE)\n- Structures what was said: liked, concerns, missing features, objections; maps each to a requirement and to the success criteria (pass/fail/partial).\n- **Produces:** a feedback analysis. **Hands to:** fit validation.\n\n### Step 6 - Judge real fit (Reviewer + AE)\n- Scores the outcome and challenges whether the proof was real: \"Did we actually hit the success criteria, or did we hand-wave? Is that enthusiasm real? What objection still blocks us?\"\n- **Produces:** a demo outcome + open objections. **Hands to:** reporting.\n\n### Step 7 - Report & hand off (AE)\n- Writes the outcome report. If fit is proven, packages proven value + remaining objections for the next stage (Commercial Conversion). If not, iterates (rebuild/re-demo) or loops back to Solution Engineering.\n- **Produces:** the demo outcome for Stage 14.\n\n---\n\n## 4. Handoffs (who passes what to whom)\n\n```\nSE+AE --(demo plan)--> SE+Dev --(demo artifacts)-->\nSE+Reviewer --(validated demo)--> AE+SE+Customer --(session notes)-->\nSE+AE --(feedback analysis)--> Reviewer+AE --(demo outcome + objections)-->\nAE --(outcome report)--> STAGE 14\n```\n\n- **Into this stage:** recommended solution + demo scope (from Solution Engineering).\n- **Out of this stage:** proven prototype + structured feedback + remaining objections, delivered to **Commercial Conversion**.\n\n---\n\n## 5. The judgment calls (the hard-to-automate core)\n\n1. **Which one or two proofs will land** for this audience.\n2. **How much to build** - convincing but not a full product.\n3. **Is it solid enough to show live?**\n4. **Reading engagement** during the demo.\n5. **Real proof vs. hand-waving.**\n6. **Iterate vs. advance** after the demo.\n\n---\n\n## 6. Tools humans use & artifacts they produce\n\n| Tools | Artifacts produced |\n|-------|--------------------|\n| Demo scope, slide tools | Demo plan |\n| Build sandbox, data loaders, integrations | Demo artifacts |\n| Test environment, rehearsal | Validated demo |\n| Video/screen-share, recording | Session notes |\n| Feedback template | Feedback analysis |\n| Scorecard | Demo outcome + objections |\n| Outcome report | Outcome report |\n\n---\n\n## 7. How humans catch mistakes (quality checks / failure modes)\n\n- **Dry run** - never demo untested; a broken demo kills trust.\n- **Safe-data rule** - no production PII in a demo environment.\n- **\"Did we really prove it?\"** - stops false confidence from a smoke-and-mirrors demo.\n- **Common failure modes:** demo-ware that doesn't really work, generic demo not tailored to the audience, over-promising, ignoring an unresolved objection.\n\n---\n\n## 8. Agent-conversion map\n\n| Human activity | Could become agent |\n|----------------|--------------------|\n| Planning the demo | Intake agent |\n| Building prototype/materials | Build agents |\n| Dry run & QA | QA agent |\n| Delivering (live) | Assistant agent (human still presents) |\n| Capturing feedback | Feedback agent |\n| Judging fit | Critic agent |\n| Reporting | Reporting agent |\n\n> Agents can build, QA, and analyze feedback; the live demo stays human-presented, with the agent assisting and capturing - proof must be real, not asserted.\n\n",
  "steps": [
    {
      "number": 1,
      "title": "Plan the demo",
      "owner": "SE + AE",
      "output": "a demo plan",
      "activities": [
        "Decide objectives, the before/after story tailored to the audience, success criteria, scope, and environment.",
        "Judgment call: which one or two things will actually land for this audience."
      ],
      "sourceLine": 35,
      "editor": {
        "kind": "planner",
        "title": "Audience & proof runbook",
        "instructions": "Plan proof scenarios by audience, acceptance criteria and safe environment.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Audience-specific demo planner",
      "fields": [
        {
          "label": "Demo type",
          "example": "Proof of concept",
          "type": "select",
          "options": [
            "Click-through",
            "Proof of concept",
            "Pilot"
          ],
          "help": "The kind of demonstration being planned: a click-through, a proof of concept or a pilot. Each provides a different strength of evidence."
        },
        {
          "label": "Audience & before / after story",
          "example": "Finance sees effort reduction; IT sees control and integration.",
          "type": "textarea",
          "options": [],
          "help": "Who will see the demo and how the story connects their current problem to a better workflow. Tailor the proof to each audience."
        },
        {
          "label": "Success criteria",
          "example": "Process 1,000 synthetic invoices at 95% accuracy with human exception review.",
          "type": "textarea",
          "options": [],
          "help": "The observable result that would make this activity successful. Specify measurable or testable conditions rather than vague enthusiasm."
        },
        {
          "label": "Safe environment",
          "example": "Local synthetic data only; no production PII.",
          "type": "textarea",
          "options": [],
          "help": "The sandbox and data restrictions used for the demo. Do not put production personal information into an uncontrolled demonstration."
        }
      ],
      "columns": [
        "Audience",
        "Proof that matters",
        "Scenario"
      ],
      "examples": [
        [
          "Finance",
          "Reduced repetitive matching",
          "Invoice batch"
        ],
        [
          "IT",
          "Traceability and access controls",
          "Exception audit"
        ]
      ],
      "action": "Publish demo plan",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The stakeholder group the demonstration is designed for and whose success criteria it must address.",
        "The outcome or evidence this audience needs to see for the solution to be relevant to them.",
        "The situation or example used to demonstrate the workflow and test a success criterion."
      ],
      "outputHelp": "The output from “Plan the demo”, prepared by SE + AE. It captures a demo plan. Plan proof scenarios by audience, acceptance criteria and safe environment. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Audience & proof runbook. Each record captures Audience, Proof that matters, Scenario. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S13-P01",
        "actions": [
          "Review the design recommendation and select the one or two proofs most relevant to the intended audience.",
          "Write a before/after story, demo type, scope, success metrics and evaluation dataset.",
          "Choose a safe environment and required test accounts; document prohibited data and access rules.",
          "Plan presenters, timing and how each criterion will be observed, then confirm the plan with the AE/SE."
        ],
        "completion": "A click-through is labeled design demonstration; a performance claim requires a functioning PoC and a defined test method.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 12,
            "step": 7,
            "title": "the solution design doc for Stage 13",
            "fields": [
              "Design summary",
              "Demo scope",
              "Risks & assumptions"
            ],
            "columns": [
              "Design artifact",
              "Decision",
              "Demo proof needed"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          }
        ],
        "supplies": "Safe synthetic or approved anonymized data; actual prototype/build environment; test criteria, customer availability and recording permission.",
        "tools": [
          "docs",
          "slides",
          "calendar",
          "crm"
        ],
        "future": "Add proof-objective records linked to requirements, audience and test method; do not equate prototype navigation with technical proof."
      },
      "input": "What starts the work: the recommended solution + demo scope from Solution Engineering (Stage 12).\n\nWhat humans gather first:\n- What to prove and to whom (CFO cares about ROI, IT cares about security).\n- Demo type: click-through, proof-of-concept on real data, or a pilot.\n- Sample data/assets and a safe environment (no production PII).\n- Clear success criteria (\"processes 1,000 invoices at 95% accuracy\")."
    },
    {
      "number": 2,
      "title": "Build the prototype & materials",
      "owner": "SE + Dev",
      "output": "demo artifacts",
      "activities": [
        "Configures/builds the prototype, wires integrations, loads sample data; prepares the slides/script/talk-track.",
        "Judgment call: how much to build - enough to be convincing, not a full product."
      ],
      "sourceLine": 40,
      "editor": {
        "kind": "prototype",
        "title": "Click-through prototype builder",
        "instructions": "Create screens, edit their content, connect actions and run a local clickable walkthrough. Keep the build checklist attached.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Prototype build checklist",
      "fields": [
        {
          "label": "Build scope",
          "example": "Configure synthetic invoice and shipment matching flow.",
          "type": "textarea",
          "options": [],
          "help": "What must be created or configured for the demonstration and which features are deliberately outside the build."
        },
        {
          "label": "Talk track",
          "example": "Show current manual workflow, then assisted matching and exceptions.",
          "type": "textarea",
          "options": [],
          "help": "The presenter's planned explanation accompanying the demo, connecting each screen or action to the problem and value being tested."
        }
      ],
      "columns": [
        "Artifact",
        "Owner",
        "Build state",
        "Safety check"
      ],
      "examples": [
        [
          "Synthetic invoice set",
          "SE",
          "Prepared",
          "No real PII"
        ],
        [
          "Matching prototype",
          "Demo developer",
          "Configured",
          "Isolated environment"
        ],
        [
          "Presentation script",
          "AE",
          "Drafted",
          "No unsupported claims"
        ]
      ],
      "action": "Publish demo artifacts",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "A concrete item to create for the demo, such as sample data, a working prototype or presentation material.",
        "The person or role accountable for the action, risk or deliverable. Name responsibility clearly enough for a handoff.",
        "The current preparation or implementation status of this demo artifact. It does not imply production deployment.",
        "How the demonstration artifact or data has been checked for privacy, access and environment safety."
      ],
      "outputHelp": "The output from “Build the prototype & materials”, prepared by SE + Dev. It captures demo artifacts. Create screens, edit their content, connect actions and run a local clickable walkthrough. Keep the build checklist attached. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Click-through prototype builder. Each record captures Artifact, Owner, Build state, Safety check. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S13-P02",
        "actions": [
          "For click-through proof, build screens and action links in Figma or Slate; mark simulated behavior visibly.",
          "For technical proof, configure/build the scoped capability in the actual sandbox, wire authorized test integrations and version the code/configuration.",
          "Load synthetic or approved anonymized data, including exception cases; retain the sample-generation/version information.",
          "Prepare the deck and talk track matching real implemented behavior, not unbuilt promises.",
          "Package runnable instructions, prototype URL, source version, data fixture and build checklist for QA."
        ],
        "completion": "The artifact explicitly says which functions are real versus mocked. A locally generated page is not an accepted implementation.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 12,
            "step": 7,
            "title": "the solution design doc for Stage 13",
            "fields": [
              "Design summary",
              "Demo scope",
              "Risks & assumptions"
            ],
            "columns": [
              "Design artifact",
              "Decision",
              "Demo proof needed"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 13,
            "step": 1,
            "title": "a demo plan",
            "fields": [
              "Demo type",
              "Audience & before / after story",
              "Success criteria",
              "Safe environment"
            ],
            "columns": [
              "Audience",
              "Proof that matters",
              "Scenario"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Safe synthetic or approved anonymized data; actual prototype/build environment; test criteria, customer availability and recording permission.",
        "tools": [
          "figma",
          "code",
          "api",
          "git",
          "slides",
          "issues"
        ],
        "future": "Add build-artifact links, environment/access checklist, source/version references and proof-type labels. Preserve existing click-through as one option, not the entire demo."
      },
      "input": "a demo plan"
    },
    {
      "number": 3,
      "title": "Dry run & QA",
      "owner": "SE + Reviewer",
      "output": "a validated demo",
      "activities": [
        "Tests the prototype against the success criteria; runs a full rehearsal; fixes defects; prepares for likely questions.",
        "Judgment call: is it solid enough to show live, or will it embarrass us?"
      ],
      "sourceLine": 45,
      "editor": {
        "kind": "review",
        "title": "Demo rehearsal test runner",
        "instructions": "Review expected vs. observed results and record pass/fail/partial. Fix failures before the live demonstration.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Rehearsal & acceptance QA",
      "fields": [
        {
          "label": "Rehearsal notes",
          "example": "Run full story and failure recovery before presentation.",
          "type": "textarea",
          "options": [],
          "help": "What happened during the internal dry run, including defects, timing issues and questions that need better answers."
        },
        {
          "label": "Fallback plan",
          "example": "Use a recorded synthetic-data walkthrough if live demo fails.",
          "type": "textarea",
          "options": [],
          "help": "The approved alternative if the live demo fails, such as a safe recording or rescheduled proof. It must not conceal an unproven result."
        }
      ],
      "columns": [
        "Criterion",
        "Expected",
        "Observed",
        "Pass / fail / partial",
        "Defect"
      ],
      "examples": [
        [
          "Accuracy",
          "95%",
          "96% fictional test",
          "Pass",
          "None in demo"
        ],
        [
          "Exception review",
          "All low-confidence items routed",
          "All in fictional test",
          "Pass",
          "None in demo"
        ]
      ],
      "action": "Record validated demo",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The factor being evaluated, such as market size, fit or accessibility. Its score needs an explanation and a clear direction.",
        "The required test outcome or acceptance threshold defined before the rehearsal.",
        "What actually happened during the test or demonstration, recorded with evidence and test conditions.",
        "Whether the observed result met the acceptance criterion fully, failed it or met only part of it. Record remaining defects or actions.",
        "A concrete failure or bug discovered during rehearsal that needs correction before the customer demonstration."
      ],
      "outputHelp": "The output from “Dry run & QA”, prepared by SE + Reviewer. It captures a validated demo. Review expected vs. observed results and record pass/fail/partial. Fix failures before the live demonstration. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Demo rehearsal test runner. Each record captures Criterion, Expected, Observed, Pass / fail / partial, Defect. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S13-P03",
        "actions": [
          "Create tests from each success criterion with expected outcome, dataset size and method for measuring results.",
          "Run the full flow and adverse cases in the sandbox; capture actual outcomes and reproducible logs.",
          "File defects, fix them, and rerun failed tests against the new version instead of reusing an old pass.",
          "Rehearse the presentation end to end and prepare a labeled fallback for infrastructure failure.",
          "Reviewer approves a specific tested build/data version or holds the demo."
        ],
        "completion": "All mandatory tests pass on the version being shown; partial/fail results are not relabeled as success. Any fallback remains honest about limitations.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 12,
            "step": 7,
            "title": "the solution design doc for Stage 13",
            "fields": [
              "Design summary",
              "Demo scope",
              "Risks & assumptions"
            ],
            "columns": [
              "Design artifact",
              "Decision",
              "Demo proof needed"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 13,
            "step": 1,
            "title": "a demo plan",
            "fields": [
              "Demo type",
              "Audience & before / after story",
              "Success criteria",
              "Safe environment"
            ],
            "columns": [
              "Audience",
              "Proof that matters",
              "Scenario"
            ],
            "purpose": "Reference the original Audience & proof runbook so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-2",
            "kind": "local",
            "stage": 13,
            "step": 2,
            "title": "demo artifacts",
            "fields": [
              "Build scope",
              "Talk track"
            ],
            "columns": [
              "Artifact",
              "Owner",
              "Build state",
              "Safety check"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Safe synthetic or approved anonymized data; actual prototype/build environment; test criteria, customer availability and recording permission.",
        "tools": [
          "issues",
          "api",
          "code",
          "git",
          "docs"
        ],
        "future": "Add executable-test references, build-bound test results and defect/retest linkage. External test engines may be integrated later with sanitized logs."
      },
      "input": "demo artifacts"
    },
    {
      "number": 4,
      "title": "Deliver the demo",
      "owner": "AE + SE, with the customer",
      "output": "session notes (reactions + questions)",
      "activities": [
        "Runs the live session: tells the story, shows the prototype doing the real thing, handles questions, watches reactions.",
        "Judgment call: reading engagement, when to dig in, when to move on."
      ],
      "sourceLine": 50,
      "editor": {
        "kind": "notebook",
        "title": "Demo presentation notes",
        "instructions": "Capture reactions, questions and follow-up without inventing customer enthusiasm or proof.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Live demo session notebook",
      "fields": [
        {
          "label": "Audience reactions",
          "example": "Morgan asked how reviewers handle ambiguous shipment references.",
          "type": "textarea",
          "options": [],
          "help": "Observed customer responses during the demo. Record what happened without equating enthusiasm with proof or buying commitment."
        },
        {
          "label": "Questions & answers",
          "example": "Show human review and explain configuration limits.",
          "type": "textarea",
          "options": [],
          "help": "Questions raised in the session, the answers given and any answers still owed. Preserve who asked where relevant."
        },
        {
          "label": "Promise boundaries",
          "example": "This is a simulated proof, not a production performance guarantee.",
          "type": "textarea",
          "options": [],
          "help": "Limits on what can be claimed from the demo. Distinguish synthetic-data results from guaranteed production outcomes."
        }
      ],
      "columns": [
        "Attendee",
        "Reaction / question",
        "Proof shown",
        "Follow-up"
      ],
      "examples": [
        [
          "Morgan Vale",
          "Can we override a suggested match?",
          "Human exception review",
          "Share review workflow"
        ]
      ],
      "action": "Capture demonstration session",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "A person participating in the meeting or demo, with their role and expected contribution.",
        "An observed audience response or question, captured without interpreting politeness as proof of fit.",
        "The functionality or evidence actually demonstrated during the session.",
        "The additional action or answer owed after this interaction or review, with an owner and due date where possible."
      ],
      "outputHelp": "The output from “Deliver the demo”, prepared by AE + SE, with the customer. It captures session notes (reactions + questions). Capture reactions, questions and follow-up without inventing customer enthusiasm or proof. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Demo presentation notes. Each record captures Attendee, Reaction / question, Proof shown, Follow-up. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S13-P04",
        "actions": [
          "Confirm attendees and objectives; obtain recording permission or use notes-only.",
          "Present the agreed before/after story and run the tested prototype on the agreed safe data.",
          "When asked about unproven behavior, state the limit and record a follow-up instead of claiming it works.",
          "Capture reactions, exact questions and commitments with speaker/context, and finish by reviewing the next action."
        ],
        "completion": "The presented build matches QA and scope. Engagement is observed but not treated as proof of performance or purchase intent.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 12,
            "step": 7,
            "title": "the solution design doc for Stage 13",
            "fields": [
              "Design summary",
              "Demo scope",
              "Risks & assumptions"
            ],
            "columns": [
              "Design artifact",
              "Decision",
              "Demo proof needed"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 13,
            "step": 1,
            "title": "a demo plan",
            "fields": [
              "Demo type",
              "Audience & before / after story",
              "Success criteria",
              "Safe environment"
            ],
            "columns": [
              "Audience",
              "Proof that matters",
              "Scenario"
            ],
            "purpose": "Reference the original Audience & proof runbook so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-2",
            "kind": "local",
            "stage": 13,
            "step": 2,
            "title": "demo artifacts",
            "fields": [
              "Build scope",
              "Talk track"
            ],
            "columns": [
              "Artifact",
              "Owner",
              "Build state",
              "Safety check"
            ],
            "purpose": "Reference the original Click-through prototype builder so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-3",
            "kind": "local",
            "stage": 13,
            "step": 3,
            "title": "a validated demo",
            "fields": [
              "Rehearsal notes",
              "Fallback plan"
            ],
            "columns": [
              "Criterion",
              "Expected",
              "Observed",
              "Pass / fail / partial",
              "Defect"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Safe synthetic or approved anonymized data; actual prototype/build environment; test criteria, customer availability and recording permission.",
        "tools": [
          "meeting",
          "slides",
          "docs"
        ],
        "future": "Add presenter runbook beside notes, criterion checkpoints, timestamps and consent-aware recording references."
      },
      "input": "a validated demo"
    },
    {
      "number": 5,
      "title": "Capture & analyze feedback",
      "owner": "SE + AE",
      "output": "a feedback analysis",
      "activities": [
        "Structures what was said: liked, concerns, missing features, objections; maps each to a requirement and to the success criteria (pass/fail/partial)."
      ],
      "sourceLine": 55,
      "editor": {
        "kind": "compare",
        "title": "Feedback-to-requirement cases",
        "instructions": "Match feedback to requirements and criteria, then document pass/fail/partial and the resulting action.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Feedback-to-requirement matrix",
      "fields": [
        {
          "label": "Feedback synthesis",
          "example": "Core workflow resonated; clarify ambiguous-reference handling.",
          "type": "textarea",
          "options": [],
          "help": "A structured summary of customer feedback and how it maps to requirements, success criteria and follow-up work."
        }
      ],
      "columns": [
        "Feedback",
        "Requirement",
        "Criterion",
        "Pass / fail / partial",
        "Action"
      ],
      "examples": [
        [
          "Human override needed",
          "REQ-01",
          "Exception control",
          "Pass",
          "Include in proposal"
        ],
        [
          "Ambiguous references",
          "REQ-02",
          "Accuracy",
          "Partial",
          "Extend sample cases"
        ]
      ],
      "action": "Publish feedback analysis",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The customer's response to the demonstration, including positive reactions, concerns, gaps or objections.",
        "A need the solution must address or a problem the customer has described, linked to its source and acceptance measure.",
        "The factor being evaluated, such as market size, fit or accessibility. Its score needs an explanation and a clear direction.",
        "Whether the observed result met the acceptance criterion fully, failed it or met only part of it. Record remaining defects or actions.",
        "The concrete action needed to resolve an issue or move work forward. Make it specific enough to assign and verify."
      ],
      "outputHelp": "The output from “Capture & analyze feedback”, prepared by SE + AE. It captures a feedback analysis. Match feedback to requirements and criteria, then document pass/fail/partial and the resulting action. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Feedback-to-requirement cases. Each record captures Feedback, Requirement, Criterion, Pass / fail / partial, Action. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S13-P05",
        "actions": [
          "Read the session notes against requirements and the test criteria, preserving original customer wording.",
          "Create one feedback row per concern, liked behavior, missing feature or objection and map it to a requirement ID.",
          "Assign pass/fail/partial only against actual evidence and define the next corrective action.",
          "Distinguish demo defect, requirement change and misunderstanding so they take different resolution paths."
        ],
        "completion": "Customer praise is not substituted for acceptance evidence; each blocking concern has a mapped owner/action.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 12,
            "step": 7,
            "title": "the solution design doc for Stage 13",
            "fields": [
              "Design summary",
              "Demo scope",
              "Risks & assumptions"
            ],
            "columns": [
              "Design artifact",
              "Decision",
              "Demo proof needed"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 13,
            "step": 1,
            "title": "a demo plan",
            "fields": [
              "Demo type",
              "Audience & before / after story",
              "Success criteria",
              "Safe environment"
            ],
            "columns": [
              "Audience",
              "Proof that matters",
              "Scenario"
            ],
            "purpose": "Reference the original Audience & proof runbook so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-3",
            "kind": "local",
            "stage": 13,
            "step": 3,
            "title": "a validated demo",
            "fields": [
              "Rehearsal notes",
              "Fallback plan"
            ],
            "columns": [
              "Criterion",
              "Expected",
              "Observed",
              "Pass / fail / partial",
              "Defect"
            ],
            "purpose": "Reference the original Demo rehearsal test runner so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-4",
            "kind": "local",
            "stage": 13,
            "step": 4,
            "title": "session notes (reactions + questions)",
            "fields": [
              "Audience reactions",
              "Questions & answers",
              "Promise boundaries"
            ],
            "columns": [
              "Attendee",
              "Reaction / question",
              "Proof shown",
              "Follow-up"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Safe synthetic or approved anonymized data; actual prototype/build environment; test criteria, customer availability and recording permission.",
        "tools": [
          "docs",
          "sheets",
          "crm"
        ],
        "future": "Add feedback-to-requirement/test links and correction workflow, retaining separate spoken feedback and technical result."
      },
      "input": "session notes (reactions + questions)"
    },
    {
      "number": 6,
      "title": "Judge real fit",
      "owner": "Reviewer + AE",
      "output": "a demo outcome + open objections",
      "activities": [
        "Scores the outcome and challenges whether the proof was real: \"Did we actually hit the success criteria, or did we hand-wave? Is that enthusiasm real? What objection still blocks us?\""
      ],
      "sourceLine": 59,
      "editor": {
        "kind": "review",
        "title": "Fit and proof challenge queue",
        "instructions": "Review evidence and remaining objections before asserting that the solution fits.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Proof & fit review",
      "fields": [
        {
          "label": "Proof quality verdict",
          "example": "Synthetic success is not proof of production accuracy; retain scope caveat.",
          "type": "textarea",
          "options": [],
          "help": "Whether the demonstration actually met the success criteria, with evidence and limitations. Positive reactions alone do not establish fit."
        },
        {
          "label": "Blocking objections",
          "example": "No blocker in the fictional scenario; real-data validation would be required.",
          "type": "textarea",
          "options": [],
          "help": "Unresolved customer concerns that prevent advancement. Identify what would resolve each concern."
        }
      ],
      "columns": [
        "Success criterion",
        "Evidence",
        "Proven?",
        "Remaining objection"
      ],
      "examples": [
        [
          "Human review",
          "Fictional demo observation",
          "Yes in simulation",
          "Production integration pending"
        ]
      ],
      "action": "Judge demonstrated fit",
      "choices": [
        "Advance",
        "Re-demo",
        "Redesign",
        "Hold",
        "Needs rework"
      ],
      "columnHelp": [
        "The observable condition that determines success or acceptance. State a measurable or testable result rather than general satisfaction.",
        "The information supporting the claim, including comparisons and limitations where relevant. Record traceable support rather than an unsupported assertion.",
        "Whether the criterion was actually demonstrated under the stated conditions. Keep simulation or sample-data limits explicit.",
        "An unresolved concern preventing confidence or advancement. State the concern and what would resolve it."
      ],
      "outputHelp": "The output from “Judge real fit”, prepared by Reviewer + AE. It captures a demo outcome + open objections. Review evidence and remaining objections before asserting that the solution fits. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Fit and proof challenge queue. Each record captures Success criterion, Evidence, Proven?, Remaining objection. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S13-P06",
        "actions": [
          "Review success criteria, test outputs and customer feedback together, not just the presentation notes.",
          "Identify where proof was simulated, incomplete or contradicted, and assess whether it matters to the proposed deal.",
          "List remaining blocking objections and decide Advance, Re-demo, Redesign or Hold.",
          "Document why the next action is justified and keep the original result history."
        ],
        "completion": "Only adequately proven fit advances; scope limitations follow into the proposal and unresolved blockers cannot be hidden by enthusiasm.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 12,
            "step": 7,
            "title": "the solution design doc for Stage 13",
            "fields": [
              "Design summary",
              "Demo scope",
              "Risks & assumptions"
            ],
            "columns": [
              "Design artifact",
              "Decision",
              "Demo proof needed"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 13,
            "step": 1,
            "title": "a demo plan",
            "fields": [
              "Demo type",
              "Audience & before / after story",
              "Success criteria",
              "Safe environment"
            ],
            "columns": [
              "Audience",
              "Proof that matters",
              "Scenario"
            ],
            "purpose": "Reference the original Audience & proof runbook so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-2",
            "kind": "local",
            "stage": 13,
            "step": 2,
            "title": "demo artifacts",
            "fields": [
              "Build scope",
              "Talk track"
            ],
            "columns": [
              "Artifact",
              "Owner",
              "Build state",
              "Safety check"
            ],
            "purpose": "Reference the original Click-through prototype builder so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-3",
            "kind": "local",
            "stage": 13,
            "step": 3,
            "title": "a validated demo",
            "fields": [
              "Rehearsal notes",
              "Fallback plan"
            ],
            "columns": [
              "Criterion",
              "Expected",
              "Observed",
              "Pass / fail / partial",
              "Defect"
            ],
            "purpose": "Reference the original Demo rehearsal test runner so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-4",
            "kind": "local",
            "stage": 13,
            "step": 4,
            "title": "session notes (reactions + questions)",
            "fields": [
              "Audience reactions",
              "Questions & answers",
              "Promise boundaries"
            ],
            "columns": [
              "Attendee",
              "Reaction / question",
              "Proof shown",
              "Follow-up"
            ],
            "purpose": "Reference the original Demo presentation notes so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-5",
            "kind": "local",
            "stage": 13,
            "step": 5,
            "title": "a feedback analysis",
            "fields": [
              "Feedback synthesis"
            ],
            "columns": [
              "Feedback",
              "Requirement",
              "Criterion",
              "Pass / fail / partial",
              "Action"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Safe synthetic or approved anonymized data; actual prototype/build environment; test criteria, customer availability and recording permission.",
        "tools": [
          "docs",
          "sheets",
          "crm",
          "meeting"
        ],
        "future": "Add criterion-level fit gates and explicit return paths to build or Stage 12, with reviewer evidence and version binding."
      },
      "input": "a feedback analysis"
    },
    {
      "number": 7,
      "title": "Report & hand off",
      "owner": "AE",
      "output": "the demo outcome for Stage 14",
      "activities": [
        "Writes the outcome report. If fit is proven, packages proven value + remaining objections for the next stage (Commercial Conversion). If not, iterates (rebuild/re-demo) or loops back to Solution Engineering."
      ],
      "sourceLine": 63,
      "editor": {
        "kind": "document",
        "title": "Demonstration outcome report",
        "instructions": "Record proven value, remaining caveats and the next commercial step.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Demo outcome handoff",
      "fields": [
        {
          "label": "Proven value summary",
          "example": "Demonstrated matching and human review on synthetic data.",
          "type": "textarea",
          "options": [],
          "help": "The benefits actually demonstrated within the agreed test conditions. Clearly distinguish them from future or assumed benefits."
        },
        {
          "label": "Commercial caveats",
          "example": "Production performance and security remain subject to agreed acceptance.",
          "type": "textarea",
          "options": [],
          "help": "Limitations and outstanding conditions that must be carried into the proposal, including production validation or security approval."
        },
        {
          "label": "Next step",
          "example": "Prepare bounded proposal with explicit acceptance criteria.",
          "type": "textarea",
          "options": [],
          "help": "The agreed action after the demo, such as proposal preparation, further proof or redesign. It is not an automatic commitment."
        }
      ],
      "columns": [
        "Proof",
        "Evidence reference",
        "Open objection",
        "Commercial implication"
      ],
      "examples": [
        [
          "Exception control",
          "Demo QA record",
          "None in simulation",
          "Include acceptance test"
        ]
      ],
      "action": "Publish demo outcome",
      "choices": [
        "Advance",
        "Re-demo",
        "Redesign",
        "Hold",
        "Needs rework"
      ],
      "columnHelp": [
        "The demonstrated result used to support the outcome report, with a reference to the test or session evidence.",
        "The traceable location of the evidence: a URL, document, transcript or identifiable record. A source reference alone does not make a claim verified.",
        "An unresolved concern preventing confidence or advancement. State the concern and what would resolve it.",
        "How the demo finding affects scope, acceptance, price or conditions in the proposal."
      ],
      "outputHelp": "The output from “Report & hand off”, prepared by AE. It captures the demo outcome for Stage 14. Record proven value, remaining caveats and the next commercial step. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Demonstration outcome report. Each record captures Proof, Evidence reference, Open objection, Commercial implication. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S13-P07",
        "actions": [
          "Write the proven-value summary using the tested conditions and customer feedback references.",
          "Package build/test versions, demonstrated capabilities, objections and agreed next actions.",
          "If not ready, route to rebuild/re-demo or engineering with the failing requirement and evidence.",
          "For advancing deals, deliver Stage 14 the exact scope/proof limitations that pricing and legal must respect."
        ],
        "completion": "No production guarantee is inferred from a synthetic demo; commercially important caveats are included in the handoff.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 12,
            "step": 7,
            "title": "the solution design doc for Stage 13",
            "fields": [
              "Design summary",
              "Demo scope",
              "Risks & assumptions"
            ],
            "columns": [
              "Design artifact",
              "Decision",
              "Demo proof needed"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 13,
            "step": 1,
            "title": "a demo plan",
            "fields": [
              "Demo type",
              "Audience & before / after story",
              "Success criteria",
              "Safe environment"
            ],
            "columns": [
              "Audience",
              "Proof that matters",
              "Scenario"
            ],
            "purpose": "Reference the original Audience & proof runbook so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-3",
            "kind": "local",
            "stage": 13,
            "step": 3,
            "title": "a validated demo",
            "fields": [
              "Rehearsal notes",
              "Fallback plan"
            ],
            "columns": [
              "Criterion",
              "Expected",
              "Observed",
              "Pass / fail / partial",
              "Defect"
            ],
            "purpose": "Reference the original Demo rehearsal test runner so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-4",
            "kind": "local",
            "stage": 13,
            "step": 4,
            "title": "session notes (reactions + questions)",
            "fields": [
              "Audience reactions",
              "Questions & answers",
              "Promise boundaries"
            ],
            "columns": [
              "Attendee",
              "Reaction / question",
              "Proof shown",
              "Follow-up"
            ],
            "purpose": "Reference the original Demo presentation notes so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-5",
            "kind": "local",
            "stage": 13,
            "step": 5,
            "title": "a feedback analysis",
            "fields": [
              "Feedback synthesis"
            ],
            "columns": [
              "Feedback",
              "Requirement",
              "Criterion",
              "Pass / fail / partial",
              "Action"
            ],
            "purpose": "Reference the original Feedback-to-requirement cases so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-6",
            "kind": "local",
            "stage": 13,
            "step": 6,
            "title": "a demo outcome + open objections",
            "fields": [
              "Proof quality verdict",
              "Blocking objections"
            ],
            "columns": [
              "Success criterion",
              "Evidence",
              "Proven?",
              "Remaining objection"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Safe synthetic or approved anonymized data; actual prototype/build environment; test criteria, customer availability and recording permission.",
        "tools": [
          "docs",
          "crm",
          "storage"
        ],
        "future": "Add a demo outcome bundle and a stop gate for unresolved mandatory proof, with attachments and stage-return ownership."
      },
      "input": "a demo outcome + open objections"
    }
  ],
  "sections": {
    "1": "| Role | Who they are | What they own |\n|------|--------------|---------------|\n| **Solutions engineer (SE)** | The builder/presenter | Builds and runs the demo/PoC |\n| **Account exec** | The storyteller | Frames value, handles the room |\n| **Delivery/dev** (optional) | Build help | Configures/integrates the prototype |\n| **Reviewer / SE lead** | The QA | Makes sure it actually works before the customer sees it |",
    "2": "**What starts the work:** the recommended solution + demo scope from Solution Engineering (Stage 12).\n\n**What humans gather first:**\n- What to prove and to whom (CFO cares about ROI, IT cares about security).\n- Demo type: click-through, proof-of-concept on real data, or a pilot.\n- Sample data/assets and a safe environment (no production PII).\n- Clear success criteria (\"processes 1,000 invoices at 95% accuracy\").",
    "4": "```\nSE+AE --(demo plan)--> SE+Dev --(demo artifacts)-->\nSE+Reviewer --(validated demo)--> AE+SE+Customer --(session notes)-->\nSE+AE --(feedback analysis)--> Reviewer+AE --(demo outcome + objections)-->\nAE --(outcome report)--> STAGE 14\n```\n\n- **Into this stage:** recommended solution + demo scope (from Solution Engineering).\n- **Out of this stage:** proven prototype + structured feedback + remaining objections, delivered to **Commercial Conversion**.",
    "5": "1. **Which one or two proofs will land** for this audience.\n2. **How much to build** - convincing but not a full product.\n3. **Is it solid enough to show live?**\n4. **Reading engagement** during the demo.\n5. **Real proof vs. hand-waving.**\n6. **Iterate vs. advance** after the demo.",
    "6": "| Tools | Artifacts produced |\n|-------|--------------------|\n| Demo scope, slide tools | Demo plan |\n| Build sandbox, data loaders, integrations | Demo artifacts |\n| Test environment, rehearsal | Validated demo |\n| Video/screen-share, recording | Session notes |\n| Feedback template | Feedback analysis |\n| Scorecard | Demo outcome + objections |\n| Outcome report | Outcome report |",
    "7": "**Dry run** - never demo untested; a broken demo kills trust.\n- **Safe-data rule** - no production PII in a demo environment.\n- **\"Did we really prove it?\"** - stops false confidence from a smoke-and-mirrors demo.\n- **Common failure modes:** demo-ware that doesn't really work, generic demo not tailored to the audience, over-promising, ignoring an unresolved objection.",
    "8": "| Human activity | Could become agent |\n|----------------|--------------------|\n| Planning the demo | Intake agent |\n| Building prototype/materials | Build agents |\n| Dry run & QA | QA agent |\n| Delivering (live) | Assistant agent (human still presents) |\n| Capturing feedback | Feedback agent |\n| Judging fit | Critic agent |\n| Reporting | Reporting agent |\n\n> Agents can build, QA, and analyze feedback; the live demo stays human-presented, with the agent assisting and capturing - proof must be real, not asserted."
  },
  "branches": [
    {
      "fromStep": 7,
      "to": "S2",
      "condition": "Re-demo: rebuild and repeat QA"
    },
    {
      "fromStep": 7,
      "to": "STAGE12",
      "condition": "Fit not proven: return to engineering"
    }
  ]
};
