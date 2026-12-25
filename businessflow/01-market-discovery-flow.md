# Market Discovery â€” Agent Flow & Harness

> **Phase 1 of the Complete Customer Lifecycle**
> **Goal:** Identify industries, markets, and business segments worth exploring â€” turning a vague user intent ("I sell X" / "I want customers like Y") into a **ranked, evidence-backed list of target market segments** ready for Phase 2 (Company Discovery).

This document covers:

1. [User inputs required](#1-user-inputs-required)
2. [Step-by-step breakdown of the market discovery process](#2-step-by-step-breakdown)
3. [The agent harness / orchestration architecture](#3-agent-harness--orchestration-architecture)
4. [Flow diagram (Mermaid)](#4-flow-diagram)

---

## 1. User Inputs Required

Market Discovery is **input-driven but tolerant of ambiguity** â€” the harness should accept whatever the user can give and infer the rest. Inputs are grouped into three tiers.

### Tier 1 â€” Minimum viable input (at least ONE required)

| Input | Description | Example |
|-------|-------------|---------|
| **What you sell / offer** | Product, service, or capability in plain language | "AI-powered invoice automation for mid-size firms" |
| **Reference customers** *(optional but powerful)* | 1â€“5 existing or ideal customers | "Siemens, a regional logistics SME, 3 dental clinics" |

If the user provides only the offering, the harness **infers** candidate markets. If they provide reference customers, the harness **reverse-engineers** the pattern (look-alike discovery).

### Tier 2 â€” Refinement input (optional, improves precision)

| Input | Description | Example |
|-------|-------------|---------|
| **Geography** | Target regions / countries / languages | "DACH region, English + German" |
| **Company size band** | Employees / revenue range | "50â€“500 employees, â‚¬10Mâ€“â‚¬100M revenue" |
| **Exclusions** | Industries / segments to avoid | "No defense, no gambling" |
| **Business model fit** | B2B / B2C / B2B2C, sales motion | "B2B, product-led + outbound" |
| **Budget / deal size target** | Minimum viable contract value | "ACV â‰¥ â‚¬25k" |
| **Regulatory constraints** | Compliance limits | "GDPR-only, no US-only data" |

### Tier 3 â€” Strategic input (optional, shapes ranking weights)

| Input | Description |
|-------|-------------|
| **Strategic objective** | Growth vs. profitability vs. land-and-expand |
| **Competitive positioning** | Where you win vs. incumbents |
| **Timeline** | How fast the market must convert |
| **Risk appetite** | Appetite for emerging vs. mature markets |

### Input contract (schema the harness validates against)

```json
{
  "offering": "string (required if no reference_customers)",
  "reference_customers": ["string"],
  "geography": ["string"],
  "company_size": { "employees_min": 0, "employees_max": 0, "revenue_band": "string" },
  "exclusions": ["string"],
  "business_model": "B2B | B2C | B2B2C",
  "target_deal_size": "string",
  "constraints": ["string"],
  "strategic_objective": "growth | profitability | expansion",
  "risk_appetite": "low | medium | high"
}
```

> The **Intake Agent** (see Â§3) is responsible for parsing free text into this schema and asking targeted clarifying questions **only** when a Tier-1 input is missing or contradictory.

---


## 2. Step-by-Step Breakdown

Market Discovery runs as a **7-step pipeline**. Each step has a clear input, an agent owner, a produced artifact, and an exit gate.

### Step 1 â€” Intake & Normalization
- **Input:** Raw user prompt (free text + optional structured fields).
- **Actions:**
  - Parse into the input contract schema.
  - Detect missing Tier-1 inputs; ask â‰¤ 3 clarifying questions.
  - Normalize terminology (map "SMB" â†’ employee band, resolve ambiguous product terms).
- **Artifact:** `DiscoveryBrief` (validated, normalized input object).
- **Exit gate:** Brief has at least one Tier-1 input and no blocking contradictions.

### Step 2 â€” Market Hypothesis Generation
- **Input:** `DiscoveryBrief`.
- **Actions:**
  - Expand the offering into **candidate markets** across multiple framings:
    - **Industry / vertical** (e.g., healthcare, logistics, SaaS).
    - **Horizontal function** (e.g., finance teams, HR, operations).
    - **Use-case / job-to-be-done** (e.g., "firms drowning in manual data entry").
    - **Look-alike** (patterns extracted from reference customers).
  - Generate 15â€“40 raw hypotheses (favor recall over precision here).
- **Artifact:** `MarketHypotheses[]` â€” each with a name, framing type, and rationale.
- **Exit gate:** â‰¥ 10 deduplicated hypotheses.

### Step 3 â€” Market Segmentation & Structuring
- **Input:** `MarketHypotheses[]`.
- **Actions:**
  - Cluster hypotheses into coherent **segments** (remove overlap, merge near-duplicates).
  - Define each segment with firmographic boundaries (industry code, size band, geo).
  - Attach **search definitions** (NAICS/SIC/NACE codes, keywords, directories) for downstream Company Discovery.
- **Artifact:** `MarketSegments[]` â€” structured, mutually-distinct segments.
- **Exit gate:** Each segment is addressable (has at least one concrete way to find companies).

### Step 4 â€” Evidence Gathering & Enrichment
- **Input:** `MarketSegments[]`.
- **Actions (parallel per segment):**
  - Estimate **market size** (TAM/SAM/SOM proxies: company counts, spend estimates).
  - Pull **trends & signals** (growth rate, funding, regulatory shifts, tech adoption).
  - Identify **demand indicators** (pain prevalence, buying triggers, seasonality).
  - Map **competition & saturation**.
  - **Cite every claim** with a source and confidence score.
- **Artifact:** `EnrichedSegments[]` â€” segments + evidence bundle + source citations.
- **Exit gate:** Each surviving segment has a minimum evidence quorum (size + â‰¥1 demand signal + â‰¥1 trend).

### Step 5 â€” Scoring & Fit Assessment
- **Input:** `EnrichedSegments[]` + `DiscoveryBrief` (for weights).
- **Actions:**
  - Score each segment on a weighted rubric:

    | Dimension | What it measures |
    |-----------|------------------|
    | **Market size** | Reachable volume of companies |
    | **Demand intensity** | Strength/urgency of the problem |
    | **Productâ€“market fit** | Alignment to the offering |
    | **Accessibility** | Ease of reaching & converting |
    | **Competition** | Inverse of saturation |
    | **Strategic fit** | Alignment to stated objective |
    | **Risk** | Regulatory / volatility penalty |

  - Weights are derived from Tier-3 strategic inputs.
- **Artifact:** `ScoredSegments[]` with per-dimension scores + composite score.
- **Exit gate:** All segments scored with explainable rationale.

### Step 6 â€” Validation & Critique (Red-Team)
- **Input:** `ScoredSegments[]`.
- **Actions:**
  - A **Critic Agent** challenges top segments: Are claims sourced? Is the size inflated? Is accessibility realistic?
  - Flag hallucination risk, unsupported numbers, and over-optimistic scoring.
  - Trigger targeted re-enrichment (loop back to Step 4) for weak-but-promising segments.
- **Artifact:** `ValidatedSegments[]` â€” adjusted scores + confidence + caveats.
- **Exit gate:** No top-ranked segment relies on uncited or low-confidence claims.

### Step 7 â€” Ranking, Recommendation & Handoff
- **Input:** `ValidatedSegments[]`.
- **Actions:**
  - Rank segments; produce **Tier A (pursue now) / Tier B (watch) / Tier C (reject)**.
  - Generate a human-readable **Market Discovery Report** with rationale per segment.
  - Emit **machine-readable handoff** to Phase 2 (Company Discovery): search definitions, firmographic filters, and target counts per segment.
  - Present to user for approval / edit.
- **Artifact:** `MarketDiscoveryReport` + `CompanyDiscoveryHandoff`.
- **Exit gate:** User approves â‰¥ 1 Tier-A segment (or the loop restarts with refined input).

### Pipeline summary table

| Step | Owner Agent | Input | Output Artifact |
|------|-------------|-------|-----------------|
| 1. Intake | Intake Agent | Raw prompt | `DiscoveryBrief` |
| 2. Hypothesis | Hypothesis Agent | `DiscoveryBrief` | `MarketHypotheses[]` |
| 3. Segmentation | Segmentation Agent | `MarketHypotheses[]` | `MarketSegments[]` |
| 4. Enrichment | Research Agents (fan-out) | `MarketSegments[]` | `EnrichedSegments[]` |
| 5. Scoring | Scoring Agent | `EnrichedSegments[]` | `ScoredSegments[]` |
| 6. Critique | Critic Agent | `ScoredSegments[]` | `ValidatedSegments[]` |
| 7. Ranking | Reporting Agent | `ValidatedSegments[]` | `MarketDiscoveryReport` |

---

## 3. Agent Harness / Orchestration Architecture

The harness is a **stateful orchestrator** coordinating specialist agents around a shared blackboard (the evolving discovery state). It follows a **supervisor + specialist + fan-out/fan-in** pattern.

### 3.1 Components

| Component | Role |
|-----------|------|
| **Orchestrator (Supervisor)** | Owns the pipeline state machine. Routes between steps, enforces exit gates, manages retries/loops, and persists state. Does **not** do domain reasoning itself. |
| **Intake Agent** | Converts free text â†’ `DiscoveryBrief`; runs the clarification loop. |
| **Hypothesis Agent** | Divergent thinking: generates broad candidate markets. |
| **Segmentation Agent** | Convergent thinking: clusters & structures into addressable segments. |
| **Research Agents (pool)** | Fan-out workers; one instance per segment. Call external tools and always cite sources. |
| **Scoring Agent** | Applies the weighted rubric deterministically. |
| **Critic Agent** | Adversarial validation / red-team; can force re-enrichment loops. |
| **Reporting Agent** | Synthesizes report + handoff package. |
| **Tool Layer** | Web search, firmographic DBs, market-data APIs, internal CRM, embedding/vector store for dedup & look-alike. |
| **Shared State (Blackboard)** | Single source of truth: brief, hypotheses, segments, evidence, scores, citations, audit log. |
| **Human-in-the-Loop (HITL)** | Approval gates at Step 1 (clarify) and Step 7 (approve). |

### 3.2 Orchestration patterns used

- **Pipeline / state machine** â€” deterministic step ordering with named exit gates.
- **Fan-out / fan-in** â€” Step 4 spawns one Research Agent per segment in parallel, then joins.
- **Supervisor routing** â€” the Orchestrator decides next step, including loop-backs (Critic â†’ Enrichment).
- **Blackboard memory** â€” all agents read/write the shared state rather than passing giant payloads.
- **Reflexion / critique loop** â€” Critic Agent enables self-correction before human review.
- **Guardrails** â€” schema validation, citation-required policy, and confidence thresholds at each gate.

### 3.3 Control & quality rules (the "harness contract")

- **Every factual claim must carry a source + confidence score.** Uncited claims are quarantined by the Critic.
- **Exit gates are hard.** The Orchestrator will not advance a step whose gate is unmet; it loops back or escalates to HITL.
- **Bounded loops.** Re-enrichment loops are capped (e.g., max 2 per segment) to prevent runaway cost.
- **Determinism where it matters.** Scoring uses fixed weights/rubric so results are reproducible and explainable.
- **Full audit trail.** The blackboard logs which agent produced/changed each artifact and why.
- **Cost/time budget.** The Orchestrator tracks token/tool budget and can degrade gracefully (fewer segments enriched).

### 3.4 State object (blackboard) shape

```json
{
  "discovery_brief": { },
  "market_hypotheses": [ ],
  "market_segments": [ ],
  "enriched_segments": [ { "segment_id": "", "evidence": [ ], "citations": [ ] } ],
  "scored_segments": [ { "segment_id": "", "scores": { }, "composite": 0.0 } ],
  "validated_segments": [ { "segment_id": "", "confidence": 0.0, "caveats": [ ] } ],
  "report": { },
  "handoff": { "company_discovery_filters": [ ] },
  "audit_log": [ ],
  "budget": { "tokens_used": 0, "tool_calls": 0, "loops": 0 }
}
```

---


## 4. Flow Diagram

### 4.1 End-to-end pipeline (with loops & gates)

```mermaid
flowchart TD
    U([User prompt / inputs]) --> ORQ{{Orchestrator / Supervisor}}

    ORQ --> S1[Step 1: Intake Agent<br/>Parse to DiscoveryBrief]
    S1 -->|missing Tier-1 input| HITL1[/HITL: clarifying questions/]
    HITL1 --> S1
    S1 -->|Gate: brief valid| S2[Step 2: Hypothesis Agent<br/>Generate candidate markets]

    S2 -->|Gate: 10+ hypotheses| S3[Step 3: Segmentation Agent<br/>Cluster into segments]
    S3 -->|Gate: segments addressable| FO{{Fan-out per segment}}

    FO --> R1[Research Agent 1]
    FO --> R2[Research Agent 2]
    FO --> R3[Research Agent N]
    R1 --> FI{{Fan-in / join}}
    R2 --> FI
    R3 --> FI

    FI -->|Gate: evidence quorum| S5[Step 5: Scoring Agent<br/>Weighted rubric]
    S5 -->|Gate: all scored| S6[Step 6: Critic Agent<br/>Red-team & validate]

    S6 -->|weak but promising| FO
    S6 -->|Gate: no uncited top claims| S7[Step 7: Reporting Agent<br/>Rank + Report + Handoff]

    S7 --> HITL2[/HITL: user approves segments/]
    HITL2 -->|approved| OUT([Handoff to Phase 2:<br/>Company Discovery])
    HITL2 -->|rejected / refine| S1

    classDef agent fill:#e6f0ff,stroke:#2b6cb0,color:#000;
    classDef human fill:#ffe6e6,stroke:#c53030,color:#000;
    class S1,S2,S3,R1,R2,R3,S5,S6,S7 agent;
    class HITL1,HITL2 human;
```

### 4.2 Harness / orchestration architecture (component view)

```mermaid
flowchart LR
    subgraph HITL[Human-in-the-Loop]
        U([User])
    end

    subgraph CORE[Orchestration Core]
        ORQ{{Orchestrator / Supervisor}}
        BB[(Shared State<br/>Blackboard)]
    end

    subgraph AGENTS[Specialist Agents]
        A1[Intake]
        A2[Hypothesis]
        A3[Segmentation]
        A4[Research Pool]
        A5[Scoring]
        A6[Critic]
        A7[Reporting]
    end

    subgraph TOOLS[Tool Layer]
        T1[Web Search]
        T2[Firmographic DB]
        T3[Market Data API]
        T4[CRM / Internal data]
        T5[Vector Store<br/>dedup + look-alike]
    end

    U <--> ORQ
    ORQ <--> BB
    ORQ --> A1 & A2 & A3 & A4 & A5 & A6 & A7
    A1 & A2 & A3 & A4 & A5 & A6 & A7 <--> BB
    A4 --> T1 & T2 & T3 & T4 & T5
    A2 --> T5
    A3 --> T5
    A7 -->|Handoff package| PH2([Phase 2: Company Discovery])
```

### 4.3 Sequence view (how one run plays out)

```mermaid
sequenceDiagram
    participant U as User
    participant O as Orchestrator
    participant I as Intake
    participant H as Hypothesis
    participant S as Segmentation
    participant R as Research (fan-out)
    participant Sc as Scoring
    participant C as Critic
    participant Rep as Reporting

    U->>O: Offering / reference customers / constraints
    O->>I: Normalize input
    I-->>U: Clarifying questions (if needed)
    U-->>I: Answers
    I-->>O: DiscoveryBrief
    O->>H: Generate hypotheses
    H-->>O: MarketHypotheses[]
    O->>S: Structure into segments
    S-->>O: MarketSegments[]
    O->>R: Enrich each segment (parallel)
    R-->>O: EnrichedSegments[] + citations
    O->>Sc: Score segments
    Sc-->>O: ScoredSegments[]
    O->>C: Validate / red-team
    alt weak-but-promising
        C->>R: Re-enrich (bounded loop)
        R-->>C: Updated evidence
    end
    C-->>O: ValidatedSegments[]
    O->>Rep: Build report + handoff
    Rep-->>O: MarketDiscoveryReport
    O-->>U: Ranked segments for approval
    U-->>O: Approve Tier-A segments
    O->>O: Emit CompanyDiscoveryHandoff -> Phase 2
```

---

### Key takeaways

- **One prompt in â†’ ranked, cited market segments out**, with a clean handoff to Company Discovery.
- The harness is a **supervisor-driven state machine** with **parallel research**, a **critique loop**, and **two human checkpoints** (clarify, approve).
- **Guardrails** (mandatory citations, hard exit gates, bounded loops, deterministic scoring) keep the AI honest, reproducible, and cost-aware.

