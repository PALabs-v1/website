import type { Metadata } from "next"
import Link from "next/link"
import { MobileNav } from "@/components/mobile-nav"
import { SiteFooter } from "@/components/site-footer"
import { BRAIN_EVAL_GATES, MIND_ON_A_CHIP_TARGETS } from "@/lib/benchmark-data"
import { ARCHITECTURE_EVOLUTION } from "@/lib/comparison-data"
import { IEEE_PROOF_OF_WORK } from "@/lib/research-citations"
import { REPO_URL } from "@/lib/site"

export const metadata: Metadata = {
  title: "Mind-on-a-Chip Technical Report — PALabs",
  description:
    "Engineering report on Brain V4 verification (D-101, D-105) and the locked 117-decision Mind-on-a-Chip V4+ specification (D-107, #230–#262).",
}

const ROLE_SPLIT_STACK = [
  {
    role: "Appraisal & Intent Router",
    shippedV4: "qwen2.5:3b (240/240 verified, D-105)",
    targetV4Plus: "mmBERT-small (140M encoder)",
    rationale: "Decouples fast structured affect/intent tagging from generative prose so small generators never copy JSON examples.",
  },
  {
    role: "Primary Cognitive Synthesis",
    shippedV4: "Local Ollama 3B–8B models",
    targetV4Plus: "Qwen3.5-9B (Q4_K_M) default / Qwen3-30B-A3B-Instruct-2507 on private GPU box",
    rationale: "Identical cognition offline on 32–64 GB SoC silicon or tethered over LAN/direct link to a user's GPU box.",
  },
  {
    role: "Episodic, Semantic & Bitemporal Spine",
    shippedV4: "PostgreSQL + Neo4j + Qdrant + SQLite affect",
    targetV4Plus: "Single PostgreSQL + pgvector + bitemporal store + app.person_id RLS (no SQLite fallback)",
    rationale: "Eliminates cross-store drift while adding SubQ centroid/covariance lookup alongside ACT-R decay.",
  },
  {
    role: "Speech & Diarization",
    shippedV4: "SenseVoice + whisper.cpp + GPT-SoVITS",
    targetV4Plus: "Nemotron 3.5 ASR 0.6B / Qwen3-ASR + Qwen3-TTS-12Hz / VoxCPM2 + LS-EEND",
    rationale: "Full-duplex turn-taking with multi-speaker attribution and expressive neural synthesis.",
  },
  {
    role: "Perceptual Vision Gate",
    shippedV4: "Appraisal-only external stub",
    targetV4Plus: "24 fps transient frame ring buffer in native RAM + Qwen3-VL-4B-Instruct",
    rationale: "Zero disk writes for camera frames; salient events promote only compact semantic descriptors.",
  },
  {
    role: "Overnight Plasticity & Tool Safety",
    shippedV4: "Subconscious consolidation + Tier 0 bounds",
    targetV4Plus: "Rolling DoRA (rank 8/16, 3-gate + circuit breaker) + Wasmtime/WASI + CaMeL",
    rationale: "Separates slow weight adaptation from fast 1s–40Hz affect and isolates external tool taint.",
  },
]

export default function MindOnAChipReportPage() {
  return (
    <div className="bg-[#F5F4F0] text-[#111] min-h-screen font-sans antialiased">
      <MobileNav />

      <main className="max-w-4xl mx-auto px-6 md:px-12 pt-36 pb-24 space-y-14">
        {/* Report Header */}
        <header className="space-y-4 border-b border-black/[0.08] pb-8">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-black/45">
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
              PALabs Technical Report
            </span>
            <span>·</span>
            <span>December 2026</span>
            <span>·</span>
            <span>Ref: D-101, D-105, D-107 (#230–#262)</span>
          </div>

          <h1
            className="text-3xl sm:text-5xl font-light tracking-tight text-[#111] leading-[1.12]"
            style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
          >
            Mind-on-a-Chip: Unified Local Silicon, Role-Split Appraisal &amp; Three-Timescale Plasticity
          </h1>

          <p className="text-base text-black/60 leading-relaxed max-w-3xl">
            Why stateless cloud prompts fail multi-week continuity, what our 240-turn Brain V4
            verification harness (D-105) proved about small-model failure modes, and how the
            locked 117-decision Mind-on-a-Chip architecture separates verified runtime facts
            from unbuilt engineering targets.
          </p>

          <div className="flex flex-wrap gap-3 pt-2 text-xs">
            <Link
              href="/benchmarks"
              className="px-4 py-2 rounded-full bg-[#111] text-white font-medium hover:bg-black/80 transition-colors"
            >
              Inspect Verified Benchmarks →
            </Link>
            <Link
              href="/roadmap"
              className="px-4 py-2 rounded-full border border-black/15 bg-white text-black/75 hover:text-black transition-colors"
            >
              Execution Roadmap (#230–#262) →
            </Link>
            <a
              href={`${REPO_URL}/blob/main/docs/brain-v4/DECISION_LOG.md`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full border border-black/10 bg-black/[0.03] text-black/65 hover:text-black transition-colors"
            >
              DECISION_LOG.md ↗
            </a>
          </div>
        </header>

        {/* Section 1: Problem & Empirical Motivation */}
        <section className="bg-white rounded-2xl border border-black/[0.08] p-6 md:p-8 space-y-5 shadow-2xs">
          <div className="border-b border-black/[0.06] pb-3">
            <span className="font-mono text-[10px] uppercase tracking-widest text-black/40">01 · Empirical Motivation</span>
            <h2 className="text-2xl font-light text-[#111] mt-1">Why Prompt-Stuffed Models Break in Production</h2>
          </div>

          <p className="text-sm text-black/65 leading-relaxed">
            Most AI companions rely on a single monolith prompt over an append-only chat transcript.
            That pattern fails on three fronts: stale facts linger in retrieval buffers when a user&apos;s
            life changes, affective tone degrades into generic sycophancy within turns, and small
            local models break formatting discipline under multi-rule JSON instructions.
          </p>

          <p className="text-sm text-black/65 leading-relaxed">
            During our Brain V4 verification runs (<strong>D-105</strong>), we executed an identical
            240-turn 4-gate discipline harness across compact local weights. While{" "}
            <code className="font-mono text-xs bg-black/[0.05] px-1.5 py-0.5 rounded">qwen2.5:3b</code>{" "}
            produced <strong>240 / 240</strong> valid outputs with zero prompt leakage,{" "}
            <code className="font-mono text-xs bg-black/[0.05] px-1.5 py-0.5 rounded">llama3.2:3b</code>{" "}
            reproduced few-shot prompt examples verbatim in <strong>151 / 240</strong> turns.
            Rather than hoping bigger prompts fix small models, Mind-on-a-Chip splits structured
            perception out of the generator altogether.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            {BRAIN_EVAL_GATES.map((g) => (
              <div key={g.gateId} className="rounded-xl border border-black/[0.07] bg-[#fafaf8] p-4 space-y-1.5">
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="text-black/50 uppercase">{g.gateId} · {g.phase}</span>
                  <span className="text-emerald-700 font-semibold">● MEASURED</span>
                </div>
                <div className="text-sm font-medium text-black/85">{g.title}</div>
                <div className="text-xs text-black/50">{g.baselineOrBefore}</div>
                <div className="text-xs font-mono font-semibold text-black/90 pt-1">{g.measuredResult}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 2: Unified Offline & Private Fabric */}
        <section className="bg-white rounded-2xl border border-black/[0.08] p-6 md:p-8 space-y-5 shadow-2xs">
          <div className="border-b border-black/[0.06] pb-3">
            <span className="font-mono text-[10px] uppercase tracking-widest text-black/40">02 · Compute Fabric (D-107)</span>
            <h2 className="text-2xl font-light text-[#111] mt-1">Offline &amp; Private Server as One Fabric</h2>
          </div>

          <p className="text-sm text-black/65 leading-relaxed">
            A core design invariant locked in <strong>D-107</strong> (#230–#235) is that{" "}
            <strong>offline silicon and a user&apos;s private GPU box are not separate products or modes</strong>.
            The architecture treats a sealed 32–64 GB 3nm/2nm SoC and an optional LAN/direct-linked
            GPU workstation as one unified local-private fabric:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="rounded-xl border border-black/[0.06] bg-[#fafaf8] p-4 space-y-1.5">
              <span className="font-mono text-[10px] uppercase text-black/40">Solo SoC (Portable)</span>
              <div className="font-medium text-black/85">32–64 GB Unified Memory</div>
              <p className="text-black/55 leading-relaxed">
                Runs mmBERT-small + Qwen3.5-9B (Q4_K_M) + Postgres/pgvector + voice locally with zero WAN link.
              </p>
            </div>
            <div className="rounded-xl border border-black/[0.06] bg-[#fafaf8] p-4 space-y-1.5">
              <span className="font-mono text-[10px] uppercase text-black/40">LAN / Direct Link</span>
              <div className="font-medium text-black/85">Home GPU Box Elastic Offload</div>
              <p className="text-black/55 leading-relaxed">
                Promotes heavier generation to Qwen3-30B-A3B-Instruct-2507 without changing identity or memory state.
              </p>
            </div>
            <div className="rounded-xl border border-black/[0.06] bg-[#fafaf8] p-4 space-y-1.5">
              <span className="font-mono text-[10px] uppercase text-black/40">Zero Internet Assumption</span>
              <div className="font-medium text-black/85">Hardware Mute LED + RLS</div>
              <p className="text-black/55 leading-relaxed">
                Online/offline reachability changes nothing semantically; credentials and frames never leave premise.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: Three-Timescale Plasticity & Retrieval Math */}
        <section className="bg-white rounded-2xl border border-black/[0.08] p-6 md:p-8 space-y-5 shadow-2xs">
          <div className="border-b border-black/[0.06] pb-3">
            <span className="font-mono text-[10px] uppercase tracking-widest text-black/40">03 · Dynamics &amp; Memory</span>
            <h2 className="text-2xl font-light text-[#111] mt-1">Three-Timescale Plasticity &amp; Bitemporal Lookup</h2>
          </div>

          <p className="text-sm text-black/65 leading-relaxed">
            Plasticity is strictly partitioned by half-life so real-time affect never mutates long-term
            identity weights unguarded, and overnight parameter updates never overwrite verified facts:
          </p>

          <div className="space-y-3 text-xs">
            <div className="rounded-xl border border-black/[0.06] bg-[#fafaf8] p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-black/85">Timescale 1 — Fast Affect &amp; Perceptual Gate (25 ms – 1 s)</span>
                <span className="font-mono text-black/45">In-Memory / Rust ODE</span>
              </div>
              <div className="font-mono text-[11px] bg-white border border-black/[0.06] rounded-lg px-3 py-2 text-black/80 overflow-x-auto">
                τ_c · dC/dt = −(C − C_base) + k_stress · appraisal(u_t) &nbsp;&nbsp;|&nbsp;&nbsp; 24 fps ring buffer → RAM only (0 disk writes)
              </div>
            </div>

            <div className="rounded-xl border border-black/[0.06] bg-[#fafaf8] p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-black/85">Timescale 2 — Episodic, Bitemporal &amp; SubQ Retrieval (Turn / Session)</span>
                <span className="font-mono text-black/45">PostgreSQL + pgvector + RLS</span>
              </div>
              <div className="font-mono text-[11px] bg-white border border-black/[0.06] rounded-lg px-3 py-2 text-black/80 overflow-x-auto">
                A_i = ln(Σ_j t_j^(-d)) + S_subq(q, μ_i, Σ_i) &nbsp;&nbsp;with&nbsp;&nbsp; (valid_from, valid_to] ∩ (tx_from, tx_to]
              </div>
            </div>

            <div className="rounded-xl border border-black/[0.06] bg-[#fafaf8] p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-black/85">Timescale 3 — Overnight Consolidation &amp; Rolling DoRA (#246–#247)</span>
                <span className="font-mono text-amber-800">Planned Target</span>
              </div>
              <div className="font-mono text-[11px] bg-white border border-black/[0.06] rounded-lg px-3 py-2 text-black/80 overflow-x-auto">
                ΔW = m ⊙ (W₀ + B·A) &nbsp;&nbsp;promoted iff pass(ReplayGate ∧ SafetyGate ∧ CalibrationGate); else circuit_break()
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Shipped vs. Target Role-Split Table */}
        <section className="bg-white rounded-2xl border border-black/[0.08] p-6 md:p-8 space-y-5 shadow-2xs">
          <div className="border-b border-black/[0.06] pb-3 flex flex-wrap items-end justify-between gap-2">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-black/40">04 · Complete Subsystem Mapping</span>
              <h2 className="text-2xl font-light text-[#111] mt-1">Current V4 Baseline vs. Mind-on-a-Chip V4+ Target Stack</h2>
            </div>
            <span className="font-mono text-[9px] uppercase tracking-widest px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300 font-semibold">
              Targets Not Yet Measured
            </span>
          </div>

          <div className="overflow-x-auto rounded-xl border border-black/[0.07]">
            <table className="w-full text-left text-xs font-sans">
              <thead className="bg-[#fafaf8] border-b border-black/[0.06] text-[10px] font-mono uppercase text-black/45">
                <tr>
                  <th className="p-3.5">Subsystem Role</th>
                  <th className="p-3.5">Verified V4 / Current</th>
                  <th className="p-3.5">V4+ Target Stack (D-107)</th>
                  <th className="p-3.5">Engineering Rationale</th>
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

        {/* Section 5: Verification Matrix */}
        <section className="bg-white rounded-2xl border border-black/[0.08] p-6 md:p-8 space-y-5 shadow-2xs">
          <div className="border-b border-black/[0.06] pb-3">
            <span className="font-mono text-[10px] uppercase tracking-widest text-black/40">05 · Honest Verification Ledger</span>
            <h2 className="text-2xl font-light text-[#111] mt-1">Open Engineering Milestones (#230–#262)</h2>
          </div>

          <div className="space-y-3">
            {MIND_ON_A_CHIP_TARGETS.map((item) => (
              <div key={item.issueRange} className="rounded-xl border border-black/[0.06] bg-[#fafaf8] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-black/[0.05] text-black/70">{item.issueRange}</span>
                    <span className="text-sm font-medium text-black/90">{item.subsystem}</span>
                  </div>
                  <p className="text-xs text-black/55">{item.plannedStack} — {item.targetMetricOrBehavior}</p>
                </div>
                <span className="font-mono text-[10px] px-2.5 py-1 rounded bg-amber-50 text-amber-900 border border-amber-200 whitespace-nowrap self-start sm:self-center">
                  {item.measuredStatus}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Section 6: Architecture Evolution Beyond Early IEEE Proof of Work */}
        <section className="bg-white rounded-2xl border border-black/[0.08] p-6 md:p-8 space-y-5 shadow-2xs">
          <div className="border-b border-black/[0.06] pb-3 flex flex-wrap items-end justify-between gap-2">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-black/40">06 · Lineage &amp; Proof-of-Work Delta</span>
              <h2 className="text-2xl font-light text-[#111] mt-1">What Changed Since Our ICoICI-2026 Paper</h2>
              <p className="text-xs text-black/55 mt-1">
                Our IEEE paper ({" "}
                <a href={IEEE_PROOF_OF_WORK.url} target="_blank" rel="noopener noreferrer" className="underline">
                  DOI: {IEEE_PROOF_OF_WORK.doi}
                </a>
                ) serves as peer-reviewed Proof of Work for the initial HNNA v1 prototype. Every layer below evolved substantially in Brain V4 and V4+.
              </p>
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border border-black/[0.07]">
            <table className="w-full text-left text-xs font-sans">
              <thead className="bg-[#fafaf8] border-b border-black/[0.06] text-[10px] font-mono uppercase text-black/45">
                <tr>
                  <th className="p-3.5">Layer</th>
                  <th className="p-3.5">IEEE ICoICI-2026 (Proof of Work)</th>
                  <th className="p-3.5">Brain V4 (Shipped Verified)</th>
                  <th className="p-3.5">Mind-on-a-Chip V4+ (Target)</th>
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
