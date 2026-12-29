# Market Discovery — artifact creation interfaces

Every step has a working authoring tool, not just a description of the intended output.
Open `index.html#step-1` to read the artifact overview. The small creation-tool link opens `index.html#step-1/tool`. Each of the seven steps uses this same overview → tool → output pattern.

| Step | UI type | Artifact workspace | How the human uses it |
|---|---|---|---|
| 1. Kickoff & briefing | document | Market discovery brief | Write the offering, ideal customer and boundaries as a shareable one-page brief. |
| 2. Brainstorm candidate markets | board | Candidate market whiteboard | Add an idea card for each market; group by industry, function, use case or look-alike without filtering too early. |
| 3. Cluster & tidy into real segments | board | Segment clustering board | Bring in previous ideas, then group them into distinct, findable segments. Keep merged ideas in each segment card. |
| 4. Research each segment | evidence | Per-segment evidence library | Capture a claim, source, date and reliability for each segment. Separate estimates from facts. |
| 5. Compare & score the segments | scorecard | Weighted segment comparison | Rate each criterion, explain the score and adjust weights; each segment must total 100. |
| 6. Challenge the conclusions | review | Market review findings | Inspect the ranking beside each finding. Record severity, requested action and resolution before passing it on. |
| 7. Decide & commit | board | Tier decision board & target brief | Move segments into Tier A, B or C. Preserve a reason and a company-identification method for every decision. |

All tools edit the same persisted workflow state. Draft Markdown export includes the entered fields, records and notes. Visual designs and prototypes persist nodes and explicit connections in the approved artifact; SVG exports are standalone. Record import maps actual upstream columns into selected target fields without silently overwriting current work. Human review is always separate from artifact creation.
