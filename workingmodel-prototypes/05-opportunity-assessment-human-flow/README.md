# Opportunity Assessment — interactive dummy application

Source: `../../workingmodel/05-opportunity-assessment-human-flow.md` (unmodified; complete reference copy in `source.md`).

Open `index.html` from the local server described in the parent README. Slate opens each step with a clean, final-form artifact overview. Follow the small creation-tool link to edit fields, records and designs, then use Save & view artifact to return. Draft previews are not approvals. Example data is fictional and never signifies real research, outreach, consent, signatures, or implementation.

## Step coverage

| Step | Human owner | Output |
|---|---|---|
| 1. Frame each pain as an opportunity | Sales lead + Pre-sales | opportunity frames |
| 2. Pull together impact & evidence | Pre-sales + Analyst | opportunities with impact + evidence |
| 3. Check feasibility | Pre-sales | feasibility read per opportunity |
| 4. Model the money | Finance/Sales | commercial model per opportunity |
| 5. Score & decide pursue/skip | Sales lead | a ranked list with go/no-go |
| 6. Challenge the optimism | Reviewer | a validated ranking |
| 7. Commit & package | Sales lead | the opportunity brief for Stage 6 |

## Diagrams

See `ARTIFACT-UI.md` for the seven step-specific authoring tools and instructions.

- `flowchart.html`: readable rendered chart, with links to steps.
- `flowchart.svg`: standalone vector chart; no internet or renderer required.
- `flowchart.mmd`: editable Mermaid diagram with approval gates and exception routes.

## Detailed workflow

```mermaid
flowchart TD
  IN(["Stage 5: incoming brief / previous stage artifact"])
  S1["1. Frame each pain as an opportunity<br/>Owner: Sales lead + Pre-sales<br/>Output: opportunity frames"]
  G1{"Required inputs + records + human review complete?"}
  S2["2. Pull together impact and evidence<br/>Owner: Pre-sales + Analyst<br/>Output: opportunities with impact + evidence"]
  G2{"Required inputs + records + human review complete?"}
  S3["3. Check feasibility<br/>Owner: Pre-sales<br/>Output: feasibility read per opportunity"]
  G3{"Required inputs + records + human review complete?"}
  S4["4. Model the money<br/>Owner: Finance/Sales<br/>Output: commercial model per opportunity"]
  G4{"Required inputs + records + human review complete?"}
  S5["5. Score and decide pursue/skip<br/>Owner: Sales lead<br/>Output: a ranked list with go/no-go"]
  G5{"Required inputs + records + human review complete?"}
  S6["6. Challenge the optimism<br/>Owner: Reviewer<br/>Output: a validated ranking"]
  G6{"Required inputs + records + human review complete?"}
  S7["7. Commit and package<br/>Owner: Sales lead<br/>Output: the opportunity brief for Stage 6"]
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
  OUT(["Approved artifact to Stage 6"])
  STOP(["Stop / exclude; preserve evidence"])
  S6 -.->|"Optimistic assumptions: remodel"| S4
  S5 -.->|"Skip: archive opportunity"| STOP
  classDef step fill:#f0f5ff,stroke:#4966dd,color:#17223b;
  class S1,S2,S3,S4,S5,S6,S7 step;
```

## Interaction notes

Load a fictional example into each step or enter your own dummy data. Save drafts freely; approve only after reviewing the input and source guidance. Approved outputs carry field values, table records, upstream lineage and review rationale. Later steps require current upstream approval; changing earlier work invalidates downstream approvals without deleting their records. Use the review/rework action to reopen prior work and retain history.

The final handoff is explicitly published to the next lifecycle application. All progress stays in this browser on this origin. Export JSON for a backup. Run the parent test suite for coverage and business-rule validation.
