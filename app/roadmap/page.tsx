import type { Metadata } from "next"
import Link from "next/link"
import { MobileNav } from "@/components/mobile-nav"
import { SiteFooter } from "@/components/site-footer"
import { RoadmapStatusCard } from "@/components/roadmap-status-card"
import { REPO_URL } from "@/lib/site"

export const metadata: Metadata = {
  title: "Roadmap — AI Friend",
  description: "Honest engineering status of what's in active build vs. not started yet — including the Mind-on-a-Chip V4+ backlog (#230–#262).",
}

export default function RoadmapPage() {
  return (
    <div className="bg-[#F5F4F0] text-[#111] min-h-screen font-sans antialiased">
      <MobileNav />

      <section className="max-w-4xl mx-auto px-6 md:px-12 pt-40 pb-24">
        <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs text-black/40">
          <span className="h-1.5 w-1.5 rounded-full bg-black/40" />
          Roadmap &amp; Mind-on-a-Chip (#230–#262)
        </div>
        <h1 className="text-4xl sm:text-5xl font-light tracking-tight mb-6" style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}>
          What&apos;s not built yet.
        </h1>
        <p className="text-base text-black/50 leading-relaxed mb-6 max-w-2xl">
          Everywhere else on this site, if a metric or demo is shown, it runs live math or cites an
          observed measurement. This page tracks our locked Brain V4+ / Mind-on-a-Chip specification
          (D-107) honestly — separating active architecture epics from unstarted items.
        </p>

        <div className="flex flex-wrap gap-3 mb-10 text-xs">
          <Link
            href="/research/mind-on-a-chip"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#111] text-white font-medium hover:bg-black/80 transition-colors"
          >
            Read Mind-on-a-Chip Technical Report →
          </Link>
          <a
            href={`${REPO_URL}/issues`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-black/15 bg-white text-black/70 hover:text-black transition-colors"
          >
            GitHub Epics (#230–#262) ↗
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <RoadmapStatusCard
            title="Phase A (#230–#245): Unified Fabric & Postgres Spine"
            status="in-progress"
            description="Unifying offline silicon (32–64 GB 3nm/2nm SoC) and LAN/direct user GPU servers into one private compute fabric, paired with mmBERT-small (140M) appraisal, Qwen3.5-9B / Qwen3-30B-A3B synthesis, and single-store PostgreSQL + pgvector + bitemporal memory (zero SQLite fallback)."
            whyNotYet="Brain V4 D-101/D-105 verified the 4-gate discipline harness on qwen2.5:3b, and D-107 locked all 117 architecture decisions in issues #230–#262; end-to-end consolidated store migration and mmBERT-small router swap are still under implementation."
          />
          <RoadmapStatusCard
            title="Phase B (#246–#262): Sleep DoRA & WASI / CaMeL Sandbox"
            status="not-started"
            description="Nightly replay-gated rolling DoRA adapters (rank 8/16 with 3-gate promotion + automated circuit breaker) atop 3-timescale episodic/semantic consolidation, plus Wasmtime/WASI and CaMeL capability isolation for every external tool."
            whyNotYet="Requires the Phase A consolidated Postgres/pgvector bitemporal schema and evaluation replay harness before weight-level adaptation can pass automated safety and regression gates."
          />
          <RoadmapStatusCard
            title="24 fps Native-RAM Gate, Qwen3-VL-4B & Voice Stack (#241–#243, #258)"
            status="in-progress"
            description="Replacing appraisal-only vision stubs with a 24 fps transient frame ring buffer in native RAM (zero disk writes), Qwen3-VL-4B scene understanding, Nemotron 3.5 ASR + Qwen3-TTS / VoxCPM2 speech, and LS-EEND multi-speaker diarization."
            whyNotYet="Audio and vision inference models are selected and scoped in D-107, while full-duplex streaming benchmarks and rendered showcase audio clips remain in production."
          />
          <RoadmapStatusCard
            title="Household RLS & Hardware Custody (#237, #252, #258)"
            status="not-started"
            description="Strict PostgreSQL Row-Level Security keyed by app.person_id across shared household deployments, Shamir user-held key custody, and a physically wired hardware microphone mute LED."
            whyNotYet="Hardware reference enclosure and database migration scripts are tracked in issues #252 and #258 and depend on Phase A storage consolidation."
          />
          <RoadmapStatusCard
            title="WebGPU In-Browser Inference"
            status="exploratory"
            description="Running a quantized small LLM and ONNX voice synthesis entirely client-side, via WebAssembly + WebGPU, with no local server daemon round-trip."
            whyNotYet="This is a separate inference path from our Ollama / llama.cpp / Rust native pipeline. Nothing here has been built or benchmarked yet."
          />
          <RoadmapStatusCard
            title="Community Persona Registry"
            status="not-started"
            description="A shared, opt-in registry where people could publish and browse authored persona presets beyond the bundled examples."
            whyNotYet="Local-first, private-by-default design comes first; a public registry raises moderation, consent, and hosting questions that are intentionally deferred behind core Brain V4+ delivery."
          />
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}
