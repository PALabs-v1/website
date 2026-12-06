# Speech & Voice Pipeline

The audio subsystem is implemented in high-performance **Rust** (`stt-agent` and `voice-agent`) and integrated over WebRTC via LiveKit.

---

## Dual-Path Speech-To-Text (STT)

To achieve natural conversational turn-taking, `stt-agent` implements two concurrent pipelines:

```mermaid
graph TD
    Inbound[Inbound 16kHz PCM Audio] --> VAD[Energy-based VAD / Cutoff]
    VAD --> Path1[Fast Speculative Path - SenseVoice]
    VAD --> Path2[Accurate Final Path - whisper.cpp]

    Path1 -->|150ms| FastEvent[Speculative Intent & 7-Class Emotion]
    Path2 -->|Final Silence| ExactTranscript[Exact Words + WPM Tempo]
```

### 1. Fast Speculative Path (`SenseVoice` via `sherpa-onnx`)
* **Latency**: $< 150\text{ ms}$.
* **Role**: Classifies speech emotion (Happy, Sad, Angry, Fearful, Disgusted, Surprised, Neutral) and detects speech onset for **instant barge-in interruption**.
* If you speak while the agent is responding, the speculative stop signal immediately soft-attenuates playback within $150\text{ms}$.

### 2. High-Precision Final Path (`whisper.cpp`)
* **Role**: Produces the verbatim, punctuation-accurate text transcript once trailing silence is detected.
* Computes exact **measured speaking tempo** ($\text{WPM} = \frac{\text{words}}{\text{duration}}$).

---

## Text-To-Speech (TTS) & Physical Voice Rendering

Voice synthesis is powered by a dedicated self-hosted **GPT-SoVITS** engine emitting 32,000 Hz studio-quality audio:

* **Zero Fallback**: The agent speaks exclusively in its cloned voice — it never drops back to generic robotic text-to-speech.
* **Emotional Reference Swapping**: If emotional clips are configured (`REF_WARM_AUDIO_PATH`, `REF_CONCERNED_AUDIO_PATH`), the agent dynamically selects the reference audio matching its internal affect state.
* **Dynamic Pause Bias**: Pauses between phrases drift dynamically with emotional arousal:
  $$\text{PauseMultiplier} = 0.6 + 0.8 \times \text{pause\_bias}$$

---

## Reactive Viseme Generation

`voice-agent` extracts acoustic energy and phonetic viseme identifiers in real time, publishing frames to `audio.playback.visemes`.

* `transport_agent` forwards viseme packets over LiveKit WebRTC data channels.
* The frontend web client renders a pulsing aura in `AssistantCircle.jsx` that pulses in synchronization with actual speech acoustics.

---

## Mind-on-a-Chip V4+ Acoustic Upgrades (`#241–#242`, Target)

Planned upgrades replace monolithic STT/TTS adapters inside the unified offline/private fabric:
* **ASR & Diarization (`#241`):** `Nemotron 3.5 ASR 0.6B` / `Qwen3-ASR` paired with **LS-EEND** (or `Nemotron 3 Diarization` / `pyannote Community-1`) for household multi-speaker attribution under `app.person_id` RLS.
* **Expressive Speech (`#242`):** `Qwen3-TTS-12Hz` (`0.6B` / `1.7B`) and `VoxCPM2`, keeping zero cloud speech fallback and full Rust buffer control.
