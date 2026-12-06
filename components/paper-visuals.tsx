"use client"

import React from "react"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"
import {
  PAPER_TABLE_I_TRAVERSAL,
  PAPER_TABLE_II_LATENCIES,
  PAPER_TABLE_III_SOTA,
  PRESSURE_SCENARIOS,
} from "@/lib/benchmark-data"

const TURN_LATENCY_CHART_DATA = [
  { system: "Cascaded Silence VAD", ms: 1600 },
  { system: "Streaming Turn Cutoff", ms: 260 },
  { system: "HNNA Semantic Barge-In", ms: 103.9 },
  { system: "HNNA Edge Pipeline", ms: 5.44 },
]

const RECALL_AT_K_CURVE = [
  { k: "K=1", bounded: 64.2, unbounded: 51.0 },
  { k: "K=3", bounded: 79.4, unbounded: 67.5 },
  { k: "K=5", bounded: 87.5, unbounded: 77.0 },
  { k: "K=10", bounded: 91.2, unbounded: 86.7 },
]

const DISCIPLINE_HARNESS_DATA = [
  { model: "Qwen 2.5 (3B)", cleanTurns: 240, copyFailures: 0 },
  { model: "Llama 3.2 (3B)", cleanTurns: 89, copyFailures: 151 },
]

export function PaperMetricsCharts() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Chart 1: Turn-Taking & Pipeline Latency (Paper Fig. 3A & Table II) */}
      <div className="rounded-2xl border border-black/[0.08] bg-white p-6 space-y-4 shadow-sm">
        <div className="border-b border-black/[0.06] pb-3">
          <span className="font-mono text-[10px] uppercase tracking-widest text-black/40">
            Paper Fig. 3 · Turn-Taking Latency
          </span>
          <h3 className="text-lg font-light text-[#111] mt-0.5">
            Speech Barge-In &amp; Edge Processing Delay (ms, lower is better)
          </h3>
        </div>
        <div className="h-60 w-full rounded-xl border border-black/[0.07] bg-[#fafaf8] p-3">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={TURN_LATENCY_CHART_DATA} layout="vertical" margin={{ top: 8, right: 20, left: 16, bottom: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" />
              <XAxis type="number" tick={{ fontSize: 11, fill: "#525252" }} unit=" ms" />
              <YAxis type="category" dataKey="system" width={145} tick={{ fontSize: 11, fill: "#111111" }} />
              <Tooltip
                contentStyle={{ backgroundColor: "#fafaf8", border: "1px solid #d6d3cb", borderRadius: "10px", fontSize: "12px" }}
              />
              <Bar dataKey="ms" name="Latency (ms)" fill="#111111" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <p className="text-[11px] text-black/50 leading-relaxed">
          From IEEE ICoICI-2026 (HNNA prototype): speculative ducking engages in 15 ms with full semantic stop resolution at 103.9 ms vs. typical 700–2,500 ms silence-timeout pipelines.
        </p>
      </div>

      {/* Chart 2: Bounded ACT-R Memory Recall@K (Paper Fig. 5) */}
      <div className="rounded-2xl border border-black/[0.08] bg-white p-6 space-y-4 shadow-sm">
        <div className="border-b border-black/[0.06] pb-3">
          <span className="font-mono text-[10px] uppercase tracking-widest text-black/40">
            Paper Fig. 5 · 100k-Memory Recall@K
          </span>
          <h3 className="text-lg font-light text-[#111] mt-0.5">
            Activation-Pruned vs. Unbounded Search (%)
          </h3>
        </div>
        <div className="h-60 w-full rounded-xl border border-black/[0.07] bg-[#fafaf8] p-3">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={RECALL_AT_K_CURVE} margin={{ top: 8, right: 20, left: 0, bottom: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" />
              <XAxis dataKey="k" tick={{ fontSize: 11, fill: "#111111" }} />
              <YAxis domain={[40, 100]} tick={{ fontSize: 11, fill: "#525252" }} unit="%" />
              <Tooltip
                contentStyle={{ backgroundColor: "#fafaf8", border: "1px solid #d6d3cb", borderRadius: "10px", fontSize: "12px" }}
              />
              <Legend wrapperStyle={{ fontSize: "11px" }} />
              <Line type="monotone" dataKey="bounded" name="ACT-R Bounded Search (%)" stroke="#047857" strokeWidth={2.5} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="unbounded" name="Unbounded Vector Search (%)" stroke="#9ca3af" strokeWidth={2} strokeDasharray="4 4" dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <p className="text-[11px] text-black/50 leading-relaxed">
          Measured over a 100,000-memory simulated 1-year timeline (87.5% Recall@5 in 1.07 ms vs. 77.0% unbounded). Preserved as historical Proof of Work.
        </p>
      </div>
    </div>
  )
}

export function PaperTablesSection() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Table I: Multi-Hop Graph Memory Traversal Latency */}
        <div className="rounded-2xl border border-black/[0.08] bg-white p-6 space-y-4 shadow-sm">
          <div className="border-b border-black/[0.06] pb-3">
            <span className="font-mono text-[10px] uppercase tracking-widest text-black/40">Paper Table I</span>
            <h3 className="text-lg font-light text-[#111] mt-0.5">Multi-Hop Graph Memory Traversal Latency</h3>
          </div>
          <div className="overflow-x-auto rounded-xl border border-black/[0.07]">
            <table className="w-full text-left text-xs font-sans bg-[#fafaf8]">
              <thead className="bg-[#F5F4F0] border-b border-black/[0.06] text-[10px] font-mono uppercase text-black/45">
                <tr>
                  <th className="p-3">Graph Hops</th>
                  <th className="p-3">Cached (ms)</th>
                  <th className="p-3">Uncached (ms)</th>
                  <th className="p-3">Standard DB (ms)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.05] text-black/80 font-mono">
                {PAPER_TABLE_I_TRAVERSAL.map((row) => (
                  <tr key={row.hops} className="hover:bg-[#F5F4F0]/60">
                    <td className="p-3 font-sans font-medium text-black/90">{row.hops} Hop{row.hops > 1 ? "s" : ""}</td>
                    <td className="p-3 text-emerald-800 font-semibold">{row.cachedMs.toFixed(3)}</td>
                    <td className="p-3">{row.uncachedMs.toFixed(2)}</td>
                    <td className="p-3 text-black/50">{row.stdDbMs.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Table II: Pre-LLM and Post-LLM Pipeline Latencies */}
        <div className="rounded-2xl border border-black/[0.08] bg-white p-6 space-y-4 shadow-sm">
          <div className="border-b border-black/[0.06] pb-3">
            <span className="font-mono text-[10px] uppercase tracking-widest text-black/40">Paper Table II</span>
            <h3 className="text-lg font-light text-[#111] mt-0.5">Pre-LLM &amp; Post-LLM Edge Pipeline Budgets</h3>
          </div>
          <div className="overflow-x-auto rounded-xl border border-black/[0.07]">
            <table className="w-full text-left text-xs font-sans bg-[#fafaf8]">
              <thead className="bg-[#F5F4F0] border-b border-black/[0.06] text-[10px] font-mono uppercase text-black/45">
                <tr>
                  <th className="p-3">Pipeline Component</th>
                  <th className="p-3">Optimized (ms)</th>
                  <th className="p-3">Budget (ms)</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.05] text-black/80">
                {PAPER_TABLE_II_LATENCIES.map((row) => (
                  <tr key={row.component} className="hover:bg-[#F5F4F0]/60">
                    <td className="p-3 font-medium text-black/90">{row.component}</td>
                    <td className="p-3 font-mono font-semibold text-black/90">{row.optMs}</td>
                    <td className="p-3 font-mono text-black/50">{row.budgetMs}</td>
                    <td className="p-3 font-mono text-[10px] text-emerald-800">{row.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Table III: Published SOTA Comparison (With Methodology Disclosure) */}
      <div className="rounded-2xl border border-black/[0.08] bg-white p-6 space-y-4 shadow-sm">
        <div className="border-b border-black/[0.06] pb-3 flex flex-wrap items-end justify-between gap-2">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-black/40">Paper Table III · Historical Proof of Work</span>
            <h3 className="text-lg font-light text-[#111] mt-0.5">State-of-the-Art Memory &amp; Realism Reference</h3>
          </div>
          <span className="font-mono text-[10px] px-2.5 py-1 rounded bg-[#fafaf8] border border-black/[0.08] text-black/60">
            Calibrated Literature Proxies Noted
          </span>
        </div>
        <div className="overflow-x-auto rounded-xl border border-black/[0.07]">
          <table className="w-full text-left text-xs font-sans bg-[#fafaf8]">
            <thead className="bg-[#F5F4F0] border-b border-black/[0.06] text-[10px] font-mono uppercase text-black/45">
              <tr>
                <th className="p-3.5">System</th>
                <th className="p-3.5">ToM Valence MAE (lower better)</th>
                <th className="p-3.5">Recall@5</th>
                <th className="p-3.5">Retrieval Latency (ms)</th>
                <th className="p-3.5">Vocal Coherence / Realism</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.05] text-black/80">
              {PAPER_TABLE_III_SOTA.map((row) => (
                <tr key={row.model} className={row.model.startsWith("HNNA") ? "bg-emerald-50/40 font-medium" : "hover:bg-[#F5F4F0]/60"}>
                  <td className="p-3.5 text-black/90">{row.model}</td>
                  <td className="p-3.5 font-mono">{row.tomMae}</td>
                  <td className="p-3.5 font-mono">{row.recallAt5}</td>
                  <td className="p-3.5 font-mono">{row.latencyMs}</td>
                  <td className="p-3.5 font-mono">{row.vocalCoherence}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-[11px] text-black/50 leading-relaxed">
          Disclosure from the published paper: third-party baseline numbers represent calibrated proxies from prior published literature rather than independent live cloud runs, and HNNA measurements came from the initial single-user prototype (since superseded by newer Brain V4 evaluations).
        </p>
      </div>
    </div>
  )
}

export function RepoTelemetryCharts() {
  const scenarioChartData = PRESSURE_SCENARIOS.map((s) => ({
    label: `S${s.id}`,
    ramGB: s.ramUsedGB,
  }))

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Live Memory Load Across 9 Scenarios */}
      <div className="rounded-2xl border border-black/[0.08] bg-white p-6 space-y-4 shadow-sm">
        <div className="border-b border-black/[0.06] pb-3">
          <span className="font-mono text-[10px] uppercase tracking-widest text-black/40">
            Live Hardware Telemetry
          </span>
          <h3 className="text-lg font-light text-[#111] mt-0.5">
            Host Unified Memory Across 9 Stress Scenarios (GB)
          </h3>
        </div>
        <div className="h-56 w-full rounded-xl border border-black/[0.07] bg-[#fafaf8] p-3">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={scenarioChartData} margin={{ top: 8, right: 16, left: 0, bottom: 4 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" />
              <XAxis dataKey="label" tick={{ fontSize: 11, fill: "#111111" }} />
              <YAxis domain={[13, 16]} tick={{ fontSize: 11, fill: "#525252" }} unit=" GB" />
              <Tooltip
                contentStyle={{ backgroundColor: "#fafaf8", border: "1px solid #d6d3cb", borderRadius: "10px", fontSize: "12px" }}
              />
              <Bar dataKey="ramGB" name="Unified RAM Used (GB)" fill="#047857" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <p className="text-[11px] text-black/50">
          Measured on a 17.18 GB unified memory workstation from idle mesh (14.54 GB) through concurrent vision, voice cloning, and LLM streaming (15.18 GB peak).
        </p>
      </div>

      {/* 240-Turn Model Discipline Harness */}
      <div className="rounded-2xl border border-black/[0.08] bg-white p-6 space-y-4 shadow-sm">
        <div className="border-b border-black/[0.06] pb-3">
          <span className="font-mono text-[10px] uppercase tracking-widest text-black/40">
            240-Turn Discipline Evaluation
          </span>
          <h3 className="text-lg font-light text-[#111] mt-0.5">
            Structured Output Reliability (Why Perception Split Matters)
          </h3>
        </div>
        <div className="h-56 w-full rounded-xl border border-black/[0.07] bg-[#fafaf8] p-3">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={DISCIPLINE_HARNESS_DATA} margin={{ top: 8, right: 16, left: 0, bottom: 4 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" />
              <XAxis dataKey="model" tick={{ fontSize: 11, fill: "#111111" }} />
              <YAxis domain={[0, 240]} tick={{ fontSize: 11, fill: "#525252" }} />
              <Tooltip
                contentStyle={{ backgroundColor: "#fafaf8", border: "1px solid #d6d3cb", borderRadius: "10px", fontSize: "12px" }}
              />
              <Legend wrapperStyle={{ fontSize: "11px" }} />
              <Bar dataKey="cleanTurns" name="Clean Valid Turns" stackId="a" fill="#047857" radius={[0, 0, 0, 0]} />
              <Bar dataKey="copyFailures" name="Verbatim Prompt-Copy Failures" stackId="a" fill="#d97706" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <p className="text-[11px] text-black/50">
          Qwen 2.5 (3B) completed all 240/240 turns cleanly; Llama 3.2 (3B) copied few-shot prompt examples verbatim in 151/240 turns.
        </p>
      </div>
    </div>
  )
}
