# Customer Engagement — interactive dummy application

Source: `../../workingmodel/08-customer-engagement-human-flow.md` (unmodified; complete reference copy in `source.md`).

Open `index.html` from the local server described in the parent README. Slate opens each step with a clean, final-form artifact overview. Follow the small creation-tool link to edit fields, records and designs, then use Save & view artifact to return. Draft previews are not approvals. Example data is fictional and never signifies real research, outreach, consent, signatures, or implementation.

## Step coverage

| Step | Human owner | Output |
|---|---|---|
| 1. Decide the meeting goal | AE | an engagement plan |
| 2. Book the meeting | SDR | a confirmed meeting |
| 3. Build context & rapport angles | AE, with research | a context pack |
| 4. Prepare the briefing | AE / SE | a meeting brief |
| 5. Run the meeting | AE leads, SE assists | meeting notes |
| 6. Capture the outcome | AE | an engagement outcome |
| 7. Follow up & hand off | AE + Manager | the engagement record for Stage 9 |

## Diagrams

See `ARTIFACT-UI.md` for the seven step-specific authoring tools and instructions.

- `flowchart.html`: readable rendered chart, with links to steps.
- `flowchart.svg`: standalone vector chart; no internet or renderer required.
- `flowchart.mmd`: editable Mermaid diagram with approval gates and exception routes.

## Detailed workflow

```mermaid
flowchart TD
  IN(["Stage 8: incoming brief / previous stage artifact"])
  S1["1. Decide the meeting goal<br/>Owner: AE<br/>Output: an engagement plan"]
  G1{"Required inputs + records + human review complete?"}
  S2["2. Book the meeting<br/>Owner: SDR<br/>Output: a confirmed meeting"]
  G2{"Required inputs + records + human review complete?"}
  S3["3. Build context and rapport angles<br/>Owner: AE, with research<br/>Output: a context pack"]
  G3{"Required inputs + records + human review complete?"}
  S4["4. Prepare the briefing<br/>Owner: AE / SE<br/>Output: a meeting brief"]
  G4{"Required inputs + records + human review complete?"}
  S5["5. Run the meeting<br/>Owner: AE leads, SE assists<br/>Output: meeting notes"]
  G5{"Required inputs + records + human review complete?"}
  S6["6. Capture the outcome<br/>Owner: AE<br/>Output: an engagement outcome"]
  G6{"Required inputs + records + human review complete?"}
  S7["7. Follow up and hand off<br/>Owner: AE + Manager<br/>Output: the engagement record for Stage 9"]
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
  OUT(["Approved artifact to Stage 9"])
  HOLD(["Hold / nurture; do not advance"])
  STOP(["Stop / exclude; preserve evidence"])
  S2 -.->|"Reschedule"| S2
  S6 -.->|"Nurture"| HOLD
  S6 -.->|"Disqualify"| STOP
  classDef step fill:#f0f5ff,stroke:#4966dd,color:#17223b;
  class S1,S2,S3,S4,S5,S6,S7 step;
```

## Interaction notes

Load a fictional example into each step or enter your own dummy data. Save drafts freely; approve only after reviewing the input and source guidance. Approved outputs carry field values, table records, upstream lineage and review rationale. Later steps require current upstream approval; changing earlier work invalidates downstream approvals without deleting their records. Use the review/rework action to reopen prior work and retain history.

The final handoff is explicitly published to the next lifecycle application. All progress stays in this browser on this origin. Export JSON for a backup. Run the parent test suite for coverage and business-rule validation.
