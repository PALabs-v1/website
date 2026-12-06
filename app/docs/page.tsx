import type { Metadata } from "next"
import Link from "next/link"
import { DOCS_NAV } from "@/lib/docs-nav"

export const metadata: Metadata = {
  title: "Docs — PALabs",
  description: "Cognitive architecture specifications, Brain V4 runtime contracts, Mind-on-a-Chip V4+ design docs, API specs, and evaluation harnesses.",
}

const SECTION_BLURBS: Record<string, string> = {
  "Brain: Cognitive Architecture": "The 7-stage BDI turn loop, endocrine modulation mechanics, ACT-R/bitemporal memory, 3-tier safety boundaries, and research provenance.",
  "Mesh, Fabric & System Contract": "NATS JetStream signal bus, D-107 unified offline/private compute fabric, runtime environment contracts, and RLS/WASI isolation.",
  "Voice & Vision: Supporting Modalities": "Secondary perceptual pathways: dual-path STT/TTS, LS-EEND diarization target, and the 24 fps native-RAM vision gate.",
  "API & Protocol Specifications": "FastAPI REST endpoints, WebSocket streaming turn contracts, and typed JetStream Pydantic schemas.",
  "Developer & Operations Guides": "Migration from V4 multi-store to V4+ Postgres spine, dedicated private GPU servers, voice tuning, and custom mesh agents.",
  "Testing & Quality Assurance": "4-gate Brain V4 evaluation harnesses (D-105), static typing/security checks, and mutation testing discipline.",
  "Troubleshooting": "Hardware memory budgets, audio latency tuning, and operational diagnostics.",
}

export default function DocsHomePage() {
  return (
    <div>
      <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs text-black/40">
        <span className="h-1.5 w-1.5 rounded-full bg-black/40" />
        Architecture &amp; Protocol Documentation
      </div>
      <h1 className="mb-4 text-4xl md:text-5xl font-light tracking-tight leading-[1.1]" style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}>
        PALabs Docs
      </h1>
      <p className="mb-6 max-w-2xl text-base text-black/50 leading-relaxed">
        Everything here maps directly to our codebase, Brain V4 evaluation ledger, and locked Mind-on-a-Chip V4+ specs — with clear distinction between shipped behavior and targets.
      </p>

      <div className="mb-10 flex flex-wrap gap-2 text-[10px] font-mono uppercase tracking-wider">
        <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">V4 · Shipped Baseline</span>
        <span className="px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200">V4+ · D-107 Target (#230–#262)</span>
        <span className="px-2.5 py-1 rounded-full bg-black/[0.05] text-black/65 border border-black/10">PoW · IEEE ICoICI-2026 Origin</span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {DOCS_NAV.map((section) => (
          <Link
            key={section.title}
            href={`/docs/${section.pages[0].slug}`}
            className="group block rounded-2xl border border-black/[0.07] bg-white p-6 transition-colors hover:border-black/[0.15] hover:bg-[#fafaf8]"
          >
            <h2 className="text-lg font-light mb-2 group-hover:text-black">{section.title}</h2>
            <p className="text-sm text-black/45 leading-relaxed mb-4">{SECTION_BLURBS[section.title]}</p>
            <ul className="space-y-1">
              {section.pages.map((p) => (
                <li key={p.slug} className="text-xs text-black/35">{p.title}</li>
              ))}
            </ul>
          </Link>
        ))}
      </div>
    </div>
  )
}
