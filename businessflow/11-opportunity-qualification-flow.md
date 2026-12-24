# Opportunity Qualification - Agent Flow & Harness

> **Phase 11 of the Complete Customer Lifecycle**
> **Goal:** Determine whether the validated problem is worth pursuing commercially - turning confirmed pains into a **qualified deal with a go/no-go decision, deal shape, and sales plan** ready for Phase 12 (Solution Engineering).

This document covers:

1. [User inputs required](#1-user-inputs-required)
2. [Step-by-step breakdown](#2-step-by-step-breakdown)
3. [The agent harness / orchestration architecture](#3-agent-harness--orchestration-architecture)
4. [Flow diagram (Mermaid)](#4-flow-diagram)

---

## 1. User Inputs Required

Opportunity Qualification is **auto-fed from Phase 10** and applies a formal qualification framework (e.g., MEDDICC/BANT) to the validated pains.

### Tier 1 - Minimum viable input (at least ONE required)

| Input | Description | Example |
|-------|-------------|---------|
| **Qualification handoff** | Confirmed, quantified pains from Phase 10 | `QualificationHandoff` object |
| **Deal context** | Standalone deal facts | "Confirmed pain + budget signal" |

### Tier 2 - Refinement input (optional, improves precision)

| Input | Description | Example |
|-------|-------------|---------|
| **Qualification framework** | Methodology to apply | "MEDDICC" |
| **Budget signals** | Known budget/authority info | "EUR 80k earmarked, CFO sponsor" |
| **Decision process** | How the customer buys | "Procurement + security review" |
| **Timeline** | Buying timeframe | "Decision by Q3" |
| **Competition** | Known alternatives | "Evaluating in-house build" |

### Tier 3 - Strategic input (optional, shapes weights)

| Input | Description |
|-------|-------------|
| **Pursuit threshold** | Minimum qualification score |
| **Resource cost** | Cost of pursuing (opportunity cost) |
| **Win strategy** | Differentiation / trap-setting |

### Input contract (schema the harness validates against)

```json
{
  "qualification_handoff": { "confirmed_pains": [] },
  "deal_context": {},
  "framework": "MEDDICC | BANT | custom",
  "budget_signals": { "amount": 0, "authority": "string" },
  "decision_process": "string",
  "timeline": "string",
  "competition": ["string"],
  "pursuit_threshold": 0.0
}
```

> The **Intake Agent** builds a `QualificationFrame` by mapping confirmed pains + deal signals onto the chosen framework fields.


## 2. Step-by-Step Breakdown

Opportunity Qualification runs as a **7-step pipeline**.

### Step 1 - Qualification Framing
- **Input:** Phase 10 handoff + framework.
- **Actions:** Map confirmed pains and known deal signals onto the framework fields (metrics, economic buyer, decision criteria/process, identified pain, champion, competition).
- **Artifact:** `QualificationFrame`.
- **Exit gate:** All framework fields present (populated or marked unknown).

### Step 2 - Gap Identification (fan-out)
- **Input:** `QualificationFrame`.
- **Actions (parallel per field):** Identify what is known vs. unknown; generate the questions/evidence needed to close each gap.
- **Artifact:** `QualificationGaps[]`.
- **Exit gate:** Every unknown field has a plan to resolve it.

### Step 3 - Evidence Gathering & Field Completion
- **Input:** `QualificationGaps[]`.
- **Actions:** Fill fields from CRM, prior calls, research, and (if needed) prepared questions for the customer; cite each field's source.
- **Artifact:** `CompletedFrame`.
- **Exit gate:** Critical fields (economic buyer, budget, pain) resolved or flagged as risks.

### Step 4 - Deal Shaping
- **Input:** `CompletedFrame`.
- **Actions:** Draft the deal shape: scope, likely solution class, rough value/price band, timeline, and risks.
- **Artifact:** `DealShape`.
- **Exit gate:** Deal shape has scope + value band + timeline.

### Step 5 - Qualification Scoring & Decision
- **Input:** `CompletedFrame` + `DealShape`.
- **Actions:** Score on a weighted rubric and compare to the pursuit threshold:

  | Dimension | What it measures |
  |-----------|------------------|
  | **Pain severity** | Confirmed impact/urgency |
  | **Budget/authority** | Ability + willingness to buy |
  | **Decision clarity** | Known process + criteria |
  | **Champion strength** | Internal advocacy |
  | **Competitive position** | Likelihood to win |
  | **Fit & effort** | Solution fit vs. cost to pursue |

- **Artifact:** `QualifiedDeal` with go/no-go.
- **Exit gate:** Decision made with explainable rationale.

### Step 6 - Validation & Critique (Red-Team)
- **Input:** `QualifiedDeal`.
- **Actions:** Critic Agent stress-tests "happy ears" (optimistic champion/budget assumptions), single-threading risk, and no-decision risk.
- **Artifact:** `ValidatedDeal` + `RiskRegister`.
- **Exit gate:** No "go" without a resolved economic buyer path and risk register.

### Step 7 - Sales Plan & Handoff
- **Input:** `ValidatedDeal`.
- **Actions:** Produce a qualification summary + next-step sales plan; emit a handoff to Phase 12 (Solution Engineering) with scope + success criteria.
- **Artifact:** `QualificationSummary` + `SolutionEngineeringHandoff`.
- **Exit gate:** Go decision approved (or no-go with reason / nurture).

### Pipeline summary table

| Step | Owner Agent | Input | Output Artifact |
|------|-------------|-------|-----------------|
| 1. Frame | Intake Agent | Handoff/framework | `QualificationFrame` |
| 2. Gaps | Gap Agents (fan-out) | `QualificationFrame` | `QualificationGaps[]` |
| 3. Complete | Evidence Agent | `QualificationGaps[]` | `CompletedFrame` |
| 4. Shape | Deal-Shaping Agent | `CompletedFrame` | `DealShape` |
| 5. Score/Decide | Scoring Agent | frame + shape | `QualifiedDeal` |
| 6. Critique | Critic Agent | `QualifiedDeal` | `ValidatedDeal` |
| 7. Plan | Reporting Agent | `ValidatedDeal` | `QualificationSummary` |

---

## 3. Agent Harness / Orchestration Architecture

The harness is a **stateful supervisor orchestrator** over a shared blackboard, using the common **supervisor + specialist + fan-out/fan-in** pattern with a decision gate.

### 3.1 Components

| Component | Role |
|-----------|------|
| **Orchestrator (Supervisor)** | State machine; gates, loops, persistence. |
| **Intake Agent** | Maps pains + signals to the framework. |
| **Gap Agents (pool)** | Fan-out gap identification per field. |
| **Evidence Agent** | Fills fields from CRM/research/questions. |
| **Deal-Shaping Agent** | Drafts scope/value/timeline. |
| **Scoring Agent** | Deterministic qualification rubric + threshold. |
| **Critic Agent** | Red-team of optimistic/structural risks. |
| **Reporting Agent** | Qualification summary + sales plan + handoff. |
| **Tool Layer** | CRM, pricing/value calculators, competitor KB, discovery corpus, vector store. |
| **Shared State (Blackboard)** | Frame, gaps, evidence, deal shape, decision, risks, audit log. |
| **Human-in-the-Loop (HITL)** | Go/no-go sign-off. |

### 3.2 Orchestration patterns used

- **Pipeline / state machine** with a decision gate.
- **Fan-out / fan-in** at gap identification.
- **Supervisor routing** with loop-backs (Critic -> Evidence; back to Phase 9/10 for gaps).
- **Blackboard memory** shared by all agents.
- **Reflexion / critique loop** targeting "happy ears".
- **Guardrails**: threshold decision, mandatory economic-buyer path, risk register.

### 3.3 Control & quality rules (the "harness contract")

- **No "go" without a resolved economic-buyer path + risk register.**
- **Every qualification field is cited;** unknowns are explicit risks, not assumptions.
- **Exit gates are hard**; loop back or escalate to HITL.
- **Bounded loops** (evidence passes capped).
- **Deterministic scoring + pursuit threshold** for reproducibility.
- **Full audit trail** of the decision rationale.

### 3.4 State object (blackboard) shape

```json
{
  "qualification_frame": { "metrics": "", "economic_buyer": "", "decision_process": "", "champion": "", "competition": [] },
  "qualification_gaps": [ { "field": "", "plan": "" } ],
  "completed_frame": { "fields": {}, "citations": [] },
  "deal_shape": { "scope": "", "value_band": "", "timeline": "" },
  "qualified_deal": { "scores": {}, "decision": "go | no-go" },
  "risk_register": [],
  "report": {},
  "handoff": { "scope": "", "success_criteria": [] },
  "audit_log": [],
  "budget": { "tokens_used": 0, "tool_calls": 0, "loops": 0 }
}
```

---

---

## 4. Flow Diagram

### 4.1 End-to-end pipeline (with loops & gates)

```mermaid
flowchart TD
    U([Phase 10 handoff: confirmed pains]) --> ORQ{​{Orchestrator / Supervisor}}

    ORQ --> S1[Step 1: Intake Agent<br/>Build QualificationFrame]
    S1 -->|Gate: all fields present| FO{​{Fan-out gap identification}}
    FO --> G1[Gap: Budget]
    FO --> G2[Gap: Economic Buyer]
    FO --> G3[Gap: Decision Process]
    G1 --> FI{​{Fan-in}}
    G2 --> FI
    G3 --> FI

    FI -->|Gate: gap plans ready| S3[Step 3: Evidence Agent<br/>Complete fields]
    S3 -->|Gate: critical fields resolved| S4[Step 4: Deal-Shaping Agent]
    S4 -->|Gate: scope+value+timeline| S5[Step 5: Scoring Agent<br/>Score vs threshold]
    S5 -->|Gate: decision made| S6[Step 6: Critic Agent<br/>Red-team happy ears]
    S6 -->|missing buyer path| S3
    S6 -->|Gate: go path valid| S7[Step 7: Reporting Agent<br/>Summary + Sales Plan]

    S7 --> HITL[/HITL: go/no-go sign-off/]
    HITL -->|go| OUT([Handoff to Phase 12:<br/>Solution Engineering])
    HITL -->|no-go| DQ[No-go / nurture]

    classDef agent fill:#e6f0ff,stroke:#2b6cb0,color:#000;
    classDef human fill:#ffe6e6,stroke:#c53030,color:#000;
    class S1,G1,G2,G3,S3,S4,S5,S6,S7,DQ agent;
    class HITL human;
```

### 4.2 Harness / orchestration architecture (component view)

```mermaid
flowchart LR
    subgraph HITL[Human-in-the-Loop]
        U([Sales / User])
    end
    subgraph CORE[Orchestration Core]
        ORQ{​{Orchestrator / Supervisor}}
        BB[(Shared State<br/>Blackboard)]
    end
    subgraph AGENTS[Specialist Agents]
        A1[Intake]
        A2[Gap Pool]
        A3[Evidence]
        A4[Deal Shaping]
        A5[Scoring]
        A6[Critic]
        A7[Reporting]
    end
    subgraph TOOLS[Tool Layer]
        T1[CRM]
        T2[Pricing / Value Calc]
        T3[Competitor KB]
        T4[Discovery Corpus]
        T5[Vector Store]
    end
    U <--> ORQ
    ORQ <--> BB
    ORQ --> A1 & A2 & A3 & A4 & A5 & A6 & A7
    A1 & A2 & A3 & A4 & A5 & A6 & A7 <--> BB
    A3 --> T1 & T4 & T5
    A4 --> T2
    A6 --> T3
    A7 -->|Handoff package| PH12([Phase 12: Solution Engineering])
```

### 4.3 Sequence view (how one run plays out)

```mermaid
sequenceDiagram
    participant U as Sales/User
    participant O as Orchestrator
    participant I as Intake
    participant G as Gap (fan-out)
    participant Ev as Evidence
    participant Ds as Deal Shaping
    participant Sc as Scoring
    participant C as Critic
    participant Rep as Reporting

    U->>O: Phase 10 handoff
    O->>I: Build qualification frame
    I-->>O: QualificationFrame
    O->>G: Identify gaps (parallel)
    G-->>O: QualificationGaps[]
    O->>Ev: Complete fields
    Ev-->>O: CompletedFrame + citations
    O->>Ds: Shape the deal
    Ds-->>O: DealShape
    O->>Sc: Score vs threshold
    Sc-->>O: QualifiedDeal (go/no-go)
    O->>C: Red-team assumptions
    alt missing buyer path / risk
        C->>Ev: Resolve gap (bounded loop)
        Ev-->>C: Updated fields
    end
    C-->>O: ValidatedDeal + RiskRegister
    O->>Rep: Summary + sales plan
    Rep-->>U: Go/no-go recommendation
    U-->>O: Sign off
    O->>O: If go -> emit SolutionEngineeringHandoff -> Phase 12
```

---

### Key takeaways

- **Confirmed pains in -> a qualified deal with a defensible go/no-go out**, plus a deal shape and sales plan.
- The harness is a **supervisor-driven state machine** with **parallel gap analysis** and a **critique loop** targeting optimistic bias.
- **Guardrails** (economic-buyer path required, cited fields, risk register, threshold decision) keep qualification disciplined.

