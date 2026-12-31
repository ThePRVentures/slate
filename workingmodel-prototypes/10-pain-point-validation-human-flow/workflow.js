window.WORKFLOW = {
  "number": 10,
  "slug": "10-pain-point-validation-human-flow",
  "title": "Pain-Point Validation",
  "goal": "Humans check the earlier problem guesses against what the customer actually told us - confirming, refining or rejecting each one, so we only build on real problems.",
  "sourceFile": "10-pain-point-validation-human-flow.md",
  "source": "# Pain-Point Validation - The Human Working Model\n\n> **Stage 10 of the Complete Customer Lifecycle**\n> **What it achieves:** Humans **check the earlier problem guesses against what the customer actually told us** - confirming, refining or rejecting each one, so we only build on real problems.\n\nDescribed so each human role can later become an independent agent.\n\n---\n\n## 1. The humans involved (roles)\n\n| Role | Who they are | What they own |\n|------|--------------|---------------|\n| **Account exec / consultant** | Owns the truth check | Decides confirmed vs. rejected |\n| **Solutions engineer / analyst** | Evidence matcher | Ties discovery evidence to each hypothesis |\n| **Reviewer / manager** | Anti-bias check | Stops us confirming what we want to hear |\n| **Customer** (indirectly) | The source | Their words are the evidence |\n\n---\n\n## 2. Trigger & inputs\n\n**What starts the work:** the discovery report (real problems + hypothesis mapping) from Problem Discovery (Stage 9).\n\n**What humans gather first:**\n- The original pain hypotheses (from Stage 4) and the discovery evidence (Stage 9).\n- What \"confirmed\" means for us (just stated? quantified? observed?).\n- Whose confirmation matters most (the economic buyer's word weighs more).\n\n---\n\n## 3. The human workflow, step by step\n\n### Step 1 - Pair hypotheses with evidence (AE + SE)\n- For each original hypothesis, gather the discovery evidence that relates to it. Flag hypotheses with no evidence at all.\n- **Produces:** a set of hypothesis-evidence cases. **Hands to:** matching.\n\n### Step 2 - Weigh supporting vs. contradicting evidence (SE)\n- For each case, lines up what supports the pain AND what contradicts it. Quotes the customer.\n- **Judgment call:** does a vague comment count as support, or not?\n- **Produces:** evidence-weighed cases. **Hands to:** status decision.\n\n### Step 3 - Decide the status (AE)\n- Marks each hypothesis: **Confirmed / Refined / Rejected / Need more evidence.**\n- **Judgment call:** calling it honestly against the \"confirmed\" bar.\n- **Produces:** statused cases. **Hands to:** refinement.\n\n### Step 4 - Refine & quantify the real pains (AE + SE)\n- For confirmed/refined pains, restates the problem in the customer's own words and quantifies impact using the discovery data (\"they said 3 people spend half their week on this\").\n- **Produces:** validated, quantified pains. **Hands to:** prioritization.\n\n### Step 5 - Prioritize the confirmed pains (AE)\n- Ranks by strength of confirmation, quantified impact, who confirmed it, urgency, and fit with our solution.\n- **Produces:** a ranked confirmed-pain list. **Hands to:** the reviewer.\n\n### Step 6 - Anti-bias challenge (Reviewer)\n- The key check: \"Are you confirming this because they said it, or because you wanted it? Is this one weak comment carrying a 'confirmed'? Did you ignore the contradicting bit?\"\n- Sends thin cases back; can route back to Problem Discovery if evidence is too weak.\n- **Produces:** a final validated pain set. **Hands to:** reporting.\n\n### Step 7 - Report & hand off (AE)\n- Writes the validation summary: confirmed / refined / rejected with reasons.\n- Packages the confirmed pains for the next stage (Opportunity Qualification).\n- **Produces:** the validation report for Stage 11.\n\n---\n\n## 4. Handoffs (who passes what to whom)\n\n```\nAE+SE --(hypothesis-evidence cases)--> SE --(evidence-weighed cases)-->\nAE --(statused cases)--> AE+SE --(validated quantified pains)-->\nAE --(ranked confirmed pains)--> Reviewer --(final validated set)-->\nAE --(validation report)--> STAGE 11\n```\n\n- **Into this stage:** hypotheses (Stage 4) + discovery evidence (Stage 9).\n- **Out of this stage:** confirmed/refined/rejected pains grounded in customer words, delivered to **Opportunity Qualification**.\n\n---\n\n## 5. The judgment calls (the hard-to-automate core)\n\n1. **Does vague support actually count** as evidence?\n2. **Calling status honestly** against the confirmed bar.\n3. **Restating the pain in the customer's own terms.**\n4. **Not ignoring contradicting evidence.**\n5. **Confirmation bias check** - want vs. reality.\n6. **When evidence is too thin** and we must go back.\n\n---\n\n## 6. Tools humans use & artifacts they produce\n\n| Tools | Artifacts produced |\n|-------|--------------------|\n| Discovery notes, hypothesis list | Hypothesis-evidence cases |\n| Transcript search | Evidence-weighed cases |\n| Status template | Statused cases (confirmed/refined/rejected) |\n| Impact math | Validated, quantified pains |\n| Scoring spreadsheet | Ranked confirmed pains |\n| Validation report | Validation report |\n\n---\n\n## 7. How humans catch mistakes (quality checks / failure modes)\n\n- **Anti-bias review** - the whole stage exists to stop wishful confirmation.\n- **Contradiction tracking** - counter-evidence is kept, not dropped.\n- **Loop back to discovery** - when a pain can't be honestly confirmed.\n- **Common failure modes:** confirming on one weak comment, ignoring \"but actually...\" signals, restating in our language not theirs, declaring confirmed to keep the deal alive.\n\n---\n\n## 8. Agent-conversion map\n\n| Human activity | Could become agent |\n|----------------|--------------------|\n| Pairing hypotheses + evidence | Intake agent |\n| Weighing support/contradiction | Matching agents |\n| Deciding status | Status agent |\n| Refining & quantifying | Refinement agent |\n| Prioritizing | Scoring agent |\n| Anti-bias challenge | Critic agent |\n| Reporting | Reporting agent |\n\n> The humans' explicit \"support vs. contradict, then status\" method is a textbook evidence-matching agent with a built-in bias critic.\n\n",
  "steps": [
    {
      "number": 1,
      "title": "Pair hypotheses with evidence",
      "owner": "AE + SE",
      "output": "a set of hypothesis-evidence cases",
      "activities": [
        "For each original hypothesis, gather the discovery evidence that relates to it. Flag hypotheses with no evidence at all."
      ],
      "sourceLine": 34,
      "editor": {
        "kind": "compare",
        "title": "Hypothesis–evidence case files",
        "instructions": "Pair each original hypothesis with discovery evidence and keep missing evidence explicit.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Hypothesis-to-evidence pairing",
      "fields": [
        {
          "label": "Confirmation standard",
          "example": "Direct customer statement plus quantified or observed support.",
          "type": "textarea",
          "options": [],
          "help": "The evidence needed to call a pain confirmed, such as direct statement, quantification or observation. Apply the same standard to each case."
        },
        {
          "label": "Whose confirmation matters",
          "example": "Process owner confirms workflow; economic buyer confirms priority.",
          "type": "textarea",
          "options": [],
          "help": "Which stakeholders can credibly confirm the workflow, its impact and its business priority. Different people may confirm different aspects."
        }
      ],
      "columns": [
        "Hypothesis ID",
        "Original hypothesis",
        "Discovery evidence",
        "Missing evidence"
      ],
      "examples": [
        [
          "PAIN-01",
          "Manual invoice matching",
          "Morgan demo quote; process map",
          "Measured baseline"
        ]
      ],
      "action": "Publish evidence cases",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "A stable reference used to link this item to sources, decisions and downstream artifacts. Keep it consistent when the wording changes.",
        "A testable guess about a customer problem. It remains a hypothesis until customer evidence confirms or refines it.",
        "Statements, observations or documents obtained during discovery that support or contradict the hypothesis.",
        "An unresolved weakness or missing fact. State precisely what prevents confidence or advancement."
      ],
      "outputHelp": "The output from “Pair hypotheses with evidence”, prepared by AE + SE. It captures a set of hypothesis-evidence cases. Pair each original hypothesis with discovery evidence and keep missing evidence explicit. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Hypothesis–evidence case files. Each record captures Hypothesis ID, Original hypothesis, Discovery evidence, Missing evidence. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S10-P01",
        "actions": [
          "Open the original Stage 4 pain register and latest Stage 9 discovery bundle together.",
          "Create one case per hypothesis ID; link every related quote, process observation and document.",
          "Record confirmation standard and whose process/budget perspective is relevant for this case.",
          "Mark hypotheses with no evidence as such rather than omitting them from the validation exercise."
        ],
        "completion": "Every original hypothesis has a traceable case, including unsupported ones; later wording cannot erase what was originally guessed.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 9,
            "step": 7,
            "title": "the discovery report for Stage 10",
            "fields": [
              "Current-state summary",
              "Requirements summary",
              "Hypothesis reconciliation"
            ],
            "columns": [
              "Original hypothesis",
              "Customer evidence",
              "Remaining gap"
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
        "supplies": "Confirmation standard agreed with the reviewer; direct customer evidence and authority of the confirming stakeholders.",
        "tools": [
          "docs",
          "sheets",
          "crm"
        ],
        "future": "Add many-to-many hypothesis/evidence links, missing-evidence flags and a required second input from Stage 4."
      },
      "input": "What starts the work: the discovery report (real problems + hypothesis mapping) from Problem Discovery (Stage 9).\n\nWhat humans gather first:\n- The original pain hypotheses (from Stage 4) and the discovery evidence (Stage 9).\n- What \"confirmed\" means for us (just stated? quantified? observed?).\n- Whose confirmation matters most (the economic buyer's word weighs more)."
    },
    {
      "number": 2,
      "title": "Weigh supporting vs. contradicting evidence",
      "owner": "SE",
      "output": "evidence-weighed cases",
      "activities": [
        "For each case, lines up what supports the pain AND what contradicts it. Quotes the customer.",
        "Judgment call: does a vague comment count as support, or not?"
      ],
      "sourceLine": 38,
      "editor": {
        "kind": "compare",
        "title": "Support and contradiction desk",
        "instructions": "Read both sides together; quote the customer and explain how strongly the evidence supports the claim.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Support vs. contradiction balance",
      "fields": [
        {
          "label": "Evidence weighing rationale",
          "example": "Direct owner statement supports pain, but hours are not yet measured.",
          "type": "textarea",
          "options": [],
          "help": "How supporting and contradicting evidence were evaluated. Explain source strength and why one interpretation is more credible."
        }
      ],
      "columns": [
        "Case",
        "Supporting quote",
        "Contradicting quote / absence",
        "Source",
        "Strength"
      ],
      "examples": [
        [
          "PAIN-01",
          "Three people spend half their week",
          "No time study supplied",
          "Demo workshop",
          "Moderate"
        ]
      ],
      "action": "Weigh both sides",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The hypothesis-evidence pairing being reviewed. Use a stable reference so the decision can be traced back to the original claim.",
        "The customer's exact words or a directly observed event supporting the case, attributed to its source.",
        "Customer wording or missing evidence that weakens the case. Lack of contradiction is not automatically proof of the pain.",
        "The traceable location of the evidence: a URL, document, transcript or identifiable record. A source reference alone does not make a claim verified.",
        "How strongly the available evidence supports the claim, or, in option comparison, the approach's advantage. Explain the basis in the record."
      ],
      "outputHelp": "The output from “Weigh supporting vs. contradicting evidence”, prepared by SE. It captures evidence-weighed cases. Read both sides together; quote the customer and explain how strongly the evidence supports the claim. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Support and contradiction desk. Each record captures Case, Supporting quote, Contradicting quote / absence, Source, Strength. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S10-P02",
        "actions": [
          "Search approved notes/transcripts for the process and hypothesis terms, then read the surrounding context.",
          "Put exact supporting quotes on one side and contradictory/limiting statements on the other, with speaker and timestamp.",
          "Assess directness and authority of the speaker; distinguish firsthand process facts from someone’s impression.",
          "Write a balanced conclusion and unresolved gaps without discarding inconvenient counter-evidence."
        ],
        "completion": "One vague comment is not enough for a strong status. A quote must retain the qualifiers that affect its meaning.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 9,
            "step": 7,
            "title": "the discovery report for Stage 10",
            "fields": [
              "Current-state summary",
              "Requirements summary",
              "Hypothesis reconciliation"
            ],
            "columns": [
              "Original hypothesis",
              "Customer evidence",
              "Remaining gap"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 10,
            "step": 1,
            "title": "a set of hypothesis-evidence cases",
            "fields": [
              "Confirmation standard",
              "Whose confirmation matters"
            ],
            "columns": [
              "Hypothesis ID",
              "Original hypothesis",
              "Discovery evidence",
              "Missing evidence"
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
        "supplies": "Confirmation standard agreed with the reviewer; direct customer evidence and authority of the confirming stakeholders.",
        "tools": [
          "docs",
          "sheets",
          "storage"
        ],
        "future": "Add contextual transcript search, excerpt anchors and side-by-side evidence weighing with reviewer annotations."
      },
      "input": "a set of hypothesis-evidence cases"
    },
    {
      "number": 3,
      "title": "Decide the status",
      "owner": "AE",
      "output": "statused cases",
      "activities": [
        "Marks each hypothesis: Confirmed / Refined / Rejected / Need more evidence.",
        "Judgment call: calling it honestly against the \"confirmed\" bar."
      ],
      "sourceLine": 43,
      "editor": {
        "kind": "board",
        "title": "Validation verdict board",
        "instructions": "Move pains into Confirmed, Refined, Rejected or Need more evidence; attach reasons and sources.",
        "groupColumn": 1,
        "lanes": [
          "Confirmed",
          "Refined",
          "Rejected",
          "Need more evidence"
        ],
        "merge": false
      },
      "workspace": "Validation verdict board",
      "fields": [
        {
          "label": "Pain status",
          "example": "Refined",
          "type": "select",
          "options": [
            "Confirmed",
            "Refined",
            "Rejected",
            "Need more evidence"
          ],
          "help": "The validation outcome: Confirmed, Refined, Rejected or Need more evidence. It describes evidence status, not sales enthusiasm."
        },
        {
          "label": "Status rationale",
          "example": "Refine the pain to exception matching; keep impact provisional.",
          "type": "textarea",
          "options": [],
          "help": "Why the chosen validation status is justified by the available evidence, including contradictions and remaining gaps."
        }
      ],
      "columns": [
        "Pain",
        "Status",
        "Reason",
        "Evidence reference"
      ],
      "examples": [
        [
          "PAIN-01",
          "Refined",
          "Exception work rather than all matching",
          "Demo workshop"
        ]
      ],
      "action": "Record validation status",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The specific customer difficulty being assessed. Describe the workflow and impact rather than naming a product feature.",
        "The current disposition of this item, such as pending, confirmed, refined or rejected. It must reflect the evidence and the workflow's allowed next action.",
        "The evidence or reasoning supporting this record's decision. Explain why, not just which option was chosen.",
        "The traceable location of the evidence: a URL, document, transcript or identifiable record. A source reference alone does not make a claim verified."
      ],
      "outputHelp": "The output from “Decide the status”, prepared by AE. It captures statused cases. Move pains into Confirmed, Refined, Rejected or Need more evidence; attach reasons and sources. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Validation verdict board. Each record captures Pain, Status, Reason, Evidence reference. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S10-P03",
        "actions": [
          "Compare each case to the written confirmation standard, not the desired sales outcome.",
          "Assign Confirmed, Refined, Rejected or Need more evidence and record a reason citing evidence.",
          "For Refined, write how the original hypothesis changed; for Rejected retain the disproving evidence.",
          "Route Need more evidence cases to a named question/session rather than passing them forward as confirmed."
        ],
        "completion": "Status is recorded per pain, not globally for the whole account; unsupported or rejected cases are excluded from pursuit scope.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 9,
            "step": 7,
            "title": "the discovery report for Stage 10",
            "fields": [
              "Current-state summary",
              "Requirements summary",
              "Hypothesis reconciliation"
            ],
            "columns": [
              "Original hypothesis",
              "Customer evidence",
              "Remaining gap"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 10,
            "step": 1,
            "title": "a set of hypothesis-evidence cases",
            "fields": [
              "Confirmation standard",
              "Whose confirmation matters"
            ],
            "columns": [
              "Hypothesis ID",
              "Original hypothesis",
              "Discovery evidence",
              "Missing evidence"
            ],
            "purpose": "Reference the original Hypothesis–evidence case files so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-2",
            "kind": "local",
            "stage": 10,
            "step": 2,
            "title": "evidence-weighed cases",
            "fields": [
              "Evidence weighing rationale"
            ],
            "columns": [
              "Case",
              "Supporting quote",
              "Contradicting quote / absence",
              "Source",
              "Strength"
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
        "supplies": "Confirmation standard agreed with the reviewer; direct customer evidence and authority of the confirming stakeholders.",
        "tools": [
          "sheets",
          "crm",
          "board"
        ],
        "future": "Add independent per-case status/reason/history and links to evidence. Existing single status field must not overwrite mixed case outcomes."
      },
      "input": "evidence-weighed cases"
    },
    {
      "number": 4,
      "title": "Refine & quantify the real pains",
      "owner": "AE + SE",
      "output": "validated, quantified pains",
      "activities": [
        "For confirmed/refined pains, restates the problem in the customer's own words and quantifies impact using the discovery data (\"they said 3 people spend half their week on this\")."
      ],
      "sourceLine": 48,
      "editor": {
        "kind": "calculator",
        "title": "Customer impact quantification",
        "instructions": "Use customer wording and customer-reported time/cost data; do not silently treat estimates as observed facts.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Customer-language impact model",
      "fields": [
        {
          "label": "Customer problem statement",
          "example": "Our analysts spend too much time matching invoice exceptions.",
          "type": "textarea",
          "options": [],
          "help": "The validated problem expressed in the customer's language, with its practical impact and affected workflow."
        },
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
          "label": "Measurement caveat",
          "example": "Customer-reported estimate in fictional scenario; not an observed result.",
          "type": "textarea",
          "options": [],
          "help": "Limitations of the impact figures, such as customer-reported estimates, small samples or an unmeasured baseline."
        }
      ],
      "columns": [
        "Pain",
        "Customer wording",
        "Quantification source"
      ],
      "examples": [
        [
          "PAIN-01",
          "Matching exceptions takes half our week",
          "Demo workshop"
        ]
      ],
      "action": "Quantify validated pains",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The specific customer difficulty being assessed. Describe the workflow and impact rather than naming a product feature.",
        "The customer's own description of the problem, kept distinct from seller language or assumed benefits.",
        "The traceable location of the evidence: a URL, document, transcript or identifiable record. A source reference alone does not make a claim verified."
      ],
      "outputHelp": "The output from “Refine & quantify the real pains”, prepared by AE + SE. It captures validated, quantified pains. Use customer wording and customer-reported time/cost data; do not silently treat estimates as observed facts. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Customer impact quantification. Each record captures Pain, Customer wording, Quantification source. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S10-P04",
        "actions": [
          "Rewrite supported pains in the customer’s words and preserve the confirming quote.",
          "Use customer-reported or observed inputs for people/time/cost; attach the measurement period and who supplied each number.",
          "Calculate impact in consistent units and keep confidence/range if inputs are estimates.",
          "Confirm the interpretation with the process owner and record whether it is measured, reported or still assumed."
        ],
        "completion": "A customer estimate is not relabeled as a time study. Rejected/pending cases do not gain quantified-confirmed status through arithmetic.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 9,
            "step": 7,
            "title": "the discovery report for Stage 10",
            "fields": [
              "Current-state summary",
              "Requirements summary",
              "Hypothesis reconciliation"
            ],
            "columns": [
              "Original hypothesis",
              "Customer evidence",
              "Remaining gap"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 10,
            "step": 1,
            "title": "a set of hypothesis-evidence cases",
            "fields": [
              "Confirmation standard",
              "Whose confirmation matters"
            ],
            "columns": [
              "Hypothesis ID",
              "Original hypothesis",
              "Discovery evidence",
              "Missing evidence"
            ],
            "purpose": "Reference the original Hypothesis–evidence case files so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-2",
            "kind": "local",
            "stage": 10,
            "step": 2,
            "title": "evidence-weighed cases",
            "fields": [
              "Evidence weighing rationale"
            ],
            "columns": [
              "Case",
              "Supporting quote",
              "Contradicting quote / absence",
              "Source",
              "Strength"
            ],
            "purpose": "Reference the original Support and contradiction desk so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-3",
            "kind": "local",
            "stage": 10,
            "step": 3,
            "title": "statused cases",
            "fields": [
              "Pain status",
              "Status rationale"
            ],
            "columns": [
              "Pain",
              "Status",
              "Reason",
              "Evidence reference"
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
        "supplies": "Confirmation standard agreed with the reviewer; direct customer evidence and authority of the confirming stakeholders.",
        "tools": [
          "sheets",
          "docs",
          "meeting"
        ],
        "future": "Add unit/source metadata and customer acknowledgment for impact inputs, keeping original estimates and refined versions."
      },
      "input": "statused cases"
    },
    {
      "number": 5,
      "title": "Prioritize the confirmed pains",
      "owner": "AE",
      "output": "a ranked confirmed-pain list",
      "activities": [
        "Ranks by strength of confirmation, quantified impact, who confirmed it, urgency, and fit with our solution."
      ],
      "sourceLine": 52,
      "editor": {
        "kind": "scorecard",
        "title": "Validated pain scorecards",
        "instructions": "Rate confirmation, impact, urgency and fit while retaining the confirming stakeholder.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Confirmed pain priority queue",
      "fields": [
        {
          "label": "Priority rationale",
          "example": "Customer ownership and direct support outweigh speculative secondary pains.",
          "type": "textarea",
          "options": [],
          "help": "Why a validated pain ranks ahead of others. Explain confirmation strength, urgency, impact and fit using the customer's priorities."
        }
      ],
      "columns": [
        "Pain",
        "Status",
        "Confirmation / 5",
        "Impact / 5",
        "Urgency / 5",
        "Fit / 5",
        "Confirmed by"
      ],
      "examples": [
        [
          "PAIN-01",
          "Refined",
          "4",
          "4",
          "4",
          "5",
          "Morgan — fictional process owner"
        ]
      ],
      "action": "Prioritize validated pains",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The specific customer difficulty being assessed. Describe the workflow and impact rather than naming a product feature.",
        "The current disposition of this item, such as pending, confirmed, refined or rejected. It must reflect the evidence and the workflow's allowed next action.",
        "A 1–5 rating of the strength of support or confirmation. Higher requires clearer, more direct evidence, not stronger sales preference.",
        "A 1–5 rating of the size of the customer consequence or potential improvement, grounded in the stated impact assumptions.",
        "A 1–5 rating of how soon the customer needs this resolved, based on deadlines or direct evidence.",
        "A 1–5 rating of how well the item meets the relevant offering, solution or non-functional needs. Higher is better; justify the rating.",
        "The stakeholder who supported the claim and their relevant authority or process knowledge."
      ],
      "outputHelp": "The output from “Prioritize the confirmed pains”, prepared by AE. It captures a ranked confirmed-pain list. Rate confirmation, impact, urgency and fit while retaining the confirming stakeholder. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Validated pain scorecards. Each record captures Pain, Status, Confirmation / 5, Impact / 5, Urgency / 5, Fit / 5, Confirmed by. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S10-P05",
        "actions": [
          "Filter to confirmed/refined cases and keep other cases in a separate retained register.",
          "Rate confirmation, impact, urgency and fit; include who confirmed the pain and whether they know the process directly.",
          "Compare the practical urgency and customer priority rather than sorting solely by estimated euros.",
          "Publish the ranked subset with explicit remaining measurement caveats."
        ],
        "completion": "Ranking does not pull unsupported pains back into the confirmed set or hide the difference between refined and fully confirmed.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 9,
            "step": 7,
            "title": "the discovery report for Stage 10",
            "fields": [
              "Current-state summary",
              "Requirements summary",
              "Hypothesis reconciliation"
            ],
            "columns": [
              "Original hypothesis",
              "Customer evidence",
              "Remaining gap"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-2",
            "kind": "local",
            "stage": 10,
            "step": 2,
            "title": "evidence-weighed cases",
            "fields": [
              "Evidence weighing rationale"
            ],
            "columns": [
              "Case",
              "Supporting quote",
              "Contradicting quote / absence",
              "Source",
              "Strength"
            ],
            "purpose": "Reference the original Support and contradiction desk so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-3",
            "kind": "local",
            "stage": 10,
            "step": 3,
            "title": "statused cases",
            "fields": [
              "Pain status",
              "Status rationale"
            ],
            "columns": [
              "Pain",
              "Status",
              "Reason",
              "Evidence reference"
            ],
            "purpose": "Reference the original Validation verdict board so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-4",
            "kind": "local",
            "stage": 10,
            "step": 4,
            "title": "validated, quantified pains",
            "fields": [
              "Customer problem statement",
              "People affected",
              "Hours per person per week",
              "Loaded hourly cost (EUR)",
              "Working weeks per year",
              "Measurement caveat"
            ],
            "columns": [
              "Pain",
              "Customer wording",
              "Quantification source"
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
        "supplies": "Confirmation standard agreed with the reviewer; direct customer evidence and authority of the confirming stakeholders.",
        "tools": [
          "sheets",
          "crm"
        ],
        "future": "Add status-aware rankings and stakeholder authority/priority context with score explanations."
      },
      "input": "validated, quantified pains"
    },
    {
      "number": 6,
      "title": "Anti-bias challenge",
      "owner": "Reviewer",
      "output": "a final validated pain set",
      "activities": [
        "The key check: \"Are you confirming this because they said it, or because you wanted it? Is this one weak comment carrying a 'confirmed'? Did you ignore the contradicting bit?\"",
        "Sends thin cases back; can route back to Problem Discovery if evidence is too weak."
      ],
      "sourceLine": 56,
      "editor": {
        "kind": "review",
        "title": "Anti-bias review checklist",
        "instructions": "Check that counter-evidence is retained and cases are not confirmed simply to keep a deal alive.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Anti-bias evidence review",
      "fields": [
        {
          "label": "Counter-evidence review",
          "example": "Do not drop the missing time study; keep the caveat in the report.",
          "type": "textarea",
          "options": [],
          "help": "An explicit check of information that weakens or contradicts the pain. Record how it affects the conclusion rather than discarding it."
        },
        {
          "label": "Reviewer verdict",
          "example": "Enough for bounded qualification, not a guaranteed ROI claim.",
          "type": "textarea",
          "options": [],
          "help": "The reviewer's reasoned judgment on the output's trustworthiness and readiness. State unresolved issues and what must happen next."
        }
      ],
      "columns": [
        "Case",
        "Bias risk",
        "Counter-evidence retained?",
        "Action"
      ],
      "examples": [
        [
          "PAIN-01",
          "Confirming a desired product fit",
          "Yes",
          "Measure baseline during pilot"
        ]
      ],
      "action": "Record final truth check",
      "choices": [
        "Advance",
        "More discovery",
        "Hold",
        "Needs rework"
      ],
      "columnHelp": [
        "The hypothesis-evidence pairing being reviewed. Use a stable reference so the decision can be traced back to the original claim.",
        "How likely the conclusion is to come from unsupported inference or wishful thinking rather than evidence.",
        "Whether contradictory evidence has been preserved and considered rather than removed to support a preferred conclusion.",
        "The concrete action needed to resolve an issue or move work forward. Make it specific enough to assign and verify."
      ],
      "outputHelp": "The output from “Anti-bias challenge”, prepared by Reviewer. It captures a final validated pain set. Check that counter-evidence is retained and cases are not confirmed simply to keep a deal alive. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Anti-bias review checklist. Each record captures Case, Bias risk, Counter-evidence retained?, Action. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S10-P06",
        "actions": [
          "Have a reviewer read the hypothesis before reading the seller’s conclusion, then inspect both sides of evidence.",
          "Look for selective quoting, weak confirmation and replacing customer wording with product language.",
          "Downgrade thin cases and specify missing evidence or another stakeholder to interview.",
          "Route unresolved cases back to Stage 9 and record the decision rather than approving to preserve pipeline momentum."
        ],
        "completion": "No case advances solely because the team wants it to. Contradictions and rejected cases are still auditable.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 9,
            "step": 7,
            "title": "the discovery report for Stage 10",
            "fields": [
              "Current-state summary",
              "Requirements summary",
              "Hypothesis reconciliation"
            ],
            "columns": [
              "Original hypothesis",
              "Customer evidence",
              "Remaining gap"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 10,
            "step": 1,
            "title": "a set of hypothesis-evidence cases",
            "fields": [
              "Confirmation standard",
              "Whose confirmation matters"
            ],
            "columns": [
              "Hypothesis ID",
              "Original hypothesis",
              "Discovery evidence",
              "Missing evidence"
            ],
            "purpose": "Reference the original Hypothesis–evidence case files so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-2",
            "kind": "local",
            "stage": 10,
            "step": 2,
            "title": "evidence-weighed cases",
            "fields": [
              "Evidence weighing rationale"
            ],
            "columns": [
              "Case",
              "Supporting quote",
              "Contradicting quote / absence",
              "Source",
              "Strength"
            ],
            "purpose": "Reference the original Support and contradiction desk so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-3",
            "kind": "local",
            "stage": 10,
            "step": 3,
            "title": "statused cases",
            "fields": [
              "Pain status",
              "Status rationale"
            ],
            "columns": [
              "Pain",
              "Status",
              "Reason",
              "Evidence reference"
            ],
            "purpose": "Reference the original Validation verdict board so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-4",
            "kind": "local",
            "stage": 10,
            "step": 4,
            "title": "validated, quantified pains",
            "fields": [
              "Customer problem statement",
              "People affected",
              "Hours per person per week",
              "Loaded hourly cost (EUR)",
              "Working weeks per year",
              "Measurement caveat"
            ],
            "columns": [
              "Pain",
              "Customer wording",
              "Quantification source"
            ],
            "purpose": "Reference the original Customer impact quantification so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-5",
            "kind": "local",
            "stage": 10,
            "step": 5,
            "title": "a ranked confirmed-pain list",
            "fields": [
              "Priority rationale"
            ],
            "columns": [
              "Pain",
              "Status",
              "Confirmation / 5",
              "Impact / 5",
              "Urgency / 5",
              "Fit / 5",
              "Confirmed by"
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
        "supplies": "Confirmation standard agreed with the reviewer; direct customer evidence and authority of the confirming stakeholders.",
        "tools": [
          "docs",
          "sheets",
          "meeting"
        ],
        "future": "Add anti-bias findings with case-level downgrade/rework, preventing invalidated cases from flowing into qualification."
      },
      "input": "a ranked confirmed-pain list"
    },
    {
      "number": 7,
      "title": "Report & hand off",
      "owner": "AE",
      "output": "the validation report for Stage 11",
      "activities": [
        "Writes the validation summary: confirmed / refined / rejected with reasons.",
        "Packages the confirmed pains for the next stage (Opportunity Qualification)."
      ],
      "sourceLine": 61,
      "editor": {
        "kind": "document",
        "title": "Validation report editor",
        "instructions": "Record final statuses, reasoning, quantified impact and caveats for qualification.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Pain validation handoff",
      "fields": [
        {
          "label": "Validation summary",
          "example": "PAIN-01 refined to manual exception matching; impact remains an estimate.",
          "type": "textarea",
          "options": [],
          "help": "The final confirmed, refined, rejected and pending pain outcomes, with reasons and the caveats qualification must retain."
        },
        {
          "label": "Rejected & pending cases",
          "example": "No supported compliance pain; do not include in commercial scope.",
          "type": "textarea",
          "options": [],
          "help": "Pains that did not meet the evidence standard or still need investigation. Keep them separate from validated problems being pursued."
        }
      ],
      "columns": [
        "Pain",
        "Final status",
        "Quantified impact",
        "Reason",
        "Next-stage caveat"
      ],
      "examples": [
        [
          "PAIN-01",
          "Refined",
          "EUR 138k/year estimated",
          "Customer statement",
          "Validate baseline before ROI commitment"
        ]
      ],
      "action": "Publish validation report",
      "choices": [
        "Advance",
        "More discovery",
        "Hold",
        "Needs rework"
      ],
      "columnHelp": [
        "The specific customer difficulty being assessed. Describe the workflow and impact rather than naming a product feature.",
        "The current disposition of this item, such as pending, confirmed, refined or rejected. It must reflect the evidence and the workflow's allowed next action.",
        "The size of the problem or benefit in stated units and a timeframe. Mark estimates and retain the assumptions behind them.",
        "The evidence or reasoning supporting this record's decision. Explain why, not just which option was chosen.",
        "Important context or uncertainty the next owner must retain so a draft, estimate or limited finding is not treated as certain."
      ],
      "outputHelp": "The output from “Report & hand off”, prepared by AE. It captures the validation report for Stage 11. Record final statuses, reasoning, quantified impact and caveats for qualification. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Validation report editor. Each record captures Pain, Final status, Quantified impact, Reason, Next-stage caveat. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S10-P07",
        "actions": [
          "Write a summary of all case statuses and reasons, with the supported subset clearly separated.",
          "Bundle original hypotheses, quotes, customer wording, impact calculations and reviewer decisions.",
          "Identify budget/authority questions that remain qualification gaps rather than declaring them solved by pain confirmation.",
          "Hand Stage 11 the approved confirmed/refined subset and preserve the rejected/pending appendix."
        ],
        "completion": "The receiving AE can audit why each pain is accepted and what still needs qualification; pain confirmation is not budget approval.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 9,
            "step": 7,
            "title": "the discovery report for Stage 10",
            "fields": [
              "Current-state summary",
              "Requirements summary",
              "Hypothesis reconciliation"
            ],
            "columns": [
              "Original hypothesis",
              "Customer evidence",
              "Remaining gap"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 10,
            "step": 1,
            "title": "a set of hypothesis-evidence cases",
            "fields": [
              "Confirmation standard",
              "Whose confirmation matters"
            ],
            "columns": [
              "Hypothesis ID",
              "Original hypothesis",
              "Discovery evidence",
              "Missing evidence"
            ],
            "purpose": "Reference the original Hypothesis–evidence case files so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-3",
            "kind": "local",
            "stage": 10,
            "step": 3,
            "title": "statused cases",
            "fields": [
              "Pain status",
              "Status rationale"
            ],
            "columns": [
              "Pain",
              "Status",
              "Reason",
              "Evidence reference"
            ],
            "purpose": "Reference the original Validation verdict board so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-4",
            "kind": "local",
            "stage": 10,
            "step": 4,
            "title": "validated, quantified pains",
            "fields": [
              "Customer problem statement",
              "People affected",
              "Hours per person per week",
              "Loaded hourly cost (EUR)",
              "Working weeks per year",
              "Measurement caveat"
            ],
            "columns": [
              "Pain",
              "Customer wording",
              "Quantification source"
            ],
            "purpose": "Reference the original Customer impact quantification so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-5",
            "kind": "local",
            "stage": 10,
            "step": 5,
            "title": "a ranked confirmed-pain list",
            "fields": [
              "Priority rationale"
            ],
            "columns": [
              "Pain",
              "Status",
              "Confirmation / 5",
              "Impact / 5",
              "Urgency / 5",
              "Fit / 5",
              "Confirmed by"
            ],
            "purpose": "Reference the original Validated pain scorecards so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-6",
            "kind": "local",
            "stage": 10,
            "step": 6,
            "title": "a final validated pain set",
            "fields": [
              "Counter-evidence review",
              "Reviewer verdict"
            ],
            "columns": [
              "Case",
              "Bias risk",
              "Counter-evidence retained?",
              "Action"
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
        "supplies": "Confirmation standard agreed with the reviewer; direct customer evidence and authority of the confirming stakeholders.",
        "tools": [
          "docs",
          "crm",
          "storage"
        ],
        "future": "Add per-case export filters and a qualification handoff linked to validated pain/evidence versions."
      },
      "input": "a final validated pain set"
    }
  ],
  "sections": {
    "1": "| Role | Who they are | What they own |\n|------|--------------|---------------|\n| **Account exec / consultant** | Owns the truth check | Decides confirmed vs. rejected |\n| **Solutions engineer / analyst** | Evidence matcher | Ties discovery evidence to each hypothesis |\n| **Reviewer / manager** | Anti-bias check | Stops us confirming what we want to hear |\n| **Customer** (indirectly) | The source | Their words are the evidence |",
    "2": "**What starts the work:** the discovery report (real problems + hypothesis mapping) from Problem Discovery (Stage 9).\n\n**What humans gather first:**\n- The original pain hypotheses (from Stage 4) and the discovery evidence (Stage 9).\n- What \"confirmed\" means for us (just stated? quantified? observed?).\n- Whose confirmation matters most (the economic buyer's word weighs more).",
    "4": "```\nAE+SE --(hypothesis-evidence cases)--> SE --(evidence-weighed cases)-->\nAE --(statused cases)--> AE+SE --(validated quantified pains)-->\nAE --(ranked confirmed pains)--> Reviewer --(final validated set)-->\nAE --(validation report)--> STAGE 11\n```\n\n- **Into this stage:** hypotheses (Stage 4) + discovery evidence (Stage 9).\n- **Out of this stage:** confirmed/refined/rejected pains grounded in customer words, delivered to **Opportunity Qualification**.",
    "5": "1. **Does vague support actually count** as evidence?\n2. **Calling status honestly** against the confirmed bar.\n3. **Restating the pain in the customer's own terms.**\n4. **Not ignoring contradicting evidence.**\n5. **Confirmation bias check** - want vs. reality.\n6. **When evidence is too thin** and we must go back.",
    "6": "| Tools | Artifacts produced |\n|-------|--------------------|\n| Discovery notes, hypothesis list | Hypothesis-evidence cases |\n| Transcript search | Evidence-weighed cases |\n| Status template | Statused cases (confirmed/refined/rejected) |\n| Impact math | Validated, quantified pains |\n| Scoring spreadsheet | Ranked confirmed pains |\n| Validation report | Validation report |",
    "7": "**Anti-bias review** - the whole stage exists to stop wishful confirmation.\n- **Contradiction tracking** - counter-evidence is kept, not dropped.\n- **Loop back to discovery** - when a pain can't be honestly confirmed.\n- **Common failure modes:** confirming on one weak comment, ignoring \"but actually...\" signals, restating in our language not theirs, declaring confirmed to keep the deal alive.",
    "8": "| Human activity | Could become agent |\n|----------------|--------------------|\n| Pairing hypotheses + evidence | Intake agent |\n| Weighing support/contradiction | Matching agents |\n| Deciding status | Status agent |\n| Refining & quantifying | Refinement agent |\n| Prioritizing | Scoring agent |\n| Anti-bias challenge | Critic agent |\n| Reporting | Reporting agent |\n\n> The humans' explicit \"support vs. contradict, then status\" method is a textbook evidence-matching agent with a built-in bias critic."
  },
  "branches": [
    {
      "fromStep": 6,
      "to": "STAGE9",
      "condition": "Thin evidence: return to Problem Discovery"
    },
    {
      "fromStep": 3,
      "to": "STOP",
      "condition": "Rejected pain: retain record, exclude from pursuit"
    }
  ]
};
