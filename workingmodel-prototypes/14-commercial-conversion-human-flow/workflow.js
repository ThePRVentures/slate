window.WORKFLOW = {
  "number": 14,
  "slug": "14-commercial-conversion-human-flow",
  "title": "Commercial Conversion",
  "goal": "Humans turn a proven solution into a signed contract - preparing the proposal, handling objections, negotiating terms, getting approvals, and closing.",
  "sourceFile": "14-commercial-conversion-human-flow.md",
  "source": "# Commercial Conversion - The Human Working Model\n\n> **Stage 14 of the Complete Customer Lifecycle**\n> **What it achieves:** Humans **turn a proven solution into a signed contract** - preparing the proposal, handling objections, negotiating terms, getting approvals, and closing.\n\nDescribed so each human role can later become an independent agent.\n\n---\n\n## 1. The humans involved (roles)\n\n| Role | Who they are | What they own |\n|------|--------------|---------------|\n| **Account exec (AE)** | The closer | Proposal, negotiation, close |\n| **Sales manager / deal desk** | The approver | Pricing/discount approvals |\n| **Legal** | The protector | Reviews and redlines the contract |\n| **Finance** | The margin guard | Ensures the deal makes money |\n| **Customer (buyer + procurement)** | The other side | Negotiates and signs |\n\n---\n\n## 2. Trigger & inputs\n\n**What starts the work:** proven value + remaining objections from Solution Demonstration (Stage 13).\n\n**What humans gather first:**\n- The agreed scope and the proven value.\n- Pricing and discount limits; contract templates (MSA/SOW).\n- The approval matrix (who signs off on what).\n- Non-negotiable legal terms; the customer's buying process.\n\n---\n\n## 3. The human workflow, step by step\n\n### Step 1 - Assemble the deal file (AE)\n- Pulls together scope, proven value, pricing basis, and the objections still open.\n- **Produces:** a deal file. **Hands to:** objection handling.\n\n### Step 2 - Handle objections & build the business case (AE)\n- Prepares answers to remaining concerns; builds the ROI case tying price to the value we proved in the demo.\n- **Judgment call:** how to frame value so price feels justified.\n- **Produces:** a value case + objection responses. **Hands to:** proposal.\n\n### Step 3 - Write the proposal (AE)\n- Drafts the proposal: scope, deliverables, pricing, terms - within discount guardrails. Often good/better/best options.\n- **Judgment call:** anchoring and how to package the price.\n- **Produces:** a proposal draft. **Hands to:** approvals.\n\n### Step 4 - Get internal approvals & legal review (Deal desk + Legal + Finance)\n- Routes through the approval matrix; legal reviews terms; finance checks margin; required clauses (DPA, liability) confirmed.\n- **Produces:** an approved proposal. **Hands to:** negotiation.\n\n### Step 5 - Negotiate (AE with Customer)\n- Trades concessions, tracks redlines, holds the walk-away line. Each concession goes back for re-approval.\n- **Judgment call:** what to give, what to hold, when to walk.\n- **Produces:** a negotiated set of terms. **Hands to:** final validation.\n\n### Step 6 - Validate final terms (Legal + Finance + Manager)\n- Red-teams the final deal: margin erosion, risky clauses, scope creep vs. what we can deliver.\n- **Produces:** validated terms + deal risks. **Hands to:** closing.\n\n### Step 7 - Close & hand off (AE)\n- Finalizes the contract, routes for e-signature, confirms both sides signed.\n- Packages scope + commitments for the next stage (Delivery).\n- **Produces:** the signed contract for Stage 15.\n\n---\n\n## 4. Handoffs (who passes what to whom)\n\n```\nAE --(deal file)--> AE --(value case + objection responses)-->\nAE --(proposal draft)--> Deal desk+Legal+Finance --(approved proposal)-->\nAE+Customer --(negotiated terms)--> Legal+Finance+Manager --(validated terms + risks)-->\nAE --(signed contract)--> STAGE 15\n```\n\n- **Into this stage:** proven value + remaining objections (from Solution Demonstration).\n- **Out of this stage:** a signed contract + commitments, delivered to **Solution Delivery & Relationship Management**.\n\n---\n\n## 5. The judgment calls (the hard-to-automate core)\n\n1. **Framing value so price feels justified.**\n2. **Anchoring and packaging the price.**\n3. **What to concede, what to hold, when to walk.**\n4. **Which terms are truly non-negotiable.**\n5. **Margin vs. closing the deal** trade-off.\n6. **Reading the buyer's real urgency and constraints.**\n\n---\n\n## 6. Tools humans use & artifacts they produce\n\n| Tools | Artifacts produced |\n|-------|--------------------|\n| CRM, demo outcome | Deal file |\n| ROI calculator | Value case + objection responses |\n| CPQ / proposal tool | Proposal draft |\n| Approval workflow, CLM, legal review | Approved proposal |\n| Negotiation, redline tracking | Negotiated terms |\n| Legal/finance review | Validated terms + risks |\n| E-signature | Signed contract |\n\n---\n\n## 7. How humans catch mistakes (quality checks / failure modes)\n\n- **Approval matrix** - no one gives away margin alone; every concession is re-approved.\n- **Legal review** - required clauses are hard gates.\n- **Walk-away discipline** - stops bad deals being signed just to hit a number.\n- **Common failure modes:** over-discounting, agreeing to risky terms, scope creep in the SOW, conceding without re-approval, racing to sign a loss-making deal.\n\n---\n\n## 8. Agent-conversion map\n\n| Human activity | Could become agent |\n|----------------|--------------------|\n| Assembling the deal file | Intake agent |\n| Objection handling / ROI | Value agents |\n| Writing the proposal | Proposal agent |\n| Approvals / legal | Approval/legal agent |\n| Negotiation support | Negotiation agent (human still negotiates/signs) |\n| Validating terms | Critic/legal agent |\n| Closing | Closing agent + human signature |\n\n> Agents can draft, calculate, and route; but humans approve pricing, negotiate, and sign - the agent never commits beyond policy. This is the most human-gated stage.\n\n",
  "steps": [
    {
      "number": 1,
      "title": "Assemble the deal file",
      "owner": "AE",
      "output": "a deal file",
      "activities": [
        "Pulls together scope, proven value, pricing basis, and the objections still open."
      ],
      "sourceLine": 36,
      "editor": {
        "kind": "document",
        "title": "Commercial deal file",
        "instructions": "Assemble agreed scope, demonstrated value, pricing basis and remaining objections.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Commercial deal-file assembly",
      "fields": [
        {
          "label": "Agreed scope",
          "example": "Invoice automation pilot and annual service with human exception review.",
          "type": "textarea",
          "options": [],
          "help": "The work the parties have discussed and accepted as the basis for the proposal. Keep it aligned with what was qualified and demonstrated."
        },
        {
          "label": "Proven value & caveats",
          "example": "Synthetic workflow demonstrated; production benefit not yet measured.",
          "type": "textarea",
          "options": [],
          "help": "The demonstrated benefits and their limits used in the deal file. Avoid converting a demo result into an unconditional promise."
        },
        {
          "label": "Pricing basis",
          "example": "Annual subscription plus bounded implementation.",
          "type": "textarea",
          "options": [],
          "help": "How the proposed price is determined, such as subscription, implementation effort, usage or package scope."
        }
      ],
      "columns": [
        "Open objection",
        "Owner",
        "Response plan"
      ],
      "examples": [
        [
          "Production accuracy",
          "SE",
          "Agree acceptance test on approved data"
        ]
      ],
      "action": "Publish deal file",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "An unresolved concern preventing confidence or advancement. State the concern and what would resolve it.",
        "The person or role accountable for the action, risk or deliverable. Name responsibility clearly enough for a handoff.",
        "The concrete action needed to resolve an issue or move work forward. Make it specific enough to assign and verify."
      ],
      "outputHelp": "The output from “Assemble the deal file”, prepared by AE. It captures a deal file. Assemble agreed scope, demonstrated value, pricing basis and remaining objections. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Commercial deal file. Each record captures Open objection, Owner, Response plan. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S14-P01",
        "actions": [
          "Open the qualified deal and current demo outcome, checking account, scope and version consistency.",
          "Collect the proven value, open objections, price basis, discount rules and customer buying process.",
          "Retrieve the approved MSA/SOW/DPA templates and approval matrix from governed storage.",
          "Create a deal-file index listing document versions and missing information before proposal work."
        ],
        "completion": "The deal file uses current approved design/demo evidence and authorized templates, not a copied contract of uncertain origin.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 13,
            "step": 7,
            "title": "the demo outcome for Stage 14",
            "fields": [
              "Proven value summary",
              "Commercial caveats",
              "Next step"
            ],
            "columns": [
              "Proof",
              "Evidence reference",
              "Open objection",
              "Commercial implication"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          }
        ],
        "supplies": "Approved contract templates and price/discount policy; approver matrix; authorized legal/finance reviewers and signing provider.",
        "tools": [
          "crm",
          "docs",
          "storage"
        ],
        "future": "Add document registry, template versions, approval matrix and missing-document checklist tied to the opportunity."
      },
      "input": "What starts the work: proven value + remaining objections from Solution Demonstration (Stage 13).\n\nWhat humans gather first:\n- The agreed scope and the proven value.\n- Pricing and discount limits; contract templates (MSA/SOW).\n- The approval matrix (who signs off on what).\n- Non-negotiable legal terms; the customer's buying process."
    },
    {
      "number": 2,
      "title": "Handle objections & build the business case",
      "owner": "AE",
      "output": "a value case + objection responses",
      "activities": [
        "Prepares answers to remaining concerns; builds the ROI case tying price to the value we proved in the demo.",
        "Judgment call: how to frame value so price feels justified."
      ],
      "sourceLine": 40,
      "editor": {
        "kind": "calculator",
        "title": "ROI business-case worksheet",
        "instructions": "Compare benefit and first-year cost. Keep capacity recovery assumptions and objection responses visible.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Value case & objection desk",
      "fields": [
        {
          "label": "Annual benefit estimate (EUR)",
          "example": 69000,
          "type": "number",
          "options": [],
          "help": "Estimated yearly customer benefit in euros. Explain whether it represents cash savings, capacity or another type of value."
        },
        {
          "label": "First-year price (EUR)",
          "example": 48000,
          "type": "number",
          "options": [],
          "help": "The total first-year customer price used as the cost in the ROI calculation. Include applicable one-time and recurring charges consistently."
        },
        {
          "label": "Value assumptions",
          "example": "50% of estimated EUR 138k effort; recovered capacity is not automatic cash savings.",
          "type": "textarea",
          "options": [],
          "help": "The conditions behind the business-case benefits, such as baseline effort and achievable improvement. Recovered capacity is not automatically cash saved."
        },
        {
          "label": "Objection response",
          "example": "Use measurable pilot acceptance rather than guaranteed savings.",
          "type": "textarea",
          "options": [],
          "help": "The proposed evidence-backed answer to a remaining customer concern, including limitations or next steps needed for resolution."
        }
      ],
      "columns": [
        "Objection",
        "Response",
        "Evidence / caveat"
      ],
      "examples": [
        [
          "Price vs. value",
          "Pilot measures actual effort reduction",
          "Fictional baseline estimate"
        ]
      ],
      "action": "Calculate business case",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "An unresolved concern preventing confidence or advancement. State the concern and what would resolve it.",
        "The attendee's response or the team's answer to an objection, depending on this record. Retain the actual response and its context.",
        "The information supporting the claim, including comparisons and limitations where relevant. Record traceable support rather than an unsupported assertion."
      ],
      "outputHelp": "The output from “Handle objections & build the business case”, prepared by AE. It captures a value case + objection responses. Compare benefit and first-year cost. Keep capacity recovery assumptions and objection responses visible. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in ROI business-case worksheet. Each record captures Objection, Response, Evidence / caveat. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S14-P02",
        "actions": [
          "List objections and the evidence-based response or follow-up required for each.",
          "Reconcile baseline and achievable benefits with what was actually demonstrated; separate capacity, cash saving and revenue effects.",
          "Calculate first-year ROI = (annual benefit − first-year total price)/first-year total price, guarding zero/missing cost and stating period/currency.",
          "Build conservative/base assumptions and present the case for customer review without guaranteeing estimated benefit."
        ],
        "completion": "The business case does not double-count value or use a demo-only metric as measured production savings.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 13,
            "step": 7,
            "title": "the demo outcome for Stage 14",
            "fields": [
              "Proven value summary",
              "Commercial caveats",
              "Next step"
            ],
            "columns": [
              "Proof",
              "Evidence reference",
              "Open objection",
              "Commercial implication"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 14,
            "step": 1,
            "title": "a deal file",
            "fields": [
              "Agreed scope",
              "Proven value & caveats",
              "Pricing basis"
            ],
            "columns": [
              "Open objection",
              "Owner",
              "Response plan"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Approved contract templates and price/discount policy; approver matrix; authorized legal/finance reviewers and signing provider.",
        "tools": [
          "sheets",
          "docs",
          "meeting"
        ],
        "future": "Add benefit categories, cost horizon, baseline evidence and finance/customer review with scenario comparison."
      },
      "input": "a deal file"
    },
    {
      "number": 3,
      "title": "Write the proposal",
      "owner": "AE",
      "output": "a proposal draft",
      "activities": [
        "Drafts the proposal: scope, deliverables, pricing, terms - within discount guardrails. Often good/better/best options.",
        "Judgment call: anchoring and how to package the price."
      ],
      "sourceLine": 45,
      "editor": {
        "kind": "document",
        "title": "Proposal document editor",
        "instructions": "Compose scope, deliverables and terms; preview the proposal with calculated discount pricing and package records.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Proposal composition studio",
      "fields": [
        {
          "label": "List price (EUR)",
          "example": 48000,
          "type": "number",
          "options": [],
          "help": "The undiscounted offer price in euros, before applying the discount percentage."
        },
        {
          "label": "Discount (%)",
          "example": 5,
          "type": "number",
          "options": [],
          "help": "The percentage reduction from list price. It changes the proposed price, not the demonstrated customer benefit."
        },
        {
          "label": "Deliverables",
          "example": "Configuration, export integration, training and support.",
          "type": "textarea",
          "options": [],
          "help": "The concrete outputs the proposal commits to, such as configuration, integration, training or support."
        },
        {
          "label": "Terms & exclusions",
          "example": "8-week pilot; no payroll scope; production access subject to security review.",
          "type": "textarea",
          "options": [],
          "help": "Commercial conditions and work not included in the offer. State limits clearly to prevent accidental commitments or scope creep."
        }
      ],
      "columns": [
        "Package",
        "Scope",
        "Price (EUR)",
        "Acceptance"
      ],
      "examples": [
        [
          "Core",
          "Matching + exception review",
          "45600",
          "Agreed accuracy and review tests"
        ]
      ],
      "action": "Publish proposal draft",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The proposed offer tier or bundle of deliverables, such as a core or expanded option.",
        "The included work and boundaries for this package or deliverable. Make exclusions explicit where relevant.",
        "The monetary amount for this record in euros. Distinguish your internal cost from the price charged to the customer.",
        "The observable condition that determines success or acceptance. State a measurable or testable result rather than general satisfaction."
      ],
      "outputHelp": "The output from “Write the proposal”, prepared by AE. It captures a proposal draft. Compose scope, deliverables and terms; preview the proposal with calculated discount pricing and package records. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Proposal document editor. Each record captures Package, Scope, Price (EUR), Acceptance. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S14-P03",
        "actions": [
          "Start from the approved proposal/SOW template and fill scope, deliverables, acceptance, price and support obligations.",
          "Create packages only where they correspond to deliverable scope and clear exclusions.",
          "Calculate discount from list price and compare it with policy; flag concessions needing approval before sharing.",
          "Generate a versioned proposal/PDF and retain editable source plus the pricing worksheet."
        ],
        "completion": "Scope and price match the qualified design; no unapproved discount or vague unlimited deliverable is slipped into the offer.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 13,
            "step": 7,
            "title": "the demo outcome for Stage 14",
            "fields": [
              "Proven value summary",
              "Commercial caveats",
              "Next step"
            ],
            "columns": [
              "Proof",
              "Evidence reference",
              "Open objection",
              "Commercial implication"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 14,
            "step": 1,
            "title": "a deal file",
            "fields": [
              "Agreed scope",
              "Proven value & caveats",
              "Pricing basis"
            ],
            "columns": [
              "Open objection",
              "Owner",
              "Response plan"
            ],
            "purpose": "Reference the original Commercial deal file so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-2",
            "kind": "local",
            "stage": 14,
            "step": 2,
            "title": "a value case + objection responses",
            "fields": [
              "Annual benefit estimate (EUR)",
              "First-year price (EUR)",
              "Value assumptions",
              "Objection response"
            ],
            "columns": [
              "Objection",
              "Response",
              "Evidence / caveat"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Approved contract templates and price/discount policy; approver matrix; authorized legal/finance reviewers and signing provider.",
        "tools": [
          "docs",
          "sheets",
          "redline",
          "crm"
        ],
        "future": "Add structured proposal line items, actual template merge/export and pricing-policy checks. Native notes do not replace CPQ or contract authoring."
      },
      "input": "a value case + objection responses"
    },
    {
      "number": 4,
      "title": "Get internal approvals & legal review",
      "owner": "Deal desk + Legal + Finance",
      "output": "an approved proposal",
      "activities": [
        "Routes through the approval matrix; legal reviews terms; finance checks margin; required clauses (DPA, liability) confirmed."
      ],
      "sourceLine": 50,
      "editor": {
        "kind": "review",
        "title": "Internal approval checklist",
        "instructions": "Record legal, finance and discount review decisions. Local completion is not binding authorization.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Deal-desk approval matrix",
      "fields": [
        {
          "label": "Approval state",
          "example": "Approved for simulation",
          "type": "select",
          "options": [
            "Pending",
            "Approved for simulation",
            "Rejected"
          ],
          "help": "The status of the simulated internal proposal approval. It is not a real authorization from legal, finance or a manager."
        },
        {
          "label": "Required clauses",
          "example": "DPA, liability boundaries, scope, acceptance and payment schedule.",
          "type": "textarea",
          "options": [],
          "help": "Contract provisions that must be reviewed, such as data protection, liability, payment and acceptance terms. This is not legal advice."
        },
        {
          "label": "Margin review",
          "example": "Discount remains within fictional policy; no real approval granted.",
          "type": "textarea",
          "options": [],
          "help": "Finance's assessment of whether the price covers delivery and service costs at an acceptable margin, including discount effects."
        }
      ],
      "columns": [
        "Approver",
        "Area",
        "Decision",
        "Reason"
      ],
      "examples": [
        [
          "Demo manager",
          "Discount",
          "Approved for simulation",
          "Within demo guardrail"
        ],
        [
          "Demo legal",
          "Terms",
          "Approved for simulation",
          "Illustrative clauses"
        ],
        [
          "Demo finance",
          "Margin",
          "Approved for simulation",
          "Positive demo contribution"
        ]
      ],
      "action": "Record simulated approvals",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The person or role responsible for checking or approving this item. The prototype records a simulated review, not enforced authorization.",
        "The aspect of the deal the approver checks, such as pricing, legal terms or financial margin.",
        "The chosen outcome for this item after evaluating evidence and trade-offs. Keep the rationale and any conditions alongside it.",
        "The evidence or reasoning supporting this record's decision. Explain why, not just which option was chosen."
      ],
      "outputHelp": "The output from “Get internal approvals & legal review”, prepared by Deal desk + Legal + Finance. It captures an approved proposal. Record legal, finance and discount review decisions. Local completion is not binding authorization. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Internal approval checklist. Each record captures Approver, Area, Decision, Reason. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S14-P04",
        "actions": [
          "Route the exact proposal version to the approvers specified by the matrix: deal desk, finance and legal.",
          "Finance checks margin and payment assumptions; legal checks required clauses, liability and data protection; deal desk checks discount authority.",
          "Record each decision, requested change and authorized approver, with document version.",
          "Resolve changes and repeat any affected approval before marking the offer ready to negotiate."
        ],
        "completion": "No single checkbox can approve for all roles; missing or rejected required approval blocks release. Legal determination remains with counsel.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 13,
            "step": 7,
            "title": "the demo outcome for Stage 14",
            "fields": [
              "Proven value summary",
              "Commercial caveats",
              "Next step"
            ],
            "columns": [
              "Proof",
              "Evidence reference",
              "Open objection",
              "Commercial implication"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 14,
            "step": 1,
            "title": "a deal file",
            "fields": [
              "Agreed scope",
              "Proven value & caveats",
              "Pricing basis"
            ],
            "columns": [
              "Open objection",
              "Owner",
              "Response plan"
            ],
            "purpose": "Reference the original Commercial deal file so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-2",
            "kind": "local",
            "stage": 14,
            "step": 2,
            "title": "a value case + objection responses",
            "fields": [
              "Annual benefit estimate (EUR)",
              "First-year price (EUR)",
              "Value assumptions",
              "Objection response"
            ],
            "columns": [
              "Objection",
              "Response",
              "Evidence / caveat"
            ],
            "purpose": "Reference the original ROI business-case worksheet so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-3",
            "kind": "local",
            "stage": 14,
            "step": 3,
            "title": "a proposal draft",
            "fields": [
              "List price (EUR)",
              "Discount (%)",
              "Deliverables",
              "Terms & exclusions"
            ],
            "columns": [
              "Package",
              "Scope",
              "Price (EUR)",
              "Acceptance"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Approved contract templates and price/discount policy; approver matrix; authorized legal/finance reviewers and signing provider.",
        "tools": [
          "redline",
          "docs",
          "sheets",
          "crm",
          "storage"
        ],
        "future": "Add server-enforced role permissions, version-specific approvals, delegated authority and immutable decision history before real commercial use."
      },
      "input": "a proposal draft"
    },
    {
      "number": 5,
      "title": "Negotiate",
      "owner": "AE with Customer",
      "output": "a negotiated set of terms",
      "activities": [
        "Trades concessions, tracks redlines, holds the walk-away line. Each concession goes back for re-approval.",
        "Judgment call: what to give, what to hold, when to walk."
      ],
      "sourceLine": 54,
      "editor": {
        "kind": "compare",
        "title": "Negotiation redline comparison",
        "instructions": "Keep customer request, our position, concession and approval reference side by side.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Negotiation & concession ledger",
      "fields": [
        {
          "label": "Walk-away boundary",
          "example": "Do not accept uncapped liability or unbounded delivery scope.",
          "type": "textarea",
          "options": [],
          "help": "Terms, prices or obligations the team must not accept. Record the minimum conditions for a viable deal."
        },
        {
          "label": "Concession requires reapproval",
          "example": "No",
          "type": "select",
          "options": [
            "No",
            "Yes"
          ],
          "help": "Whether a negotiated change goes beyond the approved offer and must return to internal review before proceeding."
        },
        {
          "label": "Negotiated position",
          "example": "Keep scope and approved 5% discount unchanged.",
          "type": "textarea",
          "options": [],
          "help": "The current terms agreed or proposed during negotiation, preserving what changed from the previously approved version."
        }
      ],
      "columns": [
        "Term",
        "Customer request",
        "Our position",
        "Concession",
        "Approval reference"
      ],
      "examples": [
        [
          "Payment",
          "Net 30",
          "Accept within demo policy",
          "None beyond approved terms",
          "Demo approval matrix"
        ]
      ],
      "action": "Record negotiated terms",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The contract provision under negotiation, such as payment, liability or acceptance.",
        "The customer's requested change, recorded separately from your approved position.",
        "Your current response or proposed term, kept within the approved commercial and legal boundaries.",
        "What your side would give up or change to reach agreement. New concessions may require reapproval.",
        "The prior approval record authorizing the concession or term. A demo reference is not real legal authorization."
      ],
      "outputHelp": "The output from “Negotiate”, prepared by AE with Customer. It captures a negotiated set of terms. Keep customer request, our position, concession and approval reference side by side. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Negotiation redline comparison. Each record captures Term, Customer request, Our position, Concession, Approval reference. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S14-P05",
        "actions": [
          "Exchange the reviewed version with the customer and compare proposed redlines against the approved baseline.",
          "Log each clause/price/scope change as customer request, our position, concession and rationale.",
          "Apply the walk-away boundary; route every concession back through Step 4 with the revised version.",
          "Keep redline and clean proposed versions synchronized and mark issues agreed, open or rejected."
        ],
        "completion": "No concession bypasses reapproval; the negotiation log and actual contract versions agree.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 13,
            "step": 7,
            "title": "the demo outcome for Stage 14",
            "fields": [
              "Proven value summary",
              "Commercial caveats",
              "Next step"
            ],
            "columns": [
              "Proof",
              "Evidence reference",
              "Open objection",
              "Commercial implication"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 14,
            "step": 1,
            "title": "a deal file",
            "fields": [
              "Agreed scope",
              "Proven value & caveats",
              "Pricing basis"
            ],
            "columns": [
              "Open objection",
              "Owner",
              "Response plan"
            ],
            "purpose": "Reference the original Commercial deal file so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-3",
            "kind": "local",
            "stage": 14,
            "step": 3,
            "title": "a proposal draft",
            "fields": [
              "List price (EUR)",
              "Discount (%)",
              "Deliverables",
              "Terms & exclusions"
            ],
            "columns": [
              "Package",
              "Scope",
              "Price (EUR)",
              "Acceptance"
            ],
            "purpose": "Reference the original Proposal document editor so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-4",
            "kind": "local",
            "stage": 14,
            "step": 4,
            "title": "an approved proposal",
            "fields": [
              "Approval state",
              "Required clauses",
              "Margin review"
            ],
            "columns": [
              "Approver",
              "Area",
              "Decision",
              "Reason"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Approved contract templates and price/discount policy; approver matrix; authorized legal/finance reviewers and signing provider.",
        "tools": [
          "redline",
          "mail",
          "meeting",
          "crm"
        ],
        "future": "Add clause-level redline/version comparison, concession-to-approval links and a reapproval gate that invalidates old approvals on material change."
      },
      "input": "an approved proposal"
    },
    {
      "number": 6,
      "title": "Validate final terms",
      "owner": "Legal + Finance + Manager",
      "output": "validated terms + deal risks",
      "activities": [
        "Red-teams the final deal: margin erosion, risky clauses, scope creep vs. what we can deliver."
      ],
      "sourceLine": 59,
      "editor": {
        "kind": "review",
        "title": "Final terms validation desk",
        "instructions": "Inspect scope, margin and required clauses before simulated closing.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Final legal & margin gate",
      "fields": [
        {
          "label": "Final approval",
          "example": "Approved for simulation",
          "type": "select",
          "options": [
            "Pending",
            "Approved for simulation",
            "Rejected"
          ],
          "help": "The status of the final simulated legal/finance review of negotiated terms. Pending is not permission to close."
        },
        {
          "label": "Scope / margin / legal check",
          "example": "Final terms match reviewed scope and preserve positive demo margin.",
          "type": "textarea",
          "options": [],
          "help": "A final check that obligations match deliverable scope, preserve acceptable economics and satisfy required legal review."
        },
        {
          "label": "Unresolved risks",
          "example": "No binding legal assessment; production counsel review required.",
          "type": "textarea",
          "options": [],
          "help": "Issues still open at final review that could prevent signing or successful delivery. Record the owner and resolution needed."
        }
      ],
      "columns": [
        "Check",
        "Reviewer",
        "Result",
        "Evidence"
      ],
      "examples": [
        [
          "Scope matches design",
          "Demo SE",
          "Pass in simulation",
          "Design handoff"
        ],
        [
          "Required clauses",
          "Demo legal",
          "Pass in simulation",
          "Illustrative contract"
        ]
      ],
      "action": "Validate final terms",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The final validation being performed, such as matching scope to the design or checking required clauses.",
        "The person or role responsible for checking or approving this item. The prototype records a simulated review, not enforced authorization.",
        "The actual outcome of the check or test, including any limitations. Do not describe an unexecuted test as a pass.",
        "The information supporting the claim, including comparisons and limitations where relevant. Record traceable support rather than an unsupported assertion."
      ],
      "outputHelp": "The output from “Validate final terms”, prepared by Legal + Finance + Manager. It captures validated terms + deal risks. Inspect scope, margin and required clauses before simulated closing. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Final terms validation desk. Each record captures Check, Reviewer, Result, Evidence. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S14-P06",
        "actions": [
          "Compare the final clean contract with the last approved/redlined version and concession ledger.",
          "Recalculate margin using final obligations, price and payment terms; inspect scope creep and delivery risk.",
          "Legal/finance/manager each confirm their required conditions or request correction.",
          "Freeze the exact version authorized for signature and record deal risks to transfer to delivery."
        ],
        "completion": "The executable document is the one reviewed. Outstanding liability, scope or margin blockers stop signature routing.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 13,
            "step": 7,
            "title": "the demo outcome for Stage 14",
            "fields": [
              "Proven value summary",
              "Commercial caveats",
              "Next step"
            ],
            "columns": [
              "Proof",
              "Evidence reference",
              "Open objection",
              "Commercial implication"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 14,
            "step": 1,
            "title": "a deal file",
            "fields": [
              "Agreed scope",
              "Proven value & caveats",
              "Pricing basis"
            ],
            "columns": [
              "Open objection",
              "Owner",
              "Response plan"
            ],
            "purpose": "Reference the original Commercial deal file so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-2",
            "kind": "local",
            "stage": 14,
            "step": 2,
            "title": "a value case + objection responses",
            "fields": [
              "Annual benefit estimate (EUR)",
              "First-year price (EUR)",
              "Value assumptions",
              "Objection response"
            ],
            "columns": [
              "Objection",
              "Response",
              "Evidence / caveat"
            ],
            "purpose": "Reference the original ROI business-case worksheet so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-3",
            "kind": "local",
            "stage": 14,
            "step": 3,
            "title": "a proposal draft",
            "fields": [
              "List price (EUR)",
              "Discount (%)",
              "Deliverables",
              "Terms & exclusions"
            ],
            "columns": [
              "Package",
              "Scope",
              "Price (EUR)",
              "Acceptance"
            ],
            "purpose": "Reference the original Proposal document editor so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-4",
            "kind": "local",
            "stage": 14,
            "step": 4,
            "title": "an approved proposal",
            "fields": [
              "Approval state",
              "Required clauses",
              "Margin review"
            ],
            "columns": [
              "Approver",
              "Area",
              "Decision",
              "Reason"
            ],
            "purpose": "Reference the original Internal approval checklist so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-5",
            "kind": "local",
            "stage": 14,
            "step": 5,
            "title": "a negotiated set of terms",
            "fields": [
              "Walk-away boundary",
              "Concession requires reapproval",
              "Negotiated position"
            ],
            "columns": [
              "Term",
              "Customer request",
              "Our position",
              "Concession",
              "Approval reference"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Approved contract templates and price/discount policy; approver matrix; authorized legal/finance reviewers and signing provider.",
        "tools": [
          "redline",
          "sheets",
          "docs",
          "meeting"
        ],
        "future": "Add final-version checksum/reference, required-approver completeness and a locked signature-ready state."
      },
      "input": "a negotiated set of terms"
    },
    {
      "number": 7,
      "title": "Close & hand off",
      "owner": "AE",
      "output": "the signed contract for Stage 15",
      "activities": [
        "Finalizes the contract, routes for e-signature, confirms both sides signed.",
        "Packages scope + commitments for the next stage (Delivery)."
      ],
      "sourceLine": 63,
      "editor": {
        "kind": "signoff",
        "title": "Simulated signature pack",
        "instructions": "Review contract commitments and explicitly record both simulated signatures; no real contract is executed.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Simulated signature & delivery handoff",
      "fields": [
        {
          "label": "Seller signature",
          "example": "Simulated signed",
          "type": "select",
          "options": [
            "Pending",
            "Simulated signed"
          ],
          "help": "Whether this party's signature has been recorded in the local simulation. Simulated signed has no legal effect; both parties are required for the demo close."
        },
        {
          "label": "Customer signature",
          "example": "Simulated signed",
          "type": "select",
          "options": [
            "Pending",
            "Simulated signed"
          ],
          "help": "Whether this party's signature has been recorded in the local simulation. Simulated signed has no legal effect; both parties are required for the demo close."
        },
        {
          "label": "Delivery commitments",
          "example": "8-week pilot, human exception review and agreed acceptance measures.",
          "type": "textarea",
          "options": [],
          "help": "Promises handed from sales to delivery, including scope, dates, acceptance criteria and ongoing obligations."
        },
        {
          "label": "Contract note",
          "example": "DEMO ONLY: no binding agreement or real electronic signature.",
          "type": "textarea",
          "options": [],
          "help": "Important context and limitations attached to the simulated contract. Do not represent this local record as a binding agreement."
        }
      ],
      "columns": [
        "Commitment",
        "Delivery owner",
        "Due / acceptance"
      ],
      "examples": [
        [
          "Invoice automation pilot",
          "Demo PM",
          "8 weeks; agreed acceptance tests"
        ]
      ],
      "action": "Record simulated close",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "A promise or obligation that the next owner must honor, including conditions or caveats where applicable.",
        "The person or role accountable for the action, risk or deliverable. Name responsibility clearly enough for a handoff.",
        "The delivery timing and conditions that define completion of the commitment."
      ],
      "outputHelp": "The output from “Close & hand off”, prepared by AE. It captures the signed contract for Stage 15. Review contract commitments and explicitly record both simulated signatures; no real contract is executed. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Simulated signature pack. Each record captures Commitment, Delivery owner, Due / acceptance. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S14-P07",
        "actions": [
          "Open the approved signature platform and upload the frozen final contract/version.",
          "Confirm signatory identity/authority, recipient email and signing order; place all required signature/date fields.",
          "Authorized sender releases the envelope, monitors each recipient state and handles corrections in the provider workflow.",
          "Only after all required signers complete, download/store the executed copy and completion/audit evidence with envelope ID.",
          "Mark CRM close status consistently and hand Stage 15 the executed obligations, acceptance criteria and risks."
        ],
        "completion": "A signed seller copy, email promise or Slate simulation does not prove both parties executed the contract. Reject mismatched versions or incomplete signatures.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 13,
            "step": 7,
            "title": "the demo outcome for Stage 14",
            "fields": [
              "Proven value summary",
              "Commercial caveats",
              "Next step"
            ],
            "columns": [
              "Proof",
              "Evidence reference",
              "Open objection",
              "Commercial implication"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 14,
            "step": 1,
            "title": "a deal file",
            "fields": [
              "Agreed scope",
              "Proven value & caveats",
              "Pricing basis"
            ],
            "columns": [
              "Open objection",
              "Owner",
              "Response plan"
            ],
            "purpose": "Reference the original Commercial deal file so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-3",
            "kind": "local",
            "stage": 14,
            "step": 3,
            "title": "a proposal draft",
            "fields": [
              "List price (EUR)",
              "Discount (%)",
              "Deliverables",
              "Terms & exclusions"
            ],
            "columns": [
              "Package",
              "Scope",
              "Price (EUR)",
              "Acceptance"
            ],
            "purpose": "Reference the original Proposal document editor so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-4",
            "kind": "local",
            "stage": 14,
            "step": 4,
            "title": "an approved proposal",
            "fields": [
              "Approval state",
              "Required clauses",
              "Margin review"
            ],
            "columns": [
              "Approver",
              "Area",
              "Decision",
              "Reason"
            ],
            "purpose": "Reference the original Internal approval checklist so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-5",
            "kind": "local",
            "stage": 14,
            "step": 5,
            "title": "a negotiated set of terms",
            "fields": [
              "Walk-away boundary",
              "Concession requires reapproval",
              "Negotiated position"
            ],
            "columns": [
              "Term",
              "Customer request",
              "Our position",
              "Concession",
              "Approval reference"
            ],
            "purpose": "Reference the original Negotiation redline comparison so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-6",
            "kind": "local",
            "stage": 14,
            "step": 6,
            "title": "validated terms + deal risks",
            "fields": [
              "Final approval",
              "Scope / margin / legal check",
              "Unresolved risks"
            ],
            "columns": [
              "Check",
              "Reviewer",
              "Result",
              "Evidence"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Approved contract templates and price/discount policy; approver matrix; authorized legal/finance reviewers and signing provider.",
        "tools": [
          "esign",
          "crm",
          "storage",
          "docs"
        ],
        "future": "Add secure executed-document storage and verified provider status/events with idempotent processing. Manual evidence capture remains available; local simulated signing must stay clearly separate."
      },
      "input": "validated terms + deal risks"
    }
  ],
  "sections": {
    "1": "| Role | Who they are | What they own |\n|------|--------------|---------------|\n| **Account exec (AE)** | The closer | Proposal, negotiation, close |\n| **Sales manager / deal desk** | The approver | Pricing/discount approvals |\n| **Legal** | The protector | Reviews and redlines the contract |\n| **Finance** | The margin guard | Ensures the deal makes money |\n| **Customer (buyer + procurement)** | The other side | Negotiates and signs |",
    "2": "**What starts the work:** proven value + remaining objections from Solution Demonstration (Stage 13).\n\n**What humans gather first:**\n- The agreed scope and the proven value.\n- Pricing and discount limits; contract templates (MSA/SOW).\n- The approval matrix (who signs off on what).\n- Non-negotiable legal terms; the customer's buying process.",
    "4": "```\nAE --(deal file)--> AE --(value case + objection responses)-->\nAE --(proposal draft)--> Deal desk+Legal+Finance --(approved proposal)-->\nAE+Customer --(negotiated terms)--> Legal+Finance+Manager --(validated terms + risks)-->\nAE --(signed contract)--> STAGE 15\n```\n\n- **Into this stage:** proven value + remaining objections (from Solution Demonstration).\n- **Out of this stage:** a signed contract + commitments, delivered to **Solution Delivery & Relationship Management**.",
    "5": "1. **Framing value so price feels justified.**\n2. **Anchoring and packaging the price.**\n3. **What to concede, what to hold, when to walk.**\n4. **Which terms are truly non-negotiable.**\n5. **Margin vs. closing the deal** trade-off.\n6. **Reading the buyer's real urgency and constraints.**",
    "6": "| Tools | Artifacts produced |\n|-------|--------------------|\n| CRM, demo outcome | Deal file |\n| ROI calculator | Value case + objection responses |\n| CPQ / proposal tool | Proposal draft |\n| Approval workflow, CLM, legal review | Approved proposal |\n| Negotiation, redline tracking | Negotiated terms |\n| Legal/finance review | Validated terms + risks |\n| E-signature | Signed contract |",
    "7": "**Approval matrix** - no one gives away margin alone; every concession is re-approved.\n- **Legal review** - required clauses are hard gates.\n- **Walk-away discipline** - stops bad deals being signed just to hit a number.\n- **Common failure modes:** over-discounting, agreeing to risky terms, scope creep in the SOW, conceding without re-approval, racing to sign a loss-making deal.",
    "8": "| Human activity | Could become agent |\n|----------------|--------------------|\n| Assembling the deal file | Intake agent |\n| Objection handling / ROI | Value agents |\n| Writing the proposal | Proposal agent |\n| Approvals / legal | Approval/legal agent |\n| Negotiation support | Negotiation agent (human still negotiates/signs) |\n| Validating terms | Critic/legal agent |\n| Closing | Closing agent + human signature |\n\n> Agents can draft, calculate, and route; but humans approve pricing, negotiate, and sign - the agent never commits beyond policy. This is the most human-gated stage."
  },
  "branches": [
    {
      "fromStep": 5,
      "to": "S4",
      "condition": "Every concession: re-approval"
    },
    {
      "fromStep": 6,
      "to": "S5",
      "condition": "Terms fail: renegotiate"
    },
    {
      "fromStep": 7,
      "to": "HOLD",
      "condition": "Either signature missing: do not close"
    }
  ]
};
