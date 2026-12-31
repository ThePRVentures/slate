window.WORKFLOW = {
  "number": 5,
  "slug": "05-opportunity-assessment-human-flow",
  "title": "Opportunity Assessment",
  "goal": "Humans take the suspected pains and decide which are actually worth chasing as business opportunities - weighing evidence, impact, feasibility and money.",
  "sourceFile": "05-opportunity-assessment-human-flow.md",
  "source": "# Opportunity Assessment - The Human Working Model\n\n> **Stage 5 of the Complete Customer Lifecycle**\n> **What it achieves:** Humans take the suspected pains and **decide which are actually worth chasing as business opportunities** - weighing evidence, impact, feasibility and money.\n\nDescribed so each human role can later become an independent agent.\n\n---\n\n## 1. The humans involved (roles)\n\n| Role | Who they are | What they own |\n|------|--------------|---------------|\n| **Sales/commercial lead** | Owns the pipeline | Decides go/no-go |\n| **Solution/pre-sales** | Feasibility judge | Can we actually deliver this? |\n| **Finance/pricing** (optional) | Money person | Deal size, cost, margin |\n| **Reviewer** | The skeptic | Stops the team chasing bad deals |\n\n---\n\n## 2. Trigger & inputs\n\n**What starts the work:** the pain register from Pain-Point Identification (Stage 4).\n\n**What humans gather first:**\n- The pains, their evidence, and rough impact.\n- How we price and make money.\n- What we can realistically deliver and at what cost.\n- Historical win rates (\"we close about a quarter of these\").\n\n---\n\n## 3. The human workflow, step by step\n\n### Step 1 - Frame each pain as an opportunity (Sales lead + Pre-sales)\n- Rewrites each pain as a deal: problem -> value to them -> what we'd sell -> rough shape/size.\n- **Judgment call:** is this a real commercial opportunity or just an interesting observation?\n- **Produces:** opportunity frames. **Hands to:** evidence/feasibility.\n\n### Step 2 - Pull together impact & evidence (Pre-sales + Analyst)\n- Consolidates the impact estimates; adds any benchmark they can find (\"firms like this save ~30%\").\n- **Produces:** opportunities with impact + evidence. **Hands to:** feasibility.\n\n### Step 3 - Check feasibility (Pre-sales)\n- Can we technically solve it? How much effort? Any nasty dependencies or risks?\n- **Judgment call:** can we deliver this well, or would it be a painful project?\n- **Produces:** feasibility read per opportunity. **Hands to:** commercial modeling.\n\n### Step 4 - Model the money (Finance/Sales)\n- Estimates deal size, margin, cost to serve, time-to-value, and \"expected value\" = deal value x likelihood of winning.\n- Labels the assumptions behind each number.\n- **Produces:** commercial model per opportunity. **Hands to:** scoring.\n\n### Step 5 - Score & decide pursue/skip (Sales lead)\n- Rates each opportunity on: evidence, business impact, feasibility, commercial potential, strategic fit, risk.\n- Compares expected value to the effort of pursuing it.\n- **Judgment call:** where to set the bar; which to pursue given limited time.\n- **Produces:** a ranked list with go/no-go. **Hands to:** the reviewer.\n\n### Step 6 - Challenge the optimism (Reviewer)\n- Attacks rosy assumptions: \"That win rate is hopeful. You're double-counting value. This one will take twice as long.\"\n- Adjusts the scores and confidence.\n- **Produces:** a validated ranking. **Hands to:** the lead.\n\n### Step 7 - Commit & package (Sales lead)\n- Picks the opportunities to pursue; records why.\n- Packages for the next stage (Contact Discovery): the opportunity + the buying context (who would care about this).\n- **Produces:** the opportunity brief for Stage 6.\n\n---\n\n## 4. Handoffs (who passes what to whom)\n\n```\nSales lead+Pre-sales --(opportunity frames)--> Pre-sales+Analyst --(impact+evidence)-->\nPre-sales --(feasibility)--> Finance/Sales --(commercial model)-->\nSales lead --(ranked go/no-go)--> Reviewer --(validated ranking)-->\nSales lead --(opportunity brief)--> STAGE 6\n```\n\n- **Into this stage:** the pain register (from Pain-Point Identification).\n- **Out of this stage:** qualified opportunities with a go/no-go and buying context, delivered to **Contact Discovery**.\n\n---\n\n## 5. The judgment calls (the hard-to-automate core)\n\n1. **Real opportunity vs. interesting observation.**\n2. **Can we deliver this well** without pain.\n3. **Honest deal-size and win-rate estimates.**\n4. **Where to set the pursuit bar.**\n5. **Spotting over-optimism and double-counting.**\n6. **Prioritizing under limited time/resources.**\n\n---\n\n## 6. Tools humans use & artifacts they produce\n\n| Tools | Artifacts produced |\n|-------|--------------------|\n| Pain register, CRM | Opportunity frames |\n| Benchmarks, case studies | Impact + evidence |\n| Delivery experience | Feasibility read |\n| Pricing sheet, calculator | Commercial model |\n| Scoring spreadsheet | Ranked go/no-go list |\n| Pipeline review | Opportunity brief |\n\n---\n\n## 7. How humans catch mistakes (quality checks / failure modes)\n\n- **\"Happy ears\" check** - the reviewer deflates optimistic win rates.\n- **Double-count check** - the same value claimed twice gets caught.\n- **Effort-vs-reward test** - avoids chasing tiny deals that cost a lot.\n- **Common failure modes:** inflated expected value, ignoring delivery cost, pursuing too many at once, confusing a pain with a budgeted priority.\n\n---\n\n## 8. Agent-conversion map\n\n| Human activity | Could become agent |\n|----------------|--------------------|\n| Framing opportunities | Intake agent |\n| Consolidating impact | Evidence agents |\n| Feasibility check | Feasibility agent |\n| Modeling the money | Commercial agent |\n| Scoring/deciding | Scoring agent |\n| Challenging optimism | Critic agent |\n| Committing/packaging | Reporting agent + human approval |\n\n> The commercial instinct of \"frame -> cost -> value -> expected value -> decide\" is a scoring pipeline with a mandatory human skeptic.\n\n",
  "steps": [
    {
      "number": 1,
      "title": "Frame each pain as an opportunity",
      "owner": "Sales lead + Pre-sales",
      "output": "opportunity frames",
      "activities": [
        "Rewrites each pain as a deal: problem -> value to them -> what we'd sell -> rough shape/size.",
        "Judgment call: is this a real commercial opportunity or just an interesting observation?"
      ],
      "sourceLine": 35,
      "editor": {
        "kind": "board",
        "title": "Opportunity framing cards",
        "instructions": "Turn each pain into a linked value proposition and a commercial shape.",
        "groupColumn": 3,
        "lanes": [],
        "merge": false
      },
      "workspace": "Opportunity framing canvas",
      "fields": [
        {
          "label": "Problem to value",
          "example": "Reduce manual matching effort while retaining exception control.",
          "type": "textarea",
          "options": [],
          "help": "How resolving a particular problem would benefit the customer. Explain the causal link between the pain and the value you propose."
        },
        {
          "label": "What we would sell",
          "example": "A bounded invoice automation pilot and annual subscription.",
          "type": "textarea",
          "options": [],
          "help": "The product, service or delivery package that could address the opportunity, including the approximate shape of the engagement."
        }
      ],
      "columns": [
        "Opportunity",
        "Linked pain",
        "Customer value",
        "Commercial shape"
      ],
      "examples": [
        [
          "Northstar invoice automation",
          "PAIN-01",
          "Recover finance capacity",
          "Pilot then annual subscription"
        ]
      ],
      "action": "Publish opportunity frames",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The potential commercial engagement arising from a customer problem, rather than the problem alone.",
        "The pain ID or problem that makes this opportunity relevant, preserving the connection to earlier evidence.",
        "The practical benefit the customer could gain if the problem is solved, with its assumptions retained.",
        "What a potential deal would look like, such as pilot, implementation, subscription or phased engagement."
      ],
      "outputHelp": "The output from “Frame each pain as an opportunity”, prepared by Sales lead + Pre-sales. It captures opportunity frames. Turn each pain into a linked value proposition and a commercial shape. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Opportunity framing cards. Each record captures Opportunity, Linked pain, Customer value, Commercial shape. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S05-P01",
        "actions": [
          "Read each retained pain and create an opportunity card linked to its pain ID.",
          "Write problem → customer value → sellable offering → rough commercial shape, with the buyer role that might care.",
          "Check whether the problem is plausibly payable and addressable rather than merely interesting.",
          "Park weak commercial frames with reasons; hand viable frames to evidence/feasibility without claiming confirmed budget."
        ],
        "completion": "Each opportunity has a pain link, plausible benefit and deliverable offering; a hypothesis is not described as a budgeted initiative.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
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
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          }
        ],
        "supplies": "Approved price basis; delivery capacity and rates; relevant historical win evidence or an explicitly labeled assumption.",
        "tools": [
          "docs",
          "crm",
          "board"
        ],
        "future": "Add opportunity entities linked to pain IDs and capability scope, keeping investigation and qualification statuses separate."
      },
      "input": "What starts the work: the pain register from Pain-Point Identification (Stage 4).\n\nWhat humans gather first:\n- The pains, their evidence, and rough impact.\n- How we price and make money.\n- What we can realistically deliver and at what cost.\n- Historical win rates (\"we close about a quarter of these\")."
    },
    {
      "number": 2,
      "title": "Pull together impact & evidence",
      "owner": "Pre-sales + Analyst",
      "output": "opportunities with impact + evidence",
      "activities": [
        "Consolidates the impact estimates; adds any benchmark they can find (\"firms like this save ~30%\")."
      ],
      "sourceLine": 40,
      "editor": {
        "kind": "evidence",
        "title": "Impact and benchmark cards",
        "instructions": "Keep value claims, benchmarks, assumptions and confidence together.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Commercial evidence pack",
      "fields": [
        {
          "label": "Impact synthesis",
          "example": "EUR 138k/year illustrative effort; achievable savings remain uncertain.",
          "type": "textarea",
          "options": [],
          "help": "A consolidated account of the potential customer impact and its supporting evidence. Avoid counting the same benefit more than once."
        },
        {
          "label": "Benchmark limitations",
          "example": "No verified external benchmark supplied.",
          "type": "textarea",
          "options": [],
          "help": "Why an external comparison or case study may not apply directly. Record differences in company size, workflow, data or measurement method."
        }
      ],
      "columns": [
        "Claim",
        "Evidence / benchmark",
        "Assumption",
        "Confidence"
      ],
      "examples": [
        [
          "Recover 50% of effort",
          "Fictional pilot planning assumption",
          "Human exceptions remain",
          "Low"
        ]
      ],
      "action": "Consolidate opportunity evidence",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "A specific assertion or observation being recorded. Make it narrow enough to support or challenge with evidence.",
        "The information supporting the claim, including comparisons and limitations where relevant. Record traceable support rather than an unsupported assertion.",
        "A belief used in the estimate or recommendation that has not yet been verified. State how it affects the conclusion.",
        "How certain the team is about this claim, estimate or identity match and the basis for that confidence."
      ],
      "outputHelp": "The output from “Pull together impact & evidence”, prepared by Pre-sales + Analyst. It captures opportunities with impact + evidence. Keep value claims, benchmarks, assumptions and confidence together. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Impact and benchmark cards. Each record captures Claim, Evidence / benchmark, Assumption, Confidence. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S05-P02",
        "actions": [
          "Bring forward the impact calculation and its assumptions instead of copying only its headline number.",
          "Look for comparable published case studies and inspect their population, baseline, timeframe and measurement method.",
          "Record benchmark source and applicability limits; do not apply another customer percentage as a guarantee.",
          "Consolidate benefits by mechanism and remove overlap so the same time/cost is not counted twice."
        ],
        "completion": "Benefits are source-backed or explicitly assumed, and benchmark differences are documented. Missing comparables remain a limitation.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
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
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 5,
            "step": 1,
            "title": "opportunity frames",
            "fields": [
              "Problem to value",
              "What we would sell"
            ],
            "columns": [
              "Opportunity",
              "Linked pain",
              "Customer value",
              "Commercial shape"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Approved price basis; delivery capacity and rates; relevant historical win evidence or an explicitly labeled assumption.",
        "tools": [
          "docs",
          "sheets",
          "search",
          "website"
        ],
        "future": "Add benefit line items, non-overlap tags, benchmark provenance and per-opportunity evidence bundles."
      },
      "input": "opportunity frames"
    },
    {
      "number": 3,
      "title": "Check feasibility",
      "owner": "Pre-sales",
      "output": "feasibility read per opportunity",
      "activities": [
        "Can we technically solve it? How much effort? Any nasty dependencies or risks?",
        "Judgment call: can we deliver this well, or would it be a painful project?"
      ],
      "sourceLine": 44,
      "editor": {
        "kind": "review",
        "title": "Delivery feasibility checklist",
        "instructions": "Inspect each capability, estimate, risk and mitigation before declaring an opportunity feasible.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Feasibility assessment",
      "fields": [
        {
          "label": "Technical approach",
          "example": "Read ERP exports; match invoices; route exceptions to humans.",
          "type": "textarea",
          "options": [],
          "help": "The proposed way to solve the problem technically. Describe the main components, integrations and human responsibilities."
        },
        {
          "label": "Delivery dependencies",
          "example": "Customer access, sample schemas and IT review required.",
          "type": "textarea",
          "options": [],
          "help": "Inputs, approvals, systems or customer actions required before delivery can succeed. State who controls each dependency."
        }
      ],
      "columns": [
        "Capability",
        "Fit",
        "Effort",
        "Risk",
        "Mitigation"
      ],
      "examples": [
        [
          "ERP export integration",
          "Likely fit",
          "2 weeks estimate",
          "Unknown schema",
          "Technical spike"
        ]
      ],
      "action": "Publish feasibility assessment",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The product, skill or delivery capability needed to solve this part of the problem.",
        "The qualitative assessment of whether the capability or approach meets the relevant need and constraints.",
        "The estimated amount of work required, in a stated unit; person-days are not necessarily calendar days.",
        "A possible problem that could prevent success or increase cost or delay. State its consequence, not just its name.",
        "The concrete action that reduces a risk's likelihood or impact, including ownership where known."
      ],
      "outputHelp": "The output from “Check feasibility”, prepared by Pre-sales. It captures feasibility read per opportunity. Inspect each capability, estimate, risk and mitigation before declaring an opportunity feasible. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Delivery feasibility checklist. Each record captures Capability, Fit, Effort, Risk, Mitigation. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S05-P03",
        "actions": [
          "Read the proposed problem/offer and list required integrations, inputs, skills and customer responsibilities.",
          "Consult a delivery lead and comparable past projects; outline a credible technical approach.",
          "Estimate effort bands and list blocking access, security, data or performance risks with mitigations.",
          "Create a focused spike task for unknowns that could make delivery infeasible, or recommend skipping the opportunity."
        ],
        "completion": "A named delivery expert accepts the feasibility read with explicit dependencies; major unknowns are not hidden in a green score.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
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
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 5,
            "step": 1,
            "title": "opportunity frames",
            "fields": [
              "Problem to value",
              "What we would sell"
            ],
            "columns": [
              "Opportunity",
              "Linked pain",
              "Customer value",
              "Commercial shape"
            ],
            "purpose": "Reference the original Opportunity framing cards so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-2",
            "kind": "local",
            "stage": 5,
            "step": 2,
            "title": "opportunities with impact + evidence",
            "fields": [
              "Impact synthesis",
              "Benchmark limitations"
            ],
            "columns": [
              "Claim",
              "Evidence / benchmark",
              "Assumption",
              "Confidence"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Approved price basis; delivery capacity and rates; relevant historical win evidence or an explicitly labeled assumption.",
        "tools": [
          "docs",
          "draw",
          "issues",
          "meeting"
        ],
        "future": "Add delivery-review roles, dependency owners and spike/evidence links. Do not let a free-text feasible status replace technical review."
      },
      "input": "opportunities with impact + evidence"
    },
    {
      "number": 4,
      "title": "Model the money",
      "owner": "Finance/Sales",
      "output": "commercial model per opportunity",
      "activities": [
        "Estimates deal size, margin, cost to serve, time-to-value, and \"expected value\" = deal value x likelihood of winning.",
        "Labels the assumptions behind each number."
      ],
      "sourceLine": 49,
      "editor": {
        "kind": "calculator",
        "title": "Expected value & margin model",
        "instructions": "Model deal value, win probability, delivery and pursuit cost. Save alternative scenarios for comparison.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Commercial model calculator",
      "fields": [
        {
          "label": "Deal value (EUR)",
          "example": 48000,
          "type": "number",
          "options": [],
          "help": "Estimated revenue from the proposed deal in euros. Expected revenue multiplies this by win probability; delivery and pursuit costs are handled separately."
        },
        {
          "label": "Win probability (%)",
          "example": 25,
          "type": "number",
          "options": [],
          "help": "Estimated chance of winning the deal, from 0 to 100 percent. State the basis; optimism or customer politeness is not evidence of a win."
        },
        {
          "label": "Delivery cost (EUR)",
          "example": 18000,
          "type": "number",
          "options": [],
          "help": "Estimated cost to implement and serve the deal. Used to calculate margin and risk-adjusted contribution rather than revenue alone."
        },
        {
          "label": "Pursuit cost (EUR)",
          "example": 4000,
          "type": "number",
          "options": [],
          "help": "The cost of sales, discovery and presales effort needed to pursue the opportunity, whether or not it is won."
        },
        {
          "label": "Time to value (weeks)",
          "example": 8,
          "type": "number",
          "options": [],
          "help": "Estimated weeks until the customer starts receiving meaningful benefit. It may differ from the final project completion date."
        },
        {
          "label": "Financial assumptions",
          "example": "Fictional estimates; probability is not evidence of customer intent.",
          "type": "textarea",
          "options": [],
          "help": "The pricing, costs, probability and timing assumptions behind the commercial model. Record uncertainty and the source of each estimate."
        }
      ],
      "columns": [
        "Cost component",
        "Amount (EUR)",
        "Basis"
      ],
      "examples": [
        [
          "Implementation",
          "12000",
          "Estimated effort"
        ],
        [
          "Support",
          "6000",
          "Estimated annual effort"
        ]
      ],
      "action": "Calculate commercial model",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "A separate part of the delivery or service cost, such as implementation or support.",
        "The monetary amount for this record in euros. Distinguish your internal cost from the price charged to the customer.",
        "The assumption, rate, quantity or evidence used to arrive at this amount."
      ],
      "outputHelp": "The output from “Model the money”, prepared by Finance/Sales. It captures commercial model per opportunity. Model deal value, win probability, delivery and pursuit cost. Save alternative scenarios for comparison. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Expected value & margin model. Each record captures Cost component, Amount (EUR), Basis. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S05-P04",
        "actions": [
          "Open an approved pricing model and past comparable deals; estimate deal revenue, delivery cost, pursuit cost and time-to-value.",
          "Estimate win probability from relevant historical deals or explicitly document why no reliable historical rate exists.",
          "Calculate expected revenue = deal value × probability; calculate gross margin and contribution separately.",
          "For a simple pursuit comparison calculate (deal value − delivery cost) × probability − pursuit cost; label this an illustrative model rather than full discounted cash flow.",
          "Save low/base/high scenarios, assumptions, currency and estimate date, and ask finance to check the interpretation."
        ],
        "completion": "No optimistic probability masquerades as a fact; cost-to-serve and pursuit cost are not omitted and expected revenue is not profit.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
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
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 5,
            "step": 1,
            "title": "opportunity frames",
            "fields": [
              "Problem to value",
              "What we would sell"
            ],
            "columns": [
              "Opportunity",
              "Linked pain",
              "Customer value",
              "Commercial shape"
            ],
            "purpose": "Reference the original Opportunity framing cards so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-2",
            "kind": "local",
            "stage": 5,
            "step": 2,
            "title": "opportunities with impact + evidence",
            "fields": [
              "Impact synthesis",
              "Benchmark limitations"
            ],
            "columns": [
              "Claim",
              "Evidence / benchmark",
              "Assumption",
              "Confidence"
            ],
            "purpose": "Reference the original Impact and benchmark cards so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-3",
            "kind": "local",
            "stage": 5,
            "step": 3,
            "title": "feasibility read per opportunity",
            "fields": [
              "Technical approach",
              "Delivery dependencies"
            ],
            "columns": [
              "Capability",
              "Fit",
              "Effort",
              "Risk",
              "Mitigation"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Approved price basis; delivery capacity and rates; relevant historical win evidence or an explicitly labeled assumption.",
        "tools": [
          "sheets",
          "crm",
          "cost"
        ],
        "future": "Add formula/version tracking, historical-comparable links, assumption ranges and finance sign-off around the existing calculator."
      },
      "input": "feasibility read per opportunity"
    },
    {
      "number": 5,
      "title": "Score & decide pursue/skip",
      "owner": "Sales lead",
      "output": "a ranked list with go/no-go",
      "activities": [
        "Rates each opportunity on: evidence, business impact, feasibility, commercial potential, strategic fit, risk.",
        "Compares expected value to the effort of pursuing it.",
        "Judgment call: where to set the bar; which to pursue given limited time."
      ],
      "sourceLine": 54,
      "editor": {
        "kind": "scorecard",
        "title": "Pursuit investment scorecard",
        "instructions": "Compare evidence, impact, feasibility and commercial merit before a pursue/skip decision.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Pursuit portfolio decision",
      "fields": [
        {
          "label": "Pursuit threshold",
          "example": "Positive contribution, feasible delivery and a plausible buyer.",
          "type": "textarea",
          "options": [],
          "help": "The minimum evidence and commercial conditions required to invest more effort in the deal. Include resource limits and any deal-breaking gaps."
        },
        {
          "label": "Resource trade-off",
          "example": "Run one bounded discovery effort before allocating delivery staff.",
          "type": "textarea",
          "options": [],
          "help": "Which other work is delayed or forgone to pursue this opportunity. Explain the allocation of limited sales or delivery capacity."
        }
      ],
      "columns": [
        "Opportunity",
        "Evidence / 5",
        "Impact / 5",
        "Feasibility / 5",
        "Commercial / 5",
        "Decision"
      ],
      "examples": [
        [
          "Northstar invoice automation",
          "2",
          "4",
          "4",
          "3",
          "Pursue discovery only"
        ]
      ],
      "action": "Record pursuit decision",
      "choices": [
        "Pursue",
        "Skip",
        "Hold",
        "Needs rework"
      ],
      "columnHelp": [
        "The potential commercial engagement arising from a customer problem, rather than the problem alone.",
        "A 1–5 rating of the strength of support or confirmation. Higher requires clearer, more direct evidence, not stronger sales preference.",
        "A 1–5 rating of the size of the customer consequence or potential improvement, grounded in the stated impact assumptions.",
        "A 1–5 rating of how realistically the team can deliver the solution within the known constraints. Higher is more feasible.",
        "A 1–5 rating of the commercial attractiveness of the opportunity, considering value, margin and the effort needed to win it.",
        "The chosen outcome for this item after evaluating evidence and trade-offs. Keep the rationale and any conditions alongside it."
      ],
      "outputHelp": "The output from “Score & decide pursue/skip”, prepared by Sales lead. It captures a ranked list with go/no-go. Compare evidence, impact, feasibility and commercial merit before a pursue/skip decision. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Pursuit investment scorecard. Each record captures Opportunity, Evidence / 5, Impact / 5, Feasibility / 5, Commercial / 5, Decision. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S05-P05",
        "actions": [
          "Set a pursuit bar using available sales/delivery capacity, evidence strength and minimum commercial return.",
          "Score evidence, impact, feasibility, economics, strategic fit and risk using documented reasons.",
          "Compare pursuit effort and downside with expected value; set Pursue, Skip or Hold with specific conditions.",
          "Keep the full portfolio visible so several individually attractive deals do not collectively exceed capacity."
        ],
        "completion": "Hard feasibility or permission blockers cannot be outweighed by a numerical total; the resource decision is explicit.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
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
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 5,
            "step": 1,
            "title": "opportunity frames",
            "fields": [
              "Problem to value",
              "What we would sell"
            ],
            "columns": [
              "Opportunity",
              "Linked pain",
              "Customer value",
              "Commercial shape"
            ],
            "purpose": "Reference the original Opportunity framing cards so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-2",
            "kind": "local",
            "stage": 5,
            "step": 2,
            "title": "opportunities with impact + evidence",
            "fields": [
              "Impact synthesis",
              "Benchmark limitations"
            ],
            "columns": [
              "Claim",
              "Evidence / benchmark",
              "Assumption",
              "Confidence"
            ],
            "purpose": "Reference the original Impact and benchmark cards so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-3",
            "kind": "local",
            "stage": 5,
            "step": 3,
            "title": "feasibility read per opportunity",
            "fields": [
              "Technical approach",
              "Delivery dependencies"
            ],
            "columns": [
              "Capability",
              "Fit",
              "Effort",
              "Risk",
              "Mitigation"
            ],
            "purpose": "Reference the original Delivery feasibility checklist so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-4",
            "kind": "local",
            "stage": 5,
            "step": 4,
            "title": "commercial model per opportunity",
            "fields": [
              "Deal value (EUR)",
              "Win probability (%)",
              "Delivery cost (EUR)",
              "Pursuit cost (EUR)",
              "Time to value (weeks)",
              "Financial assumptions"
            ],
            "columns": [
              "Cost component",
              "Amount (EUR)",
              "Basis"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Approved price basis; delivery capacity and rates; relevant historical win evidence or an explicitly labeled assumption.",
        "tools": [
          "sheets",
          "crm",
          "meeting"
        ],
        "future": "Add portfolio capacity, strategic-fit/risk dimensions and pursue/skip/hold conditions per opportunity."
      },
      "input": "commercial model per opportunity"
    },
    {
      "number": 6,
      "title": "Challenge the optimism",
      "owner": "Reviewer",
      "output": "a validated ranking",
      "activities": [
        "Attacks rosy assumptions: \"That win rate is hopeful. You're double-counting value. This one will take twice as long.\"",
        "Adjusts the scores and confidence."
      ],
      "sourceLine": 60,
      "editor": {
        "kind": "compare",
        "title": "Optimistic vs. conservative case",
        "instructions": "Put original assumptions beside conservative estimates and record the action needed to resolve uncertainty.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Optimism challenge desk",
      "fields": [
        {
          "label": "Reviewer challenge",
          "example": "Win probability and savings are assumptions; do not double-count recovered hours.",
          "type": "textarea",
          "options": [],
          "help": "The skeptical questions raised against the team's conclusions. Identify optimistic assumptions, weak sources or overlooked alternatives."
        },
        {
          "label": "Adjusted recommendation",
          "example": "Keep pursuit cost capped until buyer validation.",
          "type": "textarea",
          "options": [],
          "help": "The recommendation after the skeptic's review. Explain what changed and whether effort, scope or confidence should be reduced."
        }
      ],
      "columns": [
        "Assumption",
        "Original",
        "Conservative case",
        "Required action"
      ],
      "examples": [
        [
          "Win probability",
          "25%",
          "15%",
          "Test buyer interest"
        ]
      ],
      "action": "Publish challenged ranking",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "A belief used in the estimate or recommendation that has not yet been verified. State how it affects the conclusion.",
        "The previous assumption or value before the reviewer challenged it, retained for comparison.",
        "A less optimistic value or scenario used to test whether the opportunity still makes sense under uncertainty.",
        "The concrete action needed to resolve an issue or move work forward. Make it specific enough to assign and verify."
      ],
      "outputHelp": "The output from “Challenge the optimism”, prepared by Reviewer. It captures a validated ranking. Put original assumptions beside conservative estimates and record the action needed to resolve uncertainty. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Optimistic vs. conservative case. Each record captures Assumption, Original, Conservative case, Required action. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S05-P06",
        "actions": [
          "Reopen model assumptions and ask which probability, benefit or timeline drives the recommendation.",
          "Replace optimistic inputs with a conservative plausible case and inspect whether the rank/decision changes.",
          "Check for double-counted benefits, unrealistic delivery reuse and pursuit costs incurred even when the deal is lost.",
          "Record adjusted assumptions and rationale; send the opportunity back to feasibility/modeling if the downside is unresolved."
        ],
        "completion": "The revised ranking survives a documented conservative test or is held/skipped; prior assumptions remain available.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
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
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-2",
            "kind": "local",
            "stage": 5,
            "step": 2,
            "title": "opportunities with impact + evidence",
            "fields": [
              "Impact synthesis",
              "Benchmark limitations"
            ],
            "columns": [
              "Claim",
              "Evidence / benchmark",
              "Assumption",
              "Confidence"
            ],
            "purpose": "Reference the original Impact and benchmark cards so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-3",
            "kind": "local",
            "stage": 5,
            "step": 3,
            "title": "feasibility read per opportunity",
            "fields": [
              "Technical approach",
              "Delivery dependencies"
            ],
            "columns": [
              "Capability",
              "Fit",
              "Effort",
              "Risk",
              "Mitigation"
            ],
            "purpose": "Reference the original Delivery feasibility checklist so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-4",
            "kind": "local",
            "stage": 5,
            "step": 4,
            "title": "commercial model per opportunity",
            "fields": [
              "Deal value (EUR)",
              "Win probability (%)",
              "Delivery cost (EUR)",
              "Pursuit cost (EUR)",
              "Time to value (weeks)",
              "Financial assumptions"
            ],
            "columns": [
              "Cost component",
              "Amount (EUR)",
              "Basis"
            ],
            "purpose": "Reference the original Expected value & margin model so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-5",
            "kind": "local",
            "stage": 5,
            "step": 5,
            "title": "a ranked list with go/no-go",
            "fields": [
              "Pursuit threshold",
              "Resource trade-off"
            ],
            "columns": [
              "Opportunity",
              "Evidence / 5",
              "Impact / 5",
              "Feasibility / 5",
              "Commercial / 5",
              "Decision"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Approved price basis; delivery capacity and rates; relevant historical win evidence or an explicitly labeled assumption.",
        "tools": [
          "sheets",
          "docs",
          "meeting"
        ],
        "future": "Add reviewer-controlled scenario comparisons and adjustment history linked to the same opportunity model."
      },
      "input": "a ranked list with go/no-go"
    },
    {
      "number": 7,
      "title": "Commit & package",
      "owner": "Sales lead",
      "output": "the opportunity brief for Stage 6",
      "activities": [
        "Picks the opportunities to pursue; records why.",
        "Packages for the next stage (Contact Discovery): the opportunity + the buying context (who would care about this)."
      ],
      "sourceLine": 65,
      "editor": {
        "kind": "document",
        "title": "Opportunity buying-context brief",
        "instructions": "Explain why to pursue, who cares and how to enter the account.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Opportunity buying-context brief",
      "fields": [
        {
          "label": "Pursuit rationale",
          "example": "Small discovery investment may reveal a viable finance automation deal.",
          "type": "textarea",
          "options": [],
          "help": "Why the opportunity is worth further investment. Connect customer impact, feasibility and commercial return to the next action."
        },
        {
          "label": "Buying context",
          "example": "Head of Finance owns process; CFO is potential economic buyer.",
          "type": "textarea",
          "options": [],
          "help": "Who owns the problem, who can fund a solution and how the company is likely to make a buying decision."
        },
        {
          "label": "Entry strategy",
          "example": "Find operational owner and technical evaluator before outreach.",
          "type": "textarea",
          "options": [],
          "help": "How to start a relevant, permission-aware conversation with the account. Identify the entry contact, value angle and order of approaches."
        }
      ],
      "columns": [
        "Opportunity",
        "Target role",
        "Why they care"
      ],
      "examples": [
        [
          "Invoice automation",
          "Head of Finance",
          "Team capacity and close speed"
        ]
      ],
      "action": "Commit opportunity brief",
      "choices": [
        "Pursue",
        "Skip",
        "Hold",
        "Needs rework"
      ],
      "columnHelp": [
        "The potential commercial engagement arising from a customer problem, rather than the problem alone.",
        "The buying function being sought or assigned, such as economic buyer, champion, evaluator or blocker. It may differ from the person's job title.",
        "How this item connects to the offering, customer problem or stakeholder's responsibilities. Record the link that makes investigation worthwhile."
      ],
      "outputHelp": "The output from “Commit & package”, prepared by Sales lead. It captures the opportunity brief for Stage 6. Explain why to pursue, who cares and how to enter the account. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Opportunity buying-context brief. Each record captures Opportunity, Target role, Why they care. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S05-P07",
        "actions": [
          "Confirm the reviewed pursuit decision and collect the exact pain, value, feasibility and commercial references used.",
          "Write a buying-context brief naming relevant committee functions without inventing specific people.",
          "State the entry strategy, allowed effort and unresolved questions for Contact Discovery.",
          "Publish only pursued opportunities into Stage 6; archive or nurture skipped/held ones with reasons."
        ],
        "completion": "Stage 6 knows the problem, plausible buyer functions and limits of the pursuit; no speculative budget is described as qualified.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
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
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 5,
            "step": 1,
            "title": "opportunity frames",
            "fields": [
              "Problem to value",
              "What we would sell"
            ],
            "columns": [
              "Opportunity",
              "Linked pain",
              "Customer value",
              "Commercial shape"
            ],
            "purpose": "Reference the original Opportunity framing cards so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-3",
            "kind": "local",
            "stage": 5,
            "step": 3,
            "title": "feasibility read per opportunity",
            "fields": [
              "Technical approach",
              "Delivery dependencies"
            ],
            "columns": [
              "Capability",
              "Fit",
              "Effort",
              "Risk",
              "Mitigation"
            ],
            "purpose": "Reference the original Delivery feasibility checklist so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-4",
            "kind": "local",
            "stage": 5,
            "step": 4,
            "title": "commercial model per opportunity",
            "fields": [
              "Deal value (EUR)",
              "Win probability (%)",
              "Delivery cost (EUR)",
              "Pursuit cost (EUR)",
              "Time to value (weeks)",
              "Financial assumptions"
            ],
            "columns": [
              "Cost component",
              "Amount (EUR)",
              "Basis"
            ],
            "purpose": "Reference the original Expected value & margin model so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-5",
            "kind": "local",
            "stage": 5,
            "step": 5,
            "title": "a ranked list with go/no-go",
            "fields": [
              "Pursuit threshold",
              "Resource trade-off"
            ],
            "columns": [
              "Opportunity",
              "Evidence / 5",
              "Impact / 5",
              "Feasibility / 5",
              "Commercial / 5",
              "Decision"
            ],
            "purpose": "Reference the original Pursuit investment scorecard so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-6",
            "kind": "local",
            "stage": 5,
            "step": 6,
            "title": "a validated ranking",
            "fields": [
              "Reviewer challenge",
              "Adjusted recommendation"
            ],
            "columns": [
              "Assumption",
              "Original",
              "Conservative case",
              "Required action"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Approved price basis; delivery capacity and rates; relevant historical win evidence or an explicitly labeled assumption.",
        "tools": [
          "docs",
          "crm"
        ],
        "future": "Add approved opportunity handoffs, committee-role templates and explicit effort/stop conditions for contact sourcing."
      },
      "input": "a validated ranking"
    }
  ],
  "sections": {
    "1": "| Role | Who they are | What they own |\n|------|--------------|---------------|\n| **Sales/commercial lead** | Owns the pipeline | Decides go/no-go |\n| **Solution/pre-sales** | Feasibility judge | Can we actually deliver this? |\n| **Finance/pricing** (optional) | Money person | Deal size, cost, margin |\n| **Reviewer** | The skeptic | Stops the team chasing bad deals |",
    "2": "**What starts the work:** the pain register from Pain-Point Identification (Stage 4).\n\n**What humans gather first:**\n- The pains, their evidence, and rough impact.\n- How we price and make money.\n- What we can realistically deliver and at what cost.\n- Historical win rates (\"we close about a quarter of these\").",
    "4": "```\nSales lead+Pre-sales --(opportunity frames)--> Pre-sales+Analyst --(impact+evidence)-->\nPre-sales --(feasibility)--> Finance/Sales --(commercial model)-->\nSales lead --(ranked go/no-go)--> Reviewer --(validated ranking)-->\nSales lead --(opportunity brief)--> STAGE 6\n```\n\n- **Into this stage:** the pain register (from Pain-Point Identification).\n- **Out of this stage:** qualified opportunities with a go/no-go and buying context, delivered to **Contact Discovery**.",
    "5": "1. **Real opportunity vs. interesting observation.**\n2. **Can we deliver this well** without pain.\n3. **Honest deal-size and win-rate estimates.**\n4. **Where to set the pursuit bar.**\n5. **Spotting over-optimism and double-counting.**\n6. **Prioritizing under limited time/resources.**",
    "6": "| Tools | Artifacts produced |\n|-------|--------------------|\n| Pain register, CRM | Opportunity frames |\n| Benchmarks, case studies | Impact + evidence |\n| Delivery experience | Feasibility read |\n| Pricing sheet, calculator | Commercial model |\n| Scoring spreadsheet | Ranked go/no-go list |\n| Pipeline review | Opportunity brief |",
    "7": "**\"Happy ears\" check** - the reviewer deflates optimistic win rates.\n- **Double-count check** - the same value claimed twice gets caught.\n- **Effort-vs-reward test** - avoids chasing tiny deals that cost a lot.\n- **Common failure modes:** inflated expected value, ignoring delivery cost, pursuing too many at once, confusing a pain with a budgeted priority.",
    "8": "| Human activity | Could become agent |\n|----------------|--------------------|\n| Framing opportunities | Intake agent |\n| Consolidating impact | Evidence agents |\n| Feasibility check | Feasibility agent |\n| Modeling the money | Commercial agent |\n| Scoring/deciding | Scoring agent |\n| Challenging optimism | Critic agent |\n| Committing/packaging | Reporting agent + human approval |\n\n> The commercial instinct of \"frame -> cost -> value -> expected value -> decide\" is a scoring pipeline with a mandatory human skeptic."
  },
  "branches": [
    {
      "fromStep": 6,
      "to": "S4",
      "condition": "Optimistic assumptions: remodel"
    },
    {
      "fromStep": 5,
      "to": "STOP",
      "condition": "Skip: archive opportunity"
    }
  ]
};
