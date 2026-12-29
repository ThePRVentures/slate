# Problem Discovery — artifact creation interfaces

Every step has a working authoring tool, not just a description of the intended output.
Open `index.html#step-1` to read the artifact overview. The small creation-tool link opens `index.html#step-1/tool`. Each of the seven steps uses this same overview → tool → output pattern.

| Step | UI type | Artifact workspace | How the human uses it |
|---|---|---|---|
| 1. Plan discovery | planner | Discovery interview plan | Choose stakeholders and session objectives; keep open questions and requested documents ready. |
| 2. Run sessions & collect inputs | notebook | Discovery session notepad | Capture notes with speaker, quote, process and session references. Do not mix observations with your inference. |
| 3. Map the current state | canvas | Current-state process designer | Create and connect process activities; label handoffs and delays. The record ledger captures owner, system and source. |
| 4. Extract problems & requirements | board | Requirements classification board | Sort requirement cards into must-have, nice-to-have or constraint and retain customer wording and source. |
| 5. Analyze gaps & prioritize | scorecard | Current-to-desired gap matrix | Compare the present state to the desired state, then score customer priority, evidence and fit. |
| 6. Challenge our understanding | review | Understanding review queue | Challenge unsupported assumptions, missing stakeholder views and incomplete closure plans. |
| 7. Synthesize & hand off | document | Discovery report editor | Synthesize current state, requirements and hypothesis reconciliation, carrying open gaps forward. |

All tools edit the same persisted workflow state. Draft Markdown export includes the entered fields, records and notes. Visual designs and prototypes persist nodes and explicit connections in the approved artifact; SVG exports are standalone. Record import maps actual upstream columns into selected target fields without silently overwriting current work. Human review is always separate from artifact creation.
