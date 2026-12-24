# Contact Discovery - Agent Flow & Harness

> **Phase 6 of the Complete Customer Lifecycle**
> **Goal:** Identify relevant decision-makers and stakeholders - turning a qualified opportunity into a **mapped, verified, prioritized set of contacts (the buying committee)** ready for Phase 7 (Customer Outreach).

This document covers:

1. [User inputs required](#1-user-inputs-required)
2. [Step-by-step breakdown](#2-step-by-step-breakdown)
3. [The agent harness / orchestration architecture](#3-agent-harness--orchestration-architecture)
4. [Flow diagram (Mermaid)](#4-flow-diagram)

---

## 1. User Inputs Required

Contact Discovery is **auto-fed from Phase 5** (with the buying context) and runs per target account.

### Tier 1 - Minimum viable input (at least ONE required)

| Input | Description | Example |
|-------|-------------|---------|
| **Contact Discovery handoff** | Opportunity + buying context from Phase 5 | `ContactDiscoveryHandoff` object |
| **Target company** | Company to map if standalone | "Acme Corp, acme.com" |

### Tier 2 - Refinement input (optional, improves precision)

| Input | Description | Example |
|-------|-------------|---------|
| **Target roles/titles** | Who you want to reach | "Head of Ops, CFO, IT Director" |
| **Buying committee model** | Economic/technical/user/champion roles | "Need champion + economic buyer" |
| **Seniority band** | Decision authority level | "Director+ only" |
| **Exclusions** | Do-not-contact lists | "No contractors, no interns" |
| **Compliance scope** | Consent/data rules | "GDPR legitimate interest only" |

### Tier 3 - Strategic input (optional, shapes weights)

| Input | Description |
|-------|-------------|
| **Entry strategy** | Top-down vs. bottom-up vs. multi-thread |
| **Contact depth** | One champion vs. full committee |
| **Data confidence bar** | Minimum verification level |

### Input contract (schema the harness validates against)

```json
{
  "contact_handoff": { "opportunity": {}, "buying_context": [] },
  "target_company": { "name": "string", "domain": "string" },
  "target_roles": ["string"],
  "buying_committee": ["economic", "technical", "user", "champion", "blocker"],
  "seniority_band": "string",
  "exclusions": ["string"],
  "compliance_scope": "string",
  "confidence_bar": "low | medium | high"
}
```

> The **Intake Agent** turns the buying context into a target `ContactProfile` (roles x seniority x committee function) per account.


## 2. Step-by-Step Breakdown

Contact Discovery runs as a **7-step pipeline** per account.

### Step 1 - Contact Profile Definition
- **Input:** Phase 5 handoff + target roles/committee model.
- **Actions:** Define the ideal buying committee for this opportunity (roles, seniority, functions).
- **Artifact:** `ContactProfile[]`.
- **Exit gate:** Profile covers >= 1 decision role + >= 1 champion/user role.

### Step 2 - Candidate Sourcing (fan-out)
- **Input:** `ContactProfile`.
- **Actions (parallel):** Find people via professional networks, company site/team pages, web search, org-chart tools, and press mentions. Record provenance.
- **Artifact:** `ContactCandidates[]`.
- **Exit gate:** >= 1 candidate per critical committee role (or sources exhausted).

### Step 3 - Deduplication & Identity Resolution
- **Input:** `ContactCandidates[]`.
- **Actions:** Merge duplicate profiles across sources; attach to the correct company entity.
- **Artifact:** `CanonicalContacts[]`.
- **Exit gate:** No duplicate persons remain above similarity threshold.

### Step 4 - Enrichment & Verification
- **Input:** `CanonicalContacts[]`.
- **Actions:** Enrich role, seniority, tenure, reporting line, and reachable channels (email/social). Verify contact data (e.g., deliverability) and apply compliance filters. Cite everything.
- **Artifact:** `VerifiedContacts[]`.
- **Exit gate:** Each contact has a verified reachable channel or is flagged.

### Step 5 - Committee Mapping & Scoring
- **Input:** `VerifiedContacts[]`.
- **Actions:** Map contacts to committee functions and score on a weighted rubric:

  | Dimension | What it measures |
  |-----------|------------------|
  | **Role relevance** | Fit to the opportunity/pain |
  | **Decision authority** | Influence over the buy |
  | **Reachability** | Channel quality + verification |
  | **Champion potential** | Likelihood to advocate internally |
  | **Data confidence** | Reliability of the record |

- **Artifact:** `MappedCommittee[]`.
- **Exit gate:** All contacts mapped + scored.

### Step 6 - Validation & Critique (Red-Team)
- **Input:** `MappedCommittee[]`.
- **Actions:** Critic Agent checks for role mismatches, stale/left-company contacts, consent gaps, and unverified data; triggers bounded re-verification.
- **Artifact:** `ValidatedCommittee[]`.
- **Exit gate:** No primary contact is unverified or non-compliant.

### Step 7 - Prioritization & Handoff
- **Input:** `ValidatedCommittee[]`.
- **Actions:** Rank contacts, designate primary/secondary targets and entry point, produce a stakeholder map report, and emit a handoff to Phase 7 (Customer Outreach).
- **Artifact:** `StakeholderMap` + `OutreachHandoff`.
- **Exit gate:** >= 1 compliant, verified primary contact (or loop with refined profile).

### Pipeline summary table

| Step | Owner Agent | Input | Output Artifact |
|------|-------------|-------|-----------------|
| 1. Profile | Intake Agent | Handoff/roles | `ContactProfile[]` |
| 2. Source | Sourcing Agents (fan-out) | `ContactProfile` | `ContactCandidates[]` |
| 3. Dedup | Identity-Resolution Agent | `ContactCandidates[]` | `CanonicalContacts[]` |
| 4. Verify | Verification Agents (fan-out) | `CanonicalContacts[]` | `VerifiedContacts[]` |
| 5. Map/Score | Scoring Agent | `VerifiedContacts[]` | `MappedCommittee[]` |
| 6. Critique | Critic Agent | `MappedCommittee[]` | `ValidatedCommittee[]` |
| 7. Prioritize | Reporting Agent | `ValidatedCommittee[]` | `StakeholderMap` |

---

## 3. Agent Harness / Orchestration Architecture

The harness is a **stateful supervisor orchestrator** over a shared blackboard, using the common **supervisor + specialist + fan-out/fan-in** pattern.

### 3.1 Components

| Component | Role |
|-----------|------|
| **Orchestrator (Supervisor)** | State machine; gates, loops, persistence. |
| **Intake Agent** | Defines the target `ContactProfile`. |
| **Sourcing Agents (pool)** | Fan-out candidate sourcing with provenance. |
| **Identity-Resolution Agent** | Dedup + attach to company. |
| **Verification Agents (pool)** | Enrich + verify channels + compliance filter. |
| **Scoring Agent** | Deterministic committee-mapping rubric. |
| **Critic Agent** | Red-team of role/consent/freshness issues. |
| **Reporting Agent** | Stakeholder map + handoff. |
| **Tool Layer** | Professional networks, web search, org-chart tools, email verification, consent/compliance registry, vector store. |
| **Shared State (Blackboard)** | Profiles, candidates, canonical contacts, verification, scores, audit log. |
| **Human-in-the-Loop (HITL)** | Compliance/approval checkpoint. |

### 3.2 Orchestration patterns used

- **Pipeline / state machine** with hard gates.
- **Fan-out / fan-in** at sourcing and verification.
- **Supervisor routing** with loop-backs (Critic -> Verification).
- **Blackboard memory** shared by all agents.
- **Reflexion / critique loop** before handoff.
- **Guardrails**: compliance-first filtering, verification thresholds, provenance.

### 3.3 Control & quality rules (the "harness contract")

- **No contact leaves without compliance clearance + verified channel + provenance.**
- **Exit gates are hard**; loop back or escalate to HITL.
- **Bounded loops** (max 2 re-verification passes).
- **Deterministic scoring** for reproducibility.
- **Full audit trail** of sourcing + consent basis.
- **Cost/time budget** with graceful degradation.

### 3.4 State object (blackboard) shape

```json
{
  "contact_profile": [],
  "contact_candidates": [],
  "canonical_contacts": [],
  "verified_contacts": [ { "contact_id": "", "channels": [], "compliance": "", "citations": [] } ],
  "mapped_committee": [ { "contact_id": "", "function": "", "scores": {} } ],
  "validated_committee": [ { "contact_id": "", "confidence": 0.0, "compliant": true } ],
  "report": {},
  "handoff": { "primary_contacts": [], "entry_point": "" },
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
    U([Phase 5 handoff / company]) --> ORQ{​{Orchestrator / Supervisor}}

    ORQ --> S1[Step 1: Intake Agent<br/>Define ContactProfile]
    S1 -->|Gate: committee defined| FO1{​{Fan-out sourcing}}
    FO1 --> So1[Sourcing 1]
    FO1 --> So2[Sourcing N]
    So1 --> FI1{​{Fan-in}}
    So2 --> FI1

    FI1 -->|Gate: role coverage| S3[Step 3: Identity Resolution<br/>Dedup + attach]
    S3 -->|Gate: no duplicates| FO2{​{Fan-out verification}}
    FO2 --> V1[Verify 1]
    FO2 --> V2[Verify N]
    V1 --> FI2{​{Fan-in}}
    V2 --> FI2

    FI2 -->|Gate: channel verified| S5[Step 5: Scoring Agent<br/>Committee mapping]
    S5 -->|Gate: mapped + scored| S6[Step 6: Critic Agent<br/>Red-team role/consent]
    S6 -->|unverified/consent gap| FO2
    S6 -->|Gate: primaries compliant| S7[Step 7: Reporting Agent<br/>Stakeholder Map + Handoff]

    S7 --> HITL[/HITL: compliance approval/]
    HITL -->|approved| OUT([Handoff to Phase 7:<br/>Customer Outreach])
    HITL -->|refine| S1

    classDef agent fill:#e6f0ff,stroke:#2b6cb0,color:#000;
    classDef human fill:#ffe6e6,stroke:#c53030,color:#000;
    class S1,So1,So2,S3,V1,V2,S5,S6,S7 agent;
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
        A2[Sourcing Pool]
        A3[Identity Resolution]
        A4[Verification Pool]
        A5[Scoring]
        A6[Critic]
        A7[Reporting]
    end
    subgraph TOOLS[Tool Layer]
        T1[Professional Networks]
        T2[Web / Team Pages]
        T3[Org-chart Tools]
        T4[Email Verification]
        T5[Consent / Compliance Registry]
    end
    U <--> ORQ
    ORQ <--> BB
    ORQ --> A1 & A2 & A3 & A4 & A5 & A6 & A7
    A1 & A2 & A3 & A4 & A5 & A6 & A7 <--> BB
    A2 --> T1 & T2 & T3
    A4 --> T4 & T5
    A7 -->|Handoff package| PH7([Phase 7: Customer Outreach])
```

### 4.3 Sequence view (how one run plays out)

```mermaid
sequenceDiagram
    participant U as User
    participant O as Orchestrator
    participant I as Intake
    participant So as Sourcing (fan-out)
    participant Ir as Identity Resolution
    participant Ve as Verification (fan-out)
    participant Sc as Scoring
    participant C as Critic
    participant Rep as Reporting

    U->>O: Phase 5 handoff / company
    O->>I: Define contact profile
    I-->>O: ContactProfile[]
    O->>So: Source candidates (parallel)
    So-->>O: ContactCandidates[]
    O->>Ir: Dedup + attach
    Ir-->>O: CanonicalContacts[]
    O->>Ve: Enrich + verify + compliance (parallel)
    Ve-->>O: VerifiedContacts[]
    O->>Sc: Map committee + score
    Sc-->>O: MappedCommittee[]
    O->>C: Red-team role/consent/freshness
    alt unverified or consent gap
        C->>Ve: Re-verify (bounded loop)
        Ve-->>C: Updated contacts
    end
    C-->>O: ValidatedCommittee[]
    O->>Rep: Build stakeholder map + handoff
    Rep-->>O: StakeholderMap
    O-->>U: Contacts for compliance approval
    U-->>O: Approve
    O->>O: Emit OutreachHandoff -> Phase 7
```

---

### Key takeaways

- **Opportunity in -> verified, compliant, prioritized buying committee out**, with a designated entry point.
- The harness is a **supervisor-driven state machine** with **two fan-out stages** (source + verify), a **critique loop**, and a **compliance checkpoint**.
- **Guardrails** (compliance-first, verified channels, provenance, bounded loops, deterministic scoring) keep outreach legal and effective.

