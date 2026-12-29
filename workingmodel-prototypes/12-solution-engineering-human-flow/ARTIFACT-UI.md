# Solution Engineering — artifact creation interfaces

Every step has a working authoring tool, not just a description of the intended output.
Open `index.html#step-1` to read the artifact overview. The small creation-tool link opens `index.html#step-1/tool`. Each of the seven steps uses this same overview → tool → output pattern.

| Step | UI type | Artifact workspace | How the human uses it |
|---|---|---|---|
| 1. Assemble the brief | document | Solution design brief | Write functional/non-functional requirements, available components and acceptance criteria. |
| 2. Generate options | board | Solution option board | Compare configuration, custom and phased approaches with strengths and trade-offs on separate cards. |
| 3. Design the architecture | canvas | Architecture & integration designer | Add components and labeled connections, reposition nodes and inspect dependencies. Build a design artifact, not just a description. |
| 4. Estimate effort, cost & risk | calculator | Delivery effort & cost estimator | Adjust days, daily rate, contingency and schedule; save and compare estimation scenarios. |
| 5. Score & recommend | scorecard | Architecture trade-off matrix | Score requirement fit, non-functionals, cost, time-to-value and risk for each option. |
| 6. Technical review | review | Architecture review & spike checks | Review technical risks with severity, spike results and owners; unresolved risks remain visible. |
| 7. Package the design & hand off | document | Solution design document | Package the design, demo proof scope and remaining assumptions together with the architecture artifacts. |

All tools edit the same persisted workflow state. Draft Markdown export includes the entered fields, records and notes. Visual designs and prototypes persist nodes and explicit connections in the approved artifact; SVG exports are standalone. Record import maps actual upstream columns into selected target fields without silently overwriting current work. Human review is always separate from artifact creation.
