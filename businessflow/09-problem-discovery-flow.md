# Problem Discovery - Agent Flow & Harness

> **Phase 9 of the Complete Customer Lifecycle**
> **Goal:** Understand the customer's actual business processes, challenges and requirements - turning the relationship into a **documented current-state map, requirements, and real problem list (direct from the customer)** ready for Phase 10 (Pain-Point Validation).

This document covers:

1. [User inputs required](#1-user-inputs-required)
2. [Step-by-step breakdown](#2-step-by-step-breakdown)
3. [The agent harness / orchestration architecture](#3-agent-harness--orchestration-architecture)
4. [Flow diagram (Mermaid)](#4-flow-diagram)

---

## 1. User Inputs Required

Problem Discovery is **auto-fed from Phase 8** and is driven by customer conversations (discovery calls, workshops, documents).

### Tier 1 - Minimum viable input (at least ONE required)

| Input | Description | Example |
|-------|-------------|---------|
| **Problem Discovery handoff** | Relationship + initial pains from Phase 8 | `ProblemDiscoveryHandoff` object |
| **Discovery inputs** | Transcripts, notes, shared docs | "Discovery call transcript + process doc" |

### Tier 2 - Refinement input (optional, improves precision)

| Input | Description | Example |
|-------|-------------|---------|
| **Discovery framework** | Methodology to follow | "JTBD + current-state mapping" |
| **Focus processes** | Which workflows to map | "Order-to-cash, month-end close" |
| **Stakeholders** | Who to interview | "Ops lead, 2 analysts" |
| **Document access** | Provided artifacts | "SOPs, system screenshots" |
| **Requirement types** | What to capture | "Functional + non-functional + constraints" |

### Tier 3 - Strategic input (optional, shapes weights)

| Input | Description |
|-------|-------------|
| **Depth vs. speed** | Thorough mapping vs. quick qualification |
| **Evidence standard** | Customer-confirmed vs. inferred |
| **Scope boundary** | What is in/out of scope |

### Input contract (schema the harness validates against)

```json
{
  "discovery_handoff": { "relationship": {}, "initial_pains": [] },
  "discovery_inputs": { "transcripts": [], "documents": [], "notes": [] },
  "framework": "jtbd | current-state | five-whys",
  "focus_processes": ["string"],
  "stakeholders": ["string"],
  "requirement_types": ["functional", "non_functional", "constraint"],
  "evidence_standard": "customer_confirmed | inferred_ok"
}
```

> The **Intake Agent** compiles a `DiscoveryDossier` from transcripts/docs and the Phase 8 relationship context.


## 2. Step-by-Step Breakdown

Problem Discovery runs as a **7-step pipeline** and may loop across multiple discovery sessions.

### Step 1 - Discovery Planning
- **Input:** Phase 8 handoff + framework/focus.
- **Actions:** Build a discovery plan: processes to map, stakeholders to interview, question guide, documents to request.
- **Artifact:** `DiscoveryPlan`.
- **Exit gate:** Plan covers focus processes + a question guide.

### Step 2 - Information Intake (fan-out)
- **Input:** Transcripts, documents, notes, screenshots.
- **Actions (parallel):** Ingest and normalize all inputs; transcribe/parse; tag by process and stakeholder. Record provenance.
- **Artifact:** `DiscoveryCorpus`.
- **Exit gate:** All provided inputs ingested + tagged.

### Step 3 - Current-State Process Mapping
- **Input:** `DiscoveryCorpus`.
- **Actions:** Reconstruct as-is processes (steps, actors, systems, handoffs, cycle times), highlight bottlenecks and workarounds. Cite the source turn/doc.
- **Artifact:** `CurrentStateMap`.
- **Exit gate:** Each focus process mapped end-to-end or gaps flagged.

### Step 4 - Requirement & Problem Extraction
- **Input:** `CurrentStateMap` + corpus.
- **Actions:** Extract explicit customer problems, stated requirements (functional/non-functional/constraints), goals, and success metrics - separating customer-said facts from inferences.
- **Artifact:** `RequirementSet` + `CustomerProblems[]`.
- **Exit gate:** Each requirement/problem tagged customer-confirmed vs. inferred.

### Step 5 - Gap Analysis & Scoring
- **Input:** `CurrentStateMap` + `CustomerProblems`.
- **Actions:** Identify gaps between current state and desired outcomes; score each problem on a weighted rubric:

  | Dimension | What it measures |
  |-----------|------------------|
  | **Customer priority** | How much the customer cares |
  | **Evidence** | Confirmed vs. inferred |
  | **Impact** | Business effect of the gap |
  | **Clarity** | How well-defined the requirement is |
  | **Solution fit** | Alignment to your capabilities |

- **Artifact:** `ScoredProblems[]`.
- **Exit gate:** All problems scored with rationale.

### Step 6 - Validation & Critique (Red-Team)
- **Input:** `ScoredProblems[]` + `CurrentStateMap`.
- **Actions:** Critic Agent flags where the agent inferred beyond what the customer said, missing stakeholders, and unmapped steps; proposes follow-up questions for the next session.
- **Artifact:** `ValidatedDiscovery` + `OpenQuestions[]`.
- **Exit gate:** No critical problem rests only on inference; open questions captured.

### Step 7 - Synthesis & Handoff
- **Input:** `ValidatedDiscovery`.
- **Actions:** Produce a current-state + requirements report; map discovered problems against the Phase 4 hypotheses; emit a handoff to Phase 10 (Pain-Point Validation).
- **Artifact:** `DiscoveryReport` + `ValidationHandoff`.
- **Exit gate:** Customer problems documented + mapped to hypotheses (loop for more sessions if open questions remain).

### Pipeline summary table

| Step | Owner Agent | Input | Output Artifact |
|------|-------------|-------|-----------------|
| 1. Plan | Intake Agent | Handoff/framework | `DiscoveryPlan` |
| 2. Intake | Ingestion Agents (fan-out) | inputs | `DiscoveryCorpus` |
| 3. Map | Process-Mapping Agent | `DiscoveryCorpus` | `CurrentStateMap` |
| 4. Extract | Requirements Agent | map + corpus | `RequirementSet` |
| 5. Gap/Score | Scoring Agent | map + problems | `ScoredProblems[]` |
| 6. Critique | Critic Agent | `ScoredProblems[]` | `ValidatedDiscovery` |
| 7. Synthesize | Reporting Agent | `ValidatedDiscovery` | `DiscoveryReport` |

---

---

## 3. Agent Harness / Orchestration Architecture

The harness is a **stateful supervisor orchestrator** over a shared blackboard, designed to accumulate knowledge across multiple discovery sessions.

### 3.1 Components

| Component | Role |
|-----------|------|
| **Orchestrator (Supervisor)** | State machine; gates, multi-session loops, persistence. |
| **Intake Agent** | Builds the `DiscoveryPlan`. |
| **Ingestion Agents (pool)** | Fan-out transcript/doc parsing + tagging. |
| **Process-Mapping Agent** | Reconstructs as-is processes. |
| **Requirements Agent** | Extracts problems + requirements (confirmed vs. inferred). |
| **Scoring Agent** | Deterministic gap/priority rubric. |
| **Critic Agent** | Flags inference overreach + open questions. |
| **Reporting Agent** | Report + hypothesis mapping + handoff. |
| **Tool Layer** | Transcription, document parsing, diagramming, knowledge base, CRM, vector store. |
| **Shared State (Blackboard)** | Plan, corpus, maps, requirements, problems, open questions, audit log. |
| **Human-in-the-Loop (HITL)** | Customer sessions + confirmation of the current-state map. |

### 3.2 Orchestration patterns used

- **Pipeline + multi-session accumulation loop.**
- **Fan-out / fan-in** at information intake.
- **Supervisor routing** with loop-backs for open questions.
- **Blackboard memory** that grows across sessions.
- **Reflexion / critique loop** guarding against inference overreach.
- **Guardrails**: confirmed-vs-inferred tagging, provenance to source turns.

### 3.3 Control & quality rules (the "harness contract")

- **Customer-said facts are tagged and cited to the source turn/doc; inferences are clearly labeled.**
- **Exit gates are hard**; loop back for more sessions or escalate to HITL.
- **Bounded loops** (session count + re-mapping passes capped).
- **Deterministic scoring** for reproducibility.
- **Full audit trail** linking every problem to its source.
- **Customer confirmation** of the current-state map where possible.

### 3.4 State object (blackboard) shape

```json
{
  "discovery_plan": {},
  "discovery_corpus": [ { "source": "", "process_tag": "", "stakeholder": "" } ],
  "current_state_map": { "processes": [], "bottlenecks": [], "citations": [] },
  "requirement_set": [ { "req_id": "", "type": "", "confirmed": true } ],
  "customer_problems": [ { "problem_id": "", "confirmed": true, "source": "" } ],
  "scored_problems": [ { "problem_id": "", "scores": {}, "composite": 0.0 } ],
  "open_questions": [],
  "report": {},
  "handoff": { "problems_vs_hypotheses": [] },
  "audit_log": [],
  "budget": { "tokens_used": 0, "tool_calls": 0, "sessions": 0 }
}
```

---


## 4. Flow Diagram

### 4.1 End-to-end pipeline (with loops & gates)

```mermaid
flowchart TD
    U([Phase 8 handoff / discovery inputs]) --> ORQ{​{Orchestrator / Supervisor}}

    ORQ --> S1[Step 1: Intake Agent<br/>Discovery plan]
    S1 -->|Gate: plan + guide| FO{​{Fan-out information intake}}
    FO --> In1[Ingest 1]
    FO --> In2[Ingest N]
    In1 --> FI{​{Fan-in}}
    In2 --> FI

    FI -->|Gate: inputs tagged| S3[Step 3: Process Mapping<br/>Current-state map]
    S3 -->|Gate: processes mapped| S4[Step 4: Requirements Agent<br/>Extract problems + reqs]
    S4 -->|Gate: confirmed vs inferred| S5[Step 5: Scoring Agent<br/>Gap analysis + score]
    S5 -->|Gate: scored| S6[Step 6: Critic Agent<br/>Flag overreach + open Qs]
    S6 -->|open questions remain| NEXT[Plan next session]
    NEXT --> FO
    S6 -->|Gate: no inference-only| S7[Step 7: Reporting Agent<br/>Report + hypothesis map]

    S7 --> HITL[/HITL: customer confirms current state/]
    HITL --> OUT([Handoff to Phase 10:<br/>Pain-Point Validation])

    classDef agent fill:#e6f0ff,stroke:#2b6cb0,color:#000;
    classDef human fill:#ffe6e6,stroke:#c53030,color:#000;
    class S1,In1,In2,S3,S4,S5,S6,S7,NEXT agent;
    class HITL human;
```

### 4.2 Harness / orchestration architecture (component view)

```mermaid
flowchart LR
    subgraph HITL[Human-in-the-Loop]
        U([Customer / AE])
    end
    subgraph CORE[Orchestration Core]
        ORQ{​{Orchestrator / Supervisor}}
        BB[(Shared State<br/>Blackboard - grows per session)]
    end
    subgraph AGENTS[Specialist Agents]
        A1[Intake]
        A2[Ingestion Pool]
        A3[Process Mapping]
        A4[Requirements]
        A5[Scoring]
        A6[Critic]
        A7[Reporting]
    end
    subgraph TOOLS[Tool Layer]
        T1[Transcription]
        T2[Document Parsing]
        T3[Diagramming]
        T4[CRM]
        T5[Vector Store]
    end
    U <--> ORQ
    ORQ <--> BB
    ORQ --> A1 & A2 & A3 & A4 & A5 & A6 & A7
    A1 & A2 & A3 & A4 & A5 & A6 & A7 <--> BB
    A2 --> T1 & T2
    A3 --> T3 & T5
    A7 --> T4
    A7 -->|Handoff package| PH10([Phase 10: Pain-Point Validation])
```

### 4.3 Sequence view (how one run plays out)

```mermaid
sequenceDiagram
    participant U as Customer/AE
    participant O as Orchestrator
    participant I as Intake
    participant In as Ingestion (fan-out)
    participant Pm as Process Mapping
    participant Rq as Requirements
    participant Sc as Scoring
    participant C as Critic
    participant Rep as Reporting

    U->>O: Phase 8 handoff / discovery inputs
    O->>I: Build discovery plan
    I-->>O: DiscoveryPlan
    O->>In: Ingest + tag inputs (parallel)
    In-->>O: DiscoveryCorpus
    O->>Pm: Map current state
    Pm-->>O: CurrentStateMap + citations
    O->>Rq: Extract problems + requirements
    Rq-->>O: RequirementSet + CustomerProblems[]
    O->>Sc: Gap analysis + score
    Sc-->>O: ScoredProblems[]
    O->>C: Flag overreach + open questions
    alt open questions remain
        C->>O: Request another session
        O->>U: Follow-up questions
        U-->>In: New inputs
    end
    C-->>O: ValidatedDiscovery
    O->>Rep: Report + map to hypotheses
    Rep-->>U: Current-state for confirmation
    U-->>O: Confirm
    O->>O: Emit ValidationHandoff -> Phase 10
```

---

### Key takeaways

- **Conversations in -> documented current-state, requirements, and confirmed problems out**, mapped to prior hypotheses.
- The harness is a **supervisor-driven, multi-session accumulator** with **parallel intake** and a **critique loop** that guards against inference overreach.
- **Guardrails** (confirmed-vs-inferred tagging, source citations, customer confirmation) keep discovery grounded in what the customer actually said.

