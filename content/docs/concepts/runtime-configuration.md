# Runtime Configuration Reference

> **Scope:** Shipped **Brain V4** runtime environment contract (loopback confinement).  
> For the next-generation **Mind-on-a-Chip V4+** unified silicon & `PostgreSQL + pgvector` consolidation contract, see [Unified Offline / Private Fabric](/docs/concepts/unified-private-fabric) and [V4+ Migration Guide](/docs/guides/migration-v4-plus).

---

## Core Inference Settings

| Variable | Baseline Default | Description |
| :--- | :--- | :--- |
| `DEBUG` | `false` | Enables verbose diagnostic logging. |
| `ENVIRONMENT` | `production` | Deployment mode (`development` / `production`). Production enforces secret presence. |
| `MOCK_LLM_TEXT` | `false` | Deterministic no-LLM test harness flag (`provenance: "mock"`). |
| `LLM_PROVIDER` | `ollama` | Local inference backend (`ollama`; strict opt-in `anthropic` fallback). |
| `OLLAMA_BASE_URL` | `http://127.0.0.1:11434` | Loopback endpoint for local Ollama model server. |
| `OLLAMA_MODEL` | `qwen2.5:3b` | Verified 240-turn baseline (`240/240` clean outputs; `llama3.2:3b` exhibited `151/240` verbatim example-copy failures). |

> **Next-Gen Role Split Target:** `mmBERT-small` (`140M` encoder) handles fast appraisal/routing while `Qwen 3.5 9B` (`Q4_K_M`) or `Qwen 3 30B MoE` (tethered private GPU box) handles synthesis.

---

## Database & Persistence Endpoints

| Variable | Baseline Default | Description |
| :--- | :--- | :--- |
| `DATABASE_URL` | `postgresql://ai_friend:ai_friend@127.0.0.1:5432/ai_friend` | Primary PostgreSQL + `pgvector` connection string. |
| `NEO4J_URI` | `bolt://127.0.0.1:7687` | Shipped Knowledge Graph Bolt endpoint (consolidated into Postgres in next-gen target). |
| `REDIS_URL` | `redis://127.0.0.1:6379/0` | Ephemeral state cache and turn lock broker. |
| `QDRANT_HOST` / `QDRANT_PORT` | `127.0.0.1` / `6333` | Shipped dense/sparse vector engine (consolidated into Postgres `pgvector` in next-gen target). |

---

## NATS JetStream & Audio Loop

| Variable | Baseline Default | Description |
| :--- | :--- | :--- |
| `NATS_URL` | `nats://127.0.0.1:4222` | Scoped RBAC JetStream broker URI. |
| `SOVITS_URL` | `http://127.0.0.1:9880` | Shipped self-hosted neural speech service (`Qwen 3-TTS / VoxCPM2` targeted next-gen). |
| `REF_AUDIO_PATH` | `output/sample_en_gold.wav` | Consented reference WAV clip for speech synthesis. |
| `REF_CALM_AUDIO_PATH` | (optional) | Emotional prosody anchor clips (`CALM`, `WARM`, `CONCERNED`, `EXCITED`). |
| `LIVEKIT_URL` | `ws://127.0.0.1:7880` | Local WebRTC SFU WebSocket transport. |
