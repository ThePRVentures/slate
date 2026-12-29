# Customer Outreach — artifact creation interfaces

Every step has a working authoring tool, not just a description of the intended output.
Open `index.html#step-1` to read the artifact overview. The small creation-tool link opens `index.html#step-1/tool`. Each of the seven steps uses this same overview → tool → output pattern.

| Step | UI type | Artifact workspace | How the human uses it |
|---|---|---|---|
| 1. Plan the outreach | planner | Outreach cadence timeline | Order touches by day and channel with a purpose for each; retain timing and volume guardrails. |
| 2. Research each person for personalization | evidence | Professional personalization cards | Collect relevant professional hooks, their sources and the connection to the proposed pain. |
| 3. Write the messages | message | Outreach message writing desk | Write a subject and sequence messages, preview the exact copy, and include opt-out instructions. |
| 4. Review for quality & compliance | review | Copy & compliance review | Check factual claims, tone and opt-out language beside the draft messages. |
| 5. Schedule & send | schedule | Simulated send schedule | Set a local date/time and timezone; inspect recipients and suppression state. Nothing is actually sent. |
| 6. Monitor & triage replies | inbox | Response triage desk | Read the reply and select its intent; any reply stops the sequence, and only explicit interest advances. |
| 7. Optimize & hand off | document | Warm responder handoff | Prepare a conversation brief with intent, context and the next owner. |

All tools edit the same persisted workflow state. Draft Markdown export includes the entered fields, records and notes. Visual designs and prototypes persist nodes and explicit connections in the approved artifact; SVG exports are standalone. Record import maps actual upstream columns into selected target fields without silently overwriting current work. Human review is always separate from artifact creation.
