# Hardware Tuning & Optimization

Tips for maximizing performance, reducing latency, and keeping thermal headroom on workstations and laptops.

---

## 1. Memory Optimization on 16GB Machines

If you are running the current runtime on a 16GB unified-memory workstation or laptop:

* **Use `qwen2.5:3b` Verified Baseline**: Passed **240 / 240** structured discipline turns cleanly while fitting inside ~`14.54–15.18 GB` peak load scenarios. Avoid `llama3.2:3b` for structured appraisal (`151 / 240` verbatim example-copy failures).
* **Keep Vision Optional When Headroom Is Tight**: The local vision observer adds `~1.7 GB` of resident RAM when active.
* **Next-Generation Unified Fabric Target**: Mind-on-a-Chip targets `32–64 GB` portable silicon (`Qwen 3.5 9B`) with seamless LAN offload to a private GPU server (`Qwen 3 30B MoE`) rather than cloud APIs.

---

## 2. Low-Latency Audio Pacing (Rust STT)

To minimize speech turn-around time:
* Ensure `whisper.cpp` is using quantized weights (`ggml-tiny.en.bin` or `ggml-base.en.bin`).
* The fast speculative path (`SenseVoice`) runs in $<150\text{ms}$ on CPU using ONNX runtime multi-threading. Set `ONNX_NUM_THREADS=4` in `.env` for multi-core CPUs.

---

## 3. GPU Acceleration with Colab

If your workstation runs hot during long sessions, offload heavy voice fine-tuning or model benchmarking to a Google Colab GPU runtime using our [Colab GPU Acceleration Guide](/docs/guides/colab-gpu-acceleration).
