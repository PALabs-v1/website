# Unified Offline & Private Compute Fabric (`D-107`)

> **Status:** Locked architectural specification (**Brain V4+ / Mind-on-a-Chip**, GitHub epics `#230`–`#235`) — **target, not yet measured** in production silicon runs.

In Brain V4+ (`D-107`), **Offline Silicon** and a user's **Private GPU Server** are not separate deployment products, modes, or codebases. They form **one unified local-private compute fabric**.

---

## Why Offline & Private Server Are Identical Cognitively

| Topology Node | Hardware Envelope | Active Role in the Fabric |
| :--- | :--- | :--- |
| **Portable Sealed SoC** | `32–64 GB` unified 3nm/2nm SoC | Always-on cognitive baseline: `mmBERT-small` (`140M`) appraisal, `Qwen3.5-9B` (`Q4_K_M`) synthesis, `PostgreSQL + pgvector + bitemporal` spine, `24 fps` native-RAM vision gate, self-hosted speech (`Nemotron 3.5 ASR / Qwen3-TTS / LS-EEND`). |
| **Private GPU Box** | User workstation / home server via **LAN or direct link** | High-throughput compute expansion inside the same local-private boundary: promotes synthesis transparently to `Qwen3-30B-A3B-Instruct-2507` and accelerates overnight `DoRA` sleep consolidation (`#246–#247`). |

* **Zero Internet Dependency:** Whether connected over a local switch, direct peer link, or completely air-gapped, identity, memory state, safety boundaries, and endocrine trajectory never wait on or fall back to cloud endpoints.
* **Single Persistence Truth (`#237`, `#252`):** Bitemporal facts, episodic embeddings, and row-level household isolation (`app.person_id` RLS) live inside a consolidated `PostgreSQL + pgvector` spine rather than split across SQLite and remote caches.
* **Physical Custody (`#254`, `#258`):** All external tool calls run inside `Wasmtime/WASI + CaMeL` capability sandboxes, paired with Shamir user-held key custody and a physically wired microphone mute LED.

See the full [Mind-on-a-Chip Technical Report](/research/mind-on-a-chip) and [Hardware Benchmarks](/benchmarks).
