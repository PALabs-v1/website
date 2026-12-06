# Research Lineage & Published Proof of Work

PALabs distinguishes cleanly between **what is shipped and verified today**, **what is locked as our next-generation engineering specification**, and **our early published academic Proof of Work**.

---

## 1. Current Ground Truth (`Brain V4`, `D-101`–`D-108`)

The live architecture is governed by explicit empirical verification gates rather than paper assumptions:
* **Recall & Contradiction Supersession:** Brain V2 `ADR-001` raised worst-case `hit@3` from `2–4%` to `0.69` (`0.91` mean), and `E7` reduced obsolete post-contradiction answers from `0.67` to `0.00`.
* **Role-Split Discipline (`D-105`):** Across `240` scripted 4-gate turns, `qwen2.5:3b` achieved `240/240` clean structured outputs while `llama3.2:3b` reproduced prompt examples verbatim in `151/240` turns.
* **Telemetry:** `14.54–15.18 GB` host RAM across 9 concurrent `m17` scenarios, `752.4 MiB` total 6-container memory, and sub-millisecond Rust ODE (`0.0005 ms`) & VAD (`0.0081 ms`) execution.

---

## 2. Locked Next-Gen Blueprint (`Mind-on-a-Chip V4+`, `D-107`, `#230`–`#262`)

Captured in full inside [Mind-on-a-Chip Technical Report](/research/mind-on-a-chip):
* Unified offline `32–64 GB` SoC + LAN GPU box compute fabric.
* `mmBERT-small` (`140M`) appraisal decoupled from `Qwen3.5-9B` / `Qwen3-30B-A3B` synthesis.
* Single `PostgreSQL + pgvector + bitemporal` store with `SubQ` centroid/covariance retrieval & `app.person_id` RLS (no SQLite fallback).
* `24 fps` native-RAM perceptual gate (`Qwen3-VL-4B`, zero disk writes), `Wasmtime/WASI + CaMeL` tool sandbox, and circuit-broken rolling `DoRA` sleep consolidation.

---

## 3. Published Proof of Work (`IEEE ICoICI-2026`, Superseded Baseline)

Our early dual-layer Rust/Python HNNA prototype passed peer review at IEEE **ICoICI-2026** (*1–3 Sept. 2026, Coimbatore, India, pp. 975–982*):

> A. Saha, S. Batra and E. Dey, "A Novel Framework for Improved Cognitive, Emotional, and Vocal Interaction in Conversational Humanoid Robots Assisted by Hybrid Neuromodulatory Network Architecture," *2026 4th International Conference on Intelligent Cyber Physical Systems and Internet of Things (ICoICI)*, Coimbatore, India, 2026, pp. 975–982, doi: [`10.1109/ICoICI69824.2026.11723498`](https://ieeexplore.ieee.org/document/11723498/).

Treat the IEEE paper strictly as **historical Proof of Work** — Brain V4 (`D-105`) and Mind-on-a-Chip (`D-107`) have superseded its original `Llama 3.2 3B` baseline, 4-store fragmentation (`Redis + SQLite + Qdrant + Neo4j`), `QLoRA` sketch, and robotics-specific framing.
