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
    aiFriend: "Extensible via decoupled event-bus modules; planned next-gen execution sandboxes tools in WebAssembly (WASI) + capability data-taint isolation.",
    characterAi: "None. Closed ecosystem.",
    openAiRealtime: "Function calling over active WebSocket session.",
    humeEvi: "Tool use definitions via JSON schema.",
    elevenLabsAgents: "Custom webhooks and client-side tool integration.",
    category: "Extensibility",
  },
  {
    dimension: "Offline & Private Server Equivalence",
    aiFriend: "Offline silicon and a Private Home GPU Server act as one compute fabric (zero internet dependency or cloud fallback required).",
    characterAi: "Requires active internet and company cloud servers.",
    openAiRealtime: "Requires active internet and proprietary cloud API.",
    humeEvi: "Requires active internet and proprietary cloud API.",
    elevenLabsAgents: "Requires active internet and proprietary cloud API.",
    category: "Privacy",
  },
  {
    dimension: "Appraisal vs. Synthesis Split",
    aiFriend: "Decouples fast deterministic appraisal (verified 240/240 on Qwen 2.5 3B; planned encoder mmBERT-small) from primary synthesis (Qwen 3.5 9B / Qwen 3 30B MoE).",
    characterAi: "Monolithic prompt-steered cloud chat model.",
    openAiRealtime: "Single black-box multimodal endpoint.",
    humeEvi: "Prosody scoring API paired with external LLM calls.",
    elevenLabsAgents: "Separate ASR/TTS pipeline calling external LLM.",
    category: "Psychology",
  },
  {
    dimension: "Multi-Person Household Isolation",
    aiFriend: "Planned next-gen store consolidates memories in PostgreSQL + pgvector with strict per-person row isolation and split user-held encryption keys.",
    characterAi: "Per-account cloud silos.",
    openAiRealtime: "Caller-managed session IDs in cloud app.",
    humeEvi: "Per-API-key cloud logs.",
    elevenLabsAgents: "Tenant-level SaaS isolation.",
    category: "Privacy",
  },
  {
    dimension: "Sleep-Cycle Weight Plasticity",
    aiFriend: "Planned overnight replay-gated rolling DoRA adapters (3-gate check + automatic rollback circuit breaker) over bitemporal memory.",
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
    publishedPaperHnna: "Single edge robotics node (0.99 W orchestrator + early Llama 3.2 3B)",
    shippedBrainV4: "Local workstation / Mac / GPU host over isolated loopback message bus",
    mindOnAChipTarget: "Unified Offline/Private Fabric: sealed 32–64 GB SoC + LAN/direct GPU box (zero cloud)",
  },
  {
    layer: "Appraisal & Synthesis Models",
    publishedPaperHnna: "Llama 3.2 3B for both reflexive & deliberative paths",
    shippedBrainV4: "Empirical 240-turn pivot: Qwen 2.5 (3B) passed 240/240 (Llama 3.2 3B copied examples in 151/240 turns)",
    mindOnAChipTarget: "mmBERT-small (140M encoder) appraisal/router + Qwen 3.5 9B / Qwen 3 30B MoE",
  },
  {
    layer: "Memory & Persistence Spine",
    publishedPaperHnna: "4 separate tiers: fast cache, flat logs, semantic vectors, and graph relations",
    shippedBrainV4: "ACT-R + graph/vector consolidation (0.91 mean hit@3 recall & 0.00 obsolete superseded facts)",
    mindOnAChipTarget: "Single PostgreSQL + pgvector + bitemporal facts + centroid/covariance lookup + row-level household isolation",
  },
  {
    layer: "Vision & Speech Pipeline",
    publishedPaperHnna: "Gaze/landmark emotion estimation + dual-tier Whisper + linear audio crossfade",
    shippedBrainV4: "SenseVoice + whisper.cpp + GPT-SoVITS 32kHz + opt-in visual appraisal",
    mindOnAChipTarget: "24 fps RAM-only vision gate + Qwen 3-VL 4B, Nemotron 3.5 ASR, Qwen 3-TTS / VoxCPM2 & LS-EEND diarization",
  },
  {
    layer: "Sleep Plasticity & Safety",
    publishedPaperHnna: "Early sleep loss formulation (unexercised in paper experiments); clamped affect ranges",
    shippedBrainV4: "Immutable constitutional safety boundary + scoped bus ACLs + Brier confidence abstention",
    mindOnAChipTarget: "Circuit-broken rolling DoRA adapters + WebAssembly/CaMeL tool sandbox + hardware mute LED + Shamir custody",
  },
]
