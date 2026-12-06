"use client"

import React, { useState } from "react"
import Link from "next/link"
import { MobileNav } from "@/components/mobile-nav"
import { SiteFooter } from "@/components/site-footer"
import {
  PRESSURE_SCENARIOS,
  HARDWARE_MATRIX,
  LATENCY_WATERFALL,
  CONTAINER_FOOTPRINTS,
  REAL_MICRO_BENCHMARKS,
  BRAIN_EVAL_GATES,
  MIND_ON_A_CHIP_TARGETS,
  HNNA_PROOF_OF_WORK_METRICS,
} from "@/lib/benchmark-data"
import { PaperMetricsCharts, PaperTablesSection, RepoTelemetryCharts } from "@/components/paper-visuals"
import { IEEE_PROOF_OF_WORK } from "@/lib/research-citations"

type EvidenceTier = "all" | "live" | "targets" | "proof-of-work"

export default function BenchmarksPage() {
  const [selectedScenarioId, setSelectedScenarioId] = useState<number>(1)
  const [tier, setTier] = useState<EvidenceTier>("all")

  const activeScenario = PRESSURE_SCENARIOS.find((s) => s.id === selectedScenarioId) || PRESSURE_SCENARIOS[0]
  const showLive = tier === "all" || tier === "live"
  const showTargets = tier === "all" || tier === "targets"
  const showPow = tier === "all" || tier === "proof-of-work"

  return (
    <div className="bg-[#F5F4F0] text-[#111] min-h-screen font-sans antialiased">
      <MobileNav />

      <main className="max-w-6xl mx-auto px-6 md:px-12 pt-36 pb-24 space-y-16">
        {/* Header */}
        <div className="space-y-6">
          <div className="max-w-3xl">
            <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs text-black/40">
              <span className="h-1.5 w-1.5 rounded-full bg-purple-500" />
              3-Tier Empirical Telemetry &amp; Design Targets
            </div>
            <h1 className="text-4xl sm:text-5xl font-light tracking-tight text-[#111] mb-4" style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}>
              Empirical Hardware Benchmarks
            </h1>
            <p className="text-base text-black/50 leading-relaxed">
              Verified hardware telemetry and cognitive evaluations measured on a 17.18 GB unified memory system, cleanly separated from unmeasured next-generation design targets and our early IEEE Proof-of-Work paper tables.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 pb-4 border-b border-black/[0.08]">
            {(
              [
                { id: "all", label: "All Evidence Tiers" },
                { id: "live", label: "Tier 1 · Live Telemetry & Evals" },
                { id: "targets", label: "Tier 2 · Planned Design Targets" },
                { id: "proof-of-work", label: "Tier 3 · ICoICI-2026 Proof of Work" },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTier(t.id)}
                className={`px-4 py-1.5 rounded-xl text-xs transition-all ${
                  tier === t.id
                    ? "bg-[#111] text-white font-medium shadow-2xs"
                    : "bg-white text-black/60 border border-black/[0.06] hover:bg-black/[0.04]"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Live Telemetry Charts */}
        {showLive && <RepoTelemetryCharts />}

        {/* Section 1: The 9 Multimodal Pressure Scenarios (Interactive + Summary Table) */}
        {showLive && (
          <section className="space-y-6">
            <div className="border-b border-black/[0.08] pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-black/40">Tier 1 · Host Contention Audit</span>
                <h2 className="text-2xl font-light text-[#111] mt-1">The 9 Multimodal Pressure Scenarios</h2>
                <p className="text-xs text-black/50 mt-1">
                  Measured unified RAM usage across simultaneous audio, vision, graph, and LLM load conditions.
                </p>
              </div>
              <span className="font-mono text-[10px] text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 self-start sm:self-auto">
                ✓ Verified Physical Run
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 space-y-2">
                {PRESSURE_SCENARIOS.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setSelectedScenarioId(s.id)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center justify-between ${
                      selectedScenarioId === s.id
                        ? "bg-[#111] text-white border-[#111] shadow-xs"
                        : "bg-white text-black/70 border-black/[0.06] hover:bg-[#fafaf8]"
                    }`}
                  >
                    <div className="min-w-0 pr-2">
                      <span className={`font-mono text-[10px] block ${selectedScenarioId === s.id ? "text-white/50" : "text-black/35"}`}>
                        Scenario {s.id.toString().padStart(2, "0")}
                      </span>
                      <span className="text-xs font-medium truncate block mt-0.5">{s.name}</span>
                    </div>
                    <span className="font-mono text-xs font-semibold shrink-0">
                      {s.ramUsedGB.toFixed(2)} GB
                    </span>
                  </button>
                ))}
              </div>

              <div className="lg:col-span-7 rounded-2xl border border-black/[0.08] bg-white p-6 md:p-8 flex flex-col justify-between shadow-xs">
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-black/[0.06] pb-4">
                    <div>
                      <span className="text-[10px] font-mono uppercase text-black/35">Scenario {activeScenario.id.toString().padStart(2, "0")}</span>
                      <h3 className="text-xl font-light text-[#111] mt-0.5">{activeScenario.name}</h3>
                    </div>
                    <div className="text-right">
                      <span className="text-2xl font-light font-mono text-[#111]">{activeScenario.ramUsedGB.toFixed(2)} <span className="text-xs text-black/40">GB</span></span>
                      <span className="text-[10px] text-black/40 block">
                        {activeScenario.deltaFromIdleGB >= 0 ? `+${activeScenario.deltaFromIdleGB.toFixed(2)} GB` : `${activeScenario.deltaFromIdleGB.toFixed(2)} GB`} from idle
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-black/60 leading-relaxed">{activeScenario.description}</p>

                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-black/35 block mb-2">Active Subsystems</span>
                    <div className="flex flex-wrap gap-1.5">
                      {activeScenario.activeComponents.map((c) => (
                        <span key={c} className="px-2.5 py-1 rounded bg-[#fafaf8] border border-black/[0.06] text-[11px] font-mono text-black/70">
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-black/[0.06] space-y-2">
                  <div className="bg-[#fafaf8] rounded-xl p-4 border border-black/[0.04] text-xs text-black/60">
                    <span className="font-semibold text-black/80 block mb-1">Key Finding:</span>
                    {activeScenario.notes}
                  </div>
                  <span className="font-mono text-[10px] text-black/35 block">
                    Test Environment: {activeScenario.measuredProvenance}
                  </span>
                </div>
              </div>
            </div>

            {/* Full 9-Scenario Data Table */}
            <div className="overflow-x-auto rounded-2xl border border-black/[0.08] bg-white shadow-2xs">
              <table className="w-full text-left text-xs font-sans">
                <thead className="bg-[#fafaf8] border-b border-black/[0.06] text-[10px] font-mono uppercase text-black/45">
                  <tr>
                    <th className="p-3.5">#</th>
                    <th className="p-3.5">Scenario</th>
                    <th className="p-3.5">Unified RAM Used</th>
                    <th className="p-3.5">Delta vs Idle</th>
                    <th className="p-3.5">Active Subsystems</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/[0.05] text-black/75">
                  {PRESSURE_SCENARIOS.map((s) => (
                    <tr key={s.id} className="hover:bg-[#fafaf8]">
                      <td className="p-3.5 font-mono text-black/45">{s.id.toString().padStart(2, "0")}</td>
                      <td className="p-3.5 font-medium text-black/90">{s.name}</td>
                      <td className="p-3.5 font-mono font-semibold text-black/90">{s.ramUsedGB.toFixed(2)} GB</td>
                      <td className="p-3.5 font-mono text-emerald-800">{s.deltaFromIdleGB >= 0 ? `+${s.deltaFromIdleGB.toFixed(2)}` : s.deltaFromIdleGB.toFixed(2)} GB</td>
                      <td className="p-3.5 text-black/55">{s.activeComponents.join(", ")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Section 2: Subsystem Micro-Benchmarks (Clean White Table) */}
        {showLive && (
          <section className="space-y-6">
            <div className="border-b border-black/[0.08] pb-4">
              <span className="text-[10px] font-mono uppercase tracking-widest text-black/40">Tier 1 · Subsystem Latency</span>
              <h2 className="text-2xl font-light text-[#111] mt-1">Subsystem Micro-Benchmarks</h2>
              <p className="text-xs text-black/50 mt-1">
                Individual timings measured across cognitive appraisal, audio processing, and memory lookup.
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-black/[0.08] bg-white shadow-xs">
              <table className="w-full text-left text-xs font-sans">
                <thead className="bg-[#fafaf8] border-b border-black/[0.06] text-[10px] font-mono uppercase text-black/45">
                  <tr>
                    <th className="p-3.5">Subsystem Check</th>
                    <th className="p-3.5">Measured Timing</th>
                    <th className="p-3.5">Unit</th>
                    <th className="p-3.5">Test Conditions</th>
                    <th className="p-3.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/[0.05] text-black/75">
                  {REAL_MICRO_BENCHMARKS.map((m) => (
                    <tr key={m.measurementId} className="hover:bg-[#fafaf8]">
                      <td className="p-3.5 font-medium text-black/90">{m.title}</td>
                      <td className="p-3.5 font-mono font-semibold text-black/95">{m.measuredValue}</td>
                      <td className="p-3.5 font-mono text-[11px] text-black/50">{m.benchmarkUnit}</td>
                      <td className="p-3.5 text-black/60">{m.conditions}</td>
                      <td className="p-3.5 font-mono text-[10px] text-emerald-700 font-semibold">● LIVE</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Section 3: Infrastructure Container Footprint */}
        {showLive && (
          <section className="space-y-6">
            <div className="border-b border-black/[0.08] pb-4">
              <span className="text-[10px] font-mono uppercase tracking-widest text-black/40">Tier 1 · Service Footprint</span>
              <h2 className="text-2xl font-light text-[#111] mt-1">Core Service Memory Breakdown (752.4 MiB Total)</h2>
              <p className="text-xs text-black/50 mt-1">
                Measured resident container memory across the 6 local runtime services.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {CONTAINER_FOOTPRINTS.map((c) => (
                <div key={c.service} className="p-4 rounded-xl border border-black/[0.06] bg-white text-center space-y-1">
                  <span className="font-mono text-xl font-light text-black/90 block">{c.memoryMiB} <span className="text-[10px] text-black/40 font-sans">MiB</span></span>
                  <span className="text-xs font-medium text-black/80 block">{c.service}</span>
                  <span className="text-[10px] text-black/40 font-mono block">Local Port {c.port}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Section 4: Measured Cognitive & Continuity Evals Table */}
        {showLive && (
          <section className="space-y-6">
            <div className="border-b border-black/[0.08] pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-black/40">Tier 1 · Cognitive Continuity</span>
                <h2 className="text-2xl font-light text-[#111] mt-1">Recall, Supersession &amp; Model Discipline Evaluations</h2>
                <p className="text-xs text-black/50 mt-1">
                  Observed cognitive accuracy across multi-turn memory recall, changing-fact supersession, and 240-turn prompt compliance.
                </p>
              </div>
              <Link href="/research/mind-on-a-chip" className="text-xs font-medium text-black underline underline-offset-4 whitespace-nowrap">
                Technical Report →
              </Link>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-black/[0.08] bg-white shadow-xs">
              <table className="w-full text-left text-xs font-sans">
                <thead className="bg-[#fafaf8] border-b border-black/[0.06] text-[10px] font-mono uppercase text-black/45">
                  <tr>
                    <th className="p-4">Evaluation Suite</th>
                    <th className="p-4">Before / Harness Baseline</th>
                    <th className="p-4">Measured Result</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/[0.05] text-black/75">
                  {BRAIN_EVAL_GATES.map((gate) => (
                    <tr key={gate.gateId} className="hover:bg-[#fafaf8]">
                      <td className="p-4 font-medium text-black/90">{gate.title}</td>
                      <td className="p-4 text-black/55">{gate.baselineOrBefore}</td>
                      <td className="p-4 font-mono font-medium text-black/90">{gate.measuredResult}</td>
                      <td className="p-4 font-mono text-[10px] text-emerald-700 font-semibold whitespace-nowrap">● VERIFIED</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Section 5: Hardware Platform Matrix */}
        {showTargets && (
          <section className="space-y-6">
            <div className="border-b border-black/[0.08] pb-4">
              <span className="text-[10px] font-mono uppercase tracking-widest text-black/40">Tier 2 · Hardware Planning</span>
              <h2 className="text-2xl font-light text-[#111] mt-1">Platform Performance Matrix</h2>
              <p className="text-xs text-black/50 mt-1">
                Design envelopes the architecture targets across workstation, silicon, and cloud GPU setups — distinct from live measurements above.
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-black/[0.08] bg-white shadow-xs">
              <table className="w-full text-left text-xs font-sans">
                <thead className="bg-[#fafaf8] border-b border-black/[0.06] text-[10px] font-mono uppercase text-black/40 tracking-wider">
                  <tr>
                    <th className="p-4">Hardware Target</th>
                    <th className="p-4">Launch Profile</th>
                    <th className="p-4">LLM Inference Engine</th>
                    <th className="p-4">Voice Engine</th>
                    <th className="p-4">Time-To-First-Token</th>
                    <th className="p-4">Total Turnaround</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/[0.04] text-black/70">
                  {HARDWARE_MATRIX.map((row) => (
                    <tr key={row.platform} className="hover:bg-[#fafaf8] transition-colors">
                      <td className="p-4 font-medium text-black/90">{row.platform}</td>
                      <td className="p-4">{row.profile}</td>
                      <td className="p-4 font-mono text-black/60">{row.llmInference}</td>
                      <td className="p-4 font-mono text-black/60">{row.voiceEngine}</td>
                      <td className="p-4 font-mono text-blue-700/80 font-semibold">{row.ttftMs}</td>
                      <td className="p-4 font-mono font-semibold text-black/90">{row.totalTurnaroundMs}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Section 6: Latency Waterfall Budget Table */}
        {showTargets && (
          <section className="space-y-6">
            <div className="border-b border-black/[0.08] pb-4">
              <span className="text-[10px] font-mono uppercase tracking-widest text-black/40">Tier 2 · Step-by-Step Budget</span>
              <h2 className="text-2xl font-light text-[#111] mt-1">Conversational Loop Latency Waterfall</h2>
              <p className="text-xs text-black/50 mt-1">
                Per-stage architectural latency budget across the end-to-end voice and cognitive loop.
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-black/[0.08] bg-white shadow-xs">
              <table className="w-full text-left text-xs font-sans">
                <thead className="bg-[#fafaf8] border-b border-black/[0.06] text-[10px] font-mono uppercase text-black/45">
                  <tr>
                    <th className="p-3.5">Stage</th>
                    <th className="p-3.5">Subsystem</th>
                    <th className="p-3.5">Target Budget (ms)</th>
                    <th className="p-3.5">Responsibility</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/[0.05] text-black/75">
                  {LATENCY_WATERFALL.map((item, idx) => (
                    <tr key={item.step} className="hover:bg-[#fafaf8]">
                      <td className="p-3.5 font-medium text-black/90">{idx + 1}. {item.step}</td>
                      <td className="p-3.5 font-mono text-[11px] text-black/55">{item.agent}</td>
                      <td className="p-3.5 font-mono font-semibold text-black/90">{item.latencyMs} ms</td>
                      <td className="p-3.5 text-black/60">{item.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Section 7: Next-Gen Targets (Explicitly Unmeasured) */}
        {showTargets && (
          <section className="space-y-6">
            <div className="border-b border-black/[0.08] pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-black/40">Tier 2 · Unmeasured Targets</span>
                <h2 className="text-2xl font-light text-[#111] mt-1">Mind-on-a-Chip Next-Generation Targets</h2>
                <p className="text-xs text-black/50 mt-1">
                  Locked architecture objectives currently in engineering — listed cleanly apart from verified runs.
                </p>
              </div>
              <span className="font-mono text-[9px] uppercase tracking-widest px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300 font-semibold whitespace-nowrap">
                Not Yet Measured
              </span>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-black/[0.08] bg-white shadow-xs">
              <table className="w-full text-left text-xs font-sans">
                <thead className="bg-[#fafaf8] border-b border-black/[0.06] text-[10px] font-mono uppercase text-black/40 tracking-wider">
                  <tr>
                    <th className="p-4">Phase</th>
                    <th className="p-4">Subsystem</th>
                    <th className="p-4">Planned Stack</th>
                    <th className="p-4">Design Objective</th>
                    <th className="p-4">Measurement Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/[0.04] text-black/70">
                  {MIND_ON_A_CHIP_TARGETS.map((item) => (
                    <tr key={item.subsystem} className="hover:bg-[#fafaf8] transition-colors">
                      <td className="p-4 font-mono text-[11px] text-black/60 whitespace-nowrap">{item.issueRange}</td>
                      <td className="p-4 font-medium text-black/90">{item.subsystem}</td>
                      <td className="p-4 font-mono text-[11px] text-black/65">{item.plannedStack}</td>
                      <td className="p-4 text-black/60">{item.targetMetricOrBehavior}</td>
                      <td className="p-4">
                        <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-amber-50 text-amber-900 border border-amber-200 whitespace-nowrap">
                          {item.measuredStatus}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Section 8: Historical IEEE Proof-of-Work Charts & Complete Paper Tables I-III */}
        {showPow && (
          <section className="space-y-6">
            <div className="border-b border-black/[0.08] pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-black/40">Tier 3 · Archival Proof of Work</span>
                <h2 className="text-2xl font-light text-[#111] mt-1">IEEE ICoICI-2026 Paper Figures &amp; Tables (Superseded)</h2>
                <p className="text-xs text-black/50 mt-1">
                  Historical peer-reviewed baseline from our{" "}
                  <a href={IEEE_PROOF_OF_WORK.url} target="_blank" rel="noopener noreferrer" className="underline">
                    IEEE ICoICI-2026 publication
                  </a>
                  . Kept solely as proof of work — superseded by current Brain V4 &amp; Mind-on-a-Chip V4+ designs.
                </p>
              </div>
              <span className="font-mono text-[9px] uppercase tracking-widest px-2.5 py-1 rounded-full bg-black/[0.06] text-black/65 border border-black/15 font-semibold whitespace-nowrap">
                Proof of Work Only
              </span>
            </div>

            <PaperMetricsCharts />
            <PaperTablesSection />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {HNNA_PROOF_OF_WORK_METRICS.map((item) => (
                <div key={item.metric} className="rounded-2xl border border-black/[0.08] bg-white p-5 space-y-2.5 shadow-2xs">
                  <h3 className="text-sm font-medium text-[#111]">{item.metric}</h3>
                  <div className="text-base font-mono font-medium text-black/85">{item.publishedValue}</div>
                  <p className="text-xs text-black/50 leading-relaxed">{item.scopeAndCaveat}</p>
                  <div className="pt-2 border-t border-black/[0.05] text-xs text-black/65">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-black/40 block">Evolved Since Publication</span>
                    {item.whatChangedSince}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      <SiteFooter />
    </div>
  )
}
