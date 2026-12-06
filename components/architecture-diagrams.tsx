"use client"

import React from "react"

export function HybridNeuromodulatoryWorkflowDiagram() {
  return (
    <div className="rounded-2xl border border-black/[0.08] bg-white p-6 md:p-8 shadow-2xs space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/[0.06] pb-3">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-black/40">
            System Architecture Diagram
          </span>
          <h3 className="text-lg font-light text-[#111] mt-0.5">
            Dual-Layer Cognitive &amp; Neuromodulatory Processing Flow
          </h3>
        </div>
        <span className="font-mono text-[10px] px-2.5 py-1 rounded-full bg-[#fafaf8] border border-black/[0.08] text-black/55">
          Sub-15 ms Reflex · Deliberative Loop
        </span>
      </div>

      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 960 330"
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

          {/* Outer subtle container */}
          <rect x="4" y="4" width="952" height="322" rx="16" fill="#ffffff" stroke="#e5e5e0" strokeWidth="1" />

          {/* Column 1: Sensory Input Layer */}
          <rect x="24" y="34" width="168" height="260" rx="12" fill="#fafaf8" stroke="#d4d4d0" strokeWidth="1" />
          <text x="108" y="56" textAnchor="middle" fontSize="10" fontWeight="600" fill="#525252" fontFamily="monospace">
            1. SENSORY INPUT
          </text>
          <rect x="38" y="74" width="140" height="58" rx="8" fill="#ffffff" stroke="#d4d4d0" />
          <text x="108" y="99" textAnchor="middle" fontSize="11" fontWeight="500" fill="#111111">Live Voice Audio</text>
          <text x="108" y="116" textAnchor="middle" fontSize="9.5" fill="#737373">16 kHz PCM + VAD</text>

          <rect x="38" y="146" width="140" height="58" rx="8" fill="#ffffff" stroke="#d4d4d0" />
          <text x="108" y="171" textAnchor="middle" fontSize="11" fontWeight="500" fill="#111111">24 fps Visual Gate</text>
          <text x="108" y="188" textAnchor="middle" fontSize="9.5" fill="#737373">RAM-Only Ring Buffer</text>

          <rect x="38" y="218" width="140" height="58" rx="8" fill="#ffffff" stroke="#d4d4d0" />
          <text x="108" y="243" textAnchor="middle" fontSize="11" fontWeight="500" fill="#111111">Text &amp; Speaker ID</text>
          <text x="108" y="260" textAnchor="middle" fontSize="9.5" fill="#737373">Household Context</text>

          {/* Column 2: Reflexive Layer */}
          <rect x="220" y="34" width="175" height="260" rx="12" fill="#ffffff" stroke="#047857" strokeWidth="1.2" />
          <text x="307" y="56" textAnchor="middle" fontSize="10" fontWeight="600" fill="#047857" fontFamily="monospace">
            2. FAST REFLEX PATH
          </text>
          <rect x="234" y="74" width="147" height="62" rx="8" fill="#fafaf8" stroke="#d4d4d0" />
          <text x="307" y="99" textAnchor="middle" fontSize="11" fontWeight="500" fill="#111111">Speculative Ducking</text>
          <text x="307" y="116" textAnchor="middle" fontSize="9.5" fill="#525252">15 ms soft fade-out</text>

          <rect x="234" y="150" width="147" height="62" rx="8" fill="#fafaf8" stroke="#d4d4d0" />
          <text x="307" y="175" textAnchor="middle" fontSize="11" fontWeight="500" fill="#111111">Role-Split Appraisal</text>
          <text x="307" y="192" textAnchor="middle" fontSize="9.5" fill="#525252">Light Intent &amp; Emotion</text>

          <rect x="234" y="226" width="147" height="50" rx="8" fill="#fafaf8" stroke="#d4d4d0" />
          <text x="307" y="249" textAnchor="middle" fontSize="11" fontWeight="500" fill="#111111">Local Event Bus</text>
          <text x="307" y="264" textAnchor="middle" fontSize="9.5" fill="#525252">Typed Zero-Copy IPC</text>

          {/* Column 3: Cognitive & Neuromodulatory Core */}
          <rect x="424" y="34" width="236" height="260" rx="12" fill="#fafaf8" stroke="#111111" strokeWidth="1.2" />
          <text x="542" y="56" textAnchor="middle" fontSize="10" fontWeight="600" fill="#111111" fontFamily="monospace">
            3. DELIBERATIVE BRAIN CORE
          </text>
          <rect x="438" y="74" width="208" height="58" rx="8" fill="#ffffff" stroke="#d4d4d0" />
          <text x="542" y="99" textAnchor="middle" fontSize="11" fontWeight="500" fill="#111111">PAD + Endocrine Engine</text>
          <text x="542" y="116" textAnchor="middle" fontSize="9.5" fill="#737373">Cortisol · Dopamine · Fatigue</text>

          <rect x="438" y="146" width="208" height="58" rx="8" fill="#ffffff" stroke="#d4d4d0" />
          <text x="542" y="171" textAnchor="middle" fontSize="11" fontWeight="500" fill="#111111">Deliberation &amp; Safety Floor</text>
          <text x="542" y="188" textAnchor="middle" fontSize="9.5" fill="#737373">Utility Scoring · ToM · Abstention</text>

          <rect x="438" y="218" width="208" height="58" rx="8" fill="#ffffff" stroke="#d4d4d0" />
          <text x="542" y="243" textAnchor="middle" fontSize="11" fontWeight="500" fill="#111111">Synthesis Model</text>
          <text x="542" y="260" textAnchor="middle" fontSize="9.5" fill="#737373">9B Default / 30B Private GPU</text>

          {/* Column 4: Memory & Voice Output */}
          <rect x="688" y="34" width="248" height="260" rx="12" fill="#fafaf8" stroke="#d4d4d0" strokeWidth="1" />
          <text x="812" y="56" textAnchor="middle" fontSize="10" fontWeight="600" fill="#525252" fontFamily="monospace">
            4. MEMORY &amp; EXPRESSION
          </text>
          <rect x="704" y="74" width="216" height="62" rx="8" fill="#ffffff" stroke="#d4d4d0" />
          <text x="812" y="99" textAnchor="middle" fontSize="11" fontWeight="500" fill="#111111">Bitemporal + ACT-R Memory</text>
          <text x="812" y="116" textAnchor="middle" fontSize="9.5" fill="#737373">Valid-Time Lookup · Household RLS</text>

          <rect x="704" y="150" width="216" height="62" rx="8" fill="#ffffff" stroke="#d4d4d0" />
          <text x="812" y="175" textAnchor="middle" fontSize="11" fontWeight="500" fill="#111111">Neural Voice &amp; Prosody</text>
          <text x="812" y="192" textAnchor="middle" fontSize="9.5" fill="#737373">Rate · Pitch · 15 ms Crossfader</text>

          <rect x="704" y="226" width="216" height="50" rx="8" fill="#ffffff" stroke="#d4d4d0" />
          <text x="812" y="249" textAnchor="middle" fontSize="11" fontWeight="500" fill="#111111">Sleep Consolidation Cycle</text>
          <text x="812" y="264" textAnchor="middle" fontSize="9.5" fill="#737373">Gated Replay &amp; Rolling Adaptation</text>

          {/* Arrows between columns */}
          <line x1="192" y1="105" x2="218" y2="105" stroke="#047857" strokeWidth="1.5" markerEnd="url(#arrow-emerald)" />
          <line x1="192" y1="180" x2="218" y2="180" stroke="#525252" strokeWidth="1.5" markerEnd="url(#arrow)" />
          <line x1="395" y1="105" x2="422" y2="105" stroke="#525252" strokeWidth="1.5" markerEnd="url(#arrow)" />
          <line x1="395" y1="180" x2="422" y2="180" stroke="#525252" strokeWidth="1.5" markerEnd="url(#arrow)" />
          <line x1="660" y1="105" x2="686" y2="105" stroke="#525252" strokeWidth="1.5" markerEnd="url(#arrow)" />
          <line x1="660" y1="245" x2="686" y2="181" stroke="#525252" strokeWidth="1.5" markerEnd="url(#arrow)" />
          <line x1="688" y1="120" x2="662" y2="170" stroke="#525252" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#arrow)" />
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
    <div className="rounded-2xl border border-black/[0.08] bg-white p-6 md:p-8 shadow-2xs space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/[0.06] pb-3">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-black/40">
            Compute &amp; Privacy Topology
          </span>
          <h3 className="text-lg font-light text-[#111] mt-0.5">
            One Unified Local-Private Fabric (Zero Cloud Dependency)
          </h3>
        </div>
        <span className="font-mono text-[10px] px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800">
          Offline = Private Server
        </span>
      </div>

      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 920 260"
          className="w-full min-w-[680px] h-auto"
          role="img"
          aria-label="Unified Offline Silicon and Private GPU Server Topology Diagram"
        >
          <rect x="4" y="4" width="912" height="252" rx="16" fill="#ffffff" stroke="#e5e5e0" />
          <rect x="20" y="20" width="635" height="220" rx="14" fill="#fafaf8" stroke="#047857" strokeWidth="1.2" strokeDasharray="5 4" />
          <text x="36" y="42" fontSize="10" fontWeight="600" fill="#047857" fontFamily="monospace">
            UNIFIED LOCAL-PRIVATE PREMISE BOUNDARY (NO INTERNET REQUIRED)
          </text>

          {/* Left Node: Portable Sealed Silicon */}
          <rect x="38" y="60" width="248" height="162" rx="12" fill="#ffffff" stroke="#d4d4d0" />
          <text x="162" y="84" textAnchor="middle" fontSize="12" fontWeight="600" fill="#111111">Portable Sealed Silicon</text>
          <text x="162" y="102" textAnchor="middle" fontSize="10" fill="#737373">32–64 GB Unified Memory SoC</text>
          <line x1="56" y1="114" x2="268" y2="114" stroke="#f0efeb" />
          <text x="56" y="134" fontSize="10" fill="#404040">• Fast appraisal &amp; intent routing</text>
          <text x="56" y="152" fontSize="10" fill="#404040">• 9B quantized local synthesis</text>
          <text x="56" y="170" fontSize="10" fill="#404040">• 24 fps RAM-only vision ring buffer</text>
          <text x="56" y="188" fontSize="10" fill="#404040">• Physical microphone mute LED</text>
          <text x="56" y="206" fontSize="10" fill="#404040">• Bitemporal memory &amp; voice stack</text>

          {/* Bidirectional Fabric Bridge */}
          <line x1="288" y1="128" x2="380" y2="128" stroke="#111111" strokeWidth="1.6" />
          <line x1="288" y1="146" x2="380" y2="146" stroke="#111111" strokeWidth="1.6" />
          <rect x="297" y="110" width="74" height="52" rx="8" fill="#ffffff" stroke="#d4d4d0" />
          <text x="334" y="132" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#111111" fontFamily="monospace">LAN / DIRECT</text>
          <text x="334" y="147" textAnchor="middle" fontSize="9" fill="#525252">Seamless Link</text>

          {/* Right Node: Private Home GPU Box */}
          <rect x="382" y="60" width="254" height="162" rx="12" fill="#ffffff" stroke="#d4d4d0" />
          <text x="509" y="84" textAnchor="middle" fontSize="12" fontWeight="600" fill="#111111">Private Home GPU Server</text>
          <text x="509" y="102" textAnchor="middle" fontSize="10" fill="#737373">Optional Elastic Offload Node</text>
          <line x1="400" y1="114" x2="618" y2="114" stroke="#f0efeb" />
          <text x="400" y="134" fontSize="10" fill="#404040">• Promotes reasoning to 30B MoE</text>
          <text x="400" y="152" fontSize="10" fill="#404040">• Accelerates overnight adaptation</text>
          <text x="400" y="170" fontSize="10" fill="#404040">• Identical personality &amp; state</text>
          <text x="400" y="188" fontSize="10" fill="#404040">• Row-level household isolation</text>
          <text x="400" y="206" fontSize="10" fill="#404040">• User-held split encryption keys</text>

          {/* External Sandbox / Blocked Cloud */}
          <rect x="676" y="40" width="224" height="86" rx="12" fill="#ffffff" stroke="#d97706" strokeWidth="1" />
          <text x="788" y="64" textAnchor="middle" fontSize="11" fontWeight="600" fill="#92400e">Sandboxed Tools</text>
          <text x="788" y="84" textAnchor="middle" fontSize="9.5" fill="#525252">WebAssembly + Data-Taint Isolation</text>
          <text x="788" y="102" textAnchor="middle" fontSize="9.5" fill="#737373">Least-privilege capability boundary</text>

          <rect x="676" y="142" width="224" height="80" rx="12" fill="#fafaf8" stroke="#d4d4d0" strokeDasharray="4 3" />
          <text x="788" y="168" textAnchor="middle" fontSize="11" fontWeight="600" fill="#737373">Public Cloud APIs</text>
          <text x="788" y="186" textAnchor="middle" fontSize="9.5" fill="#737373">No telemetry · No account wall</text>
          <text x="788" y="202" textAnchor="middle" fontSize="9.5" fill="#737373">No internet required for cognition</text>
        </svg>
      </div>
    </div>
  )
}

export function ThreeTimescalePlasticityDiagram() {
  return (
    <div className="rounded-2xl border border-black/[0.08] bg-white p-6 md:p-8 shadow-2xs space-y-4">
      <div className="border-b border-black/[0.06] pb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-black/40">
            Memory &amp; Adaptation Architecture
          </span>
          <h3 className="text-lg font-light text-[#111] mt-0.5">
            Three-Timescale Plasticity Partition
          </h3>
        </div>
        <span className="font-mono text-[10px] text-black/45">
          Separates Fast Emotion from Long-Horizon Weights
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-xl border border-black/[0.08] bg-[#fafaf8] p-4 space-y-2">
          <div className="flex items-center justify-between font-mono text-[10px]">
            <span className="font-semibold text-emerald-800">TIMESCALE 1 · 25 MS – 1 S</span>
            <span className="text-black/40">Volatile RAM</span>
          </div>
          <div className="text-sm font-medium text-[#111]">Fast Affect &amp; Sensory Gate</div>
          <p className="text-xs text-black/60 leading-relaxed">
            Updates tonic and phasic cortisol, dopamine, and VAD mood in real time while filtering a 24 fps frame ring buffer without touching disk.
          </p>
        </div>

        <div className="rounded-xl border border-black/[0.08] bg-[#fafaf8] p-4 space-y-2">
          <div className="flex items-center justify-between font-mono text-[10px]">
            <span className="font-semibold text-black/80">TIMESCALE 2 · TURN – WEEKS</span>
            <span className="text-black/40">Bitemporal Store</span>
          </div>
          <div className="text-sm font-medium text-[#111]">Episodic &amp; Geometric Recall</div>
          <p className="text-xs text-black/60 leading-relaxed">
            Combines ACT-R power-law activation with cluster centroid/covariance matching and valid-time fact supersession so changed life facts never stay stale.
          </p>
        </div>

        <div className="rounded-xl border border-black/[0.08] bg-[#fafaf8] p-4 space-y-2">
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
