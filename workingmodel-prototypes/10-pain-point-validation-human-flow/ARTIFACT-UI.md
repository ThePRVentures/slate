# Pain-Point Validation — artifact creation interfaces

Every step has a working authoring tool, not just a description of the intended output.
Open `index.html#step-1` to read the artifact overview. The small creation-tool link opens `index.html#step-1/tool`. Each of the seven steps uses this same overview → tool → output pattern.

| Step | UI type | Artifact workspace | How the human uses it |
|---|---|---|---|
| 1. Pair hypotheses with evidence | compare | Hypothesis–evidence case files | Pair each original hypothesis with discovery evidence and keep missing evidence explicit. |
| 2. Weigh supporting vs. contradicting evidence | compare | Support and contradiction desk | Read both sides together; quote the customer and explain how strongly the evidence supports the claim. |
| 3. Decide the status | board | Validation verdict board | Move pains into Confirmed, Refined, Rejected or Need more evidence; attach reasons and sources. |
| 4. Refine & quantify the real pains | calculator | Customer impact quantification | Use customer wording and customer-reported time/cost data; do not silently treat estimates as observed facts. |
| 5. Prioritize the confirmed pains | scorecard | Validated pain scorecards | Rate confirmation, impact, urgency and fit while retaining the confirming stakeholder. |
| 6. Anti-bias challenge | review | Anti-bias review checklist | Check that counter-evidence is retained and cases are not confirmed simply to keep a deal alive. |
| 7. Report & hand off | document | Validation report editor | Record final statuses, reasoning, quantified impact and caveats for qualification. |

All tools edit the same persisted workflow state. Draft Markdown export includes the entered fields, records and notes. Visual designs and prototypes persist nodes and explicit connections in the approved artifact; SVG exports are standalone. Record import maps actual upstream columns into selected target fields without silently overwriting current work. Human review is always separate from artifact creation.
