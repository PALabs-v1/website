# Runtime Configuration Reference

> **Scope:** Shipped **Brain V4** `.env` runtime parameters (`127.0.0.1` loopback confinement).  
> For the locked **Mind-on-a-Chip V4+** unified silicon & Postgres/`pgvector` consolidation contract (`D-107`, `#230`–`#262`), see [Unified Offline / Private Fabric](/docs/concepts/unified-private-fabric) and [V4+ Migration Guide](/docs/guides/migration-v4-plus).

---

## Core Inference Settings

| Variable | Baseline Default | Description |
| :--- | :--- | :--- |
| `DEBUG` | `false` | Enables verbose diagnostic logging. |
| `ENVIRONMENT` | `production` | Deployment mode (`development` / `production`). Production enforces secret presence. |
| `MOCK_LLM_TEXT` | `false` | Deterministic no-LLM test harness flag (`provenance: "mock"`). |
| `LLM_PROVIDER` | `ollama` | Local inference backend (`ollama`; strict opt-in `anthropic` fallback). |
| `OLLAMA_BASE_URL` | `http://127.0.0.1:11434` | Loopback endpoint for local Ollama model server. |
| `OLLAMA_MODEL` | `qwen2.5:3b` | **D-105 verified default** (`240/240` clean on the 4-gate discipline harness; `llama3.2:3b` exhibited `151/240` verbatim example-copy failures). |

> **V4+ Target Role Split (`#233`, `#240`):** `mmBERT-small` (`140M` encoder) handles fast appraisal/routing while `Qwen3.5-9B` (`Q4_K_M` default) or `Qwen3-30B-A3B-Instruct-2507` (tethered private GPU box) handles synthesis.

---

## Database & Persistence Endpoints

| Variable | Baseline Default | Description |
| :--- | :--- | :--- |
| `DATABASE_URL` | `postgresql://ai_friend:ai_friend@127.0.0.1:5432/ai_friend` | Primary PostgreSQL + `pgvector` connection string. |
| `NEO4J_URI` | `bolt://127.0.0.1:7687` | Shipped V4 Knowledge Graph Bolt endpoint (consolidated into Postgres in V4+ `#237`). |
| `REDIS_URL` | `redis://127.0.0.1:6379/0` | Ephemeral state cache and turn lock broker. |
| `QDRANT_HOST` / `QDRANT_PORT` | `127.0.0.1` / `6333` | Shipped V4 dense/sparse vector engine (consolidated into Postgres `pgvector` in V4+ `#237`). |

---

## NATS JetStream & Audio Loop

| Variable | Baseline Default | Description |
| :--- | :--- | :--- |
| `NATS_URL` | `nats://127.0.0.1:4222` | Scoped RBAC JetStream broker URI. |
| `SOVITS_URL` | `http://127.0.0.1:9880` | Shipped V4 self-hosted GPT-SoVITS service (`Qwen3-TTS / VoxCPM2` targeted in `#242`). |
| `REF_AUDIO_PATH` | `output/sample_en_gold.wav` | Consented reference WAV sample for voice synthesis. |
| `REF_CALM_AUDIO_PATH` | (optional) | Emotional prosody anchor clips (`CALM`, `WARM`, `CONCERNED`, `EXCITED`). |
| `LIVEKIT_URL` | `ws://127.0.0.1:7880` | Local WebRTC SFU WebSocket transport. |
