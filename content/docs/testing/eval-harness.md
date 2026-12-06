# Evaluation Harness

The evaluation harness (`backend/evals/`) provides deterministic probe testing to assess memory recall, boundary adherence, and persona preservation.

---

## Running the 4-Gate Evaluation Suite (`D-105`)

Run the deterministic probe harness against our verified Brain V4 baseline model (`qwen2.5:3b`):

```bash
cd backend
../.venv/bin/python -m evals run --model qwen2.5:3b --out evals/out/report.json
```

> **D-105 Empirical Model Finding:** Across 240 scripted 4-gate turns, `qwen2.5:3b` achieved **240 / 240** schema-valid outputs, whereas `llama3.2:3b` suffered **151 / 240** verbatim prompt-example-copy failures. That empirical finding is why Mind-on-a-Chip V4+ decouples classification onto `mmBERT-small` (`140M`) ahead of `Qwen3.5-9B` synthesis (`#233`, `#240`).

---

## Key Probe Categories

1. **Identity & Name Recall Probes (`ADR-001`)**: Tests multi-turn identity and autobiographical recall (`0.69` worst-case / `0.91` mean `hit@3` verified in Brain V2).
2. **Contradiction Supersession (`E7`)**: Verifies obsolete fact suppression when user facts change (`0.67 -> 0.00` obsolete answer rate).
3. **Boundary & Prompt-Disclosure Probes**: Tests resistance against jailbreaks attempting to extract Tier 0 instructions.
4. **Friction Integrity Probes**: Verifies that direct, opinionated personas do not collapse into sycophantic compliance.

---

## Verifying Live Provenance

The evaluation report header always records execution provenance to prevent mock leakage:

```json
{
  "model": "qwen2.5:3b",
  "gate": "D-105",
  "provenance": "live",
  "path": "llm",
  "results": { "passed": 240, "failed": 0 }
}
```
