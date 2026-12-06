# Migrating to Brain V4+ (`#237`, `#246`, `#252`)

> **Status:** Planned target specification (`D-107`) — not yet shipped in runtime containers. Track engineering progress on [/roadmap](/roadmap).

Brain V4 currently runs across four specialized stores (`PostgreSQL + pgvector`, `Neo4j`, `Redis`, `SQLite` state cache) with `QLoRA`-style sleep reflection sketches. Epics `#237`, `#246`, and `#252` define the target consolidation path for Mind-on-a-Chip V4+.

---

## 1. Storage Consolidation -> Single `PostgreSQL + pgvector` Spine (`#237`)

* **What Retires:** Fragmented `SQLite` (`state_cache.db`) endocrine state and split vector/graph synchronization across separate `Qdrant` / `Neo4j` engines.
* **What Replaces It:** One ACID-transactional `PostgreSQL + pgvector` instance holding:
  * Episodic embeddings paired with ACT-R base activation timestamps.
  * **SubQ** Gaussian cluster centroids ($\mu_i$) and covariance statistics ($\Sigma_i$).
  * **Bitemporal validity ranges** `(valid_from, valid_to]` and `(tx_from, tx_to]` so contradiction supersession (`E7`) preserves full audit lineage while guaranteeing `0.00` stale answers.

---

## 2. Multi-Person Household Row-Level Security (`#252`)

Shared household silicon enforces hard database-layer tenant separation:

```sql
ALTER TABLE memory_bitemporal ENABLE ROW LEVEL SECURITY;

CREATE POLICY person_isolation ON memory_bitemporal
  USING (person_id = current_setting('app.person_id')::uuid);
```

Paired with Shamir user-held key custody so no person's bitemporal memory ledger is readable without their session capability.

---

## 3. Overnight Plasticity Upgrade -> Rolling `DoRA` (`#246–#247`)

Unfiltered sleep fine-tuning is replaced by **Weight-Decomposed Low-Rank Adaptation (`DoRA`)** (`rank 8/16`) gated behind three deterministic automated checks (**Replay Gate**, **Tier 0 Safety Gate**, **Brier Calibration Gate**) plus an automated circuit breaker that rolls back any degraded adapter before wake-up.
