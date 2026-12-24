# Solution Delivery & Relationship Management - Agent Flow & Harness

> **Phase 15 of the Complete Customer Lifecycle**
> **Goal:** Implement the solution, measure outcomes, maintain the relationship and discover further opportunities - turning a signed contract into a **delivered solution, realized value, a healthy relationship, and new opportunities** that feed back into the lifecycle (loop to Phase 4/5 for the installed base).

This document covers:

1. [User inputs required](#1-user-inputs-required)
2. [Step-by-step breakdown](#2-step-by-step-breakdown)
3. [The agent harness / orchestration architecture](#3-agent-harness--orchestration-architecture)
4. [Flow diagram (Mermaid)](#4-flow-diagram)

---

## 1. User Inputs Required

This phase is **auto-fed from Phase 14** and runs continuously (delivery + ongoing relationship), not as a one-shot.

### Tier 1 - Minimum viable input (at least ONE required)

| Input | Description | Example |
|-------|-------------|---------|
| **Delivery handoff** | Signed scope + commitments from Phase 14 | `DeliveryHandoff` object |
| **Contract + success criteria** | Standalone delivery inputs | "SOW + success metrics" |

### Tier 2 - Refinement input (optional, improves precision)

| Input | Description | Example |
|-------|-------------|---------|
| **Delivery methodology** | How you implement | "Agile, 2-week sprints" |
| **Success metrics / KPIs** | Outcomes to measure | "Reduce close time by 40%" |
| **Resource plan** | Team + roles | "PM, 2 engineers, CSM" |
| **Governance cadence** | Check-ins + reviews | "Weekly standup, monthly QBR" |
| **Support model** | SLA + channels | "8x5 support, 4h SLA" |

### Tier 3 - Strategic input (optional, shapes weights)

| Input | Description |
|-------|-------------|
| **Expansion strategy** | Upsell/cross-sell intent |
| **Health thresholds** | When to intervene |
| **Advocacy goals** | References / case studies |

### Input contract (schema the harness validates against)

```json
{
  "delivery_handoff": { "scope": "", "commitments": [], "success_criteria": [] },
  "contract": {},
  "methodology": "agile | waterfall | hybrid",
  "kpis": ["string"],
  "resource_plan": [ { "role": "string" } ],
  "governance_cadence": "string",
  "support_model": { "sla": "string", "channels": [] },
  "expansion_strategy": "string",
  "health_thresholds": {}
}
```

> The **Intake Agent** builds a `DeliveryPlan` + `AccountPlan`: implementation milestones, KPIs, governance, and expansion hypotheses.


## 2. Step-by-Step Breakdown

This phase runs as a **7-step pipeline** that then becomes a **continuous loop** (health + expansion feed back into the lifecycle).

### Step 1 - Delivery & Account Planning
- **Input:** Phase 14 handoff + methodology/KPIs.
- **Actions:** Build the implementation plan (milestones, resources, governance) and an account plan (KPIs, health model, expansion hypotheses).
- **Artifact:** `DeliveryPlan` + `AccountPlan`.
- **Exit gate:** Plans have milestones + measurable KPIs + governance cadence.

### Step 2 - Implementation Execution (fan-out)
- **Input:** `DeliveryPlan`.
- **Actions (parallel workstreams):** Configure/build, integrate, migrate data, test, and train users against milestones; track status and blockers.
- **Artifact:** `ImplementationStatus`.
- **Exit gate:** All must-have milestones delivered + acceptance tests pass.

### Step 3 - Go-Live & Adoption
- **Input:** `ImplementationStatus`.
- **Actions:** Cut over to production, onboard users, drive adoption, and monitor early usage.
- **Artifact:** `AdoptionState`.
- **Exit gate:** Solution live + baseline adoption threshold reached.

### Step 4 - Outcome Measurement
- **Input:** `AdoptionState` + KPIs.
- **Actions:** Measure KPIs vs. the promised success criteria (and the Phase 5/11 value case); compute realized value. Cite data sources.
- **Artifact:** `OutcomeReport`.
- **Exit gate:** Each KPI has a measured value vs. target.

### Step 5 - Relationship & Health Management
- **Input:** `OutcomeReport` + usage/support data.
- **Actions:** Compute an account health score; run governance (QBRs); manage support/escalations; capture satisfaction (NPS/CSAT).

  | Dimension | What it measures |
  |-----------|------------------|
  | **Value realized** | KPI attainment vs. target |
  | **Adoption** | Active usage depth/breadth |
  | **Sentiment** | NPS/CSAT + qualitative |
  | **Support health** | Tickets, SLA adherence |
  | **Engagement** | Stakeholder responsiveness |

- **Artifact:** `AccountHealth`.
- **Exit gate:** Health scored; at-risk accounts flagged for intervention.

### Step 6 - Risk/Churn Red-Team & Expansion Discovery (Red-Team)
- **Input:** `AccountHealth` + `OutcomeReport`.
- **Actions:** Critic flags churn risk, unrealized value, and over-reported health; simultaneously mines usage + new pains for expansion/cross-sell opportunities.
- **Artifact:** `RiskFlags[]` + `ExpansionOpportunities[]`.
- **Exit gate:** Risks have mitigation plans; expansion ideas evidence-checked.

### Step 7 - Renewal, Advocacy & Lifecycle Loop-Back
- **Input:** `RiskFlags[]` + `ExpansionOpportunities[]`.
- **Actions:** Drive renewal, request references/case studies from advocates, and **loop expansion opportunities back into Phase 4/5** (Pain-Point Identification / Opportunity Assessment) for the installed base.
- **Artifact:** `RelationshipReport` + `ExpansionHandoff` (-> Phase 4/5).
- **Exit gate:** Renewal on track + >= 0 qualified expansion opportunities routed.

### Pipeline summary table

| Step | Owner Agent | Input | Output Artifact |
|------|-------------|-------|-----------------|
| 1. Plan | Intake Agent | Handoff/KPIs | `DeliveryPlan` + `AccountPlan` |
| 2. Implement | Delivery Agents (fan-out) | `DeliveryPlan` | `ImplementationStatus` |
| 3. Go-live | Adoption Agent | `ImplementationStatus` | `AdoptionState` |
| 4. Measure | Measurement Agent | `AdoptionState` | `OutcomeReport` |
| 5. Health | Relationship Agent | outcome + usage | `AccountHealth` |
| 6. Risk/Expand | Critic/Expansion Agent | `AccountHealth` | `RiskFlags` + `ExpansionOpportunities` |
| 7. Renew/Loop | Reporting Agent | risks + expansions | `RelationshipReport` |

---

---

## 3. Agent Harness / Orchestration Architecture

The harness is a **stateful supervisor orchestrator** that transitions from a **delivery pipeline** into a **long-running, event-driven relationship loop** feeding opportunities back into the lifecycle.

### 3.1 Components

| Component | Role |
|-----------|------|
| **Orchestrator (Supervisor)** | State machine + long-running event loop; gates, escalations, persistence. |
| **Intake Agent** | Builds `DeliveryPlan` + `AccountPlan`. |
| **Delivery Agents (pool)** | Fan-out implementation workstreams. |
| **Adoption Agent** | Go-live + onboarding + usage monitoring. |
| **Measurement Agent** | KPI/outcome measurement vs. value case. |
| **Relationship Agent** | Health scoring, QBRs, support, satisfaction. |
| **Critic/Expansion Agent** | Churn red-team + expansion mining. |
| **Reporting Agent** | Relationship report + loop-back handoff. |
| **Tool Layer** | Project/PSA tooling, product usage analytics, support/ticketing, CRM/CSM platform, survey tools, data warehouse. |
| **Shared State (Blackboard)** | Plans, status, adoption, outcomes, health, risks, expansions, audit log. |
| **Human-in-the-Loop (HITL)** | Delivery team + CSM/AE for QBRs, escalations, renewals. |

### 3.2 Orchestration patterns used

- **Pipeline -> long-running event loop** (continuous health + expansion monitoring).
- **Fan-out / fan-in** across implementation workstreams.
- **Supervisor routing** with escalations (at-risk) and **lifecycle loop-back** (expansion -> Phase 4/5).
- **Blackboard memory** as the durable account record.
- **Reflexion / critique loop** for churn risk + honest health.
- **Guardrails**: outcome measurement cited to data, SLA/governance enforcement.

### 3.3 Control & quality rules (the "harness contract")

- **Reported outcomes are measured from real data and cited, not asserted.**
- **At-risk health triggers mandatory human escalation.**
- **Expansion opportunities re-enter the lifecycle through Phase 4/5 (no shortcutting validation).**
- **Exit gates are hard**; loop back or escalate to HITL.
- **Bounded automation**: renewals/expansions proposed by agents, decided by humans.
- **Full audit trail** of delivery, outcomes, and relationship events.

### 3.4 State object (blackboard) shape

```json
{
  "delivery_plan": { "milestones": [], "governance": "" },
  "account_plan": { "kpis": [], "expansion_hypotheses": [] },
  "implementation_status": [ { "workstream": "", "status": "", "blockers": [] } ],
  "adoption_state": { "live": true, "active_users": 0 },
  "outcome_report": [ { "kpi": "", "target": 0, "actual": 0, "source": "" } ],
  "account_health": { "score": 0.0, "dimensions": {}, "at_risk": false },
  "risk_flags": [ { "risk": "", "mitigation": "" } ],
  "expansion_opportunities": [ { "opp_id": "", "evidence": [] } ],
  "report": {},
  "handoff": { "expansion_to_phase_4_5": [] },
  "audit_log": [],
  "budget": { "tokens_used": 0, "tool_calls": 0 }
}
```

---


## 4. Flow Diagram

### 4.1 End-to-end pipeline (with loops & gates)

```mermaid
flowchart TD
    U([Phase 14 handoff: signed contract]) --> ORQ{​{Orchestrator / Supervisor}}

    ORQ --> S1[Step 1: Intake Agent<br/>Delivery + Account Plan]
    S1 -->|Gate: milestones+KPIs| FO{​{Fan-out implementation}}
    FO --> W1[Workstream: Build]
    FO --> W2[Workstream: Integrate]
    FO --> W3[Workstream: Train]
    W1 --> FI{​{Fan-in}}
    W2 --> FI
    W3 --> FI

    FI -->|Gate: milestones + acceptance| S3[Step 3: Adoption Agent<br/>Go-live + onboarding]
    S3 -->|Gate: live + baseline adoption| S4[Step 4: Measurement Agent<br/>KPIs vs targets]
    S4 -->|Gate: outcomes measured| S5[Step 5: Relationship Agent<br/>Health + QBR + support]
    S5 -->|Gate: health scored| S6[Step 6: Critic/Expansion<br/>Churn risk + expansion mining]
    S6 -->|at-risk| ESC[/HITL: escalation/intervention/]
    ESC --> S5
    S6 --> S7[Step 7: Reporting Agent<br/>Renewal + Advocacy + Loop-back]

    S7 -->|renewal| RENEW([Renewal track])
    S7 -->|expansion opportunities| LOOP([Loop back to Phase 4/5:<br/>Pain-Point / Opportunity])

    classDef agent fill:#e6f0ff,stroke:#2b6cb0,color:#000;
    classDef human fill:#ffe6e6,stroke:#c53030,color:#000;
    class S1,W1,W2,W3,S3,S4,S5,S6,S7,RENEW agent;
    class ESC human;
```

### 4.2 Harness / orchestration architecture (component view)

```mermaid
flowchart LR
    subgraph HITL[Human-in-the-Loop]
        U([Delivery / CSM / AE])
    end
    subgraph CORE[Orchestration Core]
        ORQ{​{Orchestrator + Long-running Loop}}
        BB[(Shared State<br/>Durable Account Record)]
    end
    subgraph AGENTS[Specialist Agents]
        A1[Intake]
        A2[Delivery Pool]
        A3[Adoption]
        A4[Measurement]
        A5[Relationship]
        A6[Critic/Expansion]
        A7[Reporting]
    end
    subgraph TOOLS[Tool Layer]
        T1[Project / PSA]
        T2[Usage Analytics]
        T3[Support / Ticketing]
        T4[CRM / CSM Platform]
        T5[Surveys / Data Warehouse]
    end
    U <--> ORQ
    ORQ <--> BB
    ORQ --> A1 & A2 & A3 & A4 & A5 & A6 & A7
    A1 & A2 & A3 & A4 & A5 & A6 & A7 <--> BB
    A2 --> T1
    A3 --> T2
    A4 --> T2 & T5
    A5 --> T3 & T4
    A7 -->|Expansion handoff| PH45([Phase 4/5: Pain-Point / Opportunity])
```

### 4.3 Sequence view (how one run plays out)

```mermaid
sequenceDiagram
    participant U as Delivery/CSM/AE
    participant O as Orchestrator
    participant I as Intake
    participant D as Delivery (fan-out)
    participant Ad as Adoption
    participant Me as Measurement
    participant Rl as Relationship
    participant C as Critic/Expansion
    participant Rep as Reporting

    U->>O: Phase 14 handoff (signed contract)
    O->>I: Build delivery + account plan
    I-->>O: DeliveryPlan + AccountPlan
    O->>D: Execute workstreams (parallel)
    D-->>O: ImplementationStatus
    O->>Ad: Go-live + onboarding
    Ad-->>O: AdoptionState
    O->>Me: Measure KPIs vs targets
    Me-->>O: OutcomeReport (cited)
    O->>Rl: Score health + QBR + support
    Rl-->>O: AccountHealth
    O->>C: Churn red-team + expansion mining
    alt at-risk
        C->>U: Escalate for intervention
        U-->>Rl: Remediation
    end
    C-->>O: RiskFlags + ExpansionOpportunities
    O->>Rep: Renewal + advocacy + loop-back
    Rep-->>U: Relationship report
    O->>O: Emit ExpansionHandoff -> Phase 4/5 (lifecycle loop)
```

---

### Key takeaways

- **Signed contract in -> delivered solution, measured value, healthy relationship, and new opportunities out** - and the lifecycle **loops back** to Phase 4/5 for the installed base.
- The harness transitions from a **delivery pipeline** into a **long-running, event-driven relationship loop** with **parallel implementation workstreams** and a **churn/expansion critique**.
- **Guardrails** (data-cited outcomes, mandatory at-risk escalation, expansion re-validated through Phase 4/5, human-decided renewals) keep delivery accountable and growth disciplined.

---

## Lifecycle loop closed

This is the final phase. Its `ExpansionHandoff` feeds back into **Phase 4 (Pain-Point Identification)** / **Phase 5 (Opportunity Assessment)** for existing customers, turning the 15-stage linear pipeline into a **continuous customer-lifecycle flywheel**.

