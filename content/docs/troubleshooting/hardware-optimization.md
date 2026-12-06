# Hardware Tuning & Optimization

Tips for maximizing performance, reducing latency, and keeping thermal headroom on workstations and laptops.

---

## 1. Memory Optimization on 16GB Machines (Brain V4)

If you are running the shipped Brain V4 runtime on a 16GB unified-memory Apple Silicon Mac or 16GB Linux laptop:

* **Use `qwen2.5:3b` (`D-105` Verified Baseline)**: Passed **240 / 240** 4-gate discipline checks cleanly while fitting inside ~`14.54–15.18 GB` peak m17 scenarios. Avoid `llama3.2:3b` for structured appraisal turns (`151 / 240` verbatim example-copy failures in `D-105`).
* **Keep Vision Optional When Headroom Is Tight**: `Moondream` adds `~1.7 GB` resident RAM in shipped V4 builds.
* **V4+ Unified Fabric Target (`D-107`)**: Mind-on-a-Chip targets `32–64 GB` sealed SoCs (`Qwen3.5-9B` `Q4_K_M`) with seamless LAN/direct offload to a private GPU workstation (`Qwen3-30B-A3B`) rather than cloud APIs.

---

## 2. Low-Latency Audio Pacing (Rust STT)

To minimize speech turn-around time:
* Ensure `whisper.cpp` is using quantized weights (`ggml-tiny.en.bin` or `ggml-base.en.bin`).
* The fast speculative path (`SenseVoice`) runs in $<150\text{ms}$ on CPU using ONNX runtime multi-threading. Set `ONNX_NUM_THREADS=4` in `.env` for multi-core CPUs.

---

## 3. GPU Acceleration with Colab

If your workstation runs hot during long sessions, offload heavy voice fine-tuning or model benchmarking to a Google Colab GPU runtime using our [Colab GPU Acceleration Guide](/docs/guides/colab-gpu-acceleration).
