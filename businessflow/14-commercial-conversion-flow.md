# Commercial Conversion - Agent Flow & Harness

> **Phase 14 of the Complete Customer Lifecycle**
> **Goal:** Prepare proposals, negotiate terms and close the deal - turning a proven solution into a **signed contract** ready for Phase 15 (Solution Delivery & Relationship Management).

This document covers:

1. [User inputs required](#1-user-inputs-required)
2. [Step-by-step breakdown](#2-step-by-step-breakdown)
3. [The agent harness / orchestration architecture](#3-agent-harness--orchestration-architecture)
4. [Flow diagram (Mermaid)](#4-flow-diagram)

---

## 1. User Inputs Required

Commercial Conversion is **auto-fed from Phase 13** and drives proposal, negotiation, and signature under tight human + legal oversight.

### Tier 1 - Minimum viable input (at least ONE required)

| Input | Description | Example |
|-------|-------------|---------|
| **Conversion handoff** | Proven value + remaining objections from Phase 13 | `ConversionHandoff` object |
| **Deal + pricing basis** | Standalone deal inputs | "Scope + value proven + price band" |

### Tier 2 - Refinement input (optional, improves precision)

| Input | Description | Example |
|-------|-------------|---------|
| **Pricing model & guardrails** | Price list + discount limits | "List EUR 80k, max 15% discount" |
| **Contract templates** | MSA/SOW/order form | "Standard MSA + SOW" |
| **Approval matrix** | Who approves what | "Discount >10% needs VP" |
| **Legal/compliance terms** | Non-negotiables | "DPA required, EU jurisdiction" |
| **Decision process** | Procurement/security steps | "Security review + legal redlines" |

### Tier 3 - Strategic input (optional, shapes weights)

| Input | Description |
|-------|-------------|
| **Negotiation strategy** | Anchor, concessions, walk-away |
| **Close timeline** | Target sign date |
| **Expansion intent** | Land-and-expand framing |

### Input contract (schema the harness validates against)

```json
{
  "conversion_handoff": { "proven_value": [], "remaining_objections": [] },
  "pricing": { "list": 0, "max_discount_pct": 0 },
  "contract_templates": ["MSA", "SOW", "order_form"],
  "approval_matrix": [ { "condition": "", "approver": "" } ],
  "legal_terms": ["string"],
  "decision_process": "string",
  "negotiation_strategy": { "anchor": 0, "walk_away": 0 },
  "close_target_date": "string"
}
```

> The **Intake Agent** builds a `DealFile`: scope, value, price band, objections to resolve, and the approval/legal constraints.


## 2. Step-by-Step Breakdown

Commercial Conversion runs as a **7-step pipeline** with strong human + legal gates.

### Step 1 - Deal File Assembly
- **Input:** Phase 13 handoff + pricing/legal/approval config.
- **Actions:** Compile scope, proven value, pricing basis, open objections, and the approval/legal constraints.
- **Artifact:** `DealFile`.
- **Exit gate:** Deal file has scope + value + price basis + open objections.

### Step 2 - Objection Resolution & Value Framing (fan-out)
- **Input:** `DealFile`.
- **Actions (parallel per objection):** Prepare responses to remaining objections; build the ROI/business case tying price to proven value.
- **Artifact:** `ValueCase` + `ObjectionResponses[]`.
- **Exit gate:** Every blocking objection has a prepared response.

### Step 3 - Proposal & Pricing Generation
- **Input:** `ValueCase` + pricing guardrails.
- **Actions:** Generate the proposal (scope, deliverables, pricing, terms) within discount guardrails; prepare options (good/better/best) if useful.
- **Artifact:** `ProposalDraft`.
- **Exit gate:** Proposal within pricing guardrails; else flag for approval.

### Step 4 - Internal Approval & Compliance Review
- **Input:** `ProposalDraft`.
- **Actions:** Route through the approval matrix; legal/compliance review of terms; ensure required clauses (DPA, liability).
- **Artifact:** `ApprovedProposal`.
- **Exit gate:** All required approvals + legal sign-off obtained.

### Step 5 - Negotiation Support
- **Input:** `ApprovedProposal` (live negotiation).
- **Actions:** Support the negotiation (human-led): model concession scenarios, track redlines, enforce walk-away limits, prepare counter-offers. Each concession re-checks the approval matrix.
- **Artifact:** `NegotiationState` + `RedlineLog`.
- **Exit gate:** Terms converge within approved limits (or escalate).

### Step 6 - Risk & Terms Validation (Red-Team)
- **Input:** `NegotiationState`.
- **Actions:** Critic/legal red-team the final terms for margin erosion, risky clauses, and scope creep vs. deliverability.
- **Artifact:** `ValidatedTerms` + `DealRisks[]`.
- **Exit gate:** No out-of-policy term or unacceptable risk remains.

### Step 7 - Closing & Handoff
- **Input:** `ValidatedTerms`.
- **Actions:** Finalize the contract, route for e-signature, confirm execution, and emit a handoff to Phase 15 (Delivery & Relationship Management) with scope + commitments.
- **Artifact:** `SignedContract` + `DeliveryHandoff`.
- **Exit gate:** Contract fully executed by both parties.

### Pipeline summary table

| Step | Owner Agent | Input | Output Artifact |
|------|-------------|-------|-----------------|
| 1. Deal file | Intake Agent | Handoff/config | `DealFile` |
| 2. Objections | Value Agents (fan-out) | `DealFile` | `ValueCase` |
| 3. Proposal | Proposal Agent | value + guardrails | `ProposalDraft` |
| 4. Approve | Approval/Legal Agent | `ProposalDraft` | `ApprovedProposal` |
| 5. Negotiate | Negotiation Agent | `ApprovedProposal` | `NegotiationState` |
| 6. Validate | Critic/Legal Agent | `NegotiationState` | `ValidatedTerms` |
| 7. Close | Closing Agent | `ValidatedTerms` | `SignedContract` |

---

## 3. Agent Harness / Orchestration Architecture

The harness is a **stateful supervisor orchestrator** over a shared blackboard, with **mandatory human + legal gates** and strict policy enforcement (the agent never signs or concedes beyond limits autonomously).

### 3.1 Components

| Component | Role |
|-----------|------|
| **Orchestrator (Supervisor)** | State machine; approval routing; gates, loops, persistence. |
| **Intake Agent** | Compiles the `DealFile`. |
| **Value Agents (pool)** | Fan-out objection handling + ROI case. |
| **Proposal Agent** | Generates proposal within guardrails. |
| **Approval/Legal Agent** | Enforces approval matrix + legal review. |
| **Negotiation Agent** | Concession modeling + redline tracking (human-led). |
| **Critic/Legal Agent** | Red-team of terms + risk. |
| **Closing Agent** | Contract finalization + e-signature. |
| **Tool Layer** | CPQ/pricing, contract/CLM system, e-signature, approval workflow, CRM, ROI calculator. |
| **Shared State (Blackboard)** | Deal file, value case, proposal, approvals, negotiation state, terms, audit log. |
| **Human-in-the-Loop (HITL)** | Approvers, legal, and the AE who negotiates/signs. |

### 3.2 Orchestration patterns used

- **Pipeline / state machine** with mandatory approval + legal gates.
- **Fan-out / fan-in** at objection handling.
- **Supervisor routing** with loop-backs (concession -> re-approval).
- **Blackboard memory** shared by all agents.
- **Reflexion / critique loop** on final terms.
- **Guardrails**: discount limits, approval matrix, required clauses, walk-away enforcement.

### 3.3 Control & quality rules (the "harness contract")

- **The agent never commits to price/terms beyond policy; humans approve and sign.**
- **Every concession re-triggers the approval matrix.**
- **Required legal clauses are non-negotiable gates.**
- **Exit gates are hard**; loop back or escalate to HITL/legal.
- **Bounded loops** (negotiation rounds capped before escalation).
- **Full audit trail** of pricing, approvals, redlines, and signature.

### 3.4 State object (blackboard) shape

```json
{
  "deal_file": { "scope": "", "value": [], "price_basis": "", "open_objections": [] },
  "value_case": { "roi": {}, "objection_responses": [] },
  "proposal_draft": { "pricing": {}, "terms": [], "within_guardrails": true },
  "approved_proposal": { "approvals": [], "legal_signoff": true },
  "negotiation_state": { "redlines": [], "current_terms": {} },
  "validated_terms": { "risks": [], "in_policy": true },
  "signed_contract": { "status": "executed", "signed_at": "" },
  "handoff": { "commitments": [] },
  "audit_log": [],
  "budget": { "tokens_used": 0, "tool_calls": 0, "rounds": 0 }
}
```

---

---

## 4. Flow Diagram

### 4.1 End-to-end pipeline (with loops & gates)

```mermaid
flowchart TD
    U([Phase 13 handoff: proven value]) --> ORQ{​{Orchestrator / Supervisor}}

    ORQ --> S1[Step 1: Intake Agent<br/>Deal File]
    S1 -->|Gate: scope+value+price| FO{​{Fan-out objection handling}}
    FO --> V1[Objection 1]
    FO --> V2[Objection N]
    V1 --> FI{​{Fan-in}}
    V2 --> FI

    FI -->|Gate: responses ready| S3[Step 3: Proposal Agent<br/>Generate proposal]
    S3 -->|out of guardrails| APPR
    S3 -->|Gate: within guardrails| S4[Step 4: Approval/Legal]
    S4 --> APPR[/HITL: approvals + legal sign-off/]
    APPR -->|approved| S5[Step 5: Negotiation Agent<br/>Concession modeling]
    S5 -->|new concession| APPR
    S5 -->|Gate: terms converge| S6[Step 6: Critic/Legal<br/>Red-team terms + risk]
    S6 -->|out-of-policy| S5
    S6 -->|Gate: in-policy| S7[Step 7: Closing Agent<br/>Finalize + e-sign]

    S7 --> HITL2[/HITL: customer signs/]
    HITL2 --> OUT([Handoff to Phase 15:<br/>Delivery & Relationship Mgmt])

    classDef agent fill:#e6f0ff,stroke:#2b6cb0,color:#000;
    classDef human fill:#ffe6e6,stroke:#c53030,color:#000;
    class S1,V1,V2,S3,S4,S5,S6,S7 agent;
    class APPR,HITL2 human;
```

### 4.2 Harness / orchestration architecture (component view)

```mermaid
flowchart LR
    subgraph HITL[Human-in-the-Loop]
        U([AE / Approvers / Legal])
    end
    subgraph CORE[Orchestration Core]
        ORQ{​{Orchestrator + Approval Routing}}
        BB[(Shared State<br/>Blackboard)]
    end
    subgraph AGENTS[Specialist Agents]
        A1[Intake]
        A2[Value Pool]
        A3[Proposal]
        A4[Approval/Legal]
        A5[Negotiation]
        A6[Critic/Legal]
        A7[Closing]
    end
    subgraph TOOLS[Tool Layer]
        T1[CPQ / Pricing]
        T2[Contract / CLM]
        T3[E-signature]
        T4[Approval Workflow]
        T5[CRM / ROI Calc]
    end
    U <--> ORQ
    ORQ <--> BB
    ORQ --> A1 & A2 & A3 & A4 & A5 & A6 & A7
    A1 & A2 & A3 & A4 & A5 & A6 & A7 <--> BB
    A2 --> T5
    A3 --> T1 & T2
    A4 --> T4
    A7 --> T3
    A7 -->|Handoff package| PH15([Phase 15: Delivery & Relationship Mgmt])
```

### 4.3 Sequence view (how one run plays out)

```mermaid
sequenceDiagram
    participant U as AE/Approvers
    participant O as Orchestrator
    participant I as Intake
    participant Va as Value (fan-out)
    participant Pr as Proposal
    participant Ap as Approval/Legal
    participant Ng as Negotiation
    participant C as Critic/Legal
    participant Cl as Closing

    U->>O: Phase 13 handoff
    O->>I: Assemble deal file
    I-->>O: DealFile
    O->>Va: Handle objections + ROI (parallel)
    Va-->>O: ValueCase
    O->>Pr: Generate proposal (within guardrails)
    Pr-->>O: ProposalDraft
    O->>Ap: Route approvals + legal
    Ap-->>U: Approve / sign off
    U-->>O: Approved
    O->>Ng: Support negotiation
    loop each concession
        Ng->>Ap: Re-check approval matrix
        Ap-->>Ng: Approved/denied
    end
    Ng-->>O: NegotiationState
    O->>C: Red-team terms + risk
    alt out-of-policy
        C->>Ng: Renegotiate (bounded rounds)
        Ng-->>C: Updated terms
    end
    C-->>O: ValidatedTerms
    O->>Cl: Finalize + e-sign
    Cl-->>U: Contract for signature
    U-->>O: Signed
    O->>O: Emit DeliveryHandoff -> Phase 15
```

---

### Key takeaways

- **Proven solution in -> signed contract out**, with objections resolved and terms within policy.
- The harness is a **supervisor-driven state machine** with **mandatory approval + legal gates** and a **negotiation loop** that re-checks policy on every concession.
- **Guardrails** (the agent never signs/concedes beyond limits, required clauses, approval matrix, walk-away enforcement) keep commercial risk controlled.

