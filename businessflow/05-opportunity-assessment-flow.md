# Opportunity Assessment - Agent Flow & Harness

> **Phase 5 of the Complete Customer Lifecycle**
> **Goal:** Evaluate potential problems based on evidence, business impact, feasibility and commercial potential - turning a pain register into a **ranked, go/no-go set of opportunities** ready for Phase 6 (Contact Discovery).

This document covers:

1. [User inputs required](#1-user-inputs-required)
2. [Step-by-step breakdown](#2-step-by-step-breakdown)
3. [The agent harness / orchestration architecture](#3-agent-harness--orchestration-architecture)
4. [Flow diagram (Mermaid)](#4-flow-diagram)

---

## 1. User Inputs Required

Opportunity Assessment is **auto-fed from Phase 4** and converts pains into commercially framed opportunities.

### Tier 1 - Minimum viable input (at least ONE required)

| Input | Description | Example |
|-------|-------------|---------|
| **Opportunity handoff** | Pain register + evidence from Phase 4 | `OpportunityHandoff` object |
| **Manual pain list** | Pains if running standalone | Structured pain entries |

### Tier 2 - Refinement input (optional, improves precision)

| Input | Description | Example |
|-------|-------------|---------|
| **Pricing/value model** | How you monetize | "Per-seat SaaS, EUR 50/user/mo" |
| **Delivery capacity** | What you can feasibly deliver | "2 week pilot, 8 week rollout" |
| **Cost-to-serve** | Internal cost assumptions | "Impl cost EUR 15k" |
| **Win-rate priors** | Historical conversion data | "28% close on validated pains" |

### Tier 3 - Strategic input (optional, shapes weights)

| Input | Description |
|-------|-------------|
| **Qualification threshold** | Minimum score to pursue |
| **Portfolio strategy** | Few big bets vs. many small |
| **Risk tolerance** | Appetite for uncertain opportunities |

### Input contract (schema the harness validates against)

```json
{
  "opportunity_handoff": { "pain_register": [] },
  "manual_pains": [],
  "value_model": { "pricing": "string", "unit": "string" },
  "delivery_capacity": "string",
  "cost_to_serve": 0,
  "winrate_priors": 0.0,
  "qualification_threshold": 0.0,
  "risk_tolerance": "low | medium | high"
}
```

> The **Intake Agent** attaches commercial parameters (pricing, cost, capacity) to each pain to form an `OpportunityContext`.

---


## 2. Step-by-Step Breakdown

Opportunity Assessment runs as a **7-step pipeline**.

### Step 1 - Opportunity Framing
- **Input:** Phase 4 handoff + commercial parameters.
- **Actions:** Convert each pain into an opportunity frame (problem -> value -> potential solution type -> rough deal shape).
- **Artifact:** `OpportunityContext[]`.
- **Exit gate:** Each pain mapped to an opportunity frame with a value hypothesis.

### Step 2 - Evidence & Impact Consolidation
- **Input:** `OpportunityContext[]`.
- **Actions (fan-out):** Pull in impact estimates and evidence from Phase 4, add external benchmarks where available. Cite everything.
- **Artifact:** `EvidencedOpportunities[]`.
- **Exit gate:** Each opportunity has impact + evidence attached.

### Step 3 - Feasibility Analysis
- **Input:** `EvidencedOpportunities[]`.
- **Actions:** Assess technical feasibility, delivery effort vs. capacity, and dependencies/risks.
- **Artifact:** `FeasibilityAssessed[]`.
- **Exit gate:** Each opportunity has a feasibility rating + key risks.

### Step 4 - Commercial Modeling
- **Input:** `FeasibilityAssessed[]`.
- **Actions:** Estimate deal size, margin, cost-to-serve, time-to-value, and expected value = value x win-rate prior. Label all assumptions.
- **Artifact:** `CommercialModels[]`.
- **Exit gate:** Each opportunity has an expected-value estimate with assumptions.

### Step 5 - Scoring & Qualification
- **Input:** `CommercialModels[]`.
- **Actions:** Score on a weighted rubric:

  | Dimension | What it measures |
  |-----------|------------------|
  | **Evidence** | Strength of the underlying pain |
  | **Business impact** | Value to the customer |
  | **Feasibility** | Can we deliver it well |
  | **Commercial potential** | Deal size x margin x win-rate |
  | **Strategic fit** | Alignment to portfolio strategy |
  | **Risk** | Penalty for uncertainty/dependencies |

- **Artifact:** `ScoredOpportunities[]` with go/no-go vs. threshold.
- **Exit gate:** All opportunities scored and classified.

### Step 6 - Validation & Critique (Red-Team)
- **Input:** `ScoredOpportunities[]`.
- **Actions:** Critic Agent stress-tests optimistic value/win-rate assumptions and double-counting; adjusts confidence.
- **Artifact:** `ValidatedOpportunities[]`.
- **Exit gate:** No "go" opportunity relies on unjustified optimism.

### Step 7 - Prioritization & Handoff
- **Input:** `ValidatedOpportunities[]`.
- **Actions:** Rank go-opportunities, tier (A/B/C), produce an opportunity brief, and emit a handoff to Phase 6 (Contact Discovery) with the buying context needed to find the right stakeholders.
- **Artifact:** `OpportunityBrief` + `ContactDiscoveryHandoff`.
- **Exit gate:** >= 1 qualified (go) opportunity, approved for pursuit.

### Pipeline summary table

| Step | Owner Agent | Input | Output Artifact |
|------|-------------|-------|-----------------|
| 1. Frame | Intake Agent | Handoff/pains | `OpportunityContext[]` |
| 2. Evidence | Evidence Agents (fan-out) | `OpportunityContext[]` | `EvidencedOpportunities[]` |
| 3. Feasibility | Feasibility Agent | `EvidencedOpportunities[]` | `FeasibilityAssessed[]` |
| 4. Commercial | Commercial Agent | `FeasibilityAssessed[]` | `CommercialModels[]` |
| 5. Score | Scoring Agent | `CommercialModels[]` | `ScoredOpportunities[]` |
| 6. Critique | Critic Agent | `ScoredOpportunities[]` | `ValidatedOpportunities[]` |
| 7. Prioritize | Reporting Agent | `ValidatedOpportunities[]` | `OpportunityBrief` |

---

## 3. Agent Harness / Orchestration Architecture

The harness is a **stateful supervisor orchestrator** over a shared blackboard, using the common **supervisor + specialist + fan-out/fan-in** pattern.

### 3.1 Components

| Component | Role |
|-----------|------|
| **Orchestrator (Supervisor)** | State machine; gates, loops, persistence. |
| **Intake Agent** | Frames opportunities with commercial parameters. |
| **Evidence Agents (pool)** | Fan-out consolidation of impact + benchmarks. |
| **Feasibility Agent** | Technical/delivery feasibility + risks. |
| **Commercial Agent** | Deal sizing, margin, expected value. |
| **Scoring Agent** | Deterministic qualification rubric. |
| **Critic Agent** | Red-team of optimistic assumptions. |
| **Reporting Agent** | Opportunity brief + handoff. |
| **Tool Layer** | Pain register store, benchmark/market data, pricing calculators, win-rate model, vector store. |
| **Shared State (Blackboard)** | Contexts, evidence, feasibility, commercial models, scores, audit log. |
| **Human-in-the-Loop (HITL)** | Go/no-go approval. |

### 3.2 Orchestration patterns used

- **Pipeline / state machine** with hard gates.
- **Fan-out / fan-in** at evidence consolidation.
- **Supervisor routing** with loop-backs (Critic -> Commercial/Feasibility).
- **Blackboard memory** shared by all agents.
- **Reflexion / critique loop** before go/no-go.
- **Guardrails**: labeled assumptions, threshold enforcement, double-count checks.

### 3.3 Control & quality rules (the "harness contract")

- **Every value/win-rate number is labeled with its assumption + source.**
- **Exit gates are hard**; loop back or escalate to HITL.
- **Bounded loops** (max 2 re-model passes).
- **Deterministic scoring** vs. an explicit qualification threshold.
- **Full audit trail** of commercial assumptions.
- **Cost/time budget** with graceful degradation.

### 3.4 State object (blackboard) shape

```json
{
  "opportunity_context": [],
  "evidenced_opportunities": [ { "opp_id": "", "impact": {}, "citations": [] } ],
  "feasibility_assessed": [ { "opp_id": "", "feasibility": "", "risks": [] } ],
  "commercial_models": [ { "opp_id": "", "deal_size": 0, "expected_value": 0, "assumptions": [] } ],
  "scored_opportunities": [ { "opp_id": "", "scores": {}, "decision": "go | no-go" } ],
  "validated_opportunities": [ { "opp_id": "", "confidence": 0.0 } ],
  "report": {},
  "handoff": { "buying_context": [] },
  "audit_log": [],
  "budget": { "tokens_used": 0, "tool_calls": 0, "loops": 0 }
}
```

---

## 4. Flow Diagram

### 4.1 End-to-end pipeline (with loops & gates)

```mermaid
flowchart TD
    U([Phase 4 handoff / pains]) --> ORQ{​{Orchestrator / Supervisor}}

    ORQ --> S1[Step 1: Intake Agent<br/>Frame opportunities]
    S1 -->|Gate: frames ready| FO{​{Fan-out evidence consolidation}}
    FO --> E1[Evidence 1]
    FO --> E2[Evidence N]
    E1 --> FI{​{Fan-in}}
    E2 --> FI

    FI -->|Gate: impact attached| S3[Step 3: Feasibility Agent]
    S3 -->|Gate: feasibility rated| S4[Step 4: Commercial Agent<br/>Deal size + expected value]
    S4 -->|Gate: EV estimated| S5[Step 5: Scoring Agent<br/>Qualify vs threshold]
    S5 -->|Gate: scored| S6[Step 6: Critic Agent<br/>Red-team assumptions]
    S6 -->|optimistic assumptions| S4
    S6 -->|Gate: no unjustified go| S7[Step 7: Reporting Agent<br/>Opportunity Brief + Handoff]

    S7 --> HITL[/HITL: go/no-go approval/]
    HITL -->|go| OUT([Handoff to Phase 6:<br/>Contact Discovery])
    HITL -->|no-go/refine| S1

    classDef agent fill:#e6f0ff,stroke:#2b6cb0,color:#000;
    classDef human fill:#ffe6e6,stroke:#c53030,color:#000;
    class S1,E1,E2,S3,S4,S5,S6,S7 agent;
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
        A2[Evidence Pool]
        A3[Feasibility]
        A4[Commercial]
        A5[Scoring]
        A6[Critic]
        A7[Reporting]
    end
    subgraph TOOLS[Tool Layer]
        T1[Pain Register Store]
        T2[Benchmark / Market Data]
        T3[Pricing Calculator]
        T4[Win-rate Model]
        T5[Vector Store]
    end
    U <--> ORQ
    ORQ <--> BB
    ORQ --> A1 & A2 & A3 & A4 & A5 & A6 & A7
    A1 & A2 & A3 & A4 & A5 & A6 & A7 <--> BB
    A2 --> T1 & T2 & T5
    A4 --> T3 & T4
    A7 -->|Handoff package| PH6([Phase 6: Contact Discovery])
```

### 4.3 Sequence view (how one run plays out)

```mermaid
sequenceDiagram
    participant U as User
    participant O as Orchestrator
    participant I as Intake
    participant Ev as Evidence (fan-out)
    participant Fe as Feasibility
    participant Cm as Commercial
    participant Sc as Scoring
    participant C as Critic
    participant Rep as Reporting

    U->>O: Phase 4 handoff / pains
    O->>I: Frame opportunities
    I-->>O: OpportunityContext[]
    O->>Ev: Consolidate evidence (parallel)
    Ev-->>O: EvidencedOpportunities[]
    O->>Fe: Assess feasibility
    Fe-->>O: FeasibilityAssessed[]
    O->>Cm: Model deal size + EV
    Cm-->>O: CommercialModels[]
    O->>Sc: Score + qualify
    Sc-->>O: ScoredOpportunities[]
    O->>C: Red-team assumptions
    alt optimistic assumptions
        C->>Cm: Re-model (bounded loop)
        Cm-->>C: Adjusted models
    end
    C-->>O: ValidatedOpportunities[]
    O->>Rep: Build brief + handoff
    Rep-->>O: OpportunityBrief
    O-->>U: Go/no-go recommendation
    U-->>O: Approve go opportunities
    O->>O: Emit ContactDiscoveryHandoff -> Phase 6
```

---

### Key takeaways

- **Pains in -> qualified, commercially-modeled opportunities out**, with an explicit go/no-go gate.
- The harness is a **supervisor-driven state machine** with **parallel evidence consolidation**, a **critique loop**, and a **human go/no-go checkpoint**.
- **Guardrails** (labeled assumptions, threshold qualification, bounded loops, deterministic scoring) keep commercial estimates honest.

