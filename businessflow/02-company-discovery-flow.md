# Company Discovery - Agent Flow & Harness

> **Phase 2 of the Complete Customer Lifecycle**
> **Goal:** Find individual companies matching your target criteria - turning the approved market segments from Phase 1 into a **deduplicated, enriched, ranked list of real target companies** ready for Phase 3 (Company Research).

This document covers:

1. [User inputs required](#1-user-inputs-required)
2. [Step-by-step breakdown](#2-step-by-step-breakdown)
3. [The agent harness / orchestration architecture](#3-agent-harness--orchestration-architecture)
4. [Flow diagram (Mermaid)](#4-flow-diagram)

---

## 1. User Inputs Required

Company Discovery is **mostly auto-fed from Phase 1** but accepts manual overrides. Inputs are grouped into three tiers.

### Tier 1 - Minimum viable input (at least ONE required)

| Input | Description | Example |
|-------|-------------|---------|
| **Market Discovery handoff** | Approved segments + search definitions from Phase 1 | `CompanyDiscoveryHandoff` object |
| **Manual target criteria** | Firmographic filters if running standalone | "SaaS firms, 50-500 employees, DACH" |

If the Phase 1 handoff exists, the harness consumes it directly. Otherwise the user must supply manual criteria.

### Tier 2 - Refinement input (optional, improves precision)

| Input | Description | Example |
|-------|-------------|---------|
| **Must-have attributes** | Hard filters | "Uses SAP, has an in-house IT team" |
| **Nice-to-have signals** | Soft/ranking boosters | "Recently raised funding, hiring ops roles" |
| **Target count** | How many companies per segment | "200 per segment, 1000 total" |
| **Known accounts** | Seed companies for look-alike | "Acme Corp, Globex" |
| **Data source preferences** | Allowed/preferred sources | "LinkedIn + Crunchbase only" |

### Tier 3 - Strategic input (optional, shapes ranking weights)

| Input | Description |
|-------|-------------|
| **Prioritization objective** | Volume vs. precision vs. speed-to-reach |
| **Freshness requirement** | How recent the firmographic data must be |
| **Compliance scope** | Data-residency / scraping constraints |

### Input contract (schema the harness validates against)

```json
{
  "market_handoff": { "segments": [], "search_definitions": [] },
  "manual_criteria": {
    "industries": ["string"],
    "geography": ["string"],
    "company_size": { "employees_min": 0, "employees_max": 0 }
  },
  "must_have_attributes": ["string"],
  "nice_to_have_signals": ["string"],
  "target_count": 0,
  "seed_accounts": ["string"],
  "allowed_sources": ["string"],
  "freshness_days": 0
}
```

> The **Intake Agent** normalizes the Phase 1 handoff or manual criteria into a single `DiscoveryQuery` and only asks the user when no Tier-1 input is present.

---


## 2. Step-by-Step Breakdown

Company Discovery runs as a **7-step pipeline**. Each step has a clear input, an agent owner, a produced artifact, and an exit gate.

### Step 1 - Query Construction & Normalization
- **Input:** Phase 1 handoff or manual criteria.
- **Actions:** Convert segments/criteria into concrete, source-specific search queries (boolean filters, firmographic codes, keyword sets). Split one query per segment per source.
- **Artifact:** `DiscoveryQuery[]`.
- **Exit gate:** Every segment has >= 1 executable query against >= 1 allowed source.

### Step 2 - Multi-Source Candidate Harvesting (fan-out)
- **Input:** `DiscoveryQuery[]`.
- **Actions (parallel per source/segment):** Run queries against business directories, web search, firmographic DBs, maps/listings, and look-alike engines seeded from known accounts.
- **Artifact:** `RawCandidates[]` (raw company records with source provenance).
- **Exit gate:** Minimum candidate volume reached or all sources exhausted.

### Step 3 - Deduplication & Entity Resolution
- **Input:** `RawCandidates[]`.
- **Actions:** Resolve the same company across sources (domain match, name normalization, address/registration ID, embedding similarity). Merge into canonical records.
- **Artifact:** `CanonicalCompanies[]` (unique entities + merged source links).
- **Exit gate:** No duplicate domains/registration IDs remain above a similarity threshold.

### Step 4 - Enrichment
- **Input:** `CanonicalCompanies[]`.
- **Actions:** Fill firmographics (size, revenue, industry codes, HQ, tech stack hints, funding, web presence). Cite each enriched field with source + confidence.
- **Artifact:** `EnrichedCompanies[]`.
- **Exit gate:** Each company has the must-have attributes resolved or is flagged incomplete.

### Step 5 - Filtering & Fit Scoring
- **Input:** `EnrichedCompanies[]` + query criteria.
- **Actions:** Apply hard filters (exclusions, must-haves). Score survivors on a weighted rubric:

  | Dimension | What it measures |
  |-----------|------------------|
  | **Criteria match** | Fit to firmographic filters |
  | **Signal strength** | Nice-to-have buying signals present |
  | **Reachability** | Likelihood contacts can be found (Phase 6) |
  | **Data confidence** | Quality/freshness of the record |
  | **Segment priority** | Inherited weight from Phase 1 |

- **Artifact:** `ScoredCompanies[]`.
- **Exit gate:** All survivors scored with explainable rationale.

### Step 6 - Validation & Critique (Red-Team)
- **Input:** `ScoredCompanies[]`.
- **Actions:** A Critic Agent checks for dead/defunct companies, wrong-segment matches, stale data, and uncited fields; triggers bounded re-enrichment for promising-but-thin records.
- **Artifact:** `ValidatedCompanies[]` (confidence + caveats).
- **Exit gate:** No top-ranked company relies on stale/uncited critical fields.

### Step 7 - Ranking, List Assembly & Handoff
- **Input:** `ValidatedCompanies[]`.
- **Actions:** Rank, cap to target counts per segment, tier (A/B/C), produce a human-readable company list report, and emit a machine-readable handoff to Phase 3 (Company Research).
- **Artifact:** `CompanyListReport` + `CompanyResearchHandoff`.
- **Exit gate:** User approves the list (or loop restarts with refined criteria).

### Pipeline summary table

| Step | Owner Agent | Input | Output Artifact |
|------|-------------|-------|-----------------|
| 1. Query build | Intake Agent | Handoff/criteria | `DiscoveryQuery[]` |
| 2. Harvest | Harvester Agents (fan-out) | `DiscoveryQuery[]` | `RawCandidates[]` |
| 3. Dedup | Entity-Resolution Agent | `RawCandidates[]` | `CanonicalCompanies[]` |
| 4. Enrich | Enrichment Agents (fan-out) | `CanonicalCompanies[]` | `EnrichedCompanies[]` |
| 5. Score | Scoring Agent | `EnrichedCompanies[]` | `ScoredCompanies[]` |
| 6. Critique | Critic Agent | `ScoredCompanies[]` | `ValidatedCompanies[]` |
| 7. Rank | Reporting Agent | `ValidatedCompanies[]` | `CompanyListReport` |

---

## 3. Agent Harness / Orchestration Architecture

The harness is a **stateful supervisor orchestrator** coordinating specialist agents around a shared blackboard. It follows the same **supervisor + specialist + fan-out/fan-in** pattern used across every phase.

### 3.1 Components

| Component | Role |
|-----------|------|
| **Orchestrator (Supervisor)** | Owns the pipeline state machine, enforces exit gates, manages retries/loops, persists state. No domain reasoning itself. |
| **Intake Agent** | Converts handoff/criteria -> `DiscoveryQuery[]`; runs clarification loop. |
| **Harvester Agents (pool)** | Fan-out workers; one per source/segment. Always record source provenance. |
| **Entity-Resolution Agent** | Deduplicates and merges records into canonical companies. |
| **Enrichment Agents (pool)** | Fan-out workers filling firmographic fields with citations. |
| **Scoring Agent** | Applies the weighted rubric deterministically. |
| **Critic Agent** | Adversarial validation; can force bounded re-enrichment loops. |
| **Reporting Agent** | Assembles the list report + handoff package. |
| **Tool Layer** | Web search, firmographic DBs, business directories, maps/listings, vector store (dedup + look-alike), CRM. |
| **Shared State (Blackboard)** | Single source of truth for queries, candidates, canonical records, enrichment, scores, citations, audit log. |
| **Human-in-the-Loop (HITL)** | Approval gates at Step 1 (clarify) and Step 7 (approve). |

### 3.2 Orchestration patterns used

- **Pipeline / state machine** with named hard exit gates.
- **Fan-out / fan-in** at harvesting (Step 2) and enrichment (Step 4).
- **Supervisor routing** including loop-backs (Critic -> Enrichment).
- **Blackboard memory** shared by all agents.
- **Reflexion / critique loop** for self-correction before human review.
- **Guardrails**: schema validation, provenance-required policy, confidence/freshness thresholds.

### 3.3 Control & quality rules (the "harness contract")

- **Every record field carries source + confidence + timestamp.** Uncited critical fields are quarantined.
- **Exit gates are hard**; the Orchestrator loops back or escalates to HITL.
- **Bounded loops** (e.g., max 2 re-enrichment passes per record) to cap cost.
- **Deterministic scoring** for reproducibility and explainability.
- **Full audit trail** of which agent produced/changed each record.
- **Cost/time budget** tracked with graceful degradation (fewer sources/records).

### 3.4 State object (blackboard) shape

```json
{
  "discovery_query": [],
  "raw_candidates": [],
  "canonical_companies": [],
  "enriched_companies": [ { "company_id": "", "fields": {}, "citations": [] } ],
  "scored_companies": [ { "company_id": "", "scores": {}, "composite": 0.0 } ],
  "validated_companies": [ { "company_id": "", "confidence": 0.0, "caveats": [] } ],
  "report": {},
  "handoff": { "company_research_targets": [] },
  "audit_log": [],
  "budget": { "tokens_used": 0, "tool_calls": 0, "loops": 0 }
}
```

---


## 4. Flow Diagram

### 4.1 End-to-end pipeline (with loops & gates)

```mermaid
flowchart TD
    U([Phase 1 handoff / manual criteria]) --> ORQ{​{Orchestrator / Supervisor}}

    ORQ --> S1[Step 1: Intake Agent<br/>Build DiscoveryQuery]
    S1 -->|missing Tier-1 input| HITL1[/HITL: clarifying questions/]
    HITL1 --> S1
    S1 -->|Gate: query executable| FO1{​{Fan-out per source/segment}}

    FO1 --> H1[Harvester 1]
    FO1 --> H2[Harvester 2]
    FO1 --> H3[Harvester N]
    H1 --> FI1{​{Fan-in}}
    H2 --> FI1
    H3 --> FI1

    FI1 -->|Gate: min volume| S3[Step 3: Entity-Resolution<br/>Dedup & merge]
    S3 -->|Gate: no duplicates| FO2{​{Fan-out enrichment}}
    FO2 --> E1[Enrichment 1]
    FO2 --> E2[Enrichment N]
    E1 --> FI2{​{Fan-in}}
    E2 --> FI2

    FI2 -->|Gate: must-haves resolved| S5[Step 5: Scoring Agent<br/>Filter + weighted rubric]
    S5 -->|Gate: all scored| S6[Step 6: Critic Agent<br/>Red-team & validate]
    S6 -->|thin but promising| FO2
    S6 -->|Gate: no stale top records| S7[Step 7: Reporting Agent<br/>Rank + List + Handoff]

    S7 --> HITL2[/HITL: user approves list/]
    HITL2 -->|approved| OUT([Handoff to Phase 3:<br/>Company Research])
    HITL2 -->|refine| S1

    classDef agent fill:#e6f0ff,stroke:#2b6cb0,color:#000;
    classDef human fill:#ffe6e6,stroke:#c53030,color:#000;
    class S1,H1,H2,H3,S3,E1,E2,S5,S6,S7 agent;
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
        A2[Harvester Pool]
        A3[Entity Resolution]
        A4[Enrichment Pool]
        A5[Scoring]
        A6[Critic]
        A7[Reporting]
    end
    subgraph TOOLS[Tool Layer]
        T1[Web Search]
        T2[Firmographic DB]
        T3[Directories / Maps]
        T4[CRM / Internal data]
        T5[Vector Store<br/>dedup + look-alike]
    end
    U <--> ORQ
    ORQ <--> BB
    ORQ --> A1 & A2 & A3 & A4 & A5 & A6 & A7
    A1 & A2 & A3 & A4 & A5 & A6 & A7 <--> BB
    A2 --> T1 & T2 & T3 & T5
    A4 --> T1 & T2 & T4
    A3 --> T5
    A7 -->|Handoff package| PH3([Phase 3: Company Research])
```

### 4.3 Sequence view (how one run plays out)

```mermaid
sequenceDiagram
    participant U as User
    participant O as Orchestrator
    participant I as Intake
    participant H as Harvester (fan-out)
    participant Er as Entity Resolution
    participant En as Enrichment (fan-out)
    participant Sc as Scoring
    participant C as Critic
    participant Rep as Reporting

    U->>O: Phase 1 handoff / manual criteria
    O->>I: Build queries
    I-->>U: Clarifying questions (if needed)
    U-->>I: Answers
    I-->>O: DiscoveryQuery[]
    O->>H: Harvest candidates (parallel)
    H-->>O: RawCandidates[]
    O->>Er: Dedup & merge
    Er-->>O: CanonicalCompanies[]
    O->>En: Enrich (parallel)
    En-->>O: EnrichedCompanies[] + citations
    O->>Sc: Filter + score
    Sc-->>O: ScoredCompanies[]
    O->>C: Validate / red-team
    alt thin-but-promising
        C->>En: Re-enrich (bounded loop)
        En-->>C: Updated fields
    end
    C-->>O: ValidatedCompanies[]
    O->>Rep: Build list + handoff
    Rep-->>O: CompanyListReport
    O-->>U: Ranked companies for approval
    U-->>O: Approve list
    O->>O: Emit CompanyResearchHandoff -> Phase 3
```

---

### Key takeaways

- **Segments in -> ranked, deduplicated, enriched company list out**, with a clean handoff to Company Research.
- The harness is a **supervisor-driven state machine** with **two fan-out stages** (harvest + enrich), a **critique loop**, and **two human checkpoints**.
- **Guardrails** (provenance on every field, hard gates, bounded loops, deterministic scoring) keep the output accurate, fresh, and cost-aware.

