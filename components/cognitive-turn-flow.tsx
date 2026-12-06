"use client"

import React, { useState, useEffect } from "react"

const STAGES = [
  {
    step: "01",
    name: "Perception",
    agent: "Audio & Vision Ingest",
    tech: "LiveKit WebRTC (+ 24 fps RAM gate target)",
    latency: "15 ms",
    desc: "Captures 16 kHz PCM speech audio alongside a transient native-RAM video ring buffer (zero disk writes).",
    signal: "audio.inbound",
  },
  {
    step: "02",
    name: "Speculation & Emotion",
    agent: "Fast Speech Listener",
    tech: "SenseVoice / Nemotron 3.5 ASR (Target)",
    latency: "135 ms",
    desc: "Classifies user emotion mid-utterance and attributes household speakers via streaming diarization.",
    signal: "perception.speculative",
  },
  {
    step: "03",
    name: "Reflex Interruption",
    agent: "Voice Output Engine",
    tech: "Rust Async Engine",
    latency: "< 150 ms",
    desc: "Immediately soft-attenuates in-flight audio playback within 15 ms if the user begins speaking mid-sentence.",
    signal: "audio.speculative_stop",
  },
  {
    step: "04",
    name: "Appraisal & Endocrine",
    agent: "Appraisal Classifier",
    tech: "Qwen 2.5 (Verified) / mmBERT-small (Target)",
    latency: "4 ms",
    desc: "Splits deterministic affect appraisal from main synthesis, updates Cortisol/Dopamine state, and enforces immutable boundaries.",
    signal: "state.endocrine",
  },
  {
    step: "05",
    name: "Deliberation (MAUT)",
    agent: "Cognitive Core",
    tech: "Utility Scoring + Bitemporal Memory",
    latency: "12 ms",
    desc: "Scores candidate intents with Multi-Attribute Utility Theory and retrieves ACT-R / valid-time context.",
    signal: "decision.intent",
  },
  {
    step: "06",
    name: "Synthesis & Streaming",
    agent: "Voice & LLM Fabric",
    tech: "Qwen 3.5 9B / 30B + Qwen 3 TTS (Target)",
    latency: "190 ms TTFT",
    desc: "Routes generation across portable local silicon or LAN-linked private GPU box into self-hosted neural speech rendering.",
    signal: "chat.output",
  },
  {
    step: "07",
    name: "Closure & Consolidation",
    agent: "Sleep Reflection Loop",
    tech: "Postgres/pgvector + Rolling DoRA (Target)",
    latency: "Async Background",
    desc: "Updates episodic decay, supersedes changed life facts cleanly, and prepares circuit-broken overnight adaptation.",
    signal: "telemetry.playback",
  },
]

export function CognitiveTurnFlow() {
  const [activeStep, setActiveStep] = useState(0)
  const [autoPlay, setAutoPlay] = useState(true)

  useEffect(() => {
    if (!autoPlay) return
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % STAGES.length)
    }, 2800)
    return () => clearInterval(timer)
  }, [autoPlay])

  const stage = STAGES[activeStep]

  return (
    <div className="rounded-2xl border border-black/[0.08] bg-white p-6 md:p-8 shadow-sm">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b border-black/[0.06]">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-black/40 bg-black/[0.04] px-2.5 py-1 rounded-full">
            Cognitive Pipeline
          </span>
          <h3 className="text-2xl font-light tracking-tight mt-2 text-[#111]">
            The 7-Stage Cognitive Turn
          </h3>
          <p className="text-xs text-black/45 mt-1">
            Step through how a single human utterance traverses the decentralized multi-agent mesh.
          </p>
        </div>

        <button
          onClick={() => setAutoPlay(!autoPlay)}
          className="px-3.5 py-1.5 rounded-lg border border-black/10 text-xs font-mono text-black/60 hover:bg-black/[0.04] self-start md:self-auto transition-colors"
        >
          {autoPlay ? "⏸ Pause Animation" : "▶ Auto Play"}
        </button>
      </div>

      {/* Interactive Step Bar */}
      <div className="grid grid-cols-7 gap-2 mb-8">
        {STAGES.map((s, idx) => (
          <button
            key={s.step}
            onClick={() => {
              setActiveStep(idx)
              setAutoPlay(false)
            }}
            className={`flex flex-col items-center p-2.5 rounded-xl text-center border transition-all ${
              activeStep === idx
                ? "bg-[#111] text-white border-[#111] shadow-sm"
                : "bg-[#fafaf8] text-black/50 border-black/[0.06] hover:border-black/20 hover:text-black"
            }`}
          >
            <span className="font-mono text-[10px] tracking-wider opacity-60">{s.step}</span>
            <span className="text-xs font-light mt-0.5 truncate max-w-full hidden sm:inline">{s.name.split(" ")[0]}</span>
          </button>
        ))}
      </div>

      {/* Active Stage Detail Panel */}
      <div className="rounded-xl border border-black/[0.08] bg-[#fafaf8] p-6 grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-8 space-y-3">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-black/30 font-semibold">{stage.step} / 07</span>
            <h4 className="text-xl font-light text-[#111]">{stage.name}</h4>
          </div>
          <p className="text-sm text-black/60 leading-relaxed">{stage.desc}</p>

          <div className="pt-4 flex flex-wrap gap-4 text-xs font-mono">
            <div>
              <span className="text-black/35 block text-[10px] uppercase">Publisher Agent</span>
              <span className="text-black/80 font-medium">{stage.agent}</span>
            </div>
            <div>
              <span className="text-black/35 block text-[10px] uppercase">Engine / Technology</span>
              <span className="text-black/80 font-medium">{stage.tech}</span>
            </div>
            <div>
              <span className="text-black/35 block text-[10px] uppercase">NATS Subject</span>
              <span className="text-amber-800/80 font-medium bg-amber-50 px-2 py-0.5 rounded border border-amber-200/60">
                {stage.signal}
              </span>
            </div>
          </div>
        </div>

        <div className="md:col-span-4 flex flex-col justify-center items-center bg-white rounded-lg border border-black/[0.06] p-4 text-center">
          <span className="text-[10px] font-mono uppercase tracking-widest text-black/35 mb-1">Target Latency</span>
          <span className="text-2xl font-light text-black/90 font-mono">{stage.latency}</span>
          <span className="text-[10px] text-black/40 mt-1">Design budget, not a live measurement</span>
        </div>
      </div>
    </div>
  )
}
