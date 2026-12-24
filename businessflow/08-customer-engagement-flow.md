# Customer Engagement - Agent Flow & Harness

> **Phase 8 of the Complete Customer Lifecycle**
> **Goal:** Arrange meetings, establish relationships and initiate conversations - turning a positive responder into a **booked, prepared, well-run first meeting with captured outcomes** ready for Phase 9 (Problem Discovery).

This document covers:

1. [User inputs required](#1-user-inputs-required)
2. [Step-by-step breakdown](#2-step-by-step-breakdown)
3. [The agent harness / orchestration architecture](#3-agent-harness--orchestration-architecture)
4. [Flow diagram (Mermaid)](#4-flow-diagram)

---

## 1. User Inputs Required

Customer Engagement is **auto-fed from Phase 7** (positive responders) and orchestrates scheduling, prep, and meeting capture.

### Tier 1 - Minimum viable input (at least ONE required)

| Input | Description | Example |
|-------|-------------|---------|
| **Engagement handoff** | Positive responder + thread/context from Phase 7 | `EngagementHandoff` object |
| **Interested contact** | Standalone interested lead | "CFO replied: 'tell me more'" |

### Tier 2 - Refinement input (optional, improves precision)

| Input | Description | Example |
|-------|-------------|---------|
| **Meeting type/goal** | Intro call, demo, discovery | "30-min discovery call" |
| **Availability/calendar** | Scheduling constraints | "AE calendar, Tue-Thu" |
| **Agenda template** | Structure for the call | "Intro, context, pains, next steps" |
| **Materials** | Pre-read, deck, one-pager | "1-pager + agenda" |
| **Attendees** | Who should join | "AE + solutions engineer" |

### Tier 3 - Strategic input (optional, shapes weights)

| Input | Description |
|-------|-------------|
| **Relationship strategy** | Build trust vs. fast qualification |
| **Multi-threading goal** | Single contact vs. widen committee |
| **Escalation rules** | When to involve a human AE |

### Input contract (schema the harness validates against)

```json
{
  "engagement_handoff": { "contact": {}, "thread": [], "context": {} },
  "interested_contact": {},
  "meeting_type": "intro | discovery | demo",
  "calendar": { "owner": "string", "windows": [] },
  "agenda_template": "string",
  "materials": ["string"],
  "attendees": ["string"],
  "escalation_rules": ["string"]
}
```

> The **Intake Agent** builds an `EngagementPlan`: meeting goal, agenda, attendees, and scheduling constraints.


## 2. Step-by-Step Breakdown

Customer Engagement runs as a **7-step pipeline** spanning pre-meeting, meeting, and post-meeting.

### Step 1 - Engagement Planning
- **Input:** Phase 7 handoff + meeting config.
- **Actions:** Set the meeting goal, agenda, required attendees, and success criteria.
- **Artifact:** `EngagementPlan`.
- **Exit gate:** Plan has a goal + agenda + success criteria.

### Step 2 - Scheduling & Confirmation
- **Input:** `EngagementPlan` + calendars.
- **Actions:** Propose times, negotiate via the thread, book the meeting, send invites + reminders, handle reschedules.
- **Artifact:** `BookedMeeting`.
- **Exit gate:** Meeting confirmed with all required attendees invited.

### Step 3 - Relationship Context Building (fan-out)
- **Input:** `BookedMeeting` + contact/company context.
- **Actions (parallel):** Compile latest context (news, role, prior pains), draft rapport angles, anticipate questions/objections. Cite sources.
- **Artifact:** `MeetingContext`.
- **Exit gate:** Context pack assembled with hypotheses to confirm.

### Step 4 - Pre-Meeting Prep & Briefing
- **Input:** `MeetingContext`.
- **Actions:** Generate an attendee briefing: talking points, agenda, discovery questions, materials. Send pre-read to the customer if configured.
- **Artifact:** `MeetingBrief`.
- **Exit gate:** Brief delivered to internal attendees before the meeting.

### Step 5 - Meeting Facilitation Support
- **Input:** `MeetingBrief` (live meeting).
- **Actions:** Provide real-time or note-taking support: capture notes, track agenda, surface prompts, record action items. (Human leads; agent assists.)
- **Artifact:** `MeetingNotes`.
- **Exit gate:** Notes captured + action items logged.

### Step 6 - Outcome Capture & Classification
- **Input:** `MeetingNotes`.
- **Actions:** Classify outcome (advance / nurture / disqualify), extract discovered pains/signals, update the relationship record, draft follow-up.
- **Artifact:** `EngagementOutcome`.
- **Exit gate:** Outcome classified + follow-up drafted.

### Step 7 - Follow-up, Validation & Handoff
- **Input:** `EngagementOutcome`.
- **Actions:** Critic validates note accuracy and next-step logic; send follow-up; if advancing, emit a handoff to Phase 9 (Problem Discovery) with the relationship + initial pain context.
- **Artifact:** `EngagementReport` + `ProblemDiscoveryHandoff`.
- **Exit gate:** Clear next step agreed (or nurture/disqualify routed appropriately).

### Pipeline summary table

| Step | Owner Agent | Input | Output Artifact |
|------|-------------|-------|-----------------|
| 1. Plan | Intake Agent | Handoff/config | `EngagementPlan` |
| 2. Schedule | Scheduler Agent | `EngagementPlan` | `BookedMeeting` |
| 3. Context | Research Agents (fan-out) | `BookedMeeting` | `MeetingContext` |
| 4. Brief | Prep Agent | `MeetingContext` | `MeetingBrief` |
| 5. Facilitate | Assistant Agent | live meeting | `MeetingNotes` |
| 6. Capture | Outcome Agent | `MeetingNotes` | `EngagementOutcome` |
| 7. Follow-up | Critic/Reporting Agent | `EngagementOutcome` | `EngagementReport` |

---

## 3. Agent Harness / Orchestration Architecture

The harness is a **stateful supervisor orchestrator** over a shared blackboard with an **event-driven scheduling loop** and strong HITL (a human runs the actual meeting).

### 3.1 Components

| Component | Role |
|-----------|------|
| **Orchestrator (Supervisor)** | State machine + scheduling events; gates, retries, persistence. |
| **Intake Agent** | Builds `EngagementPlan`. |
| **Scheduler Agent** | Booking, invites, reminders, reschedules. |
| **Research Agents (pool)** | Fan-out relationship/context building. |
| **Prep Agent** | Attendee briefing + discovery questions. |
| **Assistant Agent** | In-meeting note-taking + prompts (human-led). |
| **Outcome Agent** | Classifies outcome + extracts pains/signals. |
| **Critic/Reporting Agent** | Validates notes + next step; follow-up + handoff. |
| **Tool Layer** | Calendar, video/meeting platform, transcription, email, CRM, news/profile search. |
| **Shared State (Blackboard)** | Plan, booking, context, brief, notes, outcome, audit log. |
| **Human-in-the-Loop (HITL)** | The AE leads the meeting; approves follow-ups. |

### 3.2 Orchestration patterns used

- **Pipeline + event-driven loop** (scheduling, reminders, reschedules).
- **Fan-out / fan-in** at context building.
- **Supervisor routing** including nurture/disqualify branches.
- **Blackboard memory** shared by all agents.
- **Human-in-the-loop centrality**: the agent assists, the human leads.
- **Guardrails**: accurate note capture, next-step validation, consent to record.

### 3.3 Control & quality rules (the "harness contract")

- **Recording/transcription only with consent;** notes cite their source turn.
- **A human runs the meeting;** the agent never autonomously commits the company.
- **Exit gates are hard**; loop back or escalate to HITL.
- **Bounded loops** (reschedule attempts capped).
- **Full audit trail** of scheduling + outcomes.
- **Relationship record** kept as the single source of truth.

### 3.4 State object (blackboard) shape

```json
{
  "engagement_plan": {},
  "booked_meeting": { "time": "", "attendees": [], "status": "" },
  "meeting_context": { "hooks": [], "objections": [], "citations": [] },
  "meeting_brief": {},
  "meeting_notes": { "notes": [], "action_items": [] },
  "engagement_outcome": { "classification": "advance | nurture | disqualify", "pains": [] },
  "report": {},
  "handoff": { "relationship_context": {}, "initial_pains": [] },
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
    U([Phase 7 handoff / interested contact]) --> ORQ{​{Orchestrator / Supervisor}}

    ORQ --> S1[Step 1: Intake Agent<br/>Engagement plan]
    S1 -->|Gate: goal+agenda| S2[Step 2: Scheduler Agent<br/>Book meeting]
    S2 -->|reschedule| S2
    S2 -->|Gate: confirmed| FO{​{Fan-out context building}}
    FO --> R1[Research 1]
    FO --> R2[Research N]
    R1 --> FI{​{Fan-in}}
    R2 --> FI

    FI -->|Gate: context pack| S4[Step 4: Prep Agent<br/>Briefing + questions]
    S4 -->|Gate: brief delivered| S5[Step 5: Assistant Agent<br/>In-meeting support]
    S5 -->|Gate: notes captured| S6[Step 6: Outcome Agent<br/>Classify + extract pains]
    S6 --> S7[Step 7: Critic/Reporting<br/>Validate + follow-up]

    S7 -->|advance| OUT([Handoff to Phase 9:<br/>Problem Discovery])
    S7 -->|nurture| NUR[Nurture track]
    S7 -->|disqualify| DQ[Close-lost / recycle]

    HITL[/HITL: AE runs meeting + approves follow-up/] -.-> S5
    HITL -.-> S7

    classDef agent fill:#e6f0ff,stroke:#2b6cb0,color:#000;
    classDef human fill:#ffe6e6,stroke:#c53030,color:#000;
    class S1,S2,R1,R2,S4,S5,S6,S7,NUR,DQ agent;
    class HITL human;
```

### 4.2 Harness / orchestration architecture (component view)

```mermaid
flowchart LR
    subgraph HITL[Human-in-the-Loop]
        U([AE / User])
    end
    subgraph CORE[Orchestration Core]
        ORQ{​{Orchestrator + Scheduling Events}}
        BB[(Shared State<br/>Blackboard)]
    end
    subgraph AGENTS[Specialist Agents]
        A1[Intake]
        A2[Scheduler]
        A3[Research Pool]
        A4[Prep]
        A5[Assistant]
        A6[Outcome]
        A7[Critic/Reporting]
    end
    subgraph TOOLS[Tool Layer]
        T1[Calendar]
        T2[Meeting Platform]
        T3[Transcription]
        T4[Email]
        T5[CRM]
    end
    U <--> ORQ
    ORQ <--> BB
    ORQ --> A1 & A2 & A3 & A4 & A5 & A6 & A7
    A1 & A2 & A3 & A4 & A5 & A6 & A7 <--> BB
    A2 --> T1 & T4
    A5 --> T2 & T3
    A6 --> T5
    A7 -->|Handoff package| PH9([Phase 9: Problem Discovery])
```

### 4.3 Sequence view (how one run plays out)

```mermaid
sequenceDiagram
    participant U as AE/User
    participant O as Orchestrator
    participant I as Intake
    participant Sch as Scheduler
    participant R as Research (fan-out)
    participant Pr as Prep
    participant As as Assistant
    participant Oc as Outcome
    participant Cr as Critic/Reporting

    U->>O: Phase 7 handoff / interested contact
    O->>I: Build engagement plan
    I-->>O: EngagementPlan
    O->>Sch: Propose + book meeting
    Sch-->>O: BookedMeeting
    O->>R: Build context (parallel)
    R-->>O: MeetingContext + citations
    O->>Pr: Prepare briefing
    Pr-->>U: MeetingBrief (pre-read)
    U->>As: Runs meeting (agent assists)
    As-->>O: MeetingNotes + action items
    O->>Oc: Classify + extract pains
    Oc-->>O: EngagementOutcome
    O->>Cr: Validate + draft follow-up
    Cr-->>U: Follow-up for approval
    U-->>Cr: Approve
    O->>O: If advance -> emit ProblemDiscoveryHandoff -> Phase 9
```

---

### Key takeaways

- **Responder in -> booked, prepped, well-captured meeting out**, routed to advance / nurture / disqualify.
- The harness is a **supervisor + scheduling event loop** with **parallel context building** and a **human-led meeting** (agent assists, never commits).
- **Guardrails** (consent to record, cited notes, validated next steps, human authority) keep engagement trustworthy.

