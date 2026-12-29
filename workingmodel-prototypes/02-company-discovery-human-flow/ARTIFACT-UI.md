# Company Discovery — artifact creation interfaces

Every step has a working authoring tool, not just a description of the intended output.
Open `index.html#step-1` to read the artifact overview. The small creation-tool link opens `index.html#step-1/tool`. Each of the seven steps uses this same overview → tool → output pattern.

| Step | UI type | Artifact workspace | How the human uses it |
|---|---|---|---|
| 1. Turn the segment into a search plan | planner | Source-by-source search plan | Plan queries and expected coverage for each source. Reorder searches to focus effort. |
| 2. Hunt for candidate companies | evidence | Company candidate capture | Record company, website, source and segment. Add multiple candidates without losing where they came from. |
| 3. Clean up & dedupe | compare | Company merge workbench | Compare identities side by side. Merge selected records into a canonical company while retaining aliases and reasons. |
| 4. Fill in the facts | evidence | Company fact cards | Fill one profile per company with size, location and must-have evidence; use Unknown when facts are unavailable. |
| 5. Filter & prioritize | scorecard | Company fit scorecards | Review filters and buying signals while rating fit. Comparison scores do not substitute for hard eligibility checks. |
| 6. Sanity-check the list | review | Company spot-check desk | Check company reality, segment fit and freshness against incoming records; preserve corrections. |
| 7. Approve & package | document | Approved target account pack | Write research instructions and include the chosen companies with tiers and reasons. |

All tools edit the same persisted workflow state. Draft Markdown export includes the entered fields, records and notes. Visual designs and prototypes persist nodes and explicit connections in the approved artifact; SVG exports are standalone. Record import maps actual upstream columns into selected target fields without silently overwriting current work. Human review is always separate from artifact creation.
