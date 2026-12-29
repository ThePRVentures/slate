# Market Discovery - The Human Working Model

> **Stage 1 of the Complete Customer Lifecycle**
> **What it achieves:** A team of humans turns a vague business intent ("we sell X", "we want more customers like Y") into a **shortlist of target market segments worth pursuing**, with reasons.

This document describes **how real people do this work today**, decomposed so each distinct human role could later be handed to an independent agent. For each role we capture: what triggers them, what they look at, what they decide, what they produce, and who they hand it to.

---

## 1. The humans involved (roles)

| Role | Who they are | What they own in this stage |
|------|--------------|------------------------------|
| **Commercial lead / founder** | Sets direction | Defines the offering, strategy, constraints; final pick of segments |
| **Market analyst / researcher** | Does the digging | Researches industries, sizes markets, gathers evidence |
| **Sales / GTM strategist** | Knows the buyers | Frames segments by how buyable they are |
| **Data analyst** (optional) | Numbers person | Pulls company counts, spend data, trend data |
| **Reviewer / skeptic** | Challenges findings | Sanity-checks the conclusions before commitment |

In a small company one person wears several hats; the *activities* still happen in the same order.

---

## 2. Trigger & inputs

**What starts the work:**
- A new product/service to sell, OR a growth target ("we need 20 new customers"), OR a strategy offsite decision.

**What the humans gather before starting:**
- A plain description of what the company sells and its value.
- Any existing/ideal customers ("we do well with mid-size logistics firms").
- Constraints they already know (geography, deal size, industries to avoid).
- Strategic goals (grow fast vs. protect margin).

---

## 3. The human workflow, step by step

### Step 1 - Kickoff & briefing (Commercial lead)
- Lead writes/says the brief: "Here's what we sell, here's who we think buys it, here's where we won't play."
- Clarifies the goal with the team: are we after volume, high-value deals, or a strategic beachhead?
- **Judgment call:** how broad to cast the net. Too broad wastes research; too narrow misses opportunity.
- **Produces:** a one-page brief. **Hands to:** the analyst.

### Step 2 - Brainstorm candidate markets (Analyst + Strategist, together)
- They whiteboard every market the offering could serve, from several angles:
  - By **industry** (healthcare, logistics, retail...).
  - By **function** (finance teams, HR, operations...).
  - By **problem/use-case** ("anyone doing X manually").
  - By **look-alike** ("companies that resemble our best customer").
- They deliberately over-generate first, then stop filtering mentally.
- **Judgment call:** which angles are even relevant to the offering.
- **Produces:** a long raw list (20-40 ideas). **Hands to:** themselves for the next step.

### Step 3 - Cluster & tidy into real segments (Analyst)
- Groups overlapping ideas, deletes duplicates, merges near-identical ones.
- For each surviving segment writes a crisp definition: "Mid-size (50-500 staff) EU logistics firms that still use spreadsheets for routing."
- Notes *how you'd even find these companies* (a directory, an industry body, a search filter).
- **Produces:** a clean list of ~8-15 defined segments. **Hands to:** the research effort.

### Step 4 - Research each segment (Analyst + Data analyst, in parallel)
This is the heavy lifting. For each segment a human:
- **Estimates size:** "roughly how many such companies exist? how much do they spend on this?" - using directories, reports, Google, industry stats.
- **Checks demand:** are these firms actually hurting from this problem? Look for job ads, complaints, news, forum posts.
- **Checks trends:** is this market growing, shrinking, being regulated, adopting new tech?
- **Checks competition:** who already sells to them? how crowded is it?
- **Writes down the source** of each claim ("Statista 2024", "3 job ads on LinkedIn") so it can be trusted later.
- **Judgment call:** when is the evidence "enough" to move on vs. dig deeper.
- **Produces:** a short evidence sheet per segment. **Hands to:** the scoring step.

### Step 5 - Compare & score the segments (Strategist + Lead)
- They lay all segments side by side and rate each on what matters:
  - Market size / reach
  - Strength/urgency of the problem
  - How well our offering fits
  - How easy it is to actually reach and sell to them
  - Competition
  - Fit with our strategy
  - Risk
- They talk through trade-offs ("this one is big but crowded; this one is small but wide open").
- **Judgment call:** the weighting - which factors matter most *for us right now*.
- **Produces:** a ranked table. **Hands to:** the reviewer.

### Step 6 - Challenge the conclusions (Reviewer / skeptic)
- Plays devil's advocate: "Is that market-size number real or a guess? Can we actually reach these buyers? Are we just picking the segment we like?"
- Flags weakly-evidenced or over-optimistic entries; sends specific ones back for more research.
- **Produces:** a critiqued, adjusted ranking. **Hands to:** the lead.

### Step 7 - Decide & commit (Commercial lead)
- Picks the segments to pursue now (Tier A), to watch (Tier B), to drop (Tier C).
- Writes the rationale so the decision is defensible later.
- Packages what the *next* stage (Company Discovery) needs: the segment definitions and how to find companies in them.
- **Produces:** the Market Discovery decision + a target brief for Stage 2.

---

## 4. Handoffs (who passes what to whom)

```
Lead --(brief)--> Analyst+Strategist --(raw ideas)--> Analyst --(clean segments)-->
Research team --(evidence sheets)--> Strategist+Lead --(ranked table)-->
Reviewer --(critiqued ranking)--> Lead --(final picks + target brief)--> STAGE 2
```

- **Into this stage:** business intent + offering + constraints (from leadership).
- **Out of this stage:** a ranked list of target segments + how to find companies in them, delivered to **Company Discovery**.

---

## 5. The judgment calls (the hard-to-automate core)

These are the moments where a human "thinks", and therefore where an agent would need real reasoning:

1. **How broad to search** (recall vs. focus).
2. **Which framings are relevant** to the offering.
3. **What counts as enough evidence** per segment.
4. **How to weigh competing factors** (size vs. accessibility vs. competition).
5. **Spotting their own bias** (picking the fun segment, not the right one).
6. **When to commit vs. keep researching.**

---

## 6. Tools humans use & artifacts they produce

| Tools | Artifacts produced |
|-------|--------------------|
| Whiteboard / docs, spreadsheets | The brief |
| Google, industry reports, Statista/IBISWorld | Raw idea list |
| LinkedIn, job boards, news, forums | Defined segment list |
| Company directories (Crunchbase, registries) | Per-segment evidence sheets |
| A scoring spreadsheet | Ranked segment table |
| A review meeting | Final decision + Stage-2 target brief |

---

## 7. How humans catch mistakes (quality checks / failure modes)

- **Peer review meeting** - the skeptic step exists precisely to catch wishful thinking.
- **"Show me the source"** - unsupported numbers get challenged.
- **Reachability test** - "could we actually get a meeting here?" kills pretty-but-unreachable markets.
- **Common failure modes:** falling in love with one idea, trusting a single stat, ignoring competition, over-broad segments that can't be acted on.

---

## 8. Agent-conversion map

Each human activity maps cleanly to a future independent agent:

| Human activity | Could become agent |
|----------------|--------------------|
| Writing the brief | Intake agent |
| Brainstorming markets | Hypothesis agent |
| Clustering into segments | Segmentation agent |
| Researching each segment | Research agents (one per segment) |
| Scoring & comparing | Scoring agent |
| Challenging conclusions | Critic agent |
| Deciding & packaging | Reporting/decision agent + human approval |

> The human flow is already a pipeline of specialized "thinkers" passing artifacts along - which is exactly why it decomposes into agents without changing the logic.

