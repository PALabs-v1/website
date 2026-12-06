import type { Metadata } from "next"
import Link from "next/link"
import { MobileNav } from "@/components/mobile-nav"
import { SiteFooter } from "@/components/site-footer"
import { BRAIN_EVAL_GATES, MIND_ON_A_CHIP_TARGETS } from "@/lib/benchmark-data"
import { ARCHITECTURE_EVOLUTION } from "@/lib/comparison-data"
import { IEEE_PROOF_OF_WORK } from "@/lib/research-citations"
import {
  HybridNeuromodulatoryWorkflowDiagram,
  ThreeTimescalePlasticityDiagram,
  UnifiedFabricDiagram,
} from "@/components/architecture-diagrams"
import { PaperMetricsCharts, PaperTablesSection } from "@/components/paper-visuals"

export const metadata: Metadata = {
  title: "Mind-on-a-Chip Technical Report — PALabs",
  description:
    "Engineering report on unified offline/private silicon, role-split cognitive appraisal, bitemporal memory, and three-timescale plasticity.",
}

const ROLE_SPLIT_STACK = [
  {
    role: "Appraisal & Intent Router",
    shippedV4: "Qwen 2.5 3B (240/240 clean verified)",
    targetV4Plus: "mmBERT-small (140M encoder)",
    rationale: "Decouples fast structured affect and intent tagging from generative prose so small generators never copy formatting examples.",
  },
  {
    role: "Primary Cognitive Synthesis",
    shippedV4: "Local Ollama 3B–8B models",
    targetV4Plus: "Qwen 3.5 9B default / Qwen 3 30B MoE on private GPU box",
    rationale: "Identical cognition offline on 32–64 GB portable silicon or tethered over LAN to a home GPU workstation.",
  },
  {
    role: "Episodic & Bitemporal Spine",
    shippedV4: "PostgreSQL + Graph + Vector + Local Cache",
    targetV4Plus: "Single PostgreSQL + pgvector + bitemporal store + row isolation",
    rationale: "Eliminates cross-store drift while combining geometric cluster lookup with ACT-R memory decay and time-valid facts.",
  },
  {
    role: "Speech & Diarization",
    shippedV4: "SenseVoice + whisper.cpp + GPT-SoVITS",
    targetV4Plus: "Nemotron 3.5 ASR / Qwen 3 ASR + Qwen 3 TTS / VoxCPM2 + LS-EEND",
    rationale: "Full-duplex turn-taking with multi-speaker household attribution and zero cloud voice fallback.",
  },
  {
    role: "Perceptual Vision Gate",
    shippedV4: "Opt-in visual appraisal observer",
    targetV4Plus: "24 fps transient frame ring buffer in native RAM + Qwen 3-VL 4B",
    rationale: "Strictly zero disk writes for camera frames; salient events promote only compact semantic descriptors.",
  },
  {
    role: "Overnight Plasticity & Tool Safety",
    shippedV4: "Background consolidation + safety boundary floor",
    targetV4Plus: "Rolling DoRA adapters (3-gate check + circuit breaker) + WebAssembly/CaMeL sandbox",
    rationale: "Separates slow overnight weight adaptation from fast live emotion while isolating external tool taint.",
  },
]

export default function MindOnAChipReportPage() {
  return (
    <div className="bg-[#F5F4F0] text-[#111] min-h-screen font-sans antialiased">
      <MobileNav />

      <main className="max-w-5xl mx-auto px-6 md:px-12 pt-36 pb-24 space-y-12">
        {/* Report Header */}
        <header className="space-y-4 border-b border-black/[0.08] pb-8">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-black/45">
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
              PALabs Technical Report
            </span>
            <span>·</span>
            <span>December 2026</span>
          </div>

          <h1
            className="text-3xl sm:text-5xl font-light tracking-tight text-[#111] leading-[1.12]"
            style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
          >
            Mind-on-a-Chip: Unified Local Silicon, Role-Split Appraisal &amp; Three-Timescale Plasticity
          </h1>

          <p className="text-base text-black/60 leading-relaxed max-w-3xl">
            Why stateless cloud wrappers fail multi-week continuity, what our 240-turn model discipline
            evaluations revealed about small-model failure modes, and how our architecture cleanly separates
            verified runtime telemetry from unmeasured next-generation targets.
          </p>

          <div className="flex flex-wrap gap-3 pt-2 text-xs">
            <Link
              href="/benchmarks"
              className="px-4 py-2 rounded-full bg-[#111] text-white font-medium hover:bg-black/80 transition-colors"
            >
              Inspect Benchmarks →
            </Link>
            <Link
              href="/roadmap"
              className="px-4 py-2 rounded-full border border-black/15 bg-white text-black/75 hover:text-black transition-colors"
            >
              Execution Roadmap →
            </Link>
            <Link
              href="/comparison"
              className="px-4 py-2 rounded-full border border-black/10 bg-black/[0.03] text-black/70 hover:text-black transition-colors"
            >
              Compare Architecture →
            </Link>
          </div>
        </header>

        {/* Visual Architecture Flow (Clean White Card Diagram) */}
        <HybridNeuromodulatoryWorkflowDiagram />

        {/* Section 1: Problem & Empirical Motivation */}
        <section className="bg-white rounded-2xl border border-black/[0.08] p-6 md:p-8 space-y-5 shadow-2xs">
          <div className="border-b border-black/[0.06] pb-3">
            <span className="font-mono text-[10px] uppercase tracking-widest text-black/40">01 · Empirical Motivation</span>
            <h2 className="text-2xl font-light text-[#111] mt-1">Why Prompt-Stuffed Models Break Over Time</h2>
          </div>

          <p className="text-sm text-black/65 leading-relaxed">
            Conventional AI assistants wrap a stateless language model inside an append-only conversation window.
            That pattern fails on three fronts: outdated user facts stay active in search buffers when real life moves on,
            emotional tone collapses into sycophantic compliance, and compact local weights lose structural discipline
            under complex formatting prompts.
          </p>

          <p className="text-sm text-black/65 leading-relaxed">
            In an identical 240-turn structured evaluation harness,{" "}
            <strong className="font-medium text-black/85">Qwen 2.5 (3B)</strong> produced{" "}
            <strong>240 / 240</strong> valid outputs with zero prompt leakage, whereas{" "}
            <strong className="font-medium text-black/85">Llama 3.2 (3B)</strong> reproduced few-shot examples
            verbatim in <strong>151 / 240</strong> turns. Rather than asking one prompt to do everything,
            our architecture isolates structured perception into a dedicated lightweight classifier.
          </p>

          <div className="overflow-x-auto rounded-xl border border-black/[0.07]">
            <table className="w-full text-left text-xs font-sans bg-white">
              <thead className="bg-[#fafaf8] border-b border-black/[0.06] text-[10px] font-mono uppercase text-black/45">
                <tr>
                  <th className="p-3.5">Evaluation Suite</th>
                  <th className="p-3.5">Before / Baseline Condition</th>
                  <th className="p-3.5">Measured Result</th>
                  <th className="p-3.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.05] text-black/75">
                {BRAIN_EVAL_GATES.map((g) => (
                  <tr key={g.gateId} className="hover:bg-[#fafaf8]">
                    <td className="p-3.5 font-medium text-black/90">{g.title}</td>
                    <td className="p-3.5 text-black/55">{g.baselineOrBefore}</td>
                    <td className="p-3.5 font-mono font-medium text-black/90">{g.measuredResult}</td>
                    <td className="p-3.5 font-mono text-[10px] text-emerald-700 font-semibold">● MEASURED</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Section 2: Unified Offline & Private Fabric + Diagram */}
        <section className="space-y-6">
          <UnifiedFabricDiagram />
        </section>

        {/* Section 3: Three-Timescale Plasticity + Math */}
        <section className="space-y-6">
          <ThreeTimescalePlasticityDiagram />

          <div className="bg-white rounded-2xl border border-black/[0.08] p-6 md:p-8 space-y-4 shadow-2xs">
            <span className="font-mono text-[10px] uppercase tracking-widest text-black/40">03 · Governing Dynamics</span>
            <h3 className="text-xl font-light text-[#111]">Endocrine Decay, Bitemporal Lookup &amp; Gated Adaptation</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="rounded-xl border border-black/[0.06] bg-[#fafaf8] p-4 space-y-2">
                <div className="font-semibold text-black/85">1. Continuous Affect ODE</div>
                <div className="font-mono text-[11px] bg-white border border-black/[0.06] rounded-lg p-2.5 text-black/80 overflow-x-auto">
                  τ · dC/dt = −(C − C₀) + k · appraisal(u)
                </div>
                <p className="text-black/55 leading-relaxed">Decays stress &amp; reward signals continuously toward resting temperament.</p>
              </div>
              <div className="rounded-xl border border-black/[0.06] bg-[#fafaf8] p-4 space-y-2">
                <div className="font-semibold text-black/85">2. ACT-R + Geometric Recall</div>
                <div className="font-mono text-[11px] bg-white border border-black/[0.06] rounded-lg p-2.5 text-black/80 overflow-x-auto">
                  A = ln(Σ t_j⁻ᵈ) + Sim_cluster(q, μ, Σ)
                </div>
                <p className="text-black/55 leading-relaxed">Scores memory over active bitemporal truth intervals per person.</p>
              </div>
              <div className="rounded-xl border border-black/[0.06] bg-[#fafaf8] p-4 space-y-2">
                <div className="font-semibold text-black/85">3. Circuit-Broken Rolling DoRA</div>
                <div className="font-mono text-[11px] bg-white border border-black/[0.06] rounded-lg p-2.5 text-black/80 overflow-x-auto">
                  promote iff Replay ∧ Safety ∧ Calibrated
                </div>
                <p className="text-black/55 leading-relaxed">Automatically rolls back overnight weight updates on any regression.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Shipped vs. Target Role-Split Table */}
        <section className="bg-white rounded-2xl border border-black/[0.08] p-6 md:p-8 space-y-5 shadow-2xs">
          <div className="border-b border-black/[0.06] pb-3 flex flex-wrap items-end justify-between gap-2">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-black/40">04 · Complete Subsystem Table</span>
              <h2 className="text-2xl font-light text-[#111] mt-1">Verified Runtime Baseline vs. Next-Generation Target Stack</h2>
            </div>
            <span className="font-mono text-[9px] uppercase tracking-widest px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300 font-semibold">
              Targets Not Yet Measured
            </span>
          </div>

          <div className="overflow-x-auto rounded-xl border border-black/[0.07]">
            <table className="w-full text-left text-xs font-sans bg-white">
              <thead className="bg-[#fafaf8] border-b border-black/[0.06] text-[10px] font-mono uppercase text-black/45">
                <tr>
                  <th className="p-3.5">Subsystem Role</th>
                  <th className="p-3.5">Verified Current Baseline</th>
                  <th className="p-3.5">Next-Gen Target Stack</th>
                  <th className="p-3.5">Design Rationale</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.05] text-black/75">
                {ROLE_SPLIT_STACK.map((row) => (
                  <tr key={row.role} className="hover:bg-[#fafaf8]">
                    <td className="p-3.5 font-medium text-black/90">{row.role}</td>
                    <td className="p-3.5 font-mono text-[11px] text-emerald-800">{row.shippedV4}</td>
                    <td className="p-3.5 font-mono text-[11px] text-amber-900">{row.targetV4Plus}</td>
                    <td className="p-3.5 text-black/60">{row.rationale}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Section 5: Verification Matrix Table */}
        <section className="bg-white rounded-2xl border border-black/[0.08] p-6 md:p-8 space-y-5 shadow-2xs">
          <div className="border-b border-black/[0.06] pb-3 flex flex-wrap items-end justify-between gap-2">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-black/40">05 · Verification Status Table</span>
              <h2 className="text-2xl font-light text-[#111] mt-1">Next-Generation Engineering Objectives</h2>
            </div>
            <span className="font-mono text-[10px] px-2.5 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200">
              Explicitly Unmeasured Until Hardware Validation
            </span>
          </div>

          <div className="overflow-x-auto rounded-xl border border-black/[0.07]">
            <table className="w-full text-left text-xs font-sans bg-white">
              <thead className="bg-[#fafaf8] border-b border-black/[0.06] text-[10px] font-mono uppercase text-black/45">
                <tr>
                  <th className="p-3.5">Phase</th>
                  <th className="p-3.5">Subsystem</th>
                  <th className="p-3.5">Planned Architecture</th>
                  <th className="p-3.5">Target Behavior</th>
                  <th className="p-3.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.05] text-black/75">
                {MIND_ON_A_CHIP_TARGETS.map((item) => (
                  <tr key={item.subsystem} className="hover:bg-[#fafaf8]">
                    <td className="p-3.5 font-mono text-[11px] text-black/55 whitespace-nowrap">{item.issueRange}</td>
                    <td className="p-3.5 font-medium text-black/90">{item.subsystem}</td>
                    <td className="p-3.5 text-black/70">{item.plannedStack}</td>
                    <td className="p-3.5 text-black/60">{item.targetMetricOrBehavior}</td>
                    <td className="p-3.5">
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

        {/* Section 6: Proof-of-Work Origin Figures, Tables & Architecture Delta */}
        <section className="space-y-6">
          <div className="bg-white rounded-2xl border border-black/[0.08] p-6 md:p-8 space-y-5 shadow-2xs">
            <div className="border-b border-black/[0.06] pb-3">
              <span className="font-mono text-[10px] uppercase tracking-widest text-black/40">06 · Proof-of-Work Lineage</span>
              <h2 className="text-2xl font-light text-[#111] mt-1">Evolution Since Our Published IEEE Paper</h2>
              <p className="text-xs text-black/55 mt-1">
                Our peer-reviewed{" "}
                <a href={IEEE_PROOF_OF_WORK.url} target="_blank" rel="noopener noreferrer" className="underline">
                  IEEE ICoICI-2026 paper
                </a>{" "}
                serves strictly as Proof of Work for the initial prototype. Every core layer below has evolved substantially since publication.
              </p>
            </div>

            <div className="overflow-x-auto rounded-xl border border-black/[0.07]">
              <table className="w-full text-left text-xs font-sans bg-white">
                <thead className="bg-[#fafaf8] border-b border-black/[0.06] text-[10px] font-mono uppercase text-black/45">
                  <tr>
                    <th className="p-3.5">Layer</th>
                    <th className="p-3.5">IEEE ICoICI-2026 (Proof of Work)</th>
                    <th className="p-3.5">Current Verified Baseline</th>
                    <th className="p-3.5">Next-Gen Target</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/[0.05] text-black/75">
                  {ARCHITECTURE_EVOLUTION.map((row) => (
                    <tr key={row.layer} className="hover:bg-[#fafaf8]">
                      <td className="p-3.5 font-medium text-black/90">{row.layer}</td>
                      <td className="p-3.5 text-black/50">{row.publishedPaperHnna}</td>
                      <td className="p-3.5 text-emerald-800">{row.shippedBrainV4}</td>
                      <td className="p-3.5 text-amber-900">{row.mindOnAChipTarget}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <PaperMetricsCharts />
          <PaperTablesSection />
        </section>

        {/* Footer links */}
        <div className="pt-6 border-t border-black/[0.06] flex flex-wrap items-center justify-between gap-3 text-xs">
          <Link href="/research" className="font-medium text-black underline underline-offset-4">
            ← Back to Research Foundations
          </Link>
          <div className="flex gap-4">
            <Link href="/benchmarks" className="font-medium text-black underline underline-offset-4">
              Benchmarks →
            </Link>
            <Link href="/roadmap" className="font-medium text-black underline underline-offset-4">
              Roadmap →
            </Link>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
