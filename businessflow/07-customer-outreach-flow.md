# Customer Outreach - Agent Flow & Harness

> **Phase 7 of the Complete Customer Lifecycle**
> **Goal:** Prepare and execute personalized communication to establish contact - turning a stakeholder map into **multi-channel, personalized, compliant outreach sequences that generate replies** ready for Phase 8 (Customer Engagement).

This document covers:

1. [User inputs required](#1-user-inputs-required)
2. [Step-by-step breakdown](#2-step-by-step-breakdown)
3. [The agent harness / orchestration architecture](#3-agent-harness--orchestration-architecture)
4. [Flow diagram (Mermaid)](#4-flow-diagram)

---

## 1. User Inputs Required

Customer Outreach is **auto-fed from Phase 6** and executes sequences across channels under strict compliance controls.

### Tier 1 - Minimum viable input (at least ONE required)

| Input | Description | Example |
|-------|-------------|---------|
| **Outreach handoff** | Stakeholder map + buying/pain context from Phase 6 | `OutreachHandoff` object |
| **Target contact + value hook** | Standalone single-contact outreach | "CFO + 'cut reporting time 40%'" |

### Tier 2 - Refinement input (optional, improves precision)

| Input | Description | Example |
|-------|-------------|---------|
| **Channels** | Allowed outreach channels | "Email + LinkedIn only" |
| **Tone/brand voice** | Messaging style | "Direct, no fluff, friendly" |
| **Sender identity** | From whom messages are sent | "AE: Jane Doe" |
| **Sequence cadence** | Touch count + spacing | "4 touches over 12 days" |
| **Assets/CTAs** | Links, case studies, meeting link | "Calendly + 1 case study" |
| **Compliance rules** | Opt-out, quiet hours, limits | "Include unsubscribe, no weekends" |

### Tier 3 - Strategic input (optional, shapes weights)

| Input | Description |
|-------|-------------|
| **Primary CTA goal** | Book meeting vs. reply vs. content download |
| **Personalization depth** | Light merge vs. deep per-contact research |
| **Volume vs. precision** | Throughput vs. hyper-personalized |

### Input contract (schema the harness validates against)

```json
{
  "outreach_handoff": { "stakeholder_map": {}, "buying_context": [] },
  "single_target": { "contact": {}, "value_hook": "string" },
  "channels": ["email", "linkedin", "phone"],
  "tone": "string",
  "sender_identity": "string",
  "cadence": { "touches": 0, "days": 0 },
  "assets": ["string"],
  "primary_cta": "meeting | reply | download",
  "personalization_depth": "light | standard | deep",
  "compliance_rules": ["string"]
}
```

> The **Intake Agent** assembles an `OutreachPlan` per contact: angle, channel mix, cadence, and compliance constraints.


## 2. Step-by-Step Breakdown

Customer Outreach runs as a **7-step pipeline** and then executes/monitors live sequences.

### Step 1 - Outreach Planning
- **Input:** Phase 6 handoff + channel/cadence/compliance config.
- **Actions:** Build a per-contact `OutreachPlan`: messaging angle (tied to pain), channel mix, cadence, CTA, compliance constraints.
- **Artifact:** `OutreachPlan[]`.
- **Exit gate:** Each contact has an angle + channel + compliant cadence.

### Step 2 - Personalization Research (fan-out)
- **Input:** `OutreachPlan`.
- **Actions (parallel):** Gather per-contact personalization hooks (recent posts, role changes, company news) tied to the pain. Cite sources.
- **Artifact:** `PersonalizationHooks[]`.
- **Exit gate:** Each contact has >= 1 relevant hook (or marked generic).

### Step 3 - Message Generation
- **Input:** `OutreachPlan` + `PersonalizationHooks`.
- **Actions:** Draft the full sequence per channel (subject lines, bodies, follow-ups) in the brand voice with the primary CTA and mandatory compliance elements.
- **Artifact:** `MessageDrafts[]`.
- **Exit gate:** Every message includes CTA + required compliance elements.

### Step 4 - Compliance & Quality Review
- **Input:** `MessageDrafts[]`.
- **Actions:** Check opt-out presence, claim accuracy, spam-trigger scoring, length/readability, and policy adherence.
- **Artifact:** `ApprovedMessages[]`.
- **Exit gate:** No message violates compliance or quality thresholds.

### Step 5 - Scheduling & Dispatch
- **Input:** `ApprovedMessages[]`.
- **Actions:** Schedule touches by cadence + quiet hours + rate limits; dispatch via channel connectors; log each send.
- **Artifact:** `DispatchLog[]`.
- **Exit gate:** All first touches scheduled/sent within limits.

### Step 6 - Response Monitoring & Classification
- **Input:** `DispatchLog[]` + inbound signals.
- **Actions:** Monitor replies, opens, clicks, bounces, opt-outs; classify intent (positive / neutral / objection / not-now / unsubscribe); auto-pause sequences on reply or opt-out.
- **Artifact:** `OutreachSignals[]`.
- **Exit gate:** Every inbound classified; opt-outs honored immediately.

### Step 7 - Optimization & Handoff
- **Input:** `OutreachSignals[]`.
- **Actions:** A Critic/Optimizer adjusts underperforming messaging (bounded A/B), compiles results, and emits a handoff to Phase 8 (Customer Engagement) for positive responders.
- **Artifact:** `OutreachReport` + `EngagementHandoff`.
- **Exit gate:** >= 1 positive responder routed (or sequence completes and recycles).

### Pipeline summary table

| Step | Owner Agent | Input | Output Artifact |
|------|-------------|-------|-----------------|
| 1. Plan | Intake Agent | Handoff/config | `OutreachPlan[]` |
| 2. Personalize | Research Agents (fan-out) | `OutreachPlan` | `PersonalizationHooks[]` |
| 3. Generate | Copy Agent | plan + hooks | `MessageDrafts[]` |
| 4. Review | Compliance Agent | `MessageDrafts[]` | `ApprovedMessages[]` |
| 5. Dispatch | Scheduler Agent | `ApprovedMessages[]` | `DispatchLog[]` |
| 6. Monitor | Monitor Agent | `DispatchLog[]` | `OutreachSignals[]` |
| 7. Optimize | Optimizer/Reporting Agent | `OutreachSignals[]` | `OutreachReport` |

---

## 3. Agent Harness / Orchestration Architecture

The harness is a **stateful supervisor orchestrator** over a shared blackboard, extended with an **event-driven loop** (Steps 5-7 react to live inbound signals). It keeps the common **supervisor + specialist + fan-out/fan-in** pattern.

### 3.1 Components

| Component | Role |
|-----------|------|
| **Orchestrator (Supervisor)** | State machine + event loop; gates, retries, persistence. |
| **Intake Agent** | Builds `OutreachPlan` per contact. |
| **Research Agents (pool)** | Fan-out personalization hook gathering. |
| **Copy Agent** | Generates sequences in brand voice. |
| **Compliance Agent** | Enforces opt-out, claims, spam, policy. |
| **Scheduler Agent** | Cadence, quiet hours, rate limits, dispatch. |
| **Monitor Agent** | Ingests + classifies inbound signals; pauses sequences. |
| **Optimizer/Reporting Agent** | A/B optimization + report + handoff. |
| **Tool Layer** | Email/LinkedIn/phone connectors, personalization search, spam scorer, suppression list, CRM, analytics. |
| **Shared State (Blackboard)** | Plans, hooks, drafts, approvals, dispatch log, signals, audit log. |
| **Human-in-the-Loop (HITL)** | Approve message templates before go-live. |

### 3.2 Orchestration patterns used

- **Pipeline + event-driven loop** (Steps 5-7 are reactive).
- **Fan-out / fan-in** at personalization research.
- **Supervisor routing** with loop-backs (Optimizer -> Copy for A/B).
- **Blackboard memory** shared by all agents.
- **Reflexion / critique loop** for messaging optimization.
- **Guardrails**: compliance-first, suppression-list checks, rate limiting.

### 3.3 Control & quality rules (the "harness contract")

- **Opt-outs and suppression lists are honored before every send.**
- **Every message passes compliance + claim-accuracy review before dispatch.**
- **Exit gates are hard**; loop back or escalate to HITL (template approval).
- **Bounded loops** (A/B variants capped; sequences auto-stop on reply/opt-out).
- **Rate limits + quiet hours** strictly enforced per channel.
- **Full audit trail** of every send + classification.

### 3.4 State object (blackboard) shape

```json
{
  "outreach_plan": [],
  "personalization_hooks": [ { "contact_id": "", "hooks": [], "citations": [] } ],
  "message_drafts": [],
  "approved_messages": [ { "msg_id": "", "compliance": "pass", "spam_score": 0.0 } ],
  "dispatch_log": [ { "msg_id": "", "channel": "", "sent_at": "", "status": "" } ],
  "outreach_signals": [ { "contact_id": "", "intent": "", "event": "" } ],
  "report": {},
  "handoff": { "positive_responders": [] },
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
    U([Phase 6 handoff / target]) --> ORQ{​{Orchestrator / Supervisor}}

    ORQ --> S1[Step 1: Intake Agent<br/>Build OutreachPlan]
    S1 -->|Gate: angle+channel+cadence| FO{​{Fan-out personalization}}
    FO --> R1[Research 1]
    FO --> R2[Research N]
    R1 --> FI{​{Fan-in}}
    R2 --> FI

    FI -->|Gate: hook per contact| S3[Step 3: Copy Agent<br/>Generate sequences]
    S3 -->|Gate: CTA+compliance present| S4[Step 4: Compliance Agent<br/>Review]
    S4 -->|fail| S3
    S4 -->|Gate: compliant+quality| HITL[/HITL: approve templates/]
    HITL --> S5[Step 5: Scheduler Agent<br/>Schedule + dispatch]

    S5 --> S6[Step 6: Monitor Agent<br/>Classify inbound]
    S6 -->|reply/opt-out| PAUSE[Auto-pause sequence]
    S6 --> S7[Step 7: Optimizer/Reporting]
    S7 -->|underperforming| S3
    S7 -->|positive responder| OUT([Handoff to Phase 8:<br/>Customer Engagement])

    classDef agent fill:#e6f0ff,stroke:#2b6cb0,color:#000;
    classDef human fill:#ffe6e6,stroke:#c53030,color:#000;
    class S1,R1,R2,S3,S4,S5,S6,S7,PAUSE agent;
    class HITL human;
```

### 4.2 Harness / orchestration architecture (component view)

```mermaid
flowchart LR
    subgraph HITL[Human-in-the-Loop]
        U([User])
    end
    subgraph CORE[Orchestration Core]
        ORQ{​{Orchestrator + Event Loop}}
        BB[(Shared State<br/>Blackboard)]
    end
    subgraph AGENTS[Specialist Agents]
        A1[Intake]
        A2[Research Pool]
        A3[Copy]
        A4[Compliance]
        A5[Scheduler]
        A6[Monitor]
        A7[Optimizer/Reporting]
    end
    subgraph TOOLS[Tool Layer]
        T1[Email / LinkedIn / Phone]
        T2[Personalization Search]
        T3[Spam Scorer]
        T4[Suppression List]
        T5[CRM / Analytics]
    end
    U <--> ORQ
    ORQ <--> BB
    ORQ --> A1 & A2 & A3 & A4 & A5 & A6 & A7
    A1 & A2 & A3 & A4 & A5 & A6 & A7 <--> BB
    A2 --> T2
    A4 --> T3 & T4
    A5 --> T1 & T4
    A6 --> T1 & T5
    A7 -->|Handoff package| PH8([Phase 8: Customer Engagement])
```

### 4.3 Sequence view (how one run plays out)

```mermaid
sequenceDiagram
    participant U as User
    participant O as Orchestrator
    participant I as Intake
    participant R as Research (fan-out)
    participant Cp as Copy
    participant Cm as Compliance
    participant Sch as Scheduler
    participant Mon as Monitor
    participant Opt as Optimizer

    U->>O: Phase 6 handoff / config
    O->>I: Build outreach plan
    I-->>O: OutreachPlan[]
    O->>R: Gather hooks (parallel)
    R-->>O: PersonalizationHooks[]
    O->>Cp: Generate sequences
    Cp-->>O: MessageDrafts[]
    O->>Cm: Compliance + quality review
    alt fails review
        Cm->>Cp: Revise (bounded loop)
        Cp-->>Cm: Updated drafts
    end
    Cm-->>O: ApprovedMessages[]
    O-->>U: Templates for approval
    U-->>O: Approve
    O->>Sch: Schedule + dispatch
    Sch-->>O: DispatchLog[]
    O->>Mon: Monitor inbound
    Mon-->>O: OutreachSignals[] (auto-pause on reply/opt-out)
    O->>Opt: Optimize + report
    Opt-->>O: OutreachReport
    O->>O: Emit EngagementHandoff -> Phase 8
```

---

### Key takeaways

- **Contacts in -> personalized, compliant sequences out**, with positive responders routed to Engagement.
- The harness is a **supervisor + event-driven loop** with **parallel personalization**, a **compliance gate**, and **optimization A/B loops**.
- **Guardrails** (opt-out/suppression honored, compliance review before send, rate limits, auto-pause) keep outreach legal and reputation-safe.

