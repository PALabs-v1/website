import type { Metadata } from "next"
import Link from "next/link"
import { MobileNav } from "@/components/mobile-nav"
import { SiteFooter } from "@/components/site-footer"
import { RoadmapStatusCard } from "@/components/roadmap-status-card"

export const metadata: Metadata = {
  title: "Roadmap — AI Friend",
  description: "Honest engineering status of what is currently built, in active development, or exploratory — without fake mockups.",
}

export default function RoadmapPage() {
  return (
    <div className="bg-[#F5F4F0] text-[#111] min-h-screen font-sans antialiased">
      <MobileNav />

      <section className="max-w-4xl mx-auto px-6 md:px-12 pt-40 pb-24">
        <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs text-black/40">
          <span className="h-1.5 w-1.5 rounded-full bg-black/40" />
          Engineering Roadmap
        </div>
        <h1 className="text-4xl sm:text-5xl font-light tracking-tight mb-6" style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}>
          What&apos;s not built yet.
        </h1>
        <p className="text-base text-black/50 leading-relaxed mb-6 max-w-2xl">
          Everywhere else on this site, if a metric or demo is shown, it runs live math or cites an
          observed measurement. This page tracks our next-generation Mind-on-a-Chip work honestly — separating active engineering milestones from unstarted items.
        </p>

        <div className="flex flex-wrap gap-3 mb-10 text-xs">
          <Link
            href="/research/mind-on-a-chip"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#111] text-white font-medium hover:bg-black/80 transition-colors"
          >
            Read Mind-on-a-Chip Technical Report →
          </Link>
          <Link
            href="/benchmarks"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-black/15 bg-white text-black/70 hover:text-black transition-colors"
          >
            View Verified Benchmarks →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <RoadmapStatusCard
            title="Phase 1: Unified Fabric & Consolidated Memory Spine"
            status="in-progress"
            description="Unifying portable offline silicon (32–64 GB SoC) and LAN/direct private GPU servers into one compute fabric, paired with lightweight encoder appraisal (mmBERT-small), Qwen 3.5 9B / Qwen 3 30B synthesis, and single-store PostgreSQL + pgvector bitemporal memory."
            whyNotYet="The 240-turn prompt-discipline verification is complete on Qwen 2.5 (3B) and the full system specification is finalized; end-to-end storage consolidation and lightweight encoder router integration are still in active development."
          />
          <RoadmapStatusCard
            title="Phase 2: Sleep Plasticity & Sandboxed Tool Execution"
            status="not-started"
            description="Overnight replay-gated rolling DoRA adapters (3-gate check + automated circuit breaker) atop 3-timescale consolidation, plus WebAssembly + CaMeL capability isolation for every external tool."
            whyNotYet="Requires the Phase 1 consolidated bitemporal PostgreSQL spine and automated replay evaluation harness before overnight weight updates can pass safety and regression gates."
          />
          <RoadmapStatusCard
            title="24 fps RAM-Only Vision Gate, Qwen 3-VL & Voice Upgrade"
            status="in-progress"
            description="Replacing snapshot polling with a 24 fps transient frame ring buffer in native RAM (zero disk writes), Qwen 3-VL 4B scene understanding, Nemotron 3.5 ASR + Qwen 3-TTS / VoxCPM2 speech, and LS-EEND multi-speaker diarization."
            whyNotYet="Audio and vision inference candidates are selected and scoped, while full-duplex streaming benchmarks and rendered showcase audio clips remain in production."
          />
          <RoadmapStatusCard
            title="Household Row Isolation & Hardware Key Custody"
            status="not-started"
            description="Strict per-person row isolation across shared household hardware, split user-held encryption key custody, and a physically wired hardware microphone mute LED."
            whyNotYet="Hardware reference enclosure and database migration schemas are queued behind Phase 1 memory spine consolidation."
          />
          <RoadmapStatusCard
            title="WebGPU In-Browser Inference"
            status="exploratory"
            description="Running a quantized small LLM and ONNX voice synthesis entirely client-side inside browsers via WebAssembly + WebGPU."
            whyNotYet="This requires a separate browser-targeted inference path outside our native local daemon runtime and has not been built or benchmarked yet."
          />
          <RoadmapStatusCard
            title="Community Persona Registry"
            status="not-started"
            description="A shared, opt-in registry where people could browse authored companion personalities beyond the bundled presets."
            whyNotYet="Privacy and private-by-default single-owner storage come first; public registry moderation and consent policies are intentionally deferred."
          />
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}
