# Solution Demonstration — interactive dummy application

Source: `../../workingmodel/13-solution-demonstration-human-flow.md` (unmodified; complete reference copy in `source.md`).

Open `index.html` from the local server described in the parent README. Slate opens each step with a clean, final-form artifact overview. Follow the small creation-tool link to edit fields, records and designs, then use Save & view artifact to return. Draft previews are not approvals. Example data is fictional and never signifies real research, outreach, consent, signatures, or implementation.

## Step coverage

| Step | Human owner | Output |
|---|---|---|
| 1. Plan the demo | SE + AE | a demo plan |
| 2. Build the prototype & materials | SE + Dev | demo artifacts |
| 3. Dry run & QA | SE + Reviewer | a validated demo |
| 4. Deliver the demo | AE + SE, with the customer | session notes (reactions + questions) |
| 5. Capture & analyze feedback | SE + AE | a feedback analysis |
| 6. Judge real fit | Reviewer + AE | a demo outcome + open objections |
| 7. Report & hand off | AE | the demo outcome for Stage 14 |

## Diagrams

See `ARTIFACT-UI.md` for the seven step-specific authoring tools and instructions.

- `flowchart.html`: readable rendered chart, with links to steps.
- `flowchart.svg`: standalone vector chart; no internet or renderer required.
- `flowchart.mmd`: editable Mermaid diagram with approval gates and exception routes.

## Detailed workflow

```mermaid
flowchart TD
  IN(["Stage 13: incoming brief / previous stage artifact"])
  S1["1. Plan the demo<br/>Owner: SE + AE<br/>Output: a demo plan"]
  G1{"Required inputs + records + human review complete?"}
  S2["2. Build the prototype and materials<br/>Owner: SE + Dev<br/>Output: demo artifacts"]
  G2{"Required inputs + records + human review complete?"}
  S3["3. Dry run and QA<br/>Owner: SE + Reviewer<br/>Output: a validated demo"]
  G3{"Required inputs + records + human review complete?"}
  S4["4. Deliver the demo<br/>Owner: AE + SE, with the customer<br/>Output: session notes (reactions + questions)"]
  G4{"Required inputs + records + human review complete?"}
  S5["5. Capture and analyze feedback<br/>Owner: SE + AE<br/>Output: a feedback analysis"]
  G5{"Required inputs + records + human review complete?"}
  S6["6. Judge real fit<br/>Owner: Reviewer + AE<br/>Output: a demo outcome + open objections"]
  G6{"Required inputs + records + human review complete?"}
  S7["7. Report and hand off<br/>Owner: AE<br/>Output: the demo outcome for Stage 14"]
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
  OUT(["Approved artifact to Stage 14"])
  STAGE12(["Return to Stage 12"])
  S7 -.->|"Re-demo: rebuild and repeat QA"| S2
  S7 -.->|"Fit not proven: return to engineering"| STAGE12
  classDef step fill:#f0f5ff,stroke:#4966dd,color:#17223b;
  class S1,S2,S3,S4,S5,S6,S7 step;
```

## Interaction notes

Load a fictional example into each step or enter your own dummy data. Save drafts freely; approve only after reviewing the input and source guidance. Approved outputs carry field values, table records, upstream lineage and review rationale. Later steps require current upstream approval; changing earlier work invalidates downstream approvals without deleting their records. Use the review/rework action to reopen prior work and retain history.

The final handoff is explicitly published to the next lifecycle application. All progress stays in this browser on this origin. Export JSON for a backup. Run the parent test suite for coverage and business-rule validation.
