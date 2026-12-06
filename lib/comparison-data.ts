export interface ComparisonRow {
  dimension: string
  aiFriend: string
  characterAi: string
  openAiRealtime: string
  humeEvi: string
  elevenLabsAgents: string
  category: "Privacy" | "Architecture" | "Psychology" | "Extensibility"
}

export const COMPARISON_DATA: ComparisonRow[] = [
  {
    dimension: "Data Privacy & Location",
    aiFriend: "100% Local-First. Zero telemetry. All audio, text, and embeddings stay on your machine.",
    characterAi: "Hosted Cloud. Conversations stored and used for proprietary model training.",
    openAiRealtime: "Hosted Cloud API. Audio and transcripts processed on OpenAI servers.",
    humeEvi: "Hosted Cloud API. Audio streams sent to Hume servers for emotional parsing.",
    elevenLabsAgents: "Hosted Cloud API. Audio processed remotely across cloud telephony endpoints.",
    category: "Privacy",
  },
  {
    dimension: "Emotional Friction & Disagreement",
    aiFriend: "Preserved & Authentic. Disagrees, expresses mood, and has bad days without sycophantic smoothing.",
    characterAi: "Heavily Filtered. Programmed for sycophantic flattery and roleplay engagement.",
    openAiRealtime: "Sterile Assistant. Default system prompts enforce extreme polite compliance.",
    humeEvi: "Empathic Alignment. Focuses on customer empathy and sentiment mirroring.",
    elevenLabsAgents: "Call-Center Neutral. Customer support tone without true peer friction.",
    category: "Psychology",
  },
  {
    dimension: "Endocrine & Affective Model",
    aiFriend: "Tonic + Phasic Cortisol & Dopamine. Directly modulates LLM temperature, top-p, and response pacing.",
    characterAi: "None. Stateless prompt prefixes without dynamical affect modeling.",
    openAiRealtime: "None. Static prompt instructions.",
    humeEvi: "Expression Vectors. Visual/acoustic sentiment scores without internal hormone state.",
    elevenLabsAgents: "None. Rule-based tone presets.",
    category: "Psychology",
  },
  {
    dimension: "Long-Term Memory Architecture",
    aiFriend: "ACT-R Power-Law Decay + Learned Mental Lexicon + Neo4j Graph + pgvector Hybrid Search.",
    characterAi: "Basic short-term context buffer + primitive memory pins.",
    openAiRealtime: "Session-scoped memory unless custom developer RAG is manually built.",
    humeEvi: "Session context only; requires external database integration.",
    elevenLabsAgents: "RAG knowledge base lookups; no episodic decay or psychological consolidation.",
    category: "Architecture",
  },
  {
    dimension: "Voice Cloning & Speech Stack",
    aiFriend: "Self-Hosted GPT-SoVITS (32kHz) + Dual-Path whisper.cpp & SenseVoice (speculative barge-in reflex).",
    characterAi: "Proprietary cloud TTS with variable latency.",
    openAiRealtime: "Native audio multimodal token generation (fixed preset voices).",
    humeEvi: "Octave expressive cloud TTS with prosody synthesis.",
    elevenLabsAgents: "High-quality cloud voice synthesis with per-character API charges.",
    category: "Architecture",
  },
  {
    dimension: "Disaster Recovery & Portability",
    aiFriend: "Atomic 4-Store Export (.tar.gz) covering Postgres, Neo4j, SQLite, and identity state.",
    characterAi: "Locked in platform. Zero user data export or persona portability.",
    openAiRealtime: "Ephemeral session state; developer must engineer custom state storage.",
    humeEvi: "Platform locked; session transcripts only.",
    elevenLabsAgents: "Agent configuration exportable via JSON; memory unportable.",
    category: "Architecture",
  },
  {
    dimension: "Hardware & Compute Fabric",
    aiFriend: "Brain V4 runs on a 16GB Mac or NVIDIA GPU. Mind-on-a-Chip V4+ unifies offline silicon (32–64 GB 3nm/2nm SoC) and a LAN-linked private GPU box into one seamless local-private fabric.",
    characterAi: "Browser only (Cloud hosted).",
    openAiRealtime: "Client SDK connecting to Cloud API.",
    humeEvi: "Client SDK connecting to Cloud API.",
    elevenLabsAgents: "Client SDK / Telephony connecting to Cloud API.",
    category: "Architecture",
  },
  {
    dimension: "License & Cost Model",
    aiFriend: "100% Free & Open Source (MIT License). $0/month. No subscriptions or hidden fees.",
    characterAi: "Proprietary ($9.99/mo subscription for fast queue).",
    openAiRealtime: "Proprietary ($0.06/min audio input + $0.24/min audio output).",
    humeEvi: "Proprietary API pricing per minute of voice interaction.",
    elevenLabsAgents: "Tiered subscription + per-minute audio generation fees.",
    category: "Extensibility",
  },
  {
    dimension: "Multi-Agent Signal Mesh",
    aiFriend: "9 decoupled asynchronous processes communicating over typed NATS JetStream contracts.",
    characterAi: "Black-box monolithic cloud infrastructure.",
    openAiRealtime: "Monolithic single-connection WebSocket server.",
    humeEvi: "Cloud WebSocket pipeline.",
    elevenLabsAgents: "Serverless webhook architecture.",
    category: "Extensibility",
  },
  {
    dimension: "Extensibility & Tool Safety",
    aiFriend: "Add custom agents in Python or Rust via NATS JetStream; V4+ target (#254) sandboxes tools in Wasmtime/WASI + CaMeL capability taint tracking.",
    characterAi: "None. Closed ecosystem.",
    openAiRealtime: "Function calling over active WebSocket session.",
    humeEvi: "Tool use definitions via JSON schema.",
    elevenLabsAgents: "Custom webhooks and client-side tool integration.",
    category: "Extensibility",
  },
  {
    dimension: "Offline & Private Server Equivalence",
    aiFriend: "Offline SoC and Private Home GPU Server act as one compute fabric (no internet dependency or cloud fallback required).",
    characterAi: "Requires active internet and company cloud servers.",
    openAiRealtime: "Requires active internet and proprietary cloud API.",
    humeEvi: "Requires active internet and proprietary cloud API.",
    elevenLabsAgents: "Requires active internet and proprietary cloud API.",
    category: "Privacy",
  },
  {
    dimension: "Appraisal vs. Synthesis Split",
    aiFriend: "Decouples fast deterministic appraisal (qwen2.5:3b verified 240/240 D-105; V4+ target: mmBERT-small 140M) from primary synthesis (Qwen3.5-9B / Qwen3-30B-A3B).",
    characterAi: "Monolithic prompt-steered cloud chat model.",
    openAiRealtime: "Single black-box multimodal endpoint.",
    humeEvi: "Prosody scoring API paired with external LLM calls.",
    elevenLabsAgents: "Separate ASR/TTS pipeline calling external LLM.",
    category: "Psychology",
  },
  {
    dimension: "Multi-Person Household Isolation",
    aiFriend: "V4+ target (#237, #252): Single PostgreSQL + pgvector store with strict RLS (app.person_id) and Shamir user-held key custody.",
    characterAi: "Per-account cloud silos.",
    openAiRealtime: "Caller-managed session IDs in cloud app.",
    humeEvi: "Per-API-key cloud logs.",
    elevenLabsAgents: "Tenant-level SaaS isolation.",
    category: "Privacy",
  },
  {
    dimension: "Sleep-Cycle Weight Plasticity",
    aiFriend: "V4+ target (#246–#247): Overnight replay-gated rolling DoRA adapters (3-gate check + circuit breaker) over bitemporal memory.",
    characterAi: "Static weights; prompt window only.",
    openAiRealtime: "Static hosted foundation weights.",
    humeEvi: "Static hosted weights.",
    elevenLabsAgents: "Static hosted weights.",
    category: "Architecture",
  },
]


// ── Internal Architecture Evolution (Proof of Work -> Brain V4 -> V4+ Target) ─
export interface ArchitectureEvolutionRow {
  layer: string
  publishedPaperHnna: string
  shippedBrainV4: string
  mindOnAChipTarget: string
}

export const ARCHITECTURE_EVOLUTION: ArchitectureEvolutionRow[] = [
  {
    layer: "Compute Fabric",
    publishedPaperHnna: "Single edge robotics node (0.99 W orchestrator + local Llama 3.2 3B)",
    shippedBrainV4: "Local workstation / Mac / GPU host over loopback NATS JetStream mesh",
    mindOnAChipTarget: "D-107 Unified Offline/Private Fabric: sealed 32–64 GB SoC + LAN/direct GPU box (zero cloud)",
  },
  {
    layer: "Appraisal & Synthesis Models",
    publishedPaperHnna: "Llama 3.2 3B for both reflexive & deliberative paths (§III.E)",
    shippedBrainV4: "D-105 empirical pivot: qwen2.5:3b passed 240/240 (llama3.2:3b copied examples in 151/240 turns)",
    mindOnAChipTarget: "mmBERT-small (140M encoder) appraisal/router + Qwen3.5-9B (Q4_K_M) / Qwen3-30B-A3B",
  },
  {
    layer: "Memory & Persistence Spine",
    publishedPaperHnna: "4 fragmented tiers: Redis + SQLite logs + Qdrant (MRL) + Neo4j (PPR)",
    shippedBrainV4: "ACT-R + graph/vector consolidation passing ADR-001 (0.91 mean hit@3) & E7 (0.00 obsolete)",
    mindOnAChipTarget: "#237 Single PostgreSQL + pgvector + bitemporal + SubQ centroid/covariance + app.person_id RLS (no SQLite)",
  },
  {
    layer: "Vision & Speech Pipeline",
    publishedPaperHnna: "Gaze/landmark ToM + whisper.cpp dual-tier + TTS crossfade (§III.B/D)",
    shippedBrainV4: "SenseVoice + whisper.cpp + GPT-SoVITS 32kHz + appraisal-only vision stub",
    mindOnAChipTarget: "#241–#243: 24 fps native-RAM perceptual gate + Qwen3-VL-4B, Nemotron 3.5 ASR, Qwen3-TTS/VoxCPM2, LS-EEND",
  },
  {
    layer: "Sleep Plasticity & Safety",
    publishedPaperHnna: "QLoRA Eq. (19) unexercised in v1 experiments; clamped affect modulation",
    shippedBrainV4: "Tier 0 immutable floor + NATS RBAC + Brier metacognitive abstention",
    mindOnAChipTarget: "#246–#258: Circuit-broken rolling DoRA adapters (3-gate check) + Wasmtime/WASI + CaMeL + mute LED + Shamir custody",
  },
]
