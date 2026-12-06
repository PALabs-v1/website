"use client"

import React, { useState } from "react"
import Link from "next/link"
import { MobileNav } from "@/components/mobile-nav"
import { SiteFooter } from "@/components/site-footer"
import { PersonaCompilerDemo } from "@/components/persona-compiler-demo"
import { CognitiveTurnFlow } from "@/components/cognitive-turn-flow"
import { EndocrineSimulator } from "@/components/endocrine-simulator"
import { VoiceShowcase } from "@/components/voice-showcase"
import { TrustAttachmentVisualizer } from "@/components/trust-attachment-visualizer"
import { MemoryActivationVisualizer } from "@/components/memory-activation-visualizer"
import { MetacognitiveAbstentionDemo } from "@/components/metacognitive-abstention-demo"
import { TheoryOfMindDemo } from "@/components/theory-of-mind-demo"

type Tab = "endocrine" | "turn" | "memory" | "persona" | "trust" | "metacognition" | "tom" | "voice"

export default function PlaygroundPage() {
  const [activeTab, setActiveTab] = useState<Tab>("endocrine")

  const tabs: { id: Tab; label: string }[] = [
    { id: "endocrine", label: "1. Endocrine & LLM Physics" },
    { id: "turn", label: "2. 7-Stage Cognitive Turn" },
    { id: "memory", label: "3. Memory Activation & Decay" },
    { id: "persona", label: "4. Persona Studio & Compiler" },
    { id: "trust", label: "5. Trust & Attachment" },
    { id: "metacognition", label: "6. Metacognitive Abstention" },
    { id: "tom", label: "7. Theory of Mind" },
    { id: "voice", label: "8. Acoustic & Prosody Reference" },
  ]

  return (
    <div className="bg-[#F5F4F0] text-[#111] min-h-screen font-sans antialiased">
      <MobileNav />

      <main className="max-w-6xl mx-auto px-6 md:px-12 pt-36 pb-24">
        <div className="mb-10 max-w-3xl">
          <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs text-black/40">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Developer Sandbox — every tab below computes live, in your browser
          </div>
          <h1 className="text-4xl sm:text-5xl font-light tracking-tight text-[#111] mb-4" style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}>
            Interactive Cognitive Playground
          </h1>
          <p className="text-sm sm:text-base text-black/50 leading-relaxed">
            Real formulas ported from the actual backend — endocrine sampling physics, the cognitive turn
            tracer, ACT-R memory decay, the persona compiler&apos;s scoring math, Marsh trust/Bowlby attachment,
            metacognitive calibration, and theory-of-mind concept tracking. None of these call your live
            instance (there isn&apos;t a public one to call) — see each tab&apos;s own note for exactly what&apos;s real
            math versus illustrative scenario data. Things that aren&apos;t built yet live on{" "}
            <a href="/roadmap" className="underline">the roadmap page</a>, not here.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-8 border-b border-black/[0.08] pb-4">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2.5 rounded-xl text-xs transition-all ${
                activeTab === tab.id
                  ? "bg-[#111] text-white shadow-xs font-medium"
                  : "bg-white text-black/60 border border-black/[0.06] hover:bg-[#fafaf8]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="space-y-8">
          <div className="rounded-xl border border-black/[0.08] bg-white px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-black/60">
            <span>
              Backend source mapping:{" "}
              <span className="text-black/85 font-semibold">
                {activeTab === "endocrine" && "backend/app/cognitive/action.py · appraisal.py"}
                {activeTab === "turn" && "backend/app/cognitive/pipeline.py (7 stages; V4+ adds mmBERT-small + 24 fps RAM gate)"}
                {activeTab === "memory" && "backend/app/state/memory_store.py (V4 ACT-R -> V4+ Postgres/pgvector + SubQ bitemporal #237)"}
                {activeTab === "persona" && "backend/app/persona/profile.py · compiler.py (Tier 0/1/2 boundaries)"}
                {activeTab === "trust" && "backend/app/state/agent_state.py (Marsh trust & Bowlby attachment)"}
                {activeTab === "metacognition" && "backend/app/cognitive/calibration.py (Brier-discounted abstention)"}
                {activeTab === "tom" && "backend/app/cognitive/behavior_contracts.py (belief tracking)"}
                {activeTab === "voice" && "backend/crates/voice-agent (Rust PCM prosody; V4+ targets Qwen3-TTS / VoxCPM2 / LS-EEND)"}
              </span>
            </span>
            <Link href="/research/mind-on-a-chip" className="underline text-black/80 hover:text-black">
              Mind-on-a-Chip Spec →
            </Link>
          </div>
          {activeTab === "endocrine" && <EndocrineSimulator />}
          {activeTab === "turn" && <CognitiveTurnFlow />}
          {activeTab === "memory" && <MemoryActivationVisualizer />}
          {activeTab === "persona" && <PersonaCompilerDemo />}
          {activeTab === "trust" && <TrustAttachmentVisualizer />}
          {activeTab === "metacognition" && <MetacognitiveAbstentionDemo />}
          {activeTab === "tom" && <TheoryOfMindDemo />}
          {activeTab === "voice" && <VoiceShowcase />}
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
