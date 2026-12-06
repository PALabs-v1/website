# Migrating to Brain V4+

> **Status:** Planned target specification — not yet shipped in runtime builds. Track progress on [/roadmap](/roadmap).

The current runtime splits persistence across specialized engines (`PostgreSQL + pgvector`, graph relations, ephemeral cache, and local affect state). Our next-generation target consolidates the entire cognitive spine cleanly into a single transactional architecture.

```mermaid
flowchart TD
    Old["4-Store Split: Postgres + Graph + Vector + Local Cache"] -->|"Consolidated Spine"| New["Single PostgreSQL + pgvector + Bitemporal Store"]
    New --> RLS["Per-Person Row Isolation & User-Held Keys"]
    New --> DoRA["Gated Overnight DoRA Weight Adaptation"]
```

---

## 1. Storage Consolidation -> Single `PostgreSQL + pgvector` Spine

* **What Retires:** Split local SQLite affect state and separate graph/vector synchronization overhead.
* **What Replaces It:** One ACID-transactional `PostgreSQL + pgvector` spine holding:
  * Episodic embeddings paired with ACT-R base activation timestamps.
  * Cluster centroids and covariance statistics for fast geometric memory routing.
  * **Bitemporal validity ranges** `(valid_from, valid_to]` and `(tx_from, tx_to]` so contradiction supersession preserves complete history while guaranteeing `0.00` stale answers.

---

## 2. Multi-Person Household Row Isolation

Shared household deployments enforce database-layer tenant separation paired with split user-held encryption keys, ensuring no person's private timeline is readable without their active cryptographic capability.

---

## 3. Overnight Plasticity Upgrade -> Rolling `DoRA`

Unfiltered sleep fine-tuning is replaced by **Weight-Decomposed Low-Rank Adaptation (`DoRA`)** (`rank 8/16`) gated behind three deterministic automated checks (**Replay Gate**, **Constitutional Safety Gate**, **Confidence Calibration Gate**) plus an automated circuit breaker that rolls back any degraded adapter before wake-up.
