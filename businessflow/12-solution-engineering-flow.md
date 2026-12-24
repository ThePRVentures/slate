# Solution Engineering - Agent Flow & Harness

> **Phase 12 of the Complete Customer Lifecycle**
> **Goal:** Explore, design and architect possible solutions to the validated problem - turning a qualified deal into a **validated solution architecture with options, effort, and a recommended approach** ready for Phase 13 (Solution Demonstration).

This document covers:

1. [User inputs required](#1-user-inputs-required)
2. [Step-by-step breakdown](#2-step-by-step-breakdown)
3. [The agent harness / orchestration architecture](#3-agent-harness--orchestration-architecture)
4. [Flow diagram (Mermaid)](#4-flow-diagram)

---

## 1. User Inputs Required

Solution Engineering is **auto-fed from Phase 11** and designs solutions against confirmed requirements and constraints.

### Tier 1 - Minimum viable input (at least ONE required)

| Input | Description | Example |
|-------|-------------|---------|
| **Solution Engineering handoff** | Scope + requirements + success criteria from Phase 11 | `SolutionEngineeringHandoff` object |
| **Problem + requirements** | Standalone problem definition | Confirmed pain + requirement set |

### Tier 2 - Refinement input (optional, improves precision)

| Input | Description | Example |
|-------|-------------|---------|
| **Capability catalog** | Your products/modules/building blocks | "Modules A, B; integrations X, Y" |
| **Tech constraints** | Customer environment/limits | "On-prem, SAP, no cloud PII" |
| **Non-functionals** | Perf, security, compliance | "SSO, SOC2, < 2s latency" |
| **Budget envelope** | Cost boundaries | "Build cost <= EUR 60k" |
| **Delivery constraints** | Timeline/resourcing | "Go-live in 10 weeks" |

### Tier 3 - Strategic input (optional, shapes weights)

| Input | Description |
|-------|-------------|
| **Build vs. configure vs. partner** | Preferred solution strategy |
| **Risk posture** | Innovative vs. proven architecture |
| **Differentiation goal** | Where to stand out vs. competitors |

### Input contract (schema the harness validates against)

```json
{
  "solution_handoff": { "scope": "", "requirements": [], "success_criteria": [] },
  "problem_definition": {},
  "capability_catalog": ["string"],
  "tech_constraints": ["string"],
  "non_functionals": ["string"],
  "budget_envelope": 0,
  "delivery_constraints": "string",
  "solution_strategy": "build | configure | partner"
}
```

> The **Intake Agent** compiles a `SolutionBrief`: requirements, constraints, success criteria, and available building blocks.


## 2. Step-by-Step Breakdown

Solution Engineering runs as a **7-step pipeline**.

### Step 1 - Solution Brief Assembly
- **Input:** Phase 11 handoff + capability catalog + constraints.
- **Actions:** Consolidate requirements, non-functionals, constraints, success criteria, and available building blocks into a `SolutionBrief`.
- **Artifact:** `SolutionBrief`.
- **Exit gate:** Brief has requirements + constraints + success criteria.

### Step 2 - Solution Option Generation (fan-out)
- **Input:** `SolutionBrief`.
- **Actions (parallel):** Generate multiple candidate approaches (e.g., configure-only, custom build, partner/integrate, phased). Each maps requirements to capabilities.
- **Artifact:** `SolutionOptions[]`.
- **Exit gate:** >= 2 distinct, requirement-covering options.

### Step 3 - Architecture & Design
- **Input:** `SolutionOptions[]`.
- **Actions:** For each option, draft architecture (components, data flows, integrations), satisfy non-functionals, and note assumptions/dependencies.
- **Artifact:** `SolutionArchitectures[]`.
- **Exit gate:** Each option has an architecture covering all must-have requirements.

### Step 4 - Effort, Cost & Risk Estimation
- **Input:** `SolutionArchitectures[]`.
- **Actions:** Estimate build effort, timeline, cost, and technical risks for each; check against budget/delivery constraints. Label assumptions.
- **Artifact:** `EstimatedOptions[]`.
- **Exit gate:** Each option has effort + cost + risk within or flagged against constraints.

### Step 5 - Scoring & Recommendation
- **Input:** `EstimatedOptions[]`.
- **Actions:** Score options on a weighted rubric and recommend one:

  | Dimension | What it measures |
  |-----------|------------------|
  | **Requirement coverage** | How fully it solves the problem |
  | **Non-functional fit** | Security/perf/compliance adherence |
  | **Effort/cost** | Build cost vs. budget |
  | **Time-to-value** | Speed to customer outcome |
  | **Risk** | Technical/delivery risk |
  | **Differentiation** | Competitive edge |

- **Artifact:** `ScoredOptions[]` + `RecommendedSolution`.
- **Exit gate:** A recommended option with rationale + runner-up.

### Step 6 - Technical Validation & Critique (Red-Team)
- **Input:** `ScoredOptions[]` + `RecommendedSolution`.
- **Actions:** Critic/architect-review checks feasibility, hidden dependencies, security/compliance gaps, and estimate realism; may prototype-spike risky parts.
- **Artifact:** `ValidatedSolution` + `TechnicalRisks[]`.
- **Exit gate:** No unmitigated must-have requirement gap or critical risk.

### Step 7 - Solution Package & Handoff
- **Input:** `ValidatedSolution`.
- **Actions:** Produce a solution design doc (options, recommendation, architecture, effort/cost, risks) and emit a handoff to Phase 13 (Solution Demonstration) with what to prototype/demo.
- **Artifact:** `SolutionDesignDoc` + `DemonstrationHandoff`.
- **Exit gate:** Recommended solution approved to demonstrate.

### Pipeline summary table

| Step | Owner Agent | Input | Output Artifact |
|------|-------------|-------|-----------------|
| 1. Brief | Intake Agent | Handoff/catalog | `SolutionBrief` |
| 2. Options | Design Agents (fan-out) | `SolutionBrief` | `SolutionOptions[]` |
| 3. Architect | Architecture Agent | `SolutionOptions[]` | `SolutionArchitectures[]` |
| 4. Estimate | Estimation Agent | `SolutionArchitectures[]` | `EstimatedOptions[]` |
| 5. Score | Scoring Agent | `EstimatedOptions[]` | `RecommendedSolution` |
| 6. Critique | Critic/Architect-Review | `ScoredOptions[]` | `ValidatedSolution` |
| 7. Package | Reporting Agent | `ValidatedSolution` | `SolutionDesignDoc` |

---

---

## 3. Agent Harness / Orchestration Architecture

The harness is a **stateful supervisor orchestrator** over a shared blackboard, using the common **supervisor + specialist + fan-out/fan-in** pattern with an architect-review critique and optional prototype spikes.

### 3.1 Components

| Component | Role |
|-----------|------|
| **Orchestrator (Supervisor)** | State machine; gates, loops, persistence. |
| **Intake Agent** | Assembles the `SolutionBrief`. |
| **Design Agents (pool)** | Fan-out generation of distinct options. |
| **Architecture Agent** | Component/data-flow/integration design. |
| **Estimation Agent** | Effort/cost/risk estimation. |
| **Scoring Agent** | Deterministic option rubric + recommendation. |
| **Critic/Architect-Review Agent** | Feasibility + security + estimate red-team; spike runner. |
| **Reporting Agent** | Solution design doc + handoff. |
| **Tool Layer** | Capability catalog, architecture/diagram tools, estimation models, security/compliance KB, sandbox for spikes, vector store. |
| **Shared State (Blackboard)** | Brief, options, architectures, estimates, scores, risks, audit log. |
| **Human-in-the-Loop (HITL)** | Solution architect sign-off. |

### 3.2 Orchestration patterns used

- **Pipeline / state machine** with hard gates.
- **Fan-out / fan-in** at option generation (divergent) then convergence to one.
- **Supervisor routing** with loop-backs (Critic -> Architecture/Estimation).
- **Blackboard memory** shared by all agents.
- **Reflexion / critique loop** with optional prototype spikes.
- **Guardrails**: must-have coverage, non-functional checks, labeled estimate assumptions.

### 3.3 Control & quality rules (the "harness contract")

- **Every recommended solution covers all must-have requirements or the gap is an explicit risk.**
- **Estimates are labeled with assumptions + confidence.**
- **Exit gates are hard**; loop back or escalate to HITL (architect).
- **Bounded loops** (re-architecture passes capped; spikes time-boxed).
- **Deterministic scoring** for reproducibility.
- **Full audit trail** of design decisions + trade-offs.

### 3.4 State object (blackboard) shape

```json
{
  "solution_brief": { "requirements": [], "constraints": [], "success_criteria": [] },
  "solution_options": [ { "option_id": "", "approach": "", "coverage": [] } ],
  "solution_architectures": [ { "option_id": "", "components": [], "integrations": [] } ],
  "estimated_options": [ { "option_id": "", "effort": 0, "cost": 0, "risks": [] } ],
  "scored_options": [ { "option_id": "", "scores": {}, "composite": 0.0 } ],
  "recommended_solution": { "option_id": "", "rationale": "" },
  "technical_risks": [],
  "report": {},
  "handoff": { "demo_scope": [] },
  "audit_log": [],
  "budget": { "tokens_used": 0, "tool_calls": 0, "loops": 0 }
}
```

---


## 4. Flow Diagram

### 4.1 End-to-end pipeline (with loops & gates)

```mermaid
flowchart TD
    U([Phase 11 handoff: scope + requirements]) --> ORQ{​{Orchestrator / Supervisor}}

    ORQ --> S1[Step 1: Intake Agent<br/>Solution Brief]
    S1 -->|Gate: reqs+constraints| FO{​{Fan-out option generation}}
    FO --> O1[Option: Configure]
    FO --> O2[Option: Build]
    FO --> O3[Option: Partner/Phased]
    O1 --> FI{​{Fan-in}}
    O2 --> FI
    O3 --> FI

    FI -->|Gate: 2+ options| S3[Step 3: Architecture Agent<br/>Design each option]
    S3 -->|Gate: must-haves covered| S4[Step 4: Estimation Agent<br/>Effort/cost/risk]
    S4 -->|Gate: within/flagged constraints| S5[Step 5: Scoring Agent<br/>Score + recommend]
    S5 -->|Gate: recommendation| S6[Step 6: Critic/Architect<br/>Feasibility + spikes]
    S6 -->|gap/critical risk| S3
    S6 -->|Gate: no unmitigated gap| S7[Step 7: Reporting Agent<br/>Design Doc + Handoff]

    S7 --> HITL[/HITL: architect sign-off/]
    HITL --> OUT([Handoff to Phase 13:<br/>Solution Demonstration])

    classDef agent fill:#e6f0ff,stroke:#2b6cb0,color:#000;
    classDef human fill:#ffe6e6,stroke:#c53030,color:#000;
    class S1,O1,O2,O3,S3,S4,S5,S6,S7 agent;
    class HITL human;
```

### 4.2 Harness / orchestration architecture (component view)

```mermaid
flowchart LR
    subgraph HITL[Human-in-the-Loop]
        U([Architect / User])
    end
    subgraph CORE[Orchestration Core]
        ORQ{​{Orchestrator / Supervisor}}
        BB[(Shared State<br/>Blackboard)]
    end
    subgraph AGENTS[Specialist Agents]
        A1[Intake]
        A2[Design Pool]
        A3[Architecture]
        A4[Estimation]
        A5[Scoring]
        A6[Critic/Architect-Review]
        A7[Reporting]
    end
    subgraph TOOLS[Tool Layer]
        T1[Capability Catalog]
        T2[Diagram / Arch Tools]
        T3[Estimation Models]
        T4[Security/Compliance KB]
        T5[Sandbox for Spikes]
    end
    U <--> ORQ
    ORQ <--> BB
    ORQ --> A1 & A2 & A3 & A4 & A5 & A6 & A7
    A1 & A2 & A3 & A4 & A5 & A6 & A7 <--> BB
    A2 --> T1
    A3 --> T2 & T4
    A4 --> T3
    A6 --> T5
    A7 -->|Handoff package| PH13([Phase 13: Solution Demonstration])
```

### 4.3 Sequence view (how one run plays out)

```mermaid
sequenceDiagram
    participant U as Architect/User
    participant O as Orchestrator
    participant I as Intake
    participant D as Design (fan-out)
    participant Ar as Architecture
    participant Es as Estimation
    participant Sc as Scoring
    participant C as Critic/Architect
    participant Rep as Reporting

    U->>O: Phase 11 handoff
    O->>I: Assemble solution brief
    I-->>O: SolutionBrief
    O->>D: Generate options (parallel)
    D-->>O: SolutionOptions[]
    O->>Ar: Design architectures
    Ar-->>O: SolutionArchitectures[]
    O->>Es: Estimate effort/cost/risk
    Es-->>O: EstimatedOptions[]
    O->>Sc: Score + recommend
    Sc-->>O: RecommendedSolution
    O->>C: Red-team + spikes
    alt gap / critical risk
        C->>Ar: Re-architect (bounded loop)
        Ar-->>C: Updated design
    end
    C-->>O: ValidatedSolution + TechnicalRisks
    O->>Rep: Build design doc + handoff
    Rep-->>U: Recommendation for sign-off
    U-->>O: Approve
    O->>O: Emit DemonstrationHandoff -> Phase 13
```

---

### Key takeaways

- **Qualified deal in -> validated, costed solution architecture out**, with a clear recommendation and risks.
- The harness is a **supervisor-driven state machine** that **diverges** (multiple options) then **converges** (one recommendation), with an **architect-review critique** and **time-boxed spikes**.
- **Guardrails** (must-have coverage, non-functional checks, labeled estimates, bounded loops) keep designs feasible and honest.

