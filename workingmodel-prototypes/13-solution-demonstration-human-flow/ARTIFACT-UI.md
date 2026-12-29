# Solution Demonstration — artifact creation interfaces

Every step has a working authoring tool, not just a description of the intended output.
Open `index.html#step-1` to read the artifact overview. The small creation-tool link opens `index.html#step-1/tool`. Each of the seven steps uses this same overview → tool → output pattern.

| Step | UI type | Artifact workspace | How the human uses it |
|---|---|---|---|
| 1. Plan the demo | planner | Audience & proof runbook | Plan proof scenarios by audience, acceptance criteria and safe environment. |
| 2. Build the prototype & materials | prototype | Click-through prototype builder | Create screens, edit their content, connect actions and run a local clickable walkthrough. Keep the build checklist attached. |
| 3. Dry run & QA | review | Demo rehearsal test runner | Review expected vs. observed results and record pass/fail/partial. Fix failures before the live demonstration. |
| 4. Deliver the demo | notebook | Demo presentation notes | Capture reactions, questions and follow-up without inventing customer enthusiasm or proof. |
| 5. Capture & analyze feedback | compare | Feedback-to-requirement cases | Match feedback to requirements and criteria, then document pass/fail/partial and the resulting action. |
| 6. Judge real fit | review | Fit and proof challenge queue | Review evidence and remaining objections before asserting that the solution fits. |
| 7. Report & hand off | document | Demonstration outcome report | Record proven value, remaining caveats and the next commercial step. |

All tools edit the same persisted workflow state. Draft Markdown export includes the entered fields, records and notes. Visual designs and prototypes persist nodes and explicit connections in the approved artifact; SVG exports are standalone. Record import maps actual upstream columns into selected target fields without silently overwriting current work. Human review is always separate from artifact creation.
