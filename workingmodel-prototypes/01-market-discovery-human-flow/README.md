# Market Discovery — interactive dummy application

Source: `../../workingmodel/01-market-discovery-human-flow.md` (unmodified; complete reference copy in `source.md`).

Open `index.html` from the local server described in the parent README. Slate opens each step with a clean, final-form artifact overview. Follow the small creation-tool link to edit fields, records and designs, then use Save & view artifact to return. Draft previews are not approvals. Example data is fictional and never signifies real research, outreach, consent, signatures, or implementation.

## Step coverage

| Step | Human owner | Output |
|---|---|---|
| 1. Kickoff & briefing | Commercial lead | a one-page brief |
| 2. Brainstorm candidate markets | Analyst + Strategist, together | a long raw list (20-40 ideas) |
| 3. Cluster & tidy into real segments | Analyst | a clean list of ~8-15 defined segments |
| 4. Research each segment | Analyst + Data analyst, in parallel | a short evidence sheet per segment |
| 5. Compare & score the segments | Strategist + Lead | a ranked table |
| 6. Challenge the conclusions | Reviewer / skeptic | a critiqued, adjusted ranking |
| 7. Decide & commit | Commercial lead | the Market Discovery decision + a target brief for Stage 2 |

## Diagrams

See `ARTIFACT-UI.md` for the seven step-specific authoring tools and instructions.

- `flowchart.html`: readable rendered chart, with links to steps.
- `flowchart.svg`: standalone vector chart; no internet or renderer required.
- `flowchart.mmd`: editable Mermaid diagram with approval gates and exception routes.

## Detailed workflow

```mermaid
flowchart TD
  IN(["Stage 1: incoming brief / previous stage artifact"])
  S1["1. Kickoff and briefing<br/>Owner: Commercial lead<br/>Output: a one-page brief"]
  G1{"Required inputs + records + human review complete?"}
  S2["2. Brainstorm candidate markets<br/>Owner: Analyst + Strategist, together<br/>Output: a long raw list (20-40 ideas)"]
  G2{"Required inputs + records + human review complete?"}
  S3["3. Cluster and tidy into real segments<br/>Owner: Analyst<br/>Output: a clean list of ~8-15 defined segments"]
  G3{"Required inputs + records + human review complete?"}
  S4["4. Research each segment<br/>Owner: Analyst + Data analyst, in parallel<br/>Output: a short evidence sheet per segment"]
  G4{"Required inputs + records + human review complete?"}
  S5["5. Compare and score the segments<br/>Owner: Strategist + Lead<br/>Output: a ranked table"]
  G5{"Required inputs + records + human review complete?"}
  S6["6. Challenge the conclusions<br/>Owner: Reviewer / skeptic<br/>Output: a critiqued, adjusted ranking"]
  G6{"Required inputs + records + human review complete?"}
  S7["7. Decide and commit<br/>Owner: Commercial lead<br/>Output: the Market Discovery decision + a target brief for Stage 2"]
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
  OUT(["Approved artifact to Stage 2"])
  S6 -.->|"Weak evidence: research again"| S4
  classDef step fill:#f0f5ff,stroke:#4966dd,color:#17223b;
  class S1,S2,S3,S4,S5,S6,S7 step;
```

## Interaction notes

Load a fictional example into each step or enter your own dummy data. Save drafts freely; approve only after reviewing the input and source guidance. Approved outputs carry field values, table records, upstream lineage and review rationale. Later steps require current upstream approval; changing earlier work invalidates downstream approvals without deleting their records. Use the review/rework action to reopen prior work and retain history.

The final handoff is explicitly published to the next lifecycle application. All progress stays in this browser on this origin. Export JSON for a backup. Run the parent test suite for coverage and business-rule validation.
