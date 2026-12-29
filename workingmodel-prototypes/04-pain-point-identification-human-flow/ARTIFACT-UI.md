# Pain-Point Identification — artifact creation interfaces

Every step has a working authoring tool, not just a description of the intended output.
Open `index.html#step-1` to read the artifact overview. The small creation-tool link opens `index.html#step-1/tool`. Each of the seven steps uses this same overview → tool → output pattern.

| Step | UI type | Artifact workspace | How the human uses it |
|---|---|---|---|
| 1. Load the context | canvas | Problem context map | Place company context, capabilities and operational hooks on a canvas; connect clues to areas worth investigating. |
| 2. Brainstorm likely pains | board | Pain hypothesis wall | Create category-based hypothesis cards with a clue and an alternative explanation. |
| 3. Find evidence for each pain | compare | Pain evidence balance | Keep supporting and contradicting signals side by side for every hypothesis. |
| 4. Estimate the mechanism & size | calculator | Pain impact worksheet | Adjust people, time, hourly cost and working weeks. The formula exposes the assumptions behind annual effort cost. |
| 5. Prioritize | scorecard | Pain prioritization matrix | Compare evidence, impact, fit, urgency and confidence; retain each score rather than only a total. |
| 6. Challenge the list | review | Hypothesis challenge queue | Challenge inflated impact and speculation. Retain or reject each pain explicitly and keep the hypothesis label. |
| 7. Record & package | document | Pain register & handoff brief | Write the register summary and validation questions alongside each evidence-linked pain. |

All tools edit the same persisted workflow state. Draft Markdown export includes the entered fields, records and notes. Visual designs and prototypes persist nodes and explicit connections in the approved artifact; SVG exports are standalone. Record import maps actual upstream columns into selected target fields without silently overwriting current work. Human review is always separate from artifact creation.
