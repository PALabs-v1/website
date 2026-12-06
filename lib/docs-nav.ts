// Single source of truth for the sidebar, search index, and prev/next links.
// Every slug here matches a markdown file at content/docs/<slug>.md.

export interface DocPage {
  title: string
  slug: string
  description?: string
  comingSoon?: boolean
  status?: "V4" | "V4+" | "PoW"
}

export interface DocSection {
  title: string
  pages: DocPage[]
}

export const DOCS_NAV: DocSection[] = [
  {
    title: "Brain: Cognitive Architecture",
    pages: [
      { title: "Architecture of Mind", slug: "concepts/architecture-of-mind", description: "The 7-stage cognitive turn and the BDI loop underneath it, from perception to closure.", status: "V4" },
      { title: "Endocrine & Affect System", slug: "concepts/endocrine-affect-system", description: "Tonic/phasic cortisol, dopamine, and adrenaline; Marsh trust and Bowlby attachment; LLM sampling modulation.", status: "V4" },
      { title: "Memory & Learned Lexicon", slug: "concepts/memory-systems", description: "ACT-R decay, bitemporal contradiction supersession, and V4+ Postgres/pgvector consolidation (#237).", status: "V4" },
      { title: "3-Tier Persona Constitution", slug: "concepts/persona-constitution", description: "Immutable safety core, constitutional temperament, and adaptive trait evolution.", status: "V4" },
      { title: "Theory of Mind & Metacognition", slug: "concepts/theory-of-mind-and-metacognition", description: "Tracking user beliefs and Brier-calibrated confidence that gates hedging and abstention.", status: "V4" },
      { title: "Research Lineage & Proof of Work", slug: "concepts/research-provenance", description: "Brain V4 verification baseline, D-107 spec, and IEEE ICoICI-2026 Proof-of-Work origin.", status: "PoW" },
    ],
  },
  {
    title: "Mesh, Fabric & System Contract",
    pages: [
      { title: "Unified Offline / Private Fabric", slug: "concepts/unified-private-fabric", description: "D-107 architecture unifying 32–64 GB SoC silicon and LAN GPU boxes with zero internet dependency.", status: "V4+" },
      { title: "Mesh Architecture", slug: "concepts/architecture", description: "Decoupled signal-bus agents over NATS JetStream and V4+ role-split evolution.", status: "V4" },
      { title: "Runtime Configuration Reference", slug: "concepts/runtime-configuration", description: "Core Brain V4 inference, datastore, JetStream, and audio environment contracts (qwen2.5:3b default).", status: "V4" },
      { title: "Privacy & Data Sovereignty", slug: "concepts/privacy", description: "Loopback confinement, household app.person_id RLS, Shamir key custody, and WASI/CaMeL isolation.", status: "V4" },
    ],
  },
  {
    title: "Voice & Vision: Supporting Modalities",
    pages: [
      { title: "Speech & Voice Pipeline", slug: "concepts/speech-voice-pipeline", description: "Dual-path STT/TTS today (SenseVoice/whisper.cpp/GPT-SoVITS) and V4+ Nemotron/Qwen3-TTS/LS-EEND targets.", status: "V4" },
      { title: "Visual Appraisal System", slug: "concepts/vision-appraisal", description: "Moondream habituation stub today; V4+ 24 fps native-RAM perceptual gate & Qwen3-VL-4B target (#243).", status: "V4" },
    ],
  },
  {
    title: "API & Protocol Specifications",
    pages: [
      { title: "REST API Endpoints", slug: "api-reference/rest-endpoints", description: "FastAPI REST surface for persona compilation, voice, and memory.", status: "V4" },
      { title: "WebSocket Streaming Protocol", slug: "api-reference/websocket-protocol", description: "Real-time /api/chat/ws protocol, turn_id correlation, and event schemas.", status: "V4" },
      { title: "NATS Topics & Contracts", slug: "api-reference/nats-subjects-contracts", description: "Pydantic contract schemas and JetStream subject routing table.", status: "V4" },
    ],
  },
  {
    title: "Developer & Operations Guides",
    pages: [
      { title: "Migrating to Brain V4+", slug: "guides/migration-v4-plus", description: "Planned storage consolidation into Postgres/pgvector bitemporal + RLS (#237) and rolling DoRA (#246).", status: "V4+" },
      { title: "Dedicated AI / GPU Server", slug: "guides/dedicated-ai-gpu-server", description: "Hardened LAN/direct private GPU node inside the unified D-107 local-private compute fabric.", status: "V4" },
      { title: "Voice Training on GPU", slug: "guides/voice-training", description: "GPT-SoVITS fine-tuning on Google Colab or local NVIDIA hardware.", status: "V4" },
      { title: "Colab GPU Acceleration", slug: "guides/colab-gpu-acceleration", description: "Remote training, SSH tunnels, and VS Code Remote integration.", status: "V4" },
      { title: "Disaster Recovery & Backup", slug: "guides/backup-migration", description: "Atomic friend archive export, import, and cross-machine migration.", status: "V4" },
      { title: "Cloud LLM Fallback (Legacy Opt-In)", slug: "guides/cloud-llm-fallback", description: "Optional Anthropic escape hatch outside the D-107 zero-cloud guarantee.", status: "V4" },
      { title: "Custom Agents & Plugins", slug: "guides/custom-agents-plugins", description: "Extending the NATS mesh (and planned WASI/CaMeL sandbox #254).", status: "V4" },
    ],
  },
  {
    title: "Testing & Quality Assurance",
    pages: [
      { title: "Evaluation Harness", slug: "testing/eval-harness", description: "4-gate Brain V4 harnesses (D-105 qwen2.5:3b 240/240), ADR-001 recall, and E7 supersession.", status: "V4" },
      { title: "Code Quality & Static Analysis", slug: "testing/quality-tooling", description: "mypy typing, radon cyclomatic complexity, and bandit security gates.", status: "V4" },
      { title: "Mutation Testing Discipline", slug: "testing/mutation-testing", description: "Targeted mutation testing with mutmut to prevent mock leakage.", status: "V4" },
    ],
  },
  {
    title: "Troubleshooting",
    pages: [
      { title: "Common Issues & Playbooks", slug: "troubleshooting/common-issues", description: "Resolving port conflicts, container health checks, and audio device errors.", status: "V4" },
      { title: "Hardware Tuning & Optimization", slug: "troubleshooting/hardware-optimization", description: "RAM management (16 GB unified / SoC), qwen2.5:3b baseline, and audio pacing.", status: "V4" },
    ],
  },
]

export const ALL_DOC_PAGES: DocPage[] = DOCS_NAV.flatMap((section) => section.pages)

export function findDocPage(slug: string): DocPage | undefined {
  return ALL_DOC_PAGES.find((p) => p.slug === slug)
}

export function findSectionForSlug(slug: string): DocSection | undefined {
  return DOCS_NAV.find((section) => section.pages.some((p) => p.slug === slug))
}

export function getAdjacentPages(slug: string): { prev?: DocPage; next?: DocPage } {
  const index = ALL_DOC_PAGES.findIndex((p) => p.slug === slug)
  if (index === -1) return {}
  return {
    prev: index > 0 ? ALL_DOC_PAGES[index - 1] : undefined,
    next: index < ALL_DOC_PAGES.length - 1 ? ALL_DOC_PAGES[index + 1] : undefined,
  }
}
