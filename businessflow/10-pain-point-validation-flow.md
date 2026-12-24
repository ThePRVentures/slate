# Pain-Point Validation - Agent Flow & Harness

> **Phase 10 of the Complete Customer Lifecycle**
> **Goal:** Confirm, reject or refine the previously identified problem hypotheses - turning hypotheses + discovery evidence into a **validated problem set with customer-confirmed status** ready for Phase 11 (Opportunity Qualification).

This document covers:

1. [User inputs required](#1-user-inputs-required)
2. [Step-by-step breakdown](#2-step-by-step-breakdown)
3. [The agent harness / orchestration architecture](#3-agent-harness--orchestration-architecture)
4. [Flow diagram (Mermaid)](#4-flow-diagram)

---

## 1. User Inputs Required

Pain-Point Validation is **auto-fed from Phase 9** and reconciles original hypotheses (Phase 4) against real discovery evidence.

### Tier 1 - Minimum viable input (at least ONE required)

| Input | Description | Example |
|-------|-------------|---------|
| **Validation handoff** | Discovery problems + hypothesis mapping from Phase 9 | `ValidationHandoff` object |
| **Hypotheses + evidence** | Standalone pain hypotheses + customer evidence | Phase 4 pains + call notes |

### Tier 2 - Refinement input (optional, improves precision)

| Input | Description | Example |
|-------|-------------|---------|
| **Validation criteria** | What counts as confirmed | "Customer stated + quantified" |
| **Quantification targets** | Metrics to confirm impact | "Hours/week, EUR/year" |
| **Confidence thresholds** | Min evidence to confirm/reject | "Confirm >= 0.7" |
| **Stakeholder weighting** | Whose confirmation matters most | "Economic buyer confirmation = x2" |

### Tier 3 - Strategic input (optional, shapes weights)

| Input | Description |
|-------|-------------|
| **Strictness** | Conservative vs. lenient confirmation |
| **Refine vs. drop policy** | When to refine vs. reject |
| **Prioritization lens** | Which pains matter for the deal |

### Input contract (schema the harness validates against)

```json
{
  "validation_handoff": { "customer_problems": [], "problems_vs_hypotheses": [] },
  "hypotheses": [],
  "evidence": [],
  "validation_criteria": "stated | quantified | observed",
  "quantification_targets": ["string"],
  "confidence_thresholds": { "confirm": 0.7, "reject": 0.3 },
  "stakeholder_weighting": {}
}
```

> The **Intake Agent** pairs each hypothesis with its discovery evidence to form `ValidationCases[]`.


## 2. Step-by-Step Breakdown

Pain-Point Validation runs as a **7-step pipeline**.

### Step 1 - Case Assembly
- **Input:** Phase 9 handoff (problems + hypothesis mapping).
- **Actions:** Pair each original hypothesis with the discovery problems/evidence that relate to it; flag hypotheses with no evidence.
- **Artifact:** `ValidationCases[]`.
- **Exit gate:** Every hypothesis has a case (with or without evidence).

### Step 2 - Evidence Matching (fan-out)
- **Input:** `ValidationCases[]`.
- **Actions (parallel per case):** Match customer statements, metrics, and observed workarounds to each hypothesis; weigh supporting vs. contradicting evidence; cite source turns.
- **Artifact:** `MatchedCases[]`.
- **Exit gate:** Each case has supporting and/or contradicting evidence tallied.

### Step 3 - Confirmation Status Determination
- **Input:** `MatchedCases[]`.
- **Actions:** Assign a status per hypothesis against the confidence thresholds: **Confirmed / Refined / Rejected / Needs-more-evidence**.
- **Artifact:** `StatusedCases[]`.
- **Exit gate:** Each hypothesis has a status with a reason.

### Step 4 - Refinement & Impact Quantification
- **Input:** `StatusedCases[]`.
- **Actions:** For confirmed/refined pains, restate the problem in the customer's terms and quantify impact using discovery metrics; update affected stakeholders.
- **Artifact:** `ValidatedPains[]` (with quantified impact).
- **Exit gate:** Confirmed pains have a customer-grounded statement + impact.

### Step 5 - Prioritization Scoring
- **Input:** `ValidatedPains[]`.
- **Actions:** Score confirmed pains on a weighted rubric:

  | Dimension | What it measures |
  |-----------|------------------|
  | **Confirmation strength** | Quality of customer confirmation |
  | **Quantified impact** | Size of the measured effect |
  | **Stakeholder weight** | Who confirmed it |
  | **Urgency** | Customer's priority/timeline |
  | **Solution fit** | Alignment to your capabilities |

- **Artifact:** `ScoredValidatedPains[]`.
- **Exit gate:** All confirmed pains scored.

### Step 6 - Validation & Critique (Red-Team)
- **Input:** `ScoredValidatedPains[]`.
- **Actions:** Critic Agent checks for confirmation bias (hearing what you want), over-weighting weak evidence, and status misclassification; can send cases back for more evidence.
- **Artifact:** `FinalValidatedPains[]`.
- **Exit gate:** No "confirmed" pain rests on biased or thin evidence.

### Step 7 - Validation Report & Handoff
- **Input:** `FinalValidatedPains[]`.
- **Actions:** Produce a validation report (confirmed / refined / rejected with reasons) and emit a handoff to Phase 11 (Opportunity Qualification).
- **Artifact:** `ValidationReport` + `QualificationHandoff`.
- **Exit gate:** >= 1 confirmed, quantified pain (or route back to Phase 9 for more discovery).

### Pipeline summary table

| Step | Owner Agent | Input | Output Artifact |
|------|-------------|-------|-----------------|
| 1. Assemble | Intake Agent | Handoff | `ValidationCases[]` |
| 2. Match | Matching Agents (fan-out) | `ValidationCases[]` | `MatchedCases[]` |
| 3. Status | Status Agent | `MatchedCases[]` | `StatusedCases[]` |
| 4. Refine | Refinement Agent | `StatusedCases[]` | `ValidatedPains[]` |
| 5. Score | Scoring Agent | `ValidatedPains[]` | `ScoredValidatedPains[]` |
| 6. Critique | Critic Agent | `ScoredValidatedPains[]` | `FinalValidatedPains[]` |
| 7. Report | Reporting Agent | `FinalValidatedPains[]` | `ValidationReport` |

---

---

## 3. Agent Harness / Orchestration Architecture

The harness is a **stateful supervisor orchestrator** over a shared blackboard, using the common **supervisor + specialist + fan-out/fan-in** pattern with a strong anti-bias critique.

### 3.1 Components

| Component | Role |
|-----------|------|
| **Orchestrator (Supervisor)** | State machine; gates, loops, persistence. |
| **Intake Agent** | Assembles hypothesis-evidence cases. |
| **Matching Agents (pool)** | Fan-out evidence matching per case. |
| **Status Agent** | Applies confirm/refine/reject thresholds. |
| **Refinement Agent** | Restates + quantifies confirmed pains. |
| **Scoring Agent** | Deterministic prioritization rubric. |
| **Critic Agent** | Anti-confirmation-bias red-team. |
| **Reporting Agent** | Validation report + handoff. |
| **Tool Layer** | Discovery corpus store, metric calculators, hypothesis store, CRM, vector store. |
| **Shared State (Blackboard)** | Cases, matches, statuses, validated pains, scores, audit log. |
| **Human-in-the-Loop (HITL)** | Reviews confirmations/rejections. |

### 3.2 Orchestration patterns used

- **Pipeline / state machine** with hard gates.
- **Fan-out / fan-in** at evidence matching.
- **Supervisor routing** with loop-backs (Critic -> Matching; or back to Phase 9).
- **Blackboard memory** shared by all agents.
- **Reflexion / critique loop** targeting confirmation bias.
- **Guardrails**: threshold-based status, mandatory citation to customer turns.

### 3.3 Control & quality rules (the "harness contract")

- **A pain is "confirmed" only when evidence meets the threshold and cites customer statements.**
- **Contradicting evidence is tracked, not discarded.**
- **Exit gates are hard**; loop back or escalate to HITL / Phase 9.
- **Bounded loops** (re-matching passes capped).
- **Deterministic scoring + thresholds** for reproducibility.
- **Full audit trail** of status decisions.

### 3.4 State object (blackboard) shape

```json
{
  "validation_cases": [ { "hypothesis_id": "", "evidence_refs": [] } ],
  "matched_cases": [ { "hypothesis_id": "", "support": [], "contradict": [] } ],
  "statused_cases": [ { "hypothesis_id": "", "status": "confirmed | refined | rejected | needs_more", "reason": "" } ],
  "validated_pains": [ { "pain_id": "", "statement": "", "impact": {} } ],
  "scored_validated_pains": [ { "pain_id": "", "scores": {}, "composite": 0.0 } ],
  "report": {},
  "handoff": { "confirmed_pains": [] },
  "audit_log": [],
  "budget": { "tokens_used": 0, "tool_calls": 0, "loops": 0 }
}
```

---


## 4. Flow Diagram

### 4.1 End-to-end pipeline (with loops & gates)

```mermaid
flowchart TD
    U([Phase 9 handoff: problems + hypotheses]) --> ORQ{​{Orchestrator / Supervisor}}

    ORQ --> S1[Step 1: Intake Agent<br/>Assemble cases]
    S1 -->|Gate: case per hypothesis| FO{​{Fan-out evidence matching}}
    FO --> M1[Match 1]
    FO --> M2[Match N]
    M1 --> FI{​{Fan-in}}
    M2 --> FI

    FI -->|Gate: evidence tallied| S3[Step 3: Status Agent<br/>Confirm/Refine/Reject]
    S3 -->|Gate: status per case| S4[Step 4: Refinement Agent<br/>Restate + quantify]
    S4 -->|Gate: grounded statement| S5[Step 5: Scoring Agent<br/>Prioritize]
    S5 -->|Gate: scored| S6[Step 6: Critic Agent<br/>Anti-bias red-team]
    S6 -->|thin/biased| FO
    S6 -->|too little evidence| BACK9([Back to Phase 9:<br/>more discovery])
    S6 -->|Gate: no biased confirm| S7[Step 7: Reporting Agent<br/>Validation Report + Handoff]

    S7 --> HITL[/HITL: review confirmations/]
    HITL --> OUT([Handoff to Phase 11:<br/>Opportunity Qualification])

    classDef agent fill:#e6f0ff,stroke:#2b6cb0,color:#000;
    classDef human fill:#ffe6e6,stroke:#c53030,color:#000;
    class S1,M1,M2,S3,S4,S5,S6,S7 agent;
    class HITL human;
```

### 4.2 Harness / orchestration architecture (component view)

```mermaid
flowchart LR
    subgraph HITL[Human-in-the-Loop]
        U([User])
    end
    subgraph CORE[Orchestration Core]
        ORQ{​{Orchestrator / Supervisor}}
        BB[(Shared State<br/>Blackboard)]
    end
    subgraph AGENTS[Specialist Agents]
        A1[Intake]
        A2[Matching Pool]
        A3[Status]
        A4[Refinement]
        A5[Scoring]
        A6[Critic]
        A7[Reporting]
    end
    subgraph TOOLS[Tool Layer]
        T1[Discovery Corpus]
        T2[Hypothesis Store]
        T3[Metric Calculator]
        T4[CRM]
        T5[Vector Store]
    end
    U <--> ORQ
    ORQ <--> BB
    ORQ --> A1 & A2 & A3 & A4 & A5 & A6 & A7
    A1 & A2 & A3 & A4 & A5 & A6 & A7 <--> BB
    A2 --> T1 & T2 & T5
    A4 --> T3
    A7 --> T4
    A7 -->|Handoff package| PH11([Phase 11: Opportunity Qualification])
```

### 4.3 Sequence view (how one run plays out)

```mermaid
sequenceDiagram
    participant U as User
    participant O as Orchestrator
    participant I as Intake
    participant M as Matching (fan-out)
    participant St as Status
    participant Rf as Refinement
    participant Sc as Scoring
    participant C as Critic
    participant Rep as Reporting

    U->>O: Phase 9 handoff
    O->>I: Assemble cases
    I-->>O: ValidationCases[]
    O->>M: Match evidence (parallel)
    M-->>O: MatchedCases[] (support/contradict)
    O->>St: Determine status
    St-->>O: StatusedCases[]
    O->>Rf: Restate + quantify confirmed
    Rf-->>O: ValidatedPains[]
    O->>Sc: Prioritize
    Sc-->>O: ScoredValidatedPains[]
    O->>C: Anti-bias red-team
    alt thin/biased evidence
        C->>M: Re-match (bounded loop)
        M-->>C: Updated evidence
    end
    C-->>O: FinalValidatedPains[]
    O->>Rep: Build report + handoff
    Rep-->>U: Confirmed/refined/rejected for review
    U-->>O: Approve
    O->>O: Emit QualificationHandoff -> Phase 11
```

---

### Key takeaways

- **Hypotheses + discovery in -> confirmed/refined/rejected pains out**, each grounded in cited customer statements.
- The harness is a **supervisor-driven state machine** with **parallel evidence matching** and an **anti-confirmation-bias critique loop**.
- **Guardrails** (threshold-based status, tracked contradicting evidence, bounded loops, loop-back to discovery) prevent wishful validation.

