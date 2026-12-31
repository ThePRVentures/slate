window.WORKFLOW = {
  "number": 9,
  "slug": "09-problem-discovery-human-flow",
  "title": "Problem Discovery",
  "goal": "Humans learn how the customer actually works - their real processes, challenges and requirements - straight from the customer, through conversations and documents.",
  "sourceFile": "09-problem-discovery-human-flow.md",
  "source": "# Problem Discovery - The Human Working Model\n\n> **Stage 9 of the Complete Customer Lifecycle**\n> **What it achieves:** Humans **learn how the customer actually works** - their real processes, challenges and requirements - straight from the customer, through conversations and documents.\n\nDescribed so each human role can later become an independent agent.\n\n---\n\n## 1. The humans involved (roles)\n\n| Role | Who they are | What they own |\n|------|--------------|---------------|\n| **Account exec / consultant** | The discoverer | Runs discovery, asks the questions |\n| **Solutions engineer / analyst** | Maps the detail | Reconstructs processes, captures requirements |\n| **Customer stakeholders** | The source of truth | Describe how things really work |\n| **Reviewer / manager** | Keeps it honest | Checks we heard what was actually said |\n\n---\n\n## 2. Trigger & inputs\n\n**What starts the work:** the relationship + initial pains from Customer Engagement (Stage 8).\n\n**What humans gather first:**\n- Transcripts/notes from prior calls, shared documents, screenshots.\n- A discovery approach (which processes to map, who to interview).\n- The hypotheses from earlier stages to test (quietly, not leadingly).\n\n---\n\n## 3. The human workflow, step by step\n\n### Step 1 - Plan discovery (AE + SE)\n- Decide which processes to map, who to interview, and the question guide; list documents to request.\n- **Judgment call:** how deep to go and what to prioritize.\n- **Produces:** a discovery plan. **Hands to:** the sessions.\n\n### Step 2 - Run sessions & collect inputs (AE + Customer)\n- Interviews stakeholders, runs workshops, collects documents and screenshots. Records (with consent) or takes careful notes.\n- Tags who said what and about which process.\n- **Judgment call:** asking open, non-leading questions; following interesting threads.\n- **Produces:** raw transcripts/notes/docs. **Hands to:** mapping.\n\n### Step 3 - Map the current state (SE / analyst)\n- Reconstructs how work actually flows today: steps, who does what, which systems, where the handoffs and delays are, the workarounds people use.\n- Cites the source (\"Anna said this in the 12 Mar call\").\n- **Produces:** a current-state process map. **Hands to:** requirement extraction.\n\n### Step 4 - Extract problems & requirements (SE)\n- Pulls out stated problems, explicit requirements (must-haves, nice-to-haves, constraints), goals, and success metrics.\n- **Crucially separates** what the customer actually said from what we're inferring.\n- **Produces:** a requirements + problem list. **Hands to:** gap analysis.\n\n### Step 5 - Analyze gaps & prioritize (AE + SE)\n- Compares current state to where they want to be; identifies the gaps. Scores problems by how much the customer cares, evidence, impact, clarity, and fit.\n- **Judgment call:** which problems are the customer's real priorities (not ours).\n- **Produces:** a prioritized problem list. **Hands to:** the reviewer.\n\n### Step 6 - Challenge our understanding (Reviewer)\n- Checks we didn't over-infer: \"Did they actually say that, or did you assume it? Who didn't we talk to? Which step is still fuzzy?\"\n- Lists open questions for the next session.\n- **Produces:** a validated understanding + open questions. **Hands to:** synthesis.\n\n### Step 7 - Synthesize & hand off (AE)\n- Writes up the current-state + requirements; maps the real problems against the earlier hypotheses. Confirms the picture with the customer where possible.\n- If gaps remain, loops back for another session; else packages for the next stage (Pain-Point Validation).\n- **Produces:** the discovery report for Stage 10.\n\n---\n\n## 4. Handoffs (who passes what to whom)\n\n```\nAE+SE --(discovery plan)--> AE+Customer --(transcripts/notes/docs)-->\nSE --(current-state map)--> SE --(requirements + problems)-->\nAE+SE --(prioritized problems)--> Reviewer --(validated understanding + open Qs)-->\nAE --(discovery report)--> STAGE 10\n```\n\n- **Into this stage:** relationship + initial pains (from Customer Engagement).\n- **Out of this stage:** documented current-state, requirements, and real customer problems mapped to hypotheses, delivered to **Pain-Point Validation**.\n\n---\n\n## 5. The judgment calls (the hard-to-automate core)\n\n1. **How deep to go** and what to prioritize.\n2. **Asking open, non-leading questions.**\n3. **What the customer actually said vs. our inference.**\n4. **The customer's real priorities** (not the ones we hoped for).\n5. **Which source wins** when accounts conflict.\n6. **When we know enough** vs. need another session.\n\n---\n\n## 6. Tools humans use & artifacts they produce\n\n| Tools | Artifacts produced |\n|-------|--------------------|\n| CRM, question guide | Discovery plan |\n| Video calls, transcription, doc sharing | Transcripts/notes/docs |\n| Diagramming / process-mapping tools | Current-state map |\n| Requirements doc template | Requirements + problem list |\n| Scoring spreadsheet | Prioritized problem list |\n| Discovery report | Discovery report |\n\n---\n\n## 7. How humans catch mistakes (quality checks / failure modes)\n\n- **\"Did they actually say that?\"** - the anti-inference check is the heart of this stage.\n- **Missing-stakeholder check** - you only heard one side.\n- **Customer confirmation** - read the current-state back to them.\n- **Common failure modes:** leading questions, hearing what we want, mapping from one person's view, confirming our hypotheses instead of testing them.\n\n---\n\n## 8. Agent-conversion map\n\n| Human activity | Could become agent |\n|----------------|--------------------|\n| Planning discovery | Intake agent |\n| Ingesting transcripts/docs | Ingestion agents |\n| Mapping current state | Process-mapping agent |\n| Extracting requirements | Requirements agent |\n| Gap analysis & scoring | Scoring agent |\n| Challenging understanding | Critic agent |\n| Synthesizing | Reporting agent |\n\n> The consultant's discipline of \"map it, quote the source, separate fact from inference\" is precisely what an agent needs to avoid making things up.\n\n",
  "steps": [
    {
      "number": 1,
      "title": "Plan discovery",
      "owner": "AE + SE",
      "output": "a discovery plan",
      "activities": [
        "Decide which processes to map, who to interview, and the question guide; list documents to request.",
        "Judgment call: how deep to go and what to prioritize."
      ],
      "sourceLine": 34,
      "editor": {
        "kind": "planner",
        "title": "Discovery interview plan",
        "instructions": "Choose stakeholders and session objectives; keep open questions and requested documents ready.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Discovery interview planner",
      "fields": [
        {
          "label": "Processes to map",
          "example": "Invoice receipt, matching, exception routing and approval.",
          "type": "textarea",
          "options": [],
          "help": "The customer workflows to investigate, with the most relevant boundaries and priorities for discovery."
        },
        {
          "label": "Open question guide",
          "example": "Show us what happens next. Where do you wait? What happens when matching fails?",
          "type": "textarea",
          "options": [],
          "help": "Non-leading questions for interviews or workshops. Encourage the customer to explain actual work rather than confirm a preferred solution."
        },
        {
          "label": "Documents requested",
          "example": "Anonymized process outline, volume report and system diagram.",
          "type": "textarea",
          "options": [],
          "help": "Documents, screenshots or data needed to understand the process. Specify appropriate anonymization and permission where relevant."
        }
      ],
      "columns": [
        "Stakeholder",
        "Process perspective",
        "Session objective"
      ],
      "examples": [
        [
          "Finance analyst",
          "Daily matching",
          "See actual work"
        ],
        [
          "IT lead",
          "System integration",
          "Confirm constraints"
        ]
      ],
      "action": "Publish discovery plan",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The individual involved in this record. Attach them to the correct account and avoid treating a fictional demo identity as a verified person.",
        "The part of the workflow this stakeholder can describe from direct experience.",
        "The information or understanding this interview or workshop should produce."
      ],
      "outputHelp": "The output from “Plan discovery”, prepared by AE + SE. It captures a discovery plan. Choose stakeholders and session objectives; keep open questions and requested documents ready. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Discovery interview plan. Each record captures Stakeholder, Process perspective, Session objective. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S09-P01",
        "actions": [
          "Review the engagement record and earlier hypotheses, keeping them as questions to test rather than a script to confirm.",
          "List processes and stakeholder perspectives to cover: frontline user, manager, technical owner and economic buyer as relevant.",
          "Create an open-question guide and request a minimal set of anonymized process documents/screenshots.",
          "Schedule sessions and assign a facilitator/note-taker; define what coverage is sufficient and where another session may be needed."
        ],
        "completion": "The plan covers more than one viewpoint and does not lead the customer toward the proposed product.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 8,
            "step": 7,
            "title": "the engagement record for Stage 9",
            "fields": [
              "Manager review",
              "Confirmed next action",
              "Next-action owner & date"
            ],
            "columns": [
              "Contact",
              "Relationship context",
              "Discovery focus"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "original-pains",
            "kind": "external",
            "stage": 4,
            "step": 7,
            "title": "the pain register for Stage 5",
            "fields": [
              "Register summary",
              "Validation questions"
            ],
            "columns": [
              "Pain ID",
              "Pain",
              "Evidence",
              "Estimated impact",
              "Confidence",
              "Status"
            ],
            "purpose": "Use the original Stage 4 hypotheses as questions to test against customer discovery evidence; preserve the original pain IDs."
          }
        ],
        "supplies": "Available customer stakeholders; permitted process documents/screenshots; recording/storage consent and access restrictions.",
        "tools": [
          "docs",
          "crm",
          "calendar"
        ],
        "future": "Add process/stakeholder coverage planning, document-request tracking and question guides linked to hypotheses."
      },
      "input": "What starts the work: the relationship + initial pains from Customer Engagement (Stage 8).\n\nWhat humans gather first:\n- Transcripts/notes from prior calls, shared documents, screenshots.\n- A discovery approach (which processes to map, who to interview).\n- The hypotheses from earlier stages to test (quietly, not leadingly)."
    },
    {
      "number": 2,
      "title": "Run sessions & collect inputs",
      "owner": "AE + Customer",
      "output": "raw transcripts/notes/docs",
      "activities": [
        "Interviews stakeholders, runs workshops, collects documents and screenshots. Records (with consent) or takes careful notes.",
        "Tags who said what and about which process.",
        "Judgment call: asking open, non-leading questions; following interesting threads."
      ],
      "sourceLine": 39,
      "editor": {
        "kind": "notebook",
        "title": "Discovery session notepad",
        "instructions": "Capture notes with speaker, quote, process and session references. Do not mix observations with your inference.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Customer evidence notebook",
      "fields": [
        {
          "label": "Recording permission",
          "example": "Notes only",
          "type": "select",
          "options": [
            "Notes only",
            "Explicit consent recorded"
          ],
          "help": "Whether the session is notes-only or explicit permission to record has been obtained and recorded. This app never records a call or obtains consent itself."
        },
        {
          "label": "Session notes",
          "example": "Three analysts spend around half their week matching invoice exceptions.",
          "type": "textarea",
          "options": [],
          "help": "What was actually discussed or observed in the session. Attribute statements to speakers and separate them from your interpretation."
        },
        {
          "label": "Source handling",
          "example": "Fictional transcript; no actual customer data.",
          "type": "textarea",
          "options": [],
          "help": "How transcripts, notes and documents are labeled, stored and referenced, including consent and sensitive-data restrictions."
        }
      ],
      "columns": [
        "Speaker",
        "Quote / observation",
        "Process",
        "Session reference"
      ],
      "examples": [
        [
          "Morgan Vale",
          "Three people spend half their week on this",
          "Invoice matching",
          "Demo workshop 2027-01-12"
        ]
      ],
      "action": "Capture discovery evidence",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "Who made the quoted statement or observation. Attribution helps assess whether they have direct knowledge of the process.",
        "The customer's exact words or a directly observed event supporting the case, attributed to its source.",
        "The customer workflow this evidence belongs to, such as invoice matching or approval.",
        "The meeting, transcript location or dated notes where this evidence was captured, so it can be checked later."
      ],
      "outputHelp": "The output from “Run sessions & collect inputs”, prepared by AE + Customer. It captures raw transcripts/notes/docs. Capture notes with speaker, quote, process and session references. Do not mix observations with your inference. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Discovery session notepad. Each record captures Speaker, Quote / observation, Process, Session reference. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S09-P02",
        "actions": [
          "Run interviews or workshops with the planned stakeholders, asking them to describe a real recent example.",
          "Obtain required recording/document permissions or take notes-only. Store shared material only in the approved account workspace.",
          "Tag each quote/observation with speaker, role, time/session reference and process; note when another stakeholder disagrees.",
          "Request only the minimum data needed; redact sensitive identifiers before moving content into less restricted tools.",
          "Save raw evidence separately from the analyst’s synthesis so later reviewers can trace it."
        ],
        "completion": "Quotes are attributable and documents have provenance/access controls; recordings are not made or retained without the required permission.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 8,
            "step": 7,
            "title": "the engagement record for Stage 9",
            "fields": [
              "Manager review",
              "Confirmed next action",
              "Next-action owner & date"
            ],
            "columns": [
              "Contact",
              "Relationship context",
              "Discovery focus"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 9,
            "step": 1,
            "title": "a discovery plan",
            "fields": [
              "Processes to map",
              "Open question guide",
              "Documents requested"
            ],
            "columns": [
              "Stakeholder",
              "Process perspective",
              "Session objective"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          },
          {
            "id": "original-pains",
            "kind": "external",
            "stage": 4,
            "step": 7,
            "title": "the pain register for Stage 5",
            "fields": [
              "Register summary",
              "Validation questions"
            ],
            "columns": [
              "Pain ID",
              "Pain",
              "Evidence",
              "Estimated impact",
              "Confidence",
              "Status"
            ],
            "purpose": "Use the original Stage 4 hypotheses as questions to test against customer discovery evidence; preserve the original pain IDs."
          }
        ],
        "supplies": "Available customer stakeholders; permitted process documents/screenshots; recording/storage consent and access restrictions.",
        "tools": [
          "meeting",
          "docs",
          "storage"
        ],
        "future": "Add consent-aware upload/storage, transcript indexing, speaker/time anchors and source access permissions. Keep raw originals immutable."
      },
      "input": "a discovery plan"
    },
    {
      "number": 3,
      "title": "Map the current state",
      "owner": "SE / analyst",
      "output": "a current-state process map",
      "activities": [
        "Reconstructs how work actually flows today: steps, who does what, which systems, where the handoffs and delays are, the workarounds people use.",
        "Cites the source (\"Anna said this in the 12 Mar call\")."
      ],
      "sourceLine": 45,
      "editor": {
        "kind": "canvas",
        "title": "Current-state process designer",
        "instructions": "Create and connect process activities; label handoffs and delays. The record ledger captures owner, system and source.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Current-state process mapper",
      "fields": [
        {
          "label": "Process boundaries",
          "example": "From invoice arrival to approved payment.",
          "type": "textarea",
          "options": [],
          "help": "The start, end and included activities of the current-state process map. Clarify what is intentionally outside the map."
        },
        {
          "label": "Workarounds & delays",
          "example": "Email escalations and spreadsheet exception queues.",
          "type": "textarea",
          "options": [],
          "help": "Manual fixes, waiting periods and handoff problems in the current workflow, attributed to an observation or customer statement."
        }
      ],
      "columns": [
        "Order",
        "Activity",
        "Owner",
        "System",
        "Handoff / delay",
        "Source"
      ],
      "examples": [
        [
          "1",
          "Receive invoice",
          "Finance",
          "Shared inbox",
          "Daily batch",
          "Demo workshop"
        ],
        [
          "2",
          "Match shipment",
          "Analyst",
          "Spreadsheet + ERP",
          "Exceptions wait 2 days",
          "Demo workshop"
        ],
        [
          "3",
          "Approve payment",
          "Finance lead",
          "ERP",
          "Manual sign-off",
          "Demo workshop"
        ]
      ],
      "action": "Publish current-state map",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The recorded sequence of the current-state process activities. It does not by itself create canvas connections.",
        "A concrete action performed in the current workflow, described as something a person or system does.",
        "The person or role accountable for the action, risk or deliverable. Name responsibility clearly enough for a handoff.",
        "The tool or application used for the activity, including manual tools such as spreadsheets or email.",
        "What passes to the next person or system and where waiting occurs. Capture delay duration and its source when known.",
        "The traceable location of the evidence: a URL, document, transcript or identifiable record. A source reference alone does not make a claim verified."
      ],
      "outputHelp": "The output from “Map the current state”, prepared by SE / analyst. It captures a current-state process map. Create and connect process activities; label handoffs and delays. The record ledger captures owner, system and source. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Current-state process designer. Each record captures Order, Activity, Owner, System, Handoff / delay, Source. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S09-P03",
        "actions": [
          "Identify the start/end of the process, then create swimlanes for people/teams and systems.",
          "Add activities in actual order with inputs, outputs and handoffs; draw decision branches and exception paths explicitly.",
          "Mark delays, queues and workarounds with units/durations where known and attach evidence references to each node.",
          "Walk through a concrete example with the customer, correct the map and save both editable diagram and review export."
        ],
        "completion": "The map describes current practice, not the desired automation design. Every important activity/branch is sourced or marked uncertain.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 8,
            "step": 7,
            "title": "the engagement record for Stage 9",
            "fields": [
              "Manager review",
              "Confirmed next action",
              "Next-action owner & date"
            ],
            "columns": [
              "Contact",
              "Relationship context",
              "Discovery focus"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 9,
            "step": 1,
            "title": "a discovery plan",
            "fields": [
              "Processes to map",
              "Open question guide",
              "Documents requested"
            ],
            "columns": [
              "Stakeholder",
              "Process perspective",
              "Session objective"
            ],
            "purpose": "Reference the original Discovery interview plan so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-2",
            "kind": "local",
            "stage": 9,
            "step": 2,
            "title": "raw transcripts/notes/docs",
            "fields": [
              "Recording permission",
              "Session notes",
              "Source handling"
            ],
            "columns": [
              "Speaker",
              "Quote / observation",
              "Process",
              "Session reference"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          },
          {
            "id": "original-pains",
            "kind": "external",
            "stage": 4,
            "step": 7,
            "title": "the pain register for Stage 5",
            "fields": [
              "Register summary",
              "Validation questions"
            ],
            "columns": [
              "Pain ID",
              "Pain",
              "Evidence",
              "Estimated impact",
              "Confidence",
              "Status"
            ],
            "purpose": "Use the original Stage 4 hypotheses as questions to test against customer discovery evidence; preserve the original pain IDs."
          }
        ],
        "supplies": "Available customer stakeholders; permitted process documents/screenshots; recording/storage consent and access restrictions.",
        "tools": [
          "draw",
          "board",
          "docs"
        ],
        "future": "Extend the existing canvas with swimlanes, node source references, branch semantics and customer-confirmed versions; accept draw.io exports as linked attachments."
      },
      "input": "raw transcripts/notes/docs"
    },
    {
      "number": 4,
      "title": "Extract problems & requirements",
      "owner": "SE",
      "output": "a requirements + problem list",
      "activities": [
        "Pulls out stated problems, explicit requirements (must-haves, nice-to-haves, constraints), goals, and success metrics.",
        "Crucially separates what the customer actually said from what we're inferring."
      ],
      "sourceLine": 50,
      "editor": {
        "kind": "board",
        "title": "Requirements classification board",
        "instructions": "Sort requirement cards into must-have, nice-to-have or constraint and retain customer wording and source.",
        "groupColumn": 2,
        "lanes": [
          "Must",
          "Nice",
          "Constraint"
        ],
        "merge": false
      },
      "workspace": "Requirements extraction desk",
      "fields": [
        {
          "label": "Customer-stated goals",
          "example": "Reduce manual effort without losing exception control.",
          "type": "textarea",
          "options": [],
          "help": "Outcomes the customer explicitly said they want. Keep these distinct from your inferred goals or product preferences."
        },
        {
          "label": "Inference boundary",
          "example": "Automation suitability is our inference, not their explicit requirement.",
          "type": "textarea",
          "options": [],
          "help": "How to distinguish direct customer statements from the team's assumptions or interpretations in the requirements and process description."
        }
      ],
      "columns": [
        "ID",
        "Requirement / problem",
        "Must / nice / constraint",
        "Customer said / inference",
        "Source",
        "Success measure"
      ],
      "examples": [
        [
          "REQ-01",
          "Human review for exceptions",
          "Must",
          "Customer said",
          "Demo workshop",
          "All low-confidence matches reviewed"
        ],
        [
          "REQ-02",
          "Reduce matching effort",
          "Must",
          "Customer said",
          "Demo workshop",
          "At least 50% time reduction"
        ]
      ],
      "action": "Publish requirements & problems",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "A stable reference used to link this item to sources, decisions and downstream artifacts. Keep it consistent when the wording changes.",
        "A need the solution must address or a problem the customer has described, linked to its source and acceptance measure.",
        "Whether the requirement is mandatory, a preference or a boundary that the solution must respect.",
        "Whether this is a direct, supported statement or the team's interpretation or assumption. Preserve that distinction for downstream decisions.",
        "The traceable location of the evidence: a URL, document, transcript or identifiable record. A source reference alone does not make a claim verified.",
        "The observable condition that determines success or acceptance. State a measurable or testable result rather than general satisfaction."
      ],
      "outputHelp": "The output from “Extract problems & requirements”, prepared by SE. It captures a requirements + problem list. Sort requirement cards into must-have, nice-to-have or constraint and retain customer wording and source. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Requirements classification board. Each record captures ID, Requirement / problem, Must / nice / constraint, Customer said / inference, Source, Success measure. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S09-P04",
        "actions": [
          "Read the process map and original quotes; extract one problem or requirement per row with a stable requirement ID.",
          "Classify Must, Nice or Constraint and separate Customer said from Inference.",
          "Add the process node, evidence reference and proposed observable success measure for each requirement.",
          "Ask the customer to clarify ambiguous wording rather than translating it directly into your preferred feature."
        ],
        "completion": "Must-haves are actually customer requirements; each item can be traced to a source or clearly marked inference.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 8,
            "step": 7,
            "title": "the engagement record for Stage 9",
            "fields": [
              "Manager review",
              "Confirmed next action",
              "Next-action owner & date"
            ],
            "columns": [
              "Contact",
              "Relationship context",
              "Discovery focus"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 9,
            "step": 1,
            "title": "a discovery plan",
            "fields": [
              "Processes to map",
              "Open question guide",
              "Documents requested"
            ],
            "columns": [
              "Stakeholder",
              "Process perspective",
              "Session objective"
            ],
            "purpose": "Reference the original Discovery interview plan so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-2",
            "kind": "local",
            "stage": 9,
            "step": 2,
            "title": "raw transcripts/notes/docs",
            "fields": [
              "Recording permission",
              "Session notes",
              "Source handling"
            ],
            "columns": [
              "Speaker",
              "Quote / observation",
              "Process",
              "Session reference"
            ],
            "purpose": "Reference the original Discovery session notepad so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-3",
            "kind": "local",
            "stage": 9,
            "step": 3,
            "title": "a current-state process map",
            "fields": [
              "Process boundaries",
              "Workarounds & delays"
            ],
            "columns": [
              "Order",
              "Activity",
              "Owner",
              "System",
              "Handoff / delay",
              "Source"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          },
          {
            "id": "original-pains",
            "kind": "external",
            "stage": 4,
            "step": 7,
            "title": "the pain register for Stage 5",
            "fields": [
              "Register summary",
              "Validation questions"
            ],
            "columns": [
              "Pain ID",
              "Pain",
              "Evidence",
              "Estimated impact",
              "Confidence",
              "Status"
            ],
            "purpose": "Use the original Stage 4 hypotheses as questions to test against customer discovery evidence; preserve the original pain IDs."
          }
        ],
        "supplies": "Available customer stakeholders; permitted process documents/screenshots; recording/storage consent and access restrictions.",
        "tools": [
          "docs",
          "sheets",
          "board"
        ],
        "future": "Add requirement IDs, process/evidence links, validation status and testable acceptance criteria to the board."
      },
      "input": "a current-state process map"
    },
    {
      "number": 5,
      "title": "Analyze gaps & prioritize",
      "owner": "AE + SE",
      "output": "a prioritized problem list",
      "activities": [
        "Compares current state to where they want to be; identifies the gaps. Scores problems by how much the customer cares, evidence, impact, clarity, and fit.",
        "Judgment call: which problems are the customer's real priorities (not ours)."
      ],
      "sourceLine": 55,
      "editor": {
        "kind": "scorecard",
        "title": "Current-to-desired gap matrix",
        "instructions": "Compare the present state to the desired state, then score customer priority, evidence and fit.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Customer gap prioritization",
      "fields": [
        {
          "label": "Current vs. desired state",
          "example": "Manual exception backlog today; timely review with fewer repetitive matches desired.",
          "type": "textarea",
          "options": [],
          "help": "A comparison of how the work happens now and how the customer wants it to work, identifying the gaps between them."
        },
        {
          "label": "Customer priority rationale",
          "example": "Finance owner prioritizes staff capacity over new analytics.",
          "type": "textarea",
          "options": [],
          "help": "Why a problem matters to the customer relative to other problems, based on their evidence and stated priorities rather than your sales preference."
        }
      ],
      "columns": [
        "Problem",
        "Current state",
        "Desired state",
        "Customer priority / 5",
        "Evidence / 5",
        "Fit / 5"
      ],
      "examples": [
        [
          "Manual matching",
          "60 hours/week estimated",
          "30 hours/week or less",
          "5",
          "4",
          "5"
        ]
      ],
      "action": "Rank customer problems",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The specific customer difficulty being assessed. Describe the workflow and impact rather than naming a product feature.",
        "How the process works now, including relevant baseline behavior or performance.",
        "How the customer wants the process to work after improvement, including the intended outcome.",
        "A 1–5 assessment of how much this problem matters to the customer, using their priorities rather than your preferred solution.",
        "A 1–5 rating of the strength of support or confirmation. Higher requires clearer, more direct evidence, not stronger sales preference.",
        "A 1–5 rating of how well the item meets the relevant offering, solution or non-functional needs. Higher is better; justify the rating."
      ],
      "outputHelp": "The output from “Analyze gaps & prioritize”, prepared by AE + SE. It captures a prioritized problem list. Compare the present state to the desired state, then score customer priority, evidence and fit. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Current-to-desired gap matrix. Each record captures Problem, Current state, Desired state, Customer priority / 5, Evidence / 5, Fit / 5. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S09-P05",
        "actions": [
          "Place the current and desired states side by side for each problem using the customer’s measures.",
          "Estimate the size of the gap and score customer priority, evidence, impact, clarity and solution fit.",
          "Resolve conflicting priorities by asking whose outcome and authority matter, rather than averaging incompatible views blindly.",
          "Publish the ranked problem list with rationale and leave uncertain gaps flagged."
        ],
        "completion": "The priorities belong to the customer, not the sales team. Unclear baseline/target pairs are held for clarification.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 8,
            "step": 7,
            "title": "the engagement record for Stage 9",
            "fields": [
              "Manager review",
              "Confirmed next action",
              "Next-action owner & date"
            ],
            "columns": [
              "Contact",
              "Relationship context",
              "Discovery focus"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-2",
            "kind": "local",
            "stage": 9,
            "step": 2,
            "title": "raw transcripts/notes/docs",
            "fields": [
              "Recording permission",
              "Session notes",
              "Source handling"
            ],
            "columns": [
              "Speaker",
              "Quote / observation",
              "Process",
              "Session reference"
            ],
            "purpose": "Reference the original Discovery session notepad so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-3",
            "kind": "local",
            "stage": 9,
            "step": 3,
            "title": "a current-state process map",
            "fields": [
              "Process boundaries",
              "Workarounds & delays"
            ],
            "columns": [
              "Order",
              "Activity",
              "Owner",
              "System",
              "Handoff / delay",
              "Source"
            ],
            "purpose": "Reference the original Current-state process designer so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-4",
            "kind": "local",
            "stage": 9,
            "step": 4,
            "title": "a requirements + problem list",
            "fields": [
              "Customer-stated goals",
              "Inference boundary"
            ],
            "columns": [
              "ID",
              "Requirement / problem",
              "Must / nice / constraint",
              "Customer said / inference",
              "Source",
              "Success measure"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          },
          {
            "id": "original-pains",
            "kind": "external",
            "stage": 4,
            "step": 7,
            "title": "the pain register for Stage 5",
            "fields": [
              "Register summary",
              "Validation questions"
            ],
            "columns": [
              "Pain ID",
              "Pain",
              "Evidence",
              "Estimated impact",
              "Confidence",
              "Status"
            ],
            "purpose": "Use the original Stage 4 hypotheses as questions to test against customer discovery evidence; preserve the original pain IDs."
          }
        ],
        "supplies": "Available customer stakeholders; permitted process documents/screenshots; recording/storage consent and access restrictions.",
        "tools": [
          "sheets",
          "crm"
        ],
        "future": "Add customer-priority attribution and missing clarity/impact dimensions, with linked baseline/target units and source references."
      },
      "input": "a requirements + problem list"
    },
    {
      "number": 6,
      "title": "Challenge our understanding",
      "owner": "Reviewer",
      "output": "a validated understanding + open questions",
      "activities": [
        "Checks we didn't over-infer: \"Did they actually say that, or did you assume it? Who didn't we talk to? Which step is still fuzzy?\"",
        "Lists open questions for the next session."
      ],
      "sourceLine": 60,
      "editor": {
        "kind": "review",
        "title": "Understanding review queue",
        "instructions": "Challenge unsupported assumptions, missing stakeholder views and incomplete closure plans.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Understanding challenge board",
      "fields": [
        {
          "label": "Reviewer challenge",
          "example": "Have we heard the analyst and IT perspectives, not just the manager?",
          "type": "textarea",
          "options": [],
          "help": "The skeptical questions raised against the team's conclusions. Identify optimistic assumptions, weak sources or overlooked alternatives."
        },
        {
          "label": "Open questions",
          "example": "Validate transaction counts and exception complexity with analysts.",
          "type": "textarea",
          "options": [],
          "help": "Unresolved questions that prevent a complete understanding. Record what is missing and what should be clarified in another session."
        }
      ],
      "columns": [
        "Claim",
        "Quoted source",
        "Inference risk",
        "Missing stakeholder",
        "Closure plan"
      ],
      "examples": [
        [
          "60 hours/week",
          "Morgan demo quote",
          "Unmeasured estimate",
          "Finance analyst",
          "Review time sample"
        ]
      ],
      "action": "Validate understanding",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "A specific assertion or observation being recorded. Make it narrow enough to support or challenge with evidence.",
        "The traceable location of the evidence: a URL, document, transcript or identifiable record. A source reference alone does not make a claim verified.",
        "How likely the conclusion is to come from unsupported inference or wishful thinking rather than evidence.",
        "A person or role whose perspective has not yet been heard and could change the team's understanding.",
        "The concrete action needed to resolve an issue or move work forward. Make it specific enough to assign and verify."
      ],
      "outputHelp": "The output from “Challenge our understanding”, prepared by Reviewer. It captures a validated understanding + open questions. Challenge unsupported assumptions, missing stakeholder views and incomplete closure plans. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Understanding review queue. Each record captures Claim, Quoted source, Inference risk, Missing stakeholder, Closure plan. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S09-P06",
        "actions": [
          "Trace the strongest conclusions back to actual quotes and the current-state map.",
          "Check which people or process variants were not covered; identify inferences presented too confidently.",
          "Create open questions with stakeholder, requested evidence and owner for the next session.",
          "Approve only the supported understanding; route gaps to further interviews and keep existing evidence intact."
        ],
        "completion": "The reviewer can distinguish quoted fact from interpretation and identify the remaining discovery scope.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 8,
            "step": 7,
            "title": "the engagement record for Stage 9",
            "fields": [
              "Manager review",
              "Confirmed next action",
              "Next-action owner & date"
            ],
            "columns": [
              "Contact",
              "Relationship context",
              "Discovery focus"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 9,
            "step": 1,
            "title": "a discovery plan",
            "fields": [
              "Processes to map",
              "Open question guide",
              "Documents requested"
            ],
            "columns": [
              "Stakeholder",
              "Process perspective",
              "Session objective"
            ],
            "purpose": "Reference the original Discovery interview plan so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-2",
            "kind": "local",
            "stage": 9,
            "step": 2,
            "title": "raw transcripts/notes/docs",
            "fields": [
              "Recording permission",
              "Session notes",
              "Source handling"
            ],
            "columns": [
              "Speaker",
              "Quote / observation",
              "Process",
              "Session reference"
            ],
            "purpose": "Reference the original Discovery session notepad so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-3",
            "kind": "local",
            "stage": 9,
            "step": 3,
            "title": "a current-state process map",
            "fields": [
              "Process boundaries",
              "Workarounds & delays"
            ],
            "columns": [
              "Order",
              "Activity",
              "Owner",
              "System",
              "Handoff / delay",
              "Source"
            ],
            "purpose": "Reference the original Current-state process designer so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-4",
            "kind": "local",
            "stage": 9,
            "step": 4,
            "title": "a requirements + problem list",
            "fields": [
              "Customer-stated goals",
              "Inference boundary"
            ],
            "columns": [
              "ID",
              "Requirement / problem",
              "Must / nice / constraint",
              "Customer said / inference",
              "Source",
              "Success measure"
            ],
            "purpose": "Reference the original Requirements classification board so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-5",
            "kind": "local",
            "stage": 9,
            "step": 5,
            "title": "a prioritized problem list",
            "fields": [
              "Current vs. desired state",
              "Customer priority rationale"
            ],
            "columns": [
              "Problem",
              "Current state",
              "Desired state",
              "Customer priority / 5",
              "Evidence / 5",
              "Fit / 5"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          },
          {
            "id": "original-pains",
            "kind": "external",
            "stage": 4,
            "step": 7,
            "title": "the pain register for Stage 5",
            "fields": [
              "Register summary",
              "Validation questions"
            ],
            "columns": [
              "Pain ID",
              "Pain",
              "Evidence",
              "Estimated impact",
              "Confidence",
              "Status"
            ],
            "purpose": "Use the original Stage 4 hypotheses as questions to test against customer discovery evidence; preserve the original pain IDs."
          }
        ],
        "supplies": "Available customer stakeholders; permitted process documents/screenshots; recording/storage consent and access restrictions.",
        "tools": [
          "docs",
          "meeting",
          "sheets"
        ],
        "future": "Add open-question queues linked to stakeholders and claims, with explicit discovery-loop assignments and resolution evidence."
      },
      "input": "a prioritized problem list"
    },
    {
      "number": 7,
      "title": "Synthesize & hand off",
      "owner": "AE",
      "output": "the discovery report for Stage 10",
      "activities": [
        "Writes up the current-state + requirements; maps the real problems against the earlier hypotheses. Confirms the picture with the customer where possible.",
        "If gaps remain, loops back for another session; else packages for the next stage (Pain-Point Validation)."
      ],
      "sourceLine": 65,
      "editor": {
        "kind": "document",
        "title": "Discovery report editor",
        "instructions": "Synthesize current state, requirements and hypothesis reconciliation, carrying open gaps forward.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Discovery synthesis report",
      "fields": [
        {
          "label": "Current-state summary",
          "example": "Finance receives, matches and escalates invoice exceptions manually.",
          "type": "textarea",
          "options": [],
          "help": "A concise account of the customer's existing workflow, including who does what, in which system and where delays occur."
        },
        {
          "label": "Requirements summary",
          "example": "Human exception control; reduced repetitive matching; safe integration.",
          "type": "textarea",
          "options": [],
          "help": "A consolidated statement of must-haves, preferences, constraints and success measures, linked to the discovery evidence."
        },
        {
          "label": "Hypothesis reconciliation",
          "example": "PAIN-01 supported by customer statement; measurement still needed.",
          "type": "textarea",
          "options": [],
          "help": "How actual customer evidence confirms, changes or rejects the earlier pain hypotheses. Preserve the link back to the original ideas."
        }
      ],
      "columns": [
        "Original hypothesis",
        "Customer evidence",
        "Remaining gap"
      ],
      "examples": [
        [
          "PAIN-01 manual matching",
          "Demo workshop quote",
          "Measured time baseline"
        ]
      ],
      "action": "Publish discovery report",
      "choices": [
        "Advance",
        "More discovery",
        "Hold",
        "Needs rework"
      ],
      "columnHelp": [
        "A testable guess about a customer problem. It remains a hypothesis until customer evidence confirms or refines it.",
        "Statements, observations or documents obtained during discovery that support or contradict the hypothesis.",
        "An unresolved weakness or missing fact. State precisely what prevents confidence or advancement."
      ],
      "outputHelp": "The output from “Synthesize & hand off”, prepared by AE. It captures the discovery report for Stage 10. Synthesize current state, requirements and hypothesis reconciliation, carrying open gaps forward. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Discovery report editor. Each record captures Original hypothesis, Customer evidence, Remaining gap. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S09-P07",
        "actions": [
          "Compile the corrected current-state map, requirement register, prioritized problems and supporting evidence manifest.",
          "Map each earlier pain hypothesis to the actual discovery evidence, including contradiction or lack of support.",
          "Share a concise read-back with the customer when appropriate and retain their corrections or lack of confirmation explicitly.",
          "If material gaps remain, arrange another session; otherwise freeze the Stage 10 handoff while preserving original Stage 4 hypothesis IDs."
        ],
        "completion": "The report retains both source evidence and original hypotheses. Customer silence is not confirmation of the report.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 8,
            "step": 7,
            "title": "the engagement record for Stage 9",
            "fields": [
              "Manager review",
              "Confirmed next action",
              "Next-action owner & date"
            ],
            "columns": [
              "Contact",
              "Relationship context",
              "Discovery focus"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-2",
            "kind": "local",
            "stage": 9,
            "step": 2,
            "title": "raw transcripts/notes/docs",
            "fields": [
              "Recording permission",
              "Session notes",
              "Source handling"
            ],
            "columns": [
              "Speaker",
              "Quote / observation",
              "Process",
              "Session reference"
            ],
            "purpose": "Reference the original Discovery session notepad so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-3",
            "kind": "local",
            "stage": 9,
            "step": 3,
            "title": "a current-state process map",
            "fields": [
              "Process boundaries",
              "Workarounds & delays"
            ],
            "columns": [
              "Order",
              "Activity",
              "Owner",
              "System",
              "Handoff / delay",
              "Source"
            ],
            "purpose": "Reference the original Current-state process designer so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-4",
            "kind": "local",
            "stage": 9,
            "step": 4,
            "title": "a requirements + problem list",
            "fields": [
              "Customer-stated goals",
              "Inference boundary"
            ],
            "columns": [
              "ID",
              "Requirement / problem",
              "Must / nice / constraint",
              "Customer said / inference",
              "Source",
              "Success measure"
            ],
            "purpose": "Reference the original Requirements classification board so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-5",
            "kind": "local",
            "stage": 9,
            "step": 5,
            "title": "a prioritized problem list",
            "fields": [
              "Current vs. desired state",
              "Customer priority rationale"
            ],
            "columns": [
              "Problem",
              "Current state",
              "Desired state",
              "Customer priority / 5",
              "Evidence / 5",
              "Fit / 5"
            ],
            "purpose": "Reference the original Current-to-desired gap matrix so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-6",
            "kind": "local",
            "stage": 9,
            "step": 6,
            "title": "a validated understanding + open questions",
            "fields": [
              "Reviewer challenge",
              "Open questions"
            ],
            "columns": [
              "Claim",
              "Quoted source",
              "Inference risk",
              "Missing stakeholder",
              "Closure plan"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          },
          {
            "id": "original-pains",
            "kind": "external",
            "stage": 4,
            "step": 7,
            "title": "the pain register for Stage 5",
            "fields": [
              "Register summary",
              "Validation questions"
            ],
            "columns": [
              "Pain ID",
              "Pain",
              "Evidence",
              "Estimated impact",
              "Confidence",
              "Status"
            ],
            "purpose": "Use the original Stage 4 hypotheses as questions to test against customer discovery evidence; preserve the original pain IDs."
          }
        ],
        "supplies": "Available customer stakeholders; permitted process documents/screenshots; recording/storage consent and access restrictions.",
        "tools": [
          "docs",
          "draw",
          "crm",
          "storage",
          "mail"
        ],
        "future": "Add a versioned discovery bundle and customer read-back record, plus cross-stage references that preserve hypothesis identity."
      },
      "input": "a validated understanding + open questions"
    }
  ],
  "sections": {
    "1": "| Role | Who they are | What they own |\n|------|--------------|---------------|\n| **Account exec / consultant** | The discoverer | Runs discovery, asks the questions |\n| **Solutions engineer / analyst** | Maps the detail | Reconstructs processes, captures requirements |\n| **Customer stakeholders** | The source of truth | Describe how things really work |\n| **Reviewer / manager** | Keeps it honest | Checks we heard what was actually said |",
    "2": "**What starts the work:** the relationship + initial pains from Customer Engagement (Stage 8).\n\n**What humans gather first:**\n- Transcripts/notes from prior calls, shared documents, screenshots.\n- A discovery approach (which processes to map, who to interview).\n- The hypotheses from earlier stages to test (quietly, not leadingly).",
    "4": "```\nAE+SE --(discovery plan)--> AE+Customer --(transcripts/notes/docs)-->\nSE --(current-state map)--> SE --(requirements + problems)-->\nAE+SE --(prioritized problems)--> Reviewer --(validated understanding + open Qs)-->\nAE --(discovery report)--> STAGE 10\n```\n\n- **Into this stage:** relationship + initial pains (from Customer Engagement).\n- **Out of this stage:** documented current-state, requirements, and real customer problems mapped to hypotheses, delivered to **Pain-Point Validation**.",
    "5": "1. **How deep to go** and what to prioritize.\n2. **Asking open, non-leading questions.**\n3. **What the customer actually said vs. our inference.**\n4. **The customer's real priorities** (not the ones we hoped for).\n5. **Which source wins** when accounts conflict.\n6. **When we know enough** vs. need another session.",
    "6": "| Tools | Artifacts produced |\n|-------|--------------------|\n| CRM, question guide | Discovery plan |\n| Video calls, transcription, doc sharing | Transcripts/notes/docs |\n| Diagramming / process-mapping tools | Current-state map |\n| Requirements doc template | Requirements + problem list |\n| Scoring spreadsheet | Prioritized problem list |\n| Discovery report | Discovery report |",
    "7": "**\"Did they actually say that?\"** - the anti-inference check is the heart of this stage.\n- **Missing-stakeholder check** - you only heard one side.\n- **Customer confirmation** - read the current-state back to them.\n- **Common failure modes:** leading questions, hearing what we want, mapping from one person's view, confirming our hypotheses instead of testing them.",
    "8": "| Human activity | Could become agent |\n|----------------|--------------------|\n| Planning discovery | Intake agent |\n| Ingesting transcripts/docs | Ingestion agents |\n| Mapping current state | Process-mapping agent |\n| Extracting requirements | Requirements agent |\n| Gap analysis & scoring | Scoring agent |\n| Challenging understanding | Critic agent |\n| Synthesizing | Reporting agent |\n\n> The consultant's discipline of \"map it, quote the source, separate fact from inference\" is precisely what an agent needs to avoid making things up."
  },
  "branches": [
    {
      "fromStep": 7,
      "to": "S2",
      "condition": "Evidence gaps: another discovery session"
    }
  ]
};
