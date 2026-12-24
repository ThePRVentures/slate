# Pain-Point Identification - Agent Flow & Harness

> **Phase 4 of the Complete Customer Lifecycle**
> **Goal:** Identify potential business problems and inefficiencies - turning a company dossier into a **ranked set of hypothesized pain points with evidence and impact estimates** ready for Phase 5 (Opportunity Assessment).

This document covers:

1. [User inputs required](#1-user-inputs-required)
2. [Step-by-step breakdown](#2-step-by-step-breakdown)
3. [The agent harness / orchestration architecture](#3-agent-harness--orchestration-architecture)
4. [Flow diagram (Mermaid)](#4-flow-diagram)

---

## 1. User Inputs Required

Pain-Point Identification is **auto-fed from Phase 3** and reasons over the dossier against your solution capabilities.

### Tier 1 - Minimum viable input (at least ONE required)

| Input | Description | Example |
|-------|-------------|---------|
| **Pain-Point handoff** | Company dossier + operational hooks from Phase 3 | `PainPointHandoff` object |
| **Dossier / company facts** | Manual dossier if standalone | Structured company facts |

### Tier 2 - Refinement input (optional, improves precision)

| Input | Description | Example |
|-------|-------------|---------|
| **Your solution capabilities** | What problems you can solve | "We fix manual data entry, slow reporting" |
| **Pain libraries** | Known industry pain patterns | "Logistics: route inefficiency, demurrage" |
| **Hypothesis sensitivity** | Broad vs. conservative hypothesizing | "Only high-confidence pains" |
| **Prior interactions** | Any known complaints | "Mentioned slow onboarding in a review" |

### Tier 3 - Strategic input (optional, shapes weights)

| Input | Description |
|-------|-------------|
| **Value framing** | Cost-saving vs. revenue vs. risk reduction |
| **Evidence bar** | Minimum evidence to keep a hypothesis |
| **Relevance lens** | Only pains your solution addresses |

### Input contract (schema the harness validates against)

```json
{
  "painpoint_handoff": { "dossier": {}, "operational_hooks": [] },
  "manual_dossier": {},
  "solution_capabilities": ["string"],
  "pain_libraries": ["string"],
  "hypothesis_sensitivity": "conservative | balanced | broad",
  "value_framing": ["cost", "revenue", "risk", "speed"],
  "evidence_bar": "low | medium | high"
}
```

> The **Intake Agent** aligns dossier facts, pain libraries, and solution capabilities into a `PainContext` before hypothesizing.


## 2. Step-by-Step Breakdown

Pain-Point Identification runs as a **7-step pipeline**.

### Step 1 - Context Assembly
- **Input:** Phase 3 handoff + solution capabilities + pain libraries.
- **Actions:** Merge dossier facts, operational hooks, industry pain patterns, and your capabilities into a `PainContext`.
- **Artifact:** `PainContext`.
- **Exit gate:** Context has dossier facts + at least one capability or pain library.

### Step 2 - Pain Hypothesis Generation
- **Input:** `PainContext`.
- **Actions:** Generate candidate pains across categories: process inefficiency, cost leakage, revenue friction, risk/compliance, tech debt, customer experience, scaling bottlenecks.
- **Artifact:** `PainHypotheses[]` (favor recall).
- **Exit gate:** >= 8 deduplicated hypotheses.

### Step 3 - Evidence Linking
- **Input:** `PainHypotheses[]`.
- **Actions (fan-out):** For each hypothesis, find supporting signals in the dossier/sources (job posts, reviews, tech gaps, news). Attach citations + confidence; drop unsupported ones below evidence bar.
- **Artifact:** `EvidencedPains[]`.
- **Exit gate:** Every surviving hypothesis has >= 1 cited signal.

### Step 4 - Impact & Mechanism Modeling
- **Input:** `EvidencedPains[]`.
- **Actions:** Model the causal mechanism (why it happens) and estimate magnitude (cost/time/risk), clearly labeling estimates and assumptions.
- **Artifact:** `ModeledPains[]`.
- **Exit gate:** Each pain has a mechanism + an order-of-magnitude impact estimate.

### Step 5 - Scoring & Prioritization
- **Input:** `ModeledPains[]`.
- **Actions:** Score on a weighted rubric:

  | Dimension | What it measures |
  |-----------|------------------|
  | **Evidence strength** | Quality/quantity of supporting signals |
  | **Business impact** | Size of cost/revenue/risk effect |
  | **Solvability** | Fit to your capabilities |
  | **Urgency** | Likelihood it is a current priority |
  | **Confidence** | Reliability of the hypothesis |

- **Artifact:** `ScoredPains[]`.
- **Exit gate:** All pains scored with rationale.

### Step 6 - Validation & Critique (Red-Team)
- **Input:** `ScoredPains[]`.
- **Actions:** Critic Agent challenges speculative pains, inflated impact, and weak evidence links; flags hypotheses that must be validated with the customer later (Phase 10).
- **Artifact:** `ValidatedPains[]` (confidence + validation flags).
- **Exit gate:** No top pain relies on uncited or speculative-only reasoning.

### Step 7 - Pain Register & Handoff
- **Input:** `ValidatedPains[]`.
- **Actions:** Rank, tier (A/B/C), produce a pain register report, and emit a handoff to Phase 5 (Opportunity Assessment) with impact + evidence bundles.
- **Artifact:** `PainRegister` + `OpportunityHandoff`.
- **Exit gate:** >= 1 Tier-A pain identified (or loop with refined context).

### Pipeline summary table

| Step | Owner Agent | Input | Output Artifact |
|------|-------------|-------|-----------------|
| 1. Context | Intake Agent | Handoff/dossier | `PainContext` |
| 2. Hypothesize | Hypothesis Agent | `PainContext` | `PainHypotheses[]` |
| 3. Evidence | Evidence Agents (fan-out) | `PainHypotheses[]` | `EvidencedPains[]` |
| 4. Model | Impact Agent | `EvidencedPains[]` | `ModeledPains[]` |
| 5. Score | Scoring Agent | `ModeledPains[]` | `ScoredPains[]` |
| 6. Critique | Critic Agent | `ScoredPains[]` | `ValidatedPains[]` |
| 7. Register | Reporting Agent | `ValidatedPains[]` | `PainRegister` |

---

## 3. Agent Harness / Orchestration Architecture

The harness is a **stateful supervisor orchestrator** over a shared blackboard, using the common **supervisor + specialist + fan-out/fan-in** pattern.

### 3.1 Components

| Component | Role |
|-----------|------|
| **Orchestrator (Supervisor)** | State machine; gates, loops, persistence. |
| **Intake Agent** | Assembles `PainContext`. |
| **Hypothesis Agent** | Divergent pain generation across categories. |
| **Evidence Agents (pool)** | Fan-out signal linking with citations. |
| **Impact Agent** | Mechanism + magnitude modeling. |
| **Scoring Agent** | Deterministic prioritization rubric. |
| **Critic Agent** | Red-team; flags validation-required pains. |
| **Reporting Agent** | Pain register + handoff. |
| **Tool Layer** | Dossier store, web/news search, review/job data, pain-pattern KB, vector store. |
| **Shared State (Blackboard)** | Context, hypotheses, evidence, impact, scores, citations, audit log. |
| **Human-in-the-Loop (HITL)** | Optional review of the pain register. |

### 3.2 Orchestration patterns used

- **Pipeline / state machine** with hard gates.
- **Fan-out / fan-in** at evidence linking.
- **Supervisor routing** with loop-backs (Critic -> Hypothesis/Evidence).
- **Blackboard memory** shared by all agents.
- **Reflexion / critique loop** before handoff.
- **Guardrails**: evidence-bar enforcement, labeled estimates, confidence thresholds.

### 3.3 Control & quality rules (the "harness contract")

- **Every pain links to >= 1 cited signal;** impact estimates are labeled with assumptions.
- **Exit gates are hard**; loop back or escalate.
- **Bounded loops** (max 2 re-hypothesis/evidence passes).
- **Deterministic scoring** for reproducibility.
- **Full audit trail** linking pains to evidence.
- **Cost/time budget** with graceful degradation.

### 3.4 State object (blackboard) shape

```json
{
  "pain_context": {},
  "pain_hypotheses": [],
  "evidenced_pains": [ { "pain_id": "", "signals": [], "citations": [] } ],
  "modeled_pains": [ { "pain_id": "", "mechanism": "", "impact_estimate": {} } ],
  "scored_pains": [ { "pain_id": "", "scores": {}, "composite": 0.0 } ],
  "validated_pains": [ { "pain_id": "", "confidence": 0.0, "validation_required": true } ],
  "report": {},
  "handoff": { "opportunity_candidates": [] },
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
    U([Phase 3 handoff / dossier]) --> ORQ{​{Orchestrator / Supervisor}}

    ORQ --> S1[Step 1: Intake Agent<br/>Assemble PainContext]
    S1 -->|Gate: context ready| S2[Step 2: Hypothesis Agent<br/>Generate pain hypotheses]
    S2 -->|Gate: 8+ hypotheses| FO{​{Fan-out evidence linking}}

    FO --> E1[Evidence 1]
    FO --> E2[Evidence 2]
    FO --> E3[Evidence N]
    E1 --> FI{​{Fan-in}}
    E2 --> FI
    E3 --> FI

    FI -->|Gate: cited signal each| S4[Step 4: Impact Agent<br/>Mechanism + magnitude]
    S4 -->|Gate: impact estimated| S5[Step 5: Scoring Agent<br/>Prioritization rubric]
    S5 -->|Gate: scored| S6[Step 6: Critic Agent<br/>Red-team & flag validation]
    S6 -->|weak/speculative| S2
    S6 -->|Gate: no uncited top pains| S7[Step 7: Reporting Agent<br/>Pain Register + Handoff]

    S7 --> HITL[/HITL: optional review/]
    HITL --> OUT([Handoff to Phase 5:<br/>Opportunity Assessment])

    classDef agent fill:#e6f0ff,stroke:#2b6cb0,color:#000;
    classDef human fill:#ffe6e6,stroke:#c53030,color:#000;
    class S1,S2,E1,E2,E3,S4,S5,S6,S7 agent;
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
        A2[Hypothesis]
        A3[Evidence Pool]
        A4[Impact]
        A5[Scoring]
        A6[Critic]
        A7[Reporting]
    end
    subgraph TOOLS[Tool Layer]
        T1[Dossier Store]
        T2[Web / News Search]
        T3[Reviews / Jobs]
        T4[Pain-Pattern KB]
        T5[Vector Store]
    end
    U <--> ORQ
    ORQ <--> BB
    ORQ --> A1 & A2 & A3 & A4 & A5 & A6 & A7
    A1 & A2 & A3 & A4 & A5 & A6 & A7 <--> BB
    A1 --> T1 & T4
    A3 --> T2 & T3 & T5
    A7 -->|Handoff package| PH5([Phase 5: Opportunity Assessment])
```

### 4.3 Sequence view (how one run plays out)

```mermaid
sequenceDiagram
    participant U as User
    participant O as Orchestrator
    participant I as Intake
    participant H as Hypothesis
    participant Ev as Evidence (fan-out)
    participant Im as Impact
    participant Sc as Scoring
    participant C as Critic
    participant Rep as Reporting

    U->>O: Phase 3 handoff / dossier
    O->>I: Assemble context
    I-->>O: PainContext
    O->>H: Generate hypotheses
    H-->>O: PainHypotheses[]
    O->>Ev: Link evidence (parallel)
    Ev-->>O: EvidencedPains[] + citations
    O->>Im: Model mechanism + impact
    Im-->>O: ModeledPains[]
    O->>Sc: Prioritize
    Sc-->>O: ScoredPains[]
    O->>C: Validate / red-team
    alt weak-or-speculative
        C->>H: Re-hypothesize (bounded loop)
        H-->>C: Updated pains
    end
    C-->>O: ValidatedPains[]
    O->>Rep: Build register + handoff
    Rep-->>O: PainRegister
    O-->>U: Pain register (optional review)
    O->>O: Emit OpportunityHandoff -> Phase 5
```

---

### Key takeaways

- **Dossier in -> ranked, evidence-backed pain hypotheses out**, flagged for later customer validation.
- The harness is a **supervisor-driven state machine** with **parallel evidence linking**, a **critique loop**, and **optional review**.
- **Guardrails** (evidence bar, labeled estimates, hard gates, bounded loops, deterministic scoring) prevent speculative pains from dominating.

