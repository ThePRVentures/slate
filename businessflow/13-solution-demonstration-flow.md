# Solution Demonstration - Agent Flow & Harness

> **Phase 13 of the Complete Customer Lifecycle**
> **Goal:** Build prototypes, demonstrate capabilities and obtain customer feedback - turning a solution design into a **proven prototype/demo with captured customer feedback and validated fit** ready for Phase 14 (Commercial Conversion).

This document covers:

1. [User inputs required](#1-user-inputs-required)
2. [Step-by-step breakdown](#2-step-by-step-breakdown)
3. [The agent harness / orchestration architecture](#3-agent-harness--orchestration-architecture)
4. [Flow diagram (Mermaid)](#4-flow-diagram)

---

## 1. User Inputs Required

Solution Demonstration is **auto-fed from Phase 12** and builds + runs demos/PoCs, then captures feedback.

### Tier 1 - Minimum viable input (at least ONE required)

| Input | Description | Example |
|-------|-------------|---------|
| **Demonstration handoff** | Recommended solution + demo scope from Phase 12 | `DemonstrationHandoff` object |
| **Demo goal** | Standalone demo objective | "Show invoice automation on their data" |

### Tier 2 - Refinement input (optional, improves precision)

| Input | Description | Example |
|-------|-------------|---------|
| **Demo type** | Click-through, PoC, pilot | "2-week PoC on sample data" |
| **Audience** | Who attends + their priorities | "CFO (ROI), IT (security)" |
| **Sample data/assets** | Customer-provided data | "Anonymized invoices" |
| **Success criteria** | What 'proven' means | "Processes 1k invoices, 95% accuracy" |
| **Environment** | Where the demo runs | "Sandbox, no PII" |

### Tier 3 - Strategic input (optional, shapes weights)

| Input | Description |
|-------|-------------|
| **Proof depth** | Visual demo vs. real-data PoC |
| **Risk focus** | Which objection to neutralize |
| **Narrative** | Story to tell (before/after) |

### Input contract (schema the harness validates against)

```json
{
  "demonstration_handoff": { "recommended_solution": {}, "demo_scope": [] },
  "demo_goal": "string",
  "demo_type": "clickthrough | poc | pilot",
  "audience": [ { "role": "string", "priority": "string" } ],
  "sample_data": ["string"],
  "success_criteria": ["string"],
  "environment": "sandbox | staging",
  "proof_depth": "visual | real_data"
}
```

> The **Intake Agent** builds a `DemoPlan`: objectives, audience-tailored narrative, success criteria, and build scope.


## 2. Step-by-Step Breakdown

Solution Demonstration runs as a **7-step pipeline** across build, run, and feedback.

### Step 1 - Demo Planning
- **Input:** Phase 12 handoff + demo config.
- **Actions:** Define objectives, audience-tailored narrative (before/after), success criteria, scope, and environment.
- **Artifact:** `DemoPlan`.
- **Exit gate:** Plan has objectives + success criteria + audience narrative.

### Step 2 - Prototype/Asset Build (fan-out)
- **Input:** `DemoPlan` + sample data.
- **Actions (parallel):** Build the prototype/PoC (configure modules, wire integrations, load sample data), prepare slides/scripts/talk-tracks.
- **Artifact:** `DemoArtifacts` (prototype + materials).
- **Exit gate:** Prototype runs the core scenario in the environment.

### Step 3 - Internal Validation & Dry Run
- **Input:** `DemoArtifacts`.
- **Actions:** QA the prototype against success criteria; run a dry run; fix defects; prepare for likely questions/objections.
- **Artifact:** `ValidatedDemo`.
- **Exit gate:** Dry run passes success criteria; no blocker defects.

### Step 4 - Demonstration Delivery
- **Input:** `ValidatedDemo` (live session).
- **Actions:** Present/run the demo with the customer (human-led, agent assists with prompts + live capture). Handle questions; note reactions.
- **Artifact:** `DemoSessionNotes`.
- **Exit gate:** Demo delivered; reactions + questions captured.

### Step 5 - Feedback Capture & Analysis
- **Input:** `DemoSessionNotes`.
- **Actions:** Structure feedback (likes, concerns, missing features, objections), map to requirements, and classify sentiment per success criterion.
- **Artifact:** `FeedbackAnalysis`.
- **Exit gate:** Each success criterion has a pass/fail/partial + feedback.

### Step 6 - Fit Validation & Critique (Red-Team)
- **Input:** `FeedbackAnalysis`.
- **Actions:** Score demo outcome on a weighted rubric and red-team whether the proof is real or superficial:

  | Dimension | What it measures |
  |-----------|------------------|
  | **Criteria met** | Success criteria passed |
  | **Customer enthusiasm** | Strength of positive signal |
  | **Objection severity** | Blocking concerns remaining |
  | **Requirement coverage** | Gaps surfaced in the demo |
  | **Buying momentum** | Movement toward decision |

- **Artifact:** `DemoOutcome` + `OpenObjections[]`.
- **Exit gate:** No critical success criterion left unaddressed (or loop to iterate).

### Step 7 - Outcome Report & Handoff
- **Input:** `DemoOutcome`.
- **Actions:** Produce a demo outcome report; if validated, emit a handoff to Phase 14 (Commercial Conversion) with proven value + remaining objections; else iterate (loop to Step 2) or route back to Phase 12.
- **Artifact:** `DemoReport` + `ConversionHandoff`.
- **Exit gate:** Customer agrees fit is proven and is ready to discuss commercials.

### Pipeline summary table

| Step | Owner Agent | Input | Output Artifact |
|------|-------------|-------|-----------------|
| 1. Plan | Intake Agent | Handoff/config | `DemoPlan` |
| 2. Build | Build Agents (fan-out) | `DemoPlan` | `DemoArtifacts` |
| 3. Validate | QA Agent | `DemoArtifacts` | `ValidatedDemo` |
| 4. Deliver | Assistant Agent | `ValidatedDemo` | `DemoSessionNotes` |
| 5. Feedback | Feedback Agent | `DemoSessionNotes` | `FeedbackAnalysis` |
| 6. Critique | Critic Agent | `FeedbackAnalysis` | `DemoOutcome` |
| 7. Report | Reporting Agent | `DemoOutcome` | `DemoReport` |

---

---

## 3. Agent Harness / Orchestration Architecture

The harness is a **stateful supervisor orchestrator** over a shared blackboard, with a **build/QA sub-pipeline**, an **event-driven live session**, and iteration loops.

### 3.1 Components

| Component | Role |
|-----------|------|
| **Orchestrator (Supervisor)** | State machine; build+session events; gates, loops, persistence. |
| **Intake Agent** | Builds the `DemoPlan`. |
| **Build Agents (pool)** | Fan-out prototype + materials construction. |
| **QA Agent** | Validates against success criteria; dry run. |
| **Assistant Agent** | In-demo prompts + live capture (human-led). |
| **Feedback Agent** | Structures + maps + classifies feedback. |
| **Critic Agent** | Red-team of superficial proof + objections. |
| **Reporting Agent** | Outcome report + handoff. |
| **Tool Layer** | Low-code/build sandbox, data loaders, demo/recording platform, slide tools, CRM, vector store. |
| **Shared State (Blackboard)** | Plan, artifacts, QA results, session notes, feedback, outcome, audit log. |
| **Human-in-the-Loop (HITL)** | SE runs the live demo; customer gives feedback. |

### 3.2 Orchestration patterns used

- **Pipeline + build sub-pipeline + live event loop.**
- **Fan-out / fan-in** at prototype/asset build.
- **Supervisor routing** with iteration loops (back to Build or Phase 12).
- **Blackboard memory** shared by all agents.
- **Reflexion / critique loop** for proof depth.
- **Guardrails**: environment/data safety (no PII), success-criteria checks, honest capability claims.

### 3.3 Control & quality rules (the "harness contract")

- **Demos only use consented, safe data in an isolated environment.**
- **No capability is demonstrated as "done" unless it actually runs.**
- **Exit gates are hard**; iterate or escalate to HITL.
- **Bounded loops** (demo iteration count capped).
- **Deterministic outcome scoring** vs. success criteria.
- **Full audit trail** of what was shown + feedback.

### 3.4 State object (blackboard) shape

```json
{
  "demo_plan": { "objectives": [], "success_criteria": [], "narrative": "" },
  "demo_artifacts": { "prototype": "", "materials": [] },
  "validated_demo": { "qa_passed": true, "defects": [] },
  "demo_session_notes": { "reactions": [], "questions": [] },
  "feedback_analysis": [ { "criterion": "", "status": "pass | fail | partial", "feedback": "" } ],
  "demo_outcome": { "scores": {}, "proven": true },
  "open_objections": [],
  "report": {},
  "handoff": { "proven_value": [], "remaining_objections": [] },
  "audit_log": [],
  "budget": { "tokens_used": 0, "tool_calls": 0, "iterations": 0 }
}
```

---


## 4. Flow Diagram

### 4.1 End-to-end pipeline (with loops & gates)

```mermaid
flowchart TD
    U([Phase 12 handoff: recommended solution]) --> ORQ{​{Orchestrator / Supervisor}}

    ORQ --> S1[Step 1: Intake Agent<br/>Demo plan]
    S1 -->|Gate: objectives+criteria| FO{​{Fan-out build}}
    FO --> B1[Build: Prototype]
    FO --> B2[Build: Data load]
    FO --> B3[Build: Materials]
    B1 --> FI{​{Fan-in}}
    B2 --> FI
    B3 --> FI

    FI -->|Gate: core scenario runs| S3[Step 3: QA Agent<br/>Dry run + fixes]
    S3 -->|defects| FO
    S3 -->|Gate: dry run passes| S4[Step 4: Assistant Agent<br/>Deliver demo]
    S4 -->|Gate: reactions captured| S5[Step 5: Feedback Agent<br/>Structure + map]
    S5 -->|Gate: criteria pass/fail| S6[Step 6: Critic Agent<br/>Proof depth red-team]
    S6 -->|not proven| FO
    S6 -->|back to design| BACK12([Back to Phase 12])
    S6 -->|Gate: fit proven| S7[Step 7: Reporting Agent<br/>Outcome + Handoff]

    S7 --> HITL[/HITL: SE demo + customer feedback/]
    HITL --> OUT([Handoff to Phase 14:<br/>Commercial Conversion])

    classDef agent fill:#e6f0ff,stroke:#2b6cb0,color:#000;
    classDef human fill:#ffe6e6,stroke:#c53030,color:#000;
    class S1,B1,B2,B3,S3,S4,S5,S6,S7 agent;
    class HITL human;
```

### 4.2 Harness / orchestration architecture (component view)

```mermaid
flowchart LR
    subgraph HITL[Human-in-the-Loop]
        U([SE / Customer])
    end
    subgraph CORE[Orchestration Core]
        ORQ{​{Orchestrator + Live Session Events}}
        BB[(Shared State<br/>Blackboard)]
    end
    subgraph AGENTS[Specialist Agents]
        A1[Intake]
        A2[Build Pool]
        A3[QA]
        A4[Assistant]
        A5[Feedback]
        A6[Critic]
        A7[Reporting]
    end
    subgraph TOOLS[Tool Layer]
        T1[Build Sandbox]
        T2[Data Loaders]
        T3[Demo / Recording Platform]
        T4[Slide Tools]
        T5[CRM]
    end
    U <--> ORQ
    ORQ <--> BB
    ORQ --> A1 & A2 & A3 & A4 & A5 & A6 & A7
    A1 & A2 & A3 & A4 & A5 & A6 & A7 <--> BB
    A2 --> T1 & T2 & T4
    A3 --> T1
    A4 --> T3
    A7 --> T5
    A7 -->|Handoff package| PH14([Phase 14: Commercial Conversion])
```

### 4.3 Sequence view (how one run plays out)

```mermaid
sequenceDiagram
    participant U as SE/Customer
    participant O as Orchestrator
    participant I as Intake
    participant B as Build (fan-out)
    participant Q as QA
    participant As as Assistant
    participant Fb as Feedback
    participant C as Critic
    participant Rep as Reporting

    U->>O: Phase 12 handoff
    O->>I: Build demo plan
    I-->>O: DemoPlan
    O->>B: Build prototype + materials (parallel)
    B-->>O: DemoArtifacts
    O->>Q: Dry run + QA
    alt defects
        Q->>B: Rebuild (bounded loop)
        B-->>Q: Fixed artifacts
    end
    Q-->>O: ValidatedDemo
    U->>As: Run live demo (agent assists)
    As-->>O: DemoSessionNotes
    O->>Fb: Structure + map feedback
    Fb-->>O: FeedbackAnalysis
    O->>C: Proof-depth red-team
    alt not proven
        C->>B: Iterate demo (bounded loop)
        B-->>C: New artifacts
    end
    C-->>O: DemoOutcome + OpenObjections
    O->>Rep: Outcome report + handoff
    Rep-->>U: Outcome summary
    O->>O: If proven -> emit ConversionHandoff -> Phase 14
```

---

### Key takeaways

- **Solution design in -> proven prototype + structured customer feedback out**, with remaining objections surfaced.
- The harness is a **supervisor + build sub-pipeline + live event loop**, with **parallel build**, **QA gating**, and **proof-depth critique**.
- **Guardrails** (safe data/environment, "runs or it's not done", success-criteria scoring, bounded iteration) keep demos honest and credible.

