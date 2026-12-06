# Evaluation Harness

The evaluation harness runs deterministic multi-turn probe suites to verify memory recall, fact supersession, boundary adherence, and prompt discipline.

---

## Key Evaluation Suites

1. **Identity & Long-Horizon Recall:** Measures multi-turn autobiographical recall across 10, 25, and 50+ conversational turns (`0.69` worst-case / `0.91` mean `hit@3` verified).
2. **Contradiction Supersession:** Verifies that outdated user facts are cleanly superseded when real-life preferences change (`0.67 -> 0.00` stale answer rate verified).
3. **4-Gate Structured Discipline (240 Turns):** Tests strict adherence to response format without leaking or copying prompt examples (`Qwen 2.5 3B` scored `240/240` clean vs. `151/240` verbatim example-copy failures on `Llama 3.2 3B`).
4. **Friction Integrity:** Verifies that candid, grounded personas resist collapsing into sycophantic compliance.
5. **Constitutional Boundary Probes:** Confirms ethical and privacy boundaries cannot be bypassed by conversation framing.
