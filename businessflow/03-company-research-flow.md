# Company Research - Agent Flow & Harness

> **Phase 3 of the Complete Customer Lifecycle**
> **Goal:** Build a comprehensive understanding of each company's business, operations, technology and structure - turning a target company into a **structured, cited company dossier** ready for Phase 4 (Pain-Point Identification).

This document covers:

1. [User inputs required](#1-user-inputs-required)
2. [Step-by-step breakdown](#2-step-by-step-breakdown)
3. [The agent harness / orchestration architecture](#3-agent-harness--orchestration-architecture)
4. [Flow diagram (Mermaid)](#4-flow-diagram)

---

## 1. User Inputs Required

Company Research is **auto-fed from Phase 2** and runs per company (fan-out across the list). Inputs are tiered.

### Tier 1 - Minimum viable input (at least ONE required)

| Input | Description | Example |
|-------|-------------|---------|
| **Company Research handoff** | Target companies list from Phase 2 | `CompanyResearchHandoff` object |
| **Single company seed** | Name + domain for standalone research | "Acme Corp, acme.com" |

### Tier 2 - Refinement input (optional, improves precision)

| Input | Description | Example |
|-------|-------------|---------|
| **Research depth** | Light scan vs. deep dossier | "Deep dossier for Tier-A only" |
| **Focus areas** | Which dimensions matter most | "Tech stack + org structure" |
| **Known facts** | Pre-seeded truths to reconcile | "Uses Salesforce (confirmed)" |
| **Language/locale** | For local-language sources | "Research in German + English" |

### Tier 3 - Strategic input (optional, shapes depth/weights)

| Input | Description |
|-------|-------------|
| **Relevance lens** | Research through the lens of your offering |
| **Freshness requirement** | How recent sources must be |
| **Compliance scope** | Allowed source types / data handling |

### Input contract (schema the harness validates against)

```json
{
  "research_handoff": { "companies": [] },
  "company_seed": { "name": "string", "domain": "string" },
  "research_depth": "light | standard | deep",
  "focus_areas": ["business_model", "operations", "technology", "org_structure", "financials"],
  "known_facts": ["string"],
  "relevance_lens": "string",
  "freshness_days": 0
}
```

> The **Intake Agent** normalizes the handoff into a `ResearchPlan` per company and only prompts the user when no Tier-1 input exists.


## 2. Step-by-Step Breakdown

Company Research runs as a **7-step pipeline** per company (the Orchestrator fans out across the list).

### Step 1 - Research Planning
- **Input:** Phase 2 handoff or single seed.
- **Actions:** Build a per-company `ResearchPlan` - which dimensions to cover, which sources to hit, depth budget.
- **Artifact:** `ResearchPlan[]`.
- **Exit gate:** Each company has a plan with >= 1 source per focus area.

### Step 2 - Source Collection (fan-out)
- **Input:** `ResearchPlan`.
- **Actions (parallel):** Gather from the company website, press/news, filings, job boards, review sites, social, and tech-detection tools. Store raw documents with provenance.
- **Artifact:** `SourceCorpus` (raw docs + metadata).
- **Exit gate:** Minimum source quorum per focus area, or sources exhausted.

### Step 3 - Extraction & Structuring
- **Input:** `SourceCorpus`.
- **Actions:** Extract structured facts into a dossier schema: business model, products, markets, operations, tech stack, org structure, headcount, financial signals. Cite each fact.
- **Artifact:** `DraftDossier`.
- **Exit gate:** All focus areas populated or explicitly marked unknown.

### Step 4 - Synthesis & Enrichment
- **Input:** `DraftDossier`.
- **Actions:** Resolve contradictions across sources, infer gaps with clearly-labeled confidence, summarize the company narrative, map value chain and dependencies.
- **Artifact:** `EnrichedDossier`.
- **Exit gate:** No unresolved hard contradictions; inferences flagged as such.

### Step 5 - Relevance Scoring
- **Input:** `EnrichedDossier` + relevance lens.
- **Actions:** Score the dossier on a weighted rubric:

  | Dimension | What it measures |
  |-----------|------------------|
  | **Completeness** | Coverage of focus areas |
  | **Confidence** | Source quality + freshness |
  | **Relevance** | Fit to your offering lens |
  | **Signal density** | Presence of actionable hooks |
  | **Complexity** | Operational/tech complexity (opportunity proxy) |

- **Artifact:** `ScoredDossier`.
- **Exit gate:** Scored with explainable rationale.

### Step 6 - Validation & Critique (Red-Team)
- **Input:** `ScoredDossier`.
- **Actions:** Critic Agent checks for hallucinated facts, stale data, over-confident inferences, and uncited claims; triggers bounded re-collection for weak areas.
- **Artifact:** `ValidatedDossier` (confidence + caveats).
- **Exit gate:** No critical fact is uncited or low-confidence.

### Step 7 - Dossier Assembly & Handoff
- **Input:** `ValidatedDossier`.
- **Actions:** Produce a readable company dossier report and a machine-readable handoff to Phase 4 (Pain-Point Identification), highlighting operational hooks.
- **Artifact:** `CompanyDossier` + `PainPointHandoff`.
- **Exit gate:** Dossier passes completeness/confidence thresholds (user review optional).

### Pipeline summary table

| Step | Owner Agent | Input | Output Artifact |
|------|-------------|-------|-----------------|
| 1. Plan | Intake Agent | Handoff/seed | `ResearchPlan[]` |
| 2. Collect | Collector Agents (fan-out) | `ResearchPlan` | `SourceCorpus` |
| 3. Extract | Extraction Agent | `SourceCorpus` | `DraftDossier` |
| 4. Synthesize | Synthesis Agent | `DraftDossier` | `EnrichedDossier` |
| 5. Score | Scoring Agent | `EnrichedDossier` | `ScoredDossier` |
| 6. Critique | Critic Agent | `ScoredDossier` | `ValidatedDossier` |
| 7. Assemble | Reporting Agent | `ValidatedDossier` | `CompanyDossier` |

---

## 3. Agent Harness / Orchestration Architecture

The harness is a **stateful supervisor orchestrator** coordinating specialist agents around a shared blackboard, using the same **supervisor + specialist + fan-out/fan-in** pattern as every phase.

### 3.1 Components

| Component | Role |
|-----------|------|
| **Orchestrator (Supervisor)** | Pipeline state machine; enforces gates, loops, persistence. Fans out across companies. |
| **Intake Agent** | Builds `ResearchPlan`; clarification loop. |
| **Collector Agents (pool)** | Fan-out source gathering with provenance. |
| **Extraction Agent** | Structured fact extraction into the dossier schema. |
| **Synthesis Agent** | Contradiction resolution, gap inference, narrative. |
| **Scoring Agent** | Deterministic relevance rubric. |
| **Critic Agent** | Adversarial validation; bounded re-collection loops. |
| **Reporting Agent** | Dossier + handoff assembly. |
| **Tool Layer** | Web/news search, tech-detection, filings DBs, job boards, review sites, social, vector store. |
| **Shared State (Blackboard)** | Plans, corpus, dossier drafts, scores, citations, audit log. |
| **Human-in-the-Loop (HITL)** | Optional review on low-confidence dossiers. |

### 3.2 Orchestration patterns used

- **Pipeline / state machine** with hard exit gates.
- **Fan-out / fan-in** at source collection (and across companies).
- **Supervisor routing** with loop-backs (Critic -> Collection).
- **Blackboard memory** shared by all agents.
- **Reflexion / critique loop** before handoff.
- **Guardrails**: citation-required, confidence/freshness thresholds, inference labeling.

### 3.3 Control & quality rules (the "harness contract")

- **Every fact carries source + confidence + timestamp.** Inferences are explicitly labeled.
- **Exit gates are hard**; loop back or escalate to HITL.
- **Bounded loops** (max 2 re-collection passes per weak area).
- **Deterministic scoring** for reproducibility.
- **Full audit trail** of fact provenance and changes.
- **Cost/time budget** with graceful degradation (fewer sources, lighter depth).

### 3.4 State object (blackboard) shape

```json
{
  "research_plan": [],
  "source_corpus": [ { "company_id": "", "docs": [], "provenance": [] } ],
  "draft_dossier": {},
  "enriched_dossier": {},
  "scored_dossier": { "scores": {}, "composite": 0.0 },
  "validated_dossier": { "confidence": 0.0, "caveats": [] },
  "report": {},
  "handoff": { "operational_hooks": [] },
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
    U([Phase 2 handoff / company seed]) --> ORQ{​{Orchestrator / Supervisor}}

    ORQ --> S1[Step 1: Intake Agent<br/>Build ResearchPlan]
    S1 -->|missing Tier-1 input| HITL1[/HITL: clarify/]
    HITL1 --> S1
    S1 -->|Gate: plan per focus area| FO{​{Fan-out source collection}}

    FO --> C1[Collector: Website]
    FO --> C2[Collector: News/Filings]
    FO --> C3[Collector: Tech/Jobs/Social]
    C1 --> FI{​{Fan-in}}
    C2 --> FI
    C3 --> FI

    FI -->|Gate: source quorum| S3[Step 3: Extraction Agent<br/>Structure facts]
    S3 -->|Gate: areas populated| S4[Step 4: Synthesis Agent<br/>Resolve + infer + narrative]
    S4 -->|Gate: no hard contradictions| S5[Step 5: Scoring Agent<br/>Relevance rubric]
    S5 -->|Gate: scored| S6[Step 6: Critic Agent<br/>Red-team & validate]
    S6 -->|weak area| FO
    S6 -->|Gate: no uncited facts| S7[Step 7: Reporting Agent<br/>Dossier + Handoff]

    S7 --> HITL2[/HITL: optional review/]
    HITL2 --> OUT([Handoff to Phase 4:<br/>Pain-Point Identification])

    classDef agent fill:#e6f0ff,stroke:#2b6cb0,color:#000;
    classDef human fill:#ffe6e6,stroke:#c53030,color:#000;
    class S1,C1,C2,C3,S3,S4,S5,S6,S7 agent;
    class HITL1,HITL2 human;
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
        A2[Collector Pool]
        A3[Extraction]
        A4[Synthesis]
        A5[Scoring]
        A6[Critic]
        A7[Reporting]
    end
    subgraph TOOLS[Tool Layer]
        T1[Web / News Search]
        T2[Tech Detection]
        T3[Filings / Jobs / Reviews]
        T4[Social / Maps]
        T5[Vector Store]
    end
    U <--> ORQ
    ORQ <--> BB
    ORQ --> A1 & A2 & A3 & A4 & A5 & A6 & A7
    A1 & A2 & A3 & A4 & A5 & A6 & A7 <--> BB
    A2 --> T1 & T2 & T3 & T4
    A3 --> T5
    A4 --> T5
    A7 -->|Handoff package| PH4([Phase 4: Pain-Point Identification])
```

### 4.3 Sequence view (how one run plays out)

```mermaid
sequenceDiagram
    participant U as User
    participant O as Orchestrator
    participant I as Intake
    participant Co as Collector (fan-out)
    participant Ex as Extraction
    participant Sy as Synthesis
    participant Sc as Scoring
    participant C as Critic
    participant Rep as Reporting

    U->>O: Phase 2 handoff / seed
    O->>I: Build research plan
    I-->>O: ResearchPlan[]
    O->>Co: Collect sources (parallel)
    Co-->>O: SourceCorpus + provenance
    O->>Ex: Extract structured facts
    Ex-->>O: DraftDossier
    O->>Sy: Resolve + infer + narrate
    Sy-->>O: EnrichedDossier
    O->>Sc: Relevance score
    Sc-->>O: ScoredDossier
    O->>C: Validate / red-team
    alt weak area
        C->>Co: Re-collect (bounded loop)
        Co-->>C: Updated sources
    end
    C-->>O: ValidatedDossier
    O->>Rep: Build dossier + handoff
    Rep-->>O: CompanyDossier
    O-->>U: Dossier (optional review)
    O->>O: Emit PainPointHandoff -> Phase 4
```

---

### Key takeaways

- **Company in -> structured, cited dossier out**, with operational hooks handed to Pain-Point Identification.
- The harness is a **supervisor-driven state machine** with **parallel source collection**, a **critique loop**, and **optional human review**.
- **Guardrails** (citations + labeled inferences, hard gates, bounded loops, deterministic scoring) keep the dossier trustworthy.

