# Pain-Point Identification — interactive dummy application

Source: `../../workingmodel/04-pain-point-identification-human-flow.md` (unmodified; complete reference copy in `source.md`).

Open `index.html` from the local server described in the parent README. Slate opens each step with a clean, final-form artifact overview. Follow the small creation-tool link to edit fields, records and designs, then use Save & view artifact to return. Draft previews are not approvals. Example data is fictional and never signifies real research, outreach, consent, signatures, or implementation.

## Step coverage

| Step | Human owner | Output |
|---|---|---|
| 1. Load the context | Account owner + Expert | a shared understanding of where to look |
| 2. Brainstorm likely pains | Expert + Account owner | a list of candidate pains |
| 3. Find evidence for each pain | Analyst | pains with evidence attached |
| 4. Estimate the mechanism & size | Expert | pains with mechanism + rough impact |
| 5. Prioritize | Expert + Account owner | a ranked pain list |
| 6. Challenge the list | Reviewer | a validated, flagged pain list |
| 7. Record & package | Account owner | the pain register for Stage 5 |

## Diagrams

See `ARTIFACT-UI.md` for the seven step-specific authoring tools and instructions.

- `flowchart.html`: readable rendered chart, with links to steps.
- `flowchart.svg`: standalone vector chart; no internet or renderer required.
- `flowchart.mmd`: editable Mermaid diagram with approval gates and exception routes.

## Detailed workflow

```mermaid
flowchart TD
  IN(["Stage 4: incoming brief / previous stage artifact"])
  S1["1. Load the context<br/>Owner: Account owner + Expert<br/>Output: a shared understanding of where to look"]
  G1{"Required inputs + records + human review complete?"}
  S2["2. Brainstorm likely pains<br/>Owner: Expert + Account owner<br/>Output: a list of candidate pains"]
  G2{"Required inputs + records + human review complete?"}
  S3["3. Find evidence for each pain<br/>Owner: Analyst<br/>Output: pains with evidence attached"]
  G3{"Required inputs + records + human review complete?"}
  S4["4. Estimate the mechanism and size<br/>Owner: Expert<br/>Output: pains with mechanism + rough impact"]
  G4{"Required inputs + records + human review complete?"}
  S5["5. Prioritize<br/>Owner: Expert + Account owner<br/>Output: a ranked pain list"]
  G5{"Required inputs + records + human review complete?"}
  S6["6. Challenge the list<br/>Owner: Reviewer<br/>Output: a validated, flagged pain list"]
  G6{"Required inputs + records + human review complete?"}
  S7["7. Record and package<br/>Owner: Account owner<br/>Output: the pain register for Stage 5"]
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
  OUT(["Approved artifact to Stage 5"])
  S6 -.->|"Speculation or inflated impact: revisit evidence"| S3
  classDef step fill:#f0f5ff,stroke:#4966dd,color:#17223b;
  class S1,S2,S3,S4,S5,S6,S7 step;
```

## Interaction notes

Load a fictional example into each step or enter your own dummy data. Save drafts freely; approve only after reviewing the input and source guidance. Approved outputs carry field values, table records, upstream lineage and review rationale. Later steps require current upstream approval; changing earlier work invalidates downstream approvals without deleting their records. Use the review/rework action to reopen prior work and retain history.

The final handoff is explicitly published to the next lifecycle application. All progress stays in this browser on this origin. Export JSON for a backup. Run the parent test suite for coverage and business-rule validation.
