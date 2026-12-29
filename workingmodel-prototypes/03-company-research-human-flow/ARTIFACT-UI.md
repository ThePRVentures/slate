# Company Research — artifact creation interfaces

Every step has a working authoring tool, not just a description of the intended output.
Open `index.html#step-1` to read the artifact overview. The small creation-tool link opens `index.html#step-1/tool`. Each of the seven steps uses this same overview → tool → output pattern.

| Step | UI type | Artifact workspace | How the human uses it |
|---|---|---|---|
| 1. Plan the research | planner | Account research agenda | Assign research angles to sources and owners, then sequence the investigation within the time budget. |
| 2. Gather sources | evidence | Source-backed finding cards | Build a searchable finding library with source, publication date, type and credibility. |
| 3. Structure the facts | document | Company dossier editor | Write business, operations and organization sections. The fact register remains attached to the dossier. |
| 4. Make sense of it | compare | Conflicting-source comparison | Keep Source A and Source B visible together, record the chosen interpretation and retain uncertainty. |
| 5. Assess relevance to us | board | Operational relevance board | Organize operational hooks and next questions without implying that customer pain is confirmed. |
| 6. Fact-check | review | Fact-check queue | Review each claim against sources and freshness. Mark each check only after inspecting its evidence. |
| 7. Finalize the dossier | document | Final research dossier | Publish an executive summary, operational hooks and known unknowns backed by the research records. |

All tools edit the same persisted workflow state. Draft Markdown export includes the entered fields, records and notes. Visual designs and prototypes persist nodes and explicit connections in the approved artifact; SVG exports are standalone. Record import maps actual upstream columns into selected target fields without silently overwriting current work. Human review is always separate from artifact creation.
