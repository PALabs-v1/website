"use client"

import React from "react"

export function HybridNeuromodulatoryWorkflowDiagram() {
  return (
    <div className="rounded-2xl border border-black/[0.08] bg-white p-6 md:p-8 shadow-sm space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/[0.06] pb-4">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-black/40 bg-black/[0.04] px-2.5 py-1 rounded-full">
            System Architecture Diagram
          </span>
          <h3 className="text-xl font-light text-[#111] mt-2">
            Dual-Layer Cognitive &amp; Neuromodulatory Processing Flow
          </h3>
        </div>
        <span className="font-mono text-[10px] px-2.5 py-1 rounded-full bg-[#fafaf8] border border-black/[0.07] text-black/55">
          Sub-15 ms Reflex · Deliberative Loop
        </span>
      </div>

      <div className="overflow-x-auto rounded-xl border border-black/[0.07] bg-[#fafaf8] p-4">
        <svg
          viewBox="0 0 960 326"
          className="w-full min-w-[720px] h-auto"
          role="img"
          aria-label="Hybrid Neuromodulatory Architecture Workflow Diagram"
        >
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 8 5 L 0 9 z" fill="#525252" />
            </marker>
            <marker id="arrow-emerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 8 5 L 0 9 z" fill="#047857" />
            </marker>
          </defs>

          {/* Outer warm canvas matching website bg-[#fafaf8] / #F5F4F0 */}
          <rect x="2" y="2" width="956" height="322" rx="14" fill="#fafaf8" />

          {/* Column 1: Sensory Input Layer */}
          <rect x="18" y="22" width="174" height="282" rx="12" fill="#F5F4F0" stroke="#d8d5cd" strokeWidth="1" />
          <text x="105" y="45" textAnchor="middle" fontSize="10" fontWeight="600" fill="#525252" fontFamily="monospace">
            1. SENSORY INPUT
          </text>
          <rect x="32" y="64" width="146" height="62" rx="8" fill="#fafaf8" stroke="#d8d5cd" />
          <text x="105" y="91" textAnchor="middle" fontSize="11" fontWeight="500" fill="#111111">Live Voice Audio</text>
          <text x="105" y="109" textAnchor="middle" fontSize="9.5" fill="#6b6860">16 kHz PCM + VAD</text>

          <rect x="32" y="140" width="146" height="62" rx="8" fill="#fafaf8" stroke="#d8d5cd" />
          <text x="105" y="167" textAnchor="middle" fontSize="11" fontWeight="500" fill="#111111">24 fps Visual Gate</text>
          <text x="105" y="185" textAnchor="middle" fontSize="9.5" fill="#6b6860">RAM-Only Ring Buffer</text>

          <rect x="32" y="216" width="146" height="62" rx="8" fill="#fafaf8" stroke="#d8d5cd" />
          <text x="105" y="243" textAnchor="middle" fontSize="11" fontWeight="500" fill="#111111">Text &amp; Speaker ID</text>
          <text x="105" y="261" textAnchor="middle" fontSize="9.5" fill="#6b6860">Household Context</text>

          {/* Column 2: Reflexive Layer */}
          <rect x="218" y="22" width="178" height="282" rx="12" fill="#F5F4F0" stroke="#047857" strokeWidth="1.2" />
          <text x="307" y="45" textAnchor="middle" fontSize="10" fontWeight="600" fill="#047857" fontFamily="monospace">
            2. FAST REFLEX PATH
          </text>
          <rect x="232" y="64" width="150" height="66" rx="8" fill="#fafaf8" stroke="#d8d5cd" />
          <text x="307" y="92" textAnchor="middle" fontSize="11" fontWeight="500" fill="#111111">Speculative Ducking</text>
          <text x="307" y="110" textAnchor="middle" fontSize="9.5" fill="#525252">15 ms soft fade-out</text>

          <rect x="232" y="144" width="150" height="66" rx="8" fill="#fafaf8" stroke="#d8d5cd" />
          <text x="307" y="172" textAnchor="middle" fontSize="11" fontWeight="500" fill="#111111">Role-Split Appraisal</text>
          <text x="307" y="190" textAnchor="middle" fontSize="9.5" fill="#525252">Light Intent &amp; Emotion</text>

          <rect x="232" y="224" width="150" height="54" rx="8" fill="#fafaf8" stroke="#d8d5cd" />
          <text x="307" y="248" textAnchor="middle" fontSize="11" fontWeight="500" fill="#111111">Local Event Bus</text>
          <text x="307" y="264" textAnchor="middle" fontSize="9.5" fill="#525252">Typed Zero-Copy IPC</text>

          {/* Column 3: Cognitive & Neuromodulatory Core */}
          <rect x="424" y="22" width="238" height="282" rx="12" fill="#F5F4F0" stroke="#111111" strokeWidth="1.2" />
          <text x="543" y="45" textAnchor="middle" fontSize="10" fontWeight="600" fill="#111111" fontFamily="monospace">
            3. DELIBERATIVE BRAIN CORE
          </text>
          <rect x="438" y="64" width="210" height="62" rx="8" fill="#fafaf8" stroke="#d8d5cd" />
          <text x="543" y="91" textAnchor="middle" fontSize="11" fontWeight="500" fill="#111111">PAD + Endocrine Engine</text>
          <text x="543" y="109" textAnchor="middle" fontSize="9.5" fill="#6b6860">Cortisol · Dopamine · Fatigue</text>

          <rect x="438" y="140" width="210" height="62" rx="8" fill="#fafaf8" stroke="#d8d5cd" />
          <text x="543" y="167" textAnchor="middle" fontSize="11" fontWeight="500" fill="#111111">Deliberation &amp; Safety Floor</text>
          <text x="543" y="185" textAnchor="middle" fontSize="9.5" fill="#6b6860">Utility Scoring · ToM · Abstention</text>

          <rect x="438" y="216" width="210" height="62" rx="8" fill="#fafaf8" stroke="#d8d5cd" />
          <text x="543" y="243" textAnchor="middle" fontSize="11" fontWeight="500" fill="#111111">Synthesis Model</text>
          <text x="543" y="261" textAnchor="middle" fontSize="9.5" fill="#6b6860">9B Default / 30B Private GPU</text>

          {/* Column 4: Memory & Voice Output */}
          <rect x="690" y="22" width="250" height="282" rx="12" fill="#F5F4F0" stroke="#d8d5cd" strokeWidth="1" />
          <text x="815" y="45" textAnchor="middle" fontSize="10" fontWeight="600" fill="#525252" fontFamily="monospace">
            4. MEMORY &amp; EXPRESSION
          </text>
          <rect x="706" y="64" width="218" height="66" rx="8" fill="#fafaf8" stroke="#d8d5cd" />
          <text x="815" y="92" textAnchor="middle" fontSize="11" fontWeight="500" fill="#111111">Bitemporal + ACT-R Memory</text>
          <text x="815" y="110" textAnchor="middle" fontSize="9.5" fill="#6b6860">Valid-Time Lookup · Household RLS</text>

          <rect x="706" y="144" width="218" height="66" rx="8" fill="#fafaf8" stroke="#d8d5cd" />
          <text x="815" y="172" textAnchor="middle" fontSize="11" fontWeight="500" fill="#111111">Neural Voice &amp; Prosody</text>
          <text x="815" y="190" textAnchor="middle" fontSize="9.5" fill="#6b6860">Rate · Pitch · 15 ms Crossfader</text>

          <rect x="706" y="224" width="218" height="54" rx="8" fill="#fafaf8" stroke="#d8d5cd" />
          <text x="815" y="248" textAnchor="middle" fontSize="11" fontWeight="500" fill="#111111">Sleep Consolidation Cycle</text>
          <text x="815" y="264" textAnchor="middle" fontSize="9.5" fill="#6b6860">Gated Replay &amp; Rolling Adaptation</text>

          {/* Arrows between columns */}
          <line x1="192" y1="96" x2="216" y2="96" stroke="#047857" strokeWidth="1.5" markerEnd="url(#arrow-emerald)" />
          <line x1="192" y1="176" x2="216" y2="176" stroke="#525252" strokeWidth="1.5" markerEnd="url(#arrow)" />
          <line x1="396" y1="96" x2="422" y2="96" stroke="#525252" strokeWidth="1.5" markerEnd="url(#arrow)" />
          <line x1="396" y1="176" x2="422" y2="176" stroke="#525252" strokeWidth="1.5" markerEnd="url(#arrow)" />
          <line x1="662" y1="96" x2="688" y2="96" stroke="#525252" strokeWidth="1.5" markerEnd="url(#arrow)" />
          <line x1="662" y1="246" x2="688" y2="177" stroke="#525252" strokeWidth="1.5" markerEnd="url(#arrow)" />
          <line x1="690" y1="112" x2="664" y2="168" stroke="#525252" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#arrow)" />
        </svg>
      </div>

      <p className="text-xs text-black/55 leading-relaxed">
        Adapted from the dual-layer architecture originally proven in our peer-reviewed paper and upgraded with role-split lightweight appraisal, a RAM-only perceptual gate, bitemporal fact supersession, and self-hosted neural prosody.
      </p>
    </div>
  )
}

export function UnifiedFabricDiagram() {
  return (
    <div className="rounded-2xl border border-black/[0.08] bg-white p-6 md:p-8 shadow-sm space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/[0.06] pb-4">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-black/40 bg-black/[0.04] px-2.5 py-1 rounded-full">
            Compute &amp; Privacy Topology
          </span>
          <h3 className="text-xl font-light text-[#111] mt-2">
            One Unified Local-Private Fabric (Zero Cloud Dependency)
          </h3>
        </div>
        <span className="font-mono text-[10px] px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800">
          Offline = Private Server
        </span>
      </div>

      <div className="overflow-x-auto rounded-xl border border-black/[0.07] bg-[#fafaf8] p-4">
        <svg
          viewBox="0 0 920 260"
          className="w-full min-w-[680px] h-auto"
          role="img"
          aria-label="Unified Offline Silicon and Private GPU Server Topology Diagram"
        >
          <rect x="2" y="2" width="916" height="256" rx="14" fill="#fafaf8" />
          <rect x="18" y="18" width="638" height="224" rx="14" fill="#F5F4F0" stroke="#047857" strokeWidth="1.2" strokeDasharray="5 4" />
          <text x="34" y="40" fontSize="10" fontWeight="600" fill="#047857" fontFamily="monospace">
            UNIFIED LOCAL-PRIVATE PREMISE BOUNDARY (NO INTERNET REQUIRED)
          </text>

          {/* Left Node: Portable Sealed Silicon */}
          <rect x="36" y="58" width="250" height="166" rx="12" fill="#fafaf8" stroke="#d8d5cd" />
          <text x="161" y="82" textAnchor="middle" fontSize="12" fontWeight="600" fill="#111111">Portable Sealed Silicon</text>
          <text x="161" y="100" textAnchor="middle" fontSize="10" fill="#6b6860">32–64 GB Unified Memory SoC</text>
          <line x1="54" y1="112" x2="268" y2="112" stroke="#e5e3dc" />
          <text x="54" y="132" fontSize="10" fill="#404040">• Fast appraisal &amp; intent routing</text>
          <text x="54" y="150" fontSize="10" fill="#404040">• 9B quantized local synthesis</text>
          <text x="54" y="168" fontSize="10" fill="#404040">• 24 fps RAM-only vision ring buffer</text>
          <text x="54" y="186" fontSize="10" fill="#404040">• Physical microphone mute LED</text>
          <text x="54" y="204" fontSize="10" fill="#404040">• Bitemporal memory &amp; voice stack</text>

          {/* Bidirectional Fabric Bridge */}
          <line x1="288" y1="128" x2="380" y2="128" stroke="#111111" strokeWidth="1.6" />
          <line x1="288" y1="146" x2="380" y2="146" stroke="#111111" strokeWidth="1.6" />
          <rect x="297" y="110" width="74" height="52" rx="8" fill="#fafaf8" stroke="#d8d5cd" />
          <text x="334" y="132" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#111111" fontFamily="monospace">LAN / DIRECT</text>
          <text x="334" y="147" textAnchor="middle" fontSize="9" fill="#525252">Seamless Link</text>

          {/* Right Node: Private Home GPU Box */}
          <rect x="382" y="58" width="256" height="166" rx="12" fill="#fafaf8" stroke="#d8d5cd" />
          <text x="510" y="82" textAnchor="middle" fontSize="12" fontWeight="600" fill="#111111">Private Home GPU Server</text>
          <text x="510" y="100" textAnchor="middle" fontSize="10" fill="#6b6860">Optional Elastic Offload Node</text>
          <line x1="400" y1="112" x2="620" y2="112" stroke="#e5e3dc" />
          <text x="400" y="132" fontSize="10" fill="#404040">• Promotes reasoning to 30B MoE</text>
          <text x="400" y="150" fontSize="10" fill="#404040">• Accelerates overnight adaptation</text>
          <text x="400" y="168" fontSize="10" fill="#404040">• Identical personality &amp; state</text>
          <text x="400" y="186" fontSize="10" fill="#404040">• Row-level household isolation</text>
          <text x="400" y="204" fontSize="10" fill="#404040">• User-held split encryption keys</text>

          {/* External Sandbox / Blocked Cloud */}
          <rect x="676" y="38" width="224" height="86" rx="12" fill="#F5F4F0" stroke="#d97706" strokeWidth="1" />
          <text x="788" y="62" textAnchor="middle" fontSize="11" fontWeight="600" fill="#92400e">Sandboxed Tools</text>
          <text x="788" y="82" textAnchor="middle" fontSize="9.5" fill="#525252">WebAssembly + Data-Taint Isolation</text>
          <text x="788" y="100" textAnchor="middle" fontSize="9.5" fill="#6b6860">Least-privilege capability boundary</text>

          <rect x="676" y="142" width="224" height="82" rx="12" fill="#F5F4F0" stroke="#d8d5cd" strokeDasharray="4 3" />
          <text x="788" y="168" textAnchor="middle" fontSize="11" fontWeight="600" fill="#6b6860">Public Cloud APIs</text>
          <text x="788" y="186" textAnchor="middle" fontSize="9.5" fill="#6b6860">No telemetry · No account wall</text>
          <text x="788" y="202" textAnchor="middle" fontSize="9.5" fill="#6b6860">No internet required for cognition</text>
        </svg>
      </div>
    </div>
  )
}

export function ThreeTimescalePlasticityDiagram() {
  return (
    <div className="rounded-2xl border border-black/[0.08] bg-white p-6 md:p-8 shadow-sm space-y-5">
      <div className="border-b border-black/[0.06] pb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-black/40 bg-black/[0.04] px-2.5 py-1 rounded-full">
            Memory &amp; Adaptation Architecture
          </span>
          <h3 className="text-xl font-light text-[#111] mt-2">
            Three-Timescale Plasticity Partition
          </h3>
        </div>
        <span className="font-mono text-[10px] text-black/45">
          Separates Fast Emotion from Long-Horizon Weights
        </span>
      </div>

      <div className="rounded-xl border border-black/[0.07] bg-[#fafaf8] p-4 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-xl border border-black/[0.07] bg-[#F5F4F0] p-4 space-y-2">
          <div className="flex items-center justify-between font-mono text-[10px]">
            <span className="font-semibold text-emerald-800">TIMESCALE 1 · 25 MS – 1 S</span>
            <span className="text-black/40">Volatile RAM</span>
          </div>
          <div className="text-sm font-medium text-[#111]">Fast Affect &amp; Sensory Gate</div>
          <p className="text-xs text-black/60 leading-relaxed">
            Updates tonic and phasic cortisol, dopamine, and VAD mood in real time while filtering a 24 fps frame ring buffer without touching disk.
          </p>
        </div>

        <div className="rounded-xl border border-black/[0.07] bg-[#F5F4F0] p-4 space-y-2">
          <div className="flex items-center justify-between font-mono text-[10px]">
            <span className="font-semibold text-black/80">TIMESCALE 2 · TURN – WEEKS</span>
            <span className="text-black/40">Bitemporal Store</span>
          </div>
          <div className="text-sm font-medium text-[#111]">Episodic &amp; Geometric Recall</div>
          <p className="text-xs text-black/60 leading-relaxed">
            Combines ACT-R power-law activation with cluster centroid/covariance matching and valid-time fact supersession so changed life facts never stay stale.
          </p>
        </div>

        <div className="rounded-xl border border-black/[0.07] bg-[#F5F4F0] p-4 space-y-2">
          <div className="flex items-center justify-between font-mono text-[10px]">
            <span className="font-semibold text-amber-800">TIMESCALE 3 · OVERNIGHT</span>
            <span className="text-black/40">Gated Replay</span>
          </div>
          <div className="text-sm font-medium text-[#111]">Circuit-Broken Rolling Adapters</div>
          <p className="text-xs text-black/60 leading-relaxed">
            Promotes compact DoRA weight updates during sleep cycles only after passing replay accuracy, constitutional safety, and confidence calibration checks.
          </p>
        </div>
      </div>
    </div>
  )
}
