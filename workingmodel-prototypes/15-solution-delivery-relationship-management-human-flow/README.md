# Solution Delivery & Relationship Management — interactive dummy application

Source: `../../workingmodel/15-solution-delivery-relationship-management-human-flow.md` (unmodified; complete reference copy in `source.md`).

Open `index.html` from the local server described in the parent README. Slate opens each step with a clean, final-form artifact overview. Follow the small creation-tool link to edit fields, records and designs, then use Save & view artifact to return. Draft previews are not approvals. Example data is fictional and never signifies real research, outreach, consent, signatures, or implementation.

## Step coverage

| Step | Human owner | Output |
|---|---|---|
| 1. Plan delivery & the account | PM + CSM | delivery plan + account plan |
| 2. Implement | Delivery team, in parallel streams | a working, accepted implementation |
| 3. Go live & drive adoption | PM + CSM | a live solution + adoption state |
| 4. Measure outcomes | CSM + analyst | an outcome report |
| 5. Manage the relationship & health | CSM | an account health read |
| 6. Spot risk & find expansion | Reviewer + AE | risk flags + expansion ideas |
| 7. Renew, get advocacy & loop back | AE + CSM | a relationship report + expansion hand-back that restarts the lifecycle |

## Diagrams

See `ARTIFACT-UI.md` for the seven step-specific authoring tools and instructions.

- `flowchart.html`: readable rendered chart, with links to steps.
- `flowchart.svg`: standalone vector chart; no internet or renderer required.
- `flowchart.mmd`: editable Mermaid diagram with approval gates and exception routes.

## Detailed workflow

```mermaid
flowchart TD
  IN(["Stage 15: incoming brief / previous stage artifact"])
  S1["1. Plan delivery and the account<br/>Owner: PM + CSM<br/>Output: delivery plan + account plan"]
  G1{"Required inputs + records + human review complete?"}
  S2["2. Implement<br/>Owner: Delivery team, in parallel streams<br/>Output: a working, accepted implementation"]
  G2{"Required inputs + records + human review complete?"}
  S3["3. Go live and drive adoption<br/>Owner: PM + CSM<br/>Output: a live solution + adoption state"]
  G3{"Required inputs + records + human review complete?"}
  S4["4. Measure outcomes<br/>Owner: CSM + analyst<br/>Output: an outcome report"]
  G4{"Required inputs + records + human review complete?"}
  S5["5. Manage the relationship and health<br/>Owner: CSM<br/>Output: an account health read"]
  G5{"Required inputs + records + human review complete?"}
  S6["6. Spot risk and find expansion<br/>Owner: Reviewer + AE<br/>Output: risk flags + expansion ideas"]
  G6{"Required inputs + records + human review complete?"}
  S7["7. Renew, get advocacy and loop back<br/>Owner: AE + CSM<br/>Output: a relationship report + expansion hand-back that restarts the lifecycle"]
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
  OUT(["Relationship maintained; expansion returns to Stage 4 / 5"])
  STAGE4(["Return to Stage 4"])
  STAGE5(["Return to Stage 5"])
  S5 -.->|"Low adoption: support and retrain"| S3
  S6 -.->|"Churn risk: recovery plan"| S5
  S7 -.->|"Expansion hypothesis: re-enter pain identification"| STAGE4
  S7 -.->|"Evidence-backed expansion: reassess opportunity"| STAGE5
  classDef step fill:#f0f5ff,stroke:#4966dd,color:#17223b;
  class S1,S2,S3,S4,S5,S6,S7 step;
```

## Interaction notes

Load a fictional example into each step or enter your own dummy data. Save drafts freely; approve only after reviewing the input and source guidance. Approved outputs carry field values, table records, upstream lineage and review rationale. Later steps require current upstream approval; changing earlier work invalidates downstream approvals without deleting their records. Use the review/rework action to reopen prior work and retain history.

The final handoff is explicitly published to the next lifecycle application. All progress stays in this browser on this origin. Export JSON for a backup. Run the parent test suite for coverage and business-rule validation.
