# Customer Engagement — artifact creation interfaces

Every step has a working authoring tool, not just a description of the intended output.
Open `index.html#step-1` to read the artifact overview. The small creation-tool link opens `index.html#step-1/tool`. Each of the seven steps uses this same overview → tool → output pattern.

| Step | UI type | Artifact workspace | How the human uses it |
|---|---|---|---|
| 1. Decide the meeting goal | planner | Meeting agenda builder | Define the objective and participants. Build an ordered agenda around what the customer needs. |
| 2. Book the meeting | schedule | Meeting booking workspace | Choose a local meeting time, duration and timezone; track attendance and booking state. |
| 3. Build context & rapport angles | notebook | Rapport research notepad | Draft a natural opener, account context and anticipated questions using professional sources. |
| 4. Prepare the briefing | planner | Meeting running order | Build timed agenda items with owners; prepare talking points and open discovery questions. |
| 5. Run the meeting | notebook | Meeting notes & action pad | Capture notes and customer quotes on separate pages, timestamp observations, and assign follow-up actions. |
| 6. Capture the outcome | inbox | Engagement disposition desk | Read the captured outcome evidence, choose advance/nurture/disqualify, then write the follow-up. |
| 7. Follow up & hand off | document | Relationship & next-action brief | Write the manager review and a specific next action with an owner and date. |

All tools edit the same persisted workflow state. Draft Markdown export includes the entered fields, records and notes. Visual designs and prototypes persist nodes and explicit connections in the approved artifact; SVG exports are standalone. Record import maps actual upstream columns into selected target fields without silently overwriting current work. Human review is always separate from artifact creation.
