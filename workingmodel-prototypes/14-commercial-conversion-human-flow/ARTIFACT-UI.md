# Commercial Conversion — artifact creation interfaces

Every step has a working authoring tool, not just a description of the intended output.
Open `index.html#step-1` to read the artifact overview. The small creation-tool link opens `index.html#step-1/tool`. Each of the seven steps uses this same overview → tool → output pattern.

| Step | UI type | Artifact workspace | How the human uses it |
|---|---|---|---|
| 1. Assemble the deal file | document | Commercial deal file | Assemble agreed scope, demonstrated value, pricing basis and remaining objections. |
| 2. Handle objections & build the business case | calculator | ROI business-case worksheet | Compare benefit and first-year cost. Keep capacity recovery assumptions and objection responses visible. |
| 3. Write the proposal | document | Proposal document editor | Compose scope, deliverables and terms; preview the proposal with calculated discount pricing and package records. |
| 4. Get internal approvals & legal review | review | Internal approval checklist | Record legal, finance and discount review decisions. Local completion is not binding authorization. |
| 5. Negotiate | compare | Negotiation redline comparison | Keep customer request, our position, concession and approval reference side by side. |
| 6. Validate final terms | review | Final terms validation desk | Inspect scope, margin and required clauses before simulated closing. |
| 7. Close & hand off | signoff | Simulated signature pack | Review contract commitments and explicitly record both simulated signatures; no real contract is executed. |

All tools edit the same persisted workflow state. Draft Markdown export includes the entered fields, records and notes. Visual designs and prototypes persist nodes and explicit connections in the approved artifact; SVG exports are standalone. Record import maps actual upstream columns into selected target fields without silently overwriting current work. Human review is always separate from artifact creation.
