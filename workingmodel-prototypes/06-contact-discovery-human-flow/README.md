# Contact Discovery — interactive dummy application

Source: `../../workingmodel/06-contact-discovery-human-flow.md` (unmodified; complete reference copy in `source.md`).

Open `index.html` from the local server described in the parent README. Slate opens each step with a clean, final-form artifact overview. Follow the small creation-tool link to edit fields, records and designs, then use Save & view artifact to return. Draft previews are not approvals. Example data is fictional and never signifies real research, outreach, consent, signatures, or implementation.

## Step coverage

| Step | Human owner | Output |
|---|---|---|
| 1. Define who we need | Account owner | a target profile |
| 2. Find the people | SDR / researcher | a list of candidate people |
| 3. Dedupe & attach to the account | Researcher/Ops | a clean people list |
| 4. Get & verify contact details | Ops | verified, compliant contacts |
| 5. Map the committee & prioritize | Account owner | a stakeholder map |
| 6. Check the targets | Reviewer | a verified stakeholder map |
| 7. Approve & package | Account owner | the stakeholder map for Stage 7 |

## Diagrams

See `ARTIFACT-UI.md` for the seven step-specific authoring tools and instructions.

- `flowchart.html`: readable rendered chart, with links to steps.
- `flowchart.svg`: standalone vector chart; no internet or renderer required.
- `flowchart.mmd`: editable Mermaid diagram with approval gates and exception routes.

## Detailed workflow

```mermaid
flowchart TD
  IN(["Stage 6: incoming brief / previous stage artifact"])
  S1["1. Define who we need<br/>Owner: Account owner<br/>Output: a target profile"]
  G1{"Required inputs + records + human review complete?"}
  S2["2. Find the people<br/>Owner: SDR / researcher<br/>Output: a list of candidate people"]
  G2{"Required inputs + records + human review complete?"}
  S3["3. Dedupe and attach to the account<br/>Owner: Researcher/Ops<br/>Output: a clean people list"]
  G3{"Required inputs + records + human review complete?"}
  S4["4. Get and verify contact details<br/>Owner: Ops<br/>Output: verified, compliant contacts"]
  G4{"Required inputs + records + human review complete?"}
  S5["5. Map the committee and prioritize<br/>Owner: Account owner<br/>Output: a stakeholder map"]
  G5{"Required inputs + records + human review complete?"}
  S6["6. Check the targets<br/>Owner: Reviewer<br/>Output: a verified stakeholder map"]
  G6{"Required inputs + records + human review complete?"}
  S7["7. Approve and package<br/>Owner: Account owner<br/>Output: the stakeholder map for Stage 7"]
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
  OUT(["Approved artifact to Stage 7"])
  STOP(["Stop / exclude; preserve evidence"])
  S4 -.->|"Suppressed / no legal basis: do not contact"| STOP
  S6 -.->|"Wrong or stale identity: source again"| S2
  classDef step fill:#f0f5ff,stroke:#4966dd,color:#17223b;
  class S1,S2,S3,S4,S5,S6,S7 step;
```

## Interaction notes

Load a fictional example into each step or enter your own dummy data. Save drafts freely; approve only after reviewing the input and source guidance. Approved outputs carry field values, table records, upstream lineage and review rationale. Later steps require current upstream approval; changing earlier work invalidates downstream approvals without deleting their records. Use the review/rework action to reopen prior work and retain history.

The final handoff is explicitly published to the next lifecycle application. All progress stays in this browser on this origin. Export JSON for a backup. Run the parent test suite for coverage and business-rule validation.
