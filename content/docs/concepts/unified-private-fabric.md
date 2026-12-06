# Unified Offline & Private Compute Fabric

> **Status:** Locked next-generation architectural specification (**Mind-on-a-Chip V4+**) — **target design, not yet measured** in production silicon runs.

In our next-generation architecture, **Offline Silicon** and a user's **Private GPU Server** are not separate products, deployment modes, or software stacks. They form **one unified local-private compute fabric**.

```mermaid
flowchart LR
    SoC["Portable Sealed Silicon (32-64 GB SoC)"] <-->|"LAN or Direct Link"| GPU["Private Home GPU Server (Optional Compute Box)"]
    SoC --> Spine["Consolidated Bitemporal Memory Spine (Zero Cloud)"]
    GPU --> Spine
    Sandbox["Sandboxed Tools (WebAssembly + Data-Taint Isolation)"] --- SoC
```

---

## Why Offline & Private Server Are Identical Cognitively

| Topology Node | Hardware Envelope | Active Role in the Fabric |
| :--- | :--- | :--- |
| **Portable Sealed SoC** | `32–64 GB` unified memory SoC | Always-on cognitive baseline: lightweight `mmBERT-small` appraisal, `Qwen 3.5 9B` synthesis, consolidated `PostgreSQL + pgvector` bitemporal spine, `24 fps` RAM-only vision gate, self-hosted speech & diarization. |
| **Private GPU Box** | User workstation / home server via **LAN or direct link** | High-throughput compute expansion inside the same local-private boundary: promotes synthesis transparently to `Qwen 3 30B MoE` and accelerates overnight replay-gated adaptation. |

* **Zero Internet Dependency:** Whether connected over a local switch, direct peer link, or completely air-gapped, identity, memory state, safety boundaries, and endocrine trajectory never depend on or fall back to cloud endpoints.
* **Single Persistence Truth:** Bitemporal facts, episodic embeddings, and per-person household isolation live inside one consolidated transactional memory spine rather than split caches.
* **Physical Custody:** External tools run inside strict WebAssembly capability sandboxes, paired with split user-held encryption keys and a physically wired microphone mute LED.

See the full [Mind-on-a-Chip Technical Report](/research/mind-on-a-chip) and [Hardware Benchmarks](/benchmarks).
