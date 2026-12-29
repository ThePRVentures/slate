# Customer Outreach — interactive dummy application

Source: `../../workingmodel/07-customer-outreach-human-flow.md` (unmodified; complete reference copy in `source.md`).

Open `index.html` from the local server described in the parent README. Slate opens each step with a clean, final-form artifact overview. Follow the small creation-tool link to edit fields, records and designs, then use Save & view artifact to return. Draft previews are not approvals. Example data is fictional and never signifies real research, outreach, consent, signatures, or implementation.

## Step coverage

| Step | Human owner | Output |
|---|---|---|
| 1. Plan the outreach | SDR + Account owner | an outreach plan |
| 2. Research each person for personalization | SDR | personalization notes |
| 3. Write the messages | SDR / Copy | draft messages |
| 4. Review for quality & compliance | Manager/Compliance | approved messages |
| 5. Schedule & send | SDR | a send log |
| 6. Monitor & triage replies | SDR | categorized responses |
| 7. Optimize & hand off | SDR + Account owner | the list of warm responders for Stage 8 |

## Diagrams

See `ARTIFACT-UI.md` for the seven step-specific authoring tools and instructions.

- `flowchart.html`: readable rendered chart, with links to steps.
- `flowchart.svg`: standalone vector chart; no internet or renderer required.
- `flowchart.mmd`: editable Mermaid diagram with approval gates and exception routes.

## Detailed workflow

```mermaid
flowchart TD
  IN(["Stage 7: incoming brief / previous stage artifact"])
  S1["1. Plan the outreach<br/>Owner: SDR + Account owner<br/>Output: an outreach plan"]
  G1{"Required inputs + records + human review complete?"}
  S2["2. Research each person for personalization<br/>Owner: SDR<br/>Output: personalization notes"]
  G2{"Required inputs + records + human review complete?"}
  S3["3. Write the messages<br/>Owner: SDR / Copy<br/>Output: draft messages"]
  G3{"Required inputs + records + human review complete?"}
  S4["4. Review for quality and compliance<br/>Owner: Manager/Compliance<br/>Output: approved messages"]
  G4{"Required inputs + records + human review complete?"}
  S5["5. Schedule and send<br/>Owner: SDR<br/>Output: a send log"]
  G5{"Required inputs + records + human review complete?"}
  S6["6. Monitor and triage replies<br/>Owner: SDR<br/>Output: categorized responses"]
  G6{"Required inputs + records + human review complete?"}
  S7["7. Optimize and hand off<br/>Owner: SDR + Account owner<br/>Output: the list of warm responders for Stage 8"]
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
  OUT(["Approved artifact to Stage 8"])
  HOLD(["Hold / nurture; do not advance"])
  STOP(["Stop / exclude; preserve evidence"])
  S4 -.->|"Quality or compliance fails: rewrite"| S3
  S6 -.->|"Reply / opt-out: stop sequence"| STOP
  S7 -.->|"No response: revise compliant messaging"| S3
  S7 -.->|"Not now: nurture; only interested responders advance"| HOLD
  classDef step fill:#f0f5ff,stroke:#4966dd,color:#17223b;
  class S1,S2,S3,S4,S5,S6,S7 step;
```

## Interaction notes

Load a fictional example into each step or enter your own dummy data. Save drafts freely; approve only after reviewing the input and source guidance. Approved outputs carry field values, table records, upstream lineage and review rationale. Later steps require current upstream approval; changing earlier work invalidates downstream approvals without deleting their records. Use the review/rework action to reopen prior work and retain history.

The final handoff is explicitly published to the next lifecycle application. All progress stays in this browser on this origin. Export JSON for a backup. Run the parent test suite for coverage and business-rule validation.
