# Company Discovery — interactive dummy application

Source: `../../workingmodel/02-company-discovery-human-flow.md` (unmodified; complete reference copy in `source.md`).

Open `index.html` from the local server described in the parent README. Slate opens each step with a clean, final-form artifact overview. Follow the small creation-tool link to edit fields, records and designs, then use Save & view artifact to return. Draft previews are not approvals. Example data is fictional and never signifies real research, outreach, consent, signatures, or implementation.

## Step coverage

| Step | Human owner | Output |
|---|---|---|
| 1. Turn the segment into a search plan | Sales lead + Researcher | a list of searches to run |
| 2. Hunt for candidate companies | Researcher, across many sources | a raw, messy list of candidates (often with duplicates) |
| 3. Clean up & dedupe | Data/ops person | a clean, unique company list |
| 4. Fill in the facts | Data person + Researcher | an enriched company list |
| 5. Filter & prioritize | Sales lead | a ranked, filtered list |
| 6. Sanity-check the list | Reviewer | a verified list |
| 7. Approve & package | Sales lead | the approved target company list for Stage 3 |

## Diagrams

See `ARTIFACT-UI.md` for the seven step-specific authoring tools and instructions.

- `flowchart.html`: readable rendered chart, with links to steps.
- `flowchart.svg`: standalone vector chart; no internet or renderer required.
- `flowchart.mmd`: editable Mermaid diagram with approval gates and exception routes.

## Detailed workflow

```mermaid
flowchart TD
  IN(["Stage 2: incoming brief / previous stage artifact"])
  S1["1. Turn the segment into a search plan<br/>Owner: Sales lead + Researcher<br/>Output: a list of searches to run"]
  G1{"Required inputs + records + human review complete?"}
  S2["2. Hunt for candidate companies<br/>Owner: Researcher, across many sources<br/>Output: a raw, messy list of candidates (often with duplicates)"]
  G2{"Required inputs + records + human review complete?"}
  S3["3. Clean up and dedupe<br/>Owner: Data/ops person<br/>Output: a clean, unique company list"]
  G3{"Required inputs + records + human review complete?"}
  S4["4. Fill in the facts<br/>Owner: Data person + Researcher<br/>Output: an enriched company list"]
  G4{"Required inputs + records + human review complete?"}
  S5["5. Filter and prioritize<br/>Owner: Sales lead<br/>Output: a ranked, filtered list"]
  G5{"Required inputs + records + human review complete?"}
  S6["6. Sanity-check the list<br/>Owner: Reviewer<br/>Output: a verified list"]
  G6{"Required inputs + records + human review complete?"}
  S7["7. Approve and package<br/>Owner: Sales lead<br/>Output: the approved target company list for Stage 3"]
  G7{"Required inputs + records + human review complete?"}
  IN --> S1
  S1 --> G1
  G1 -->|"No: correct this step"| S1
  G1 -->|"Yes: approve output"| S2
  S2 --> G2
  G2 -->|"No: correct this step"| S2
  G2 -->|"Yes: approve output"| S3
  S3 --> G3
  G3 -->|"No: correct this step"| S3
  G3 -->|"Yes: approve output"| S4
  S4 --> G4
  G4 -->|"No: correct this step"| S4
  G4 -->|"Yes: approve output"| S5
  S5 --> G5
  G5 -->|"No: correct this step"| S5
  G5 -->|"Yes: approve output"| S6
  S6 --> G6
  G6 -->|"No: correct this step"| S6
  G6 -->|"Yes: approve output"| S7
  S7 --> G7
  G7 -->|"No: correct this step"| S7
  G7 -->|"Yes: approve output"| OUT
  OUT(["Approved artifact to Stage 3"])
  S6 -.->|"Bad or stale candidates: recheck sources"| S2
  classDef step fill:#f0f5ff,stroke:#4966dd,color:#17223b;
  class S1,S2,S3,S4,S5,S6,S7 step;
```

## Interaction notes

Load a fictional example into each step or enter your own dummy data. Save drafts freely; approve only after reviewing the input and source guidance. Approved outputs carry field values, table records, upstream lineage and review rationale. Later steps require current upstream approval; changing earlier work invalidates downstream approvals without deleting their records. Use the review/rework action to reopen prior work and retain history.

The final handoff is explicitly published to the next lifecycle application. All progress stays in this browser on this origin. Export JSON for a backup. Run the parent test suite for coverage and business-rule validation.
