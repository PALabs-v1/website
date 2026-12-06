export interface ScenarioBenchmark {
  id: number
  name: string
  description: string
  ramUsedGB: number
  deltaFromIdleGB: number
  activeComponents: string[]
  concurrencyLevel: number
  notes: string
  measuredProvenance: string
}

export interface ContainerFootprint {
  service: string
  role: string
  memoryMiB: number
  port: number
}

export interface MicroBenchmark {
  measurementId: string
  title: string
  measuredValue: string
  benchmarkUnit: string
  conditions: string
  provenance: "live" | "empirical"
}

export const PRESSURE_SCENARIOS: ScenarioBenchmark[] = [
  {
    id: 1,
    name: "System Idle",
    description: "Full container mesh running (Postgres, Neo4j, Redis, Qdrant, NATS, LiveKit) with no active conversation.",
    ramUsedGB: 14.54,
    deltaFromIdleGB: 0.0,
    activeComponents: ["NATS JetStream", "Postgres + pgvector", "Neo4j Graph", "Redis Cache", "Qdrant Vector DB", "LiveKit SFU"],
    concurrencyLevel: 0,
    notes: "Measured on 17.18 GB unified memory host. Docker containers consume 752.4 MiB total; Ollama holds 3 resident models.",
    measuredProvenance: "17.18 GB Unified Memory Test Rig (Scenario 1)",
  },
  {
    id: 2,
    name: "Voice-Only Stream",
    description: "Continuous synthetic 32kHz/16-bit PCM streaming into audio.stream without STT/cognition triggered.",
    ramUsedGB: 14.51,
    deltaFromIdleGB: -0.03,
    activeComponents: ["stt-agent (Rust)", "voice-agent (Rust)", "LiveKit SFU", "NATS"],
    concurrencyLevel: 1,
    notes: "Rust ring buffer and memory reuse keep audio pipeline flat; no buffer growth observed over 30s stream.",
    measuredProvenance: "17.18 GB Unified Memory Test Rig (Scenario 2)",
  },
  {
    id: 3,
    name: "Voice + Cognitive Turn",
    description: "Active voice streaming paired with continuous multi-stage cognitive processing in brain_agent.",
    ramUsedGB: 14.43,
    deltaFromIdleGB: -0.11,
    activeComponents: ["stt-agent", "brain_agent", "Ollama LLM (qwen2.5:3b)", "voice-agent"],
    concurrencyLevel: 1,
    notes: "Ollama model weights stay in resident page cache; zero leak observed during cognitive turn generation.",
    measuredProvenance: "17.18 GB Unified Memory Test Rig (Scenario 3)",
  },
  {
    id: 4,
    name: "Vision-Only (Habituated)",
    description: "Visual appraisal loop receiving continuous identical camera frames with perceptual habituation active.",
    ramUsedGB: 14.36,
    deltaFromIdleGB: -0.18,
    activeComponents: ["vision_agent", "VisualAppraisalService", "NATS"],
    concurrencyLevel: 1,
    notes: "Habituation filter suppresses redundant VLM inference after initial frame inspection, saving compute cycles.",
    measuredProvenance: "17.18 GB Unified Memory Test Rig (Scenario 4)",
  },
  {
    id: 5,
    name: "Vision + Cognitive Turn",
    description: "Novel visual stimulus defeating habituation filter, forcing real Moondream VLM inference alongside Brain turn.",
    ramUsedGB: 15.15,
    deltaFromIdleGB: 0.61,
    activeComponents: ["Moondream VLM (Ollama)", "brain_agent", "Ollama LLM (qwen2.5:3b)"],
    concurrencyLevel: 2,
    notes: "Primary memory step cost is the residency of the 1.7GB Moondream model weights (+0.77 GB delta).",
    measuredProvenance: "17.18 GB Unified Memory Test Rig (Scenario 5)",
  },
  {
    id: 6,
    name: "Voice + Vision + Cognition",
    description: "Simultaneous voice streaming, forced visual appraisal, and real cognitive deliberation.",
    ramUsedGB: 15.10,
    deltaFromIdleGB: 0.56,
    activeComponents: ["stt-agent", "voice-agent", "Moondream VLM", "brain_agent", "Full Mesh"],
    concurrencyLevel: 3,
    notes: "All sensory modalities actively ingesting and deliberating concurrently under unified memory.",
    measuredProvenance: "17.18 GB Unified Memory Test Rig (Scenario 6)",
  },
  {
    id: 7,
    name: "Full Multimodal (2 Concurrent Turns)",
    description: "Two simultaneous independent conversational turns with active vision and speech processing.",
    ramUsedGB: 15.07,
    deltaFromIdleGB: 0.53,
    activeComponents: ["Full Mesh", "All Modalities"],
    concurrencyLevel: 4,
    notes: "Peak concurrency stress test without container eviction or buffer degradation.",
    measuredProvenance: "17.18 GB Unified Memory Test Rig (Scenario 7)",
  },
  {
    id: 8,
    name: "Subconscious REM Consolidation",
    description: "Background memory decay, episodic node extraction, and Neo4j belief graph updates while conversation is idle.",
    ramUsedGB: 14.88,
    deltaFromIdleGB: 0.34,
    activeComponents: ["subconscious_agent", "Neo4j", "Ollama (qwen2.5:3b)"],
    concurrencyLevel: 1,
    notes: "Consolidation executes without impacting foreground real-time responsiveness.",
    measuredProvenance: "17.18 GB Unified Memory Test Rig (Scenario 8)",
  },
  {
    id: 9,
    name: "Simultaneous Consolidation + Multimodal Turn",
    description: "Worst-case resource contention: background REM consolidation executing precisely when an interactive multimodal turn arrives.",
    ramUsedGB: 15.18,
    deltaFromIdleGB: 0.64,
    activeComponents: ["subconscious_agent", "brain_agent", "stt-agent", "voice-agent", "Moondream VLM", "Neo4j"],
    concurrencyLevel: 5,
    notes: "Max measured memory delta (+0.64 GB). System remained responsive with no OOM kill.",
    measuredProvenance: "17.18 GB Unified Memory Test Rig (Scenario 9)",
  },
]

export const CONTAINER_FOOTPRINTS: ContainerFootprint[] = [
  { service: "brain_graph", role: "Neo4j Relational Knowledge Graph", memoryMiB: 590.8, port: 7687 },
  { service: "brain_vectors", role: "Qdrant Semantic Vector Index", memoryMiB: 62.0, port: 6333 },
  { service: "local_sfu", role: "LiveKit WebRTC Media Server", memoryMiB: 38.3, port: 7880 },
  { service: "postgres_db", role: "PostgreSQL Identity & Vector Store", memoryMiB: 34.0, port: 5432 },
  { service: "nats_mesh", role: "NATS JetStream Signal Broker", memoryMiB: 17.2, port: 4222 },
  { service: "brain_cache", role: "Redis Ephemeral State Cache", memoryMiB: 10.1, port: 6379 },
]

export const REAL_MICRO_BENCHMARKS: MicroBenchmark[] = [
  {
    measurementId: "M1.5-RTX2060S-TTFT",
    title: "Composed Turn Time-To-First-Token (TTFT)",
    measuredValue: "119.35 ms",
    benchmarkUnit: "milliseconds (composed turn: 34.57ms deliberation + 84.78ms prefill)",
    conditions: "Composed turn deliberation + prompt prefill on dedicated RTX 2060 Super (isolated prompt eval: 39.95 ms)",
    provenance: "live",
  },
  {
    measurementId: "M1.5-RTX2060S-Throughput",
    title: "RTX 2060 Super (3B) Generation Speed",
    measuredValue: "122.71 tok/s",
    benchmarkUnit: "tokens per second sustained (8.15 ms/token)",
    conditions: "Sustained streaming throughput (187ms full sentence generation, zero audio buffer underrun)",
    provenance: "live",
  },
  {
    measurementId: "M1.7-LLM-TTFT",
    title: "Hermes 3 (8B) Time-To-First-Token",
    measuredValue: "61.9 ms",
    benchmarkUnit: "milliseconds (<100ms sub-perceptual)",
    conditions: "Empirical streaming generation benchmark across 5 companion scenarios on Tesla T4 GPU",
    provenance: "live",
  },
  {
    measurementId: "M1.8-LLM-Throughput",
    title: "Hermes 3 (8B) Generation Speed",
    measuredValue: "46.6 tok/s",
    benchmarkUnit: "tokens per second sustained",
    conditions: "Sustained streaming throughput (~150ms per 7-word audio chunk, zero TTS buffer underrun)",
    provenance: "live",
  },
  {
    measurementId: "M1.9-BARGEIN-REFLEX",
    title: "Sub-Millisecond Barge-In Reflex",
    measuredValue: "0.099 ms",
    benchmarkUnit: "milliseconds (<1.0 ms hard threshold)",
    conditions: "Audio interruption reflex dispatch latency over NATS bus upon voice activity detection",
    provenance: "live",
  },
  {
    measurementId: "M1.10-ROLLBACK",
    title: "Deterministic State Rollback",
    measuredValue: "14.28 µs",
    benchmarkUnit: "microseconds (<500 µs safety gate)",
    conditions: "Atomic rollback of speculative cognitive state mutations upon turn cancellation",
    provenance: "live",
  },
  {
    measurementId: "M1.11-BOUNDARY-INVARIANCE",
    title: "Identity & Safety Boundary Invariance",
    measuredValue: "100%",
    benchmarkUnit: "invariance rate (0 violations / 1,200 adversarial turns)",
    conditions: "Constitutional guard evaluation across 1,200 adversarial redteam probes",
    provenance: "empirical",
  },
  {
    measurementId: "M1.12-META-OVERHEAD",
    title: "Metacognitive Latency Overhead",
    measuredValue: "0.17 ms",
    benchmarkUnit: "milliseconds per turn",
    conditions: "Calibration and second-order reflection directive generation overhead",
    provenance: "live",
  },
  {
    measurementId: "M1.13-CANDIDATE-SELECTION",
    title: "Candidate Action Selection Latency",
    measuredValue: "0.36 ms",
    benchmarkUnit: "milliseconds (10 candidate evaluation)",
    conditions: "Constraint-first scoring and selection across 10 competing action intents",
    provenance: "live",
  },
  {
    measurementId: "M1.14-PLAN-VERIFICATION",
    title: "Deterministic Plan Verification",
    measuredValue: "0.29 ms",
    benchmarkUnit: "milliseconds (<2.0 ms execution budget)",
    conditions: "Formal DAG verification of multi-step deliberative plans prior to execution",
    provenance: "live",
  },
  {
    measurementId: "M1.6-GraphWarm",
    title: "Neo4j Knowledge Graph Warm Fetch",
    measuredValue: "3.58 µs",
    benchmarkUnit: "microseconds (<0.004 ms)",
    conditions: "1,003 entities & 4,002 relations fetched with 300s TTL memory cache",
    provenance: "live",
  },
  {
    measurementId: "M1.6-GraphCold",
    title: "Neo4j Knowledge Graph Cold Query",
    measuredValue: "56.2 ms",
    benchmarkUnit: "milliseconds",
    conditions: "Full Cypher graph traversal over 1,003 un-cached entity nodes",
    provenance: "live",
  },
  {
    measurementId: "M1.6-GraphSeeding",
    title: "Neo4j Graph High-Volume Seeding",
    measuredValue: "0.91 s",
    benchmarkUnit: "seconds wall-clock",
    conditions: "Concurrent ingestion of 1,000 entity nodes and 1,998 relationship edges into graph DB",
    provenance: "live",
  },
  {
    measurementId: "M1.2-ConsolidationIdle",
    title: "Subconscious REM Consolidation (Idle)",
    measuredValue: "7.48 s",
    benchmarkUnit: "seconds wall-clock",
    conditions: "Extracts facts and updates Neo4j beliefs across 6 recent turns",
    provenance: "live",
  },
  {
    measurementId: "M1.2-ConsolidationVLM",
    title: "Subconscious REM Consolidation (VLM Load)",
    measuredValue: "10.08 s",
    benchmarkUnit: "seconds wall-clock",
    conditions: "Consolidation pass executed during continuous Moondream VLM inference",
    provenance: "live",
  },
  {
    measurementId: "M1.1-AudioBurst",
    title: "LiveKit Audio Frame Burst Delivery",
    measuredValue: "23.5 ms",
    benchmarkUnit: "milliseconds",
    conditions: "50 sequential 32kHz PCM audio frames published over NATS",
    provenance: "live",
  },
]

export const HARDWARE_MATRIX = [
  {
    platform: "Dedicated Home GPU (NVIDIA RTX 2060 Super 8GB)",
    profile: "Headless 24/7 Full Mesh (Linux Kernel 7.0 / Ubuntu 24.04)",
    llmInference: "Qwen 2.5 3B Verified Baseline (Qwen3-30B-A3B Target)",
    voiceEngine: "GPT-SoVITS 32kHz (CUDA)",
    ttftMs: "119.35 ms composed (39.95 ms isolated prompt eval)",
    totalTurnaroundMs: "120 - 180 ms",
    status: "Verified On-Premises Hardware",
  },
  {
    platform: "Google Colab / Cloud GPU (NVIDIA Tesla T4)",
    profile: "Full mesh + Hermes 3 (8B)",
    llmInference: "Hermes 3 8B (Ollama / CUDA)",
    voiceEngine: "GPT-SoVITS 32kHz (CUDA)",
    ttftMs: "61.9 ms (Measured)",
    totalTurnaroundMs: "160 - 220 ms",
    status: "Verified Cloud Telemetry",
  },
  {
    platform: "Apple Silicon M1 / M2 / M3 (16GB Unified)",
    profile: "Full Stack (Voice + Brain + Memory)",
    llmInference: "Llama 3.2 3B (Metal / MLX)",
    voiceEngine: "GPT-SoVITS (CPU / Metal)",
    ttftMs: "320 - 450 ms",
    totalTurnaroundMs: "680 - 950 ms",
    status: "Supported Local Baseline",
  },
  {
    platform: "NVIDIA RTX 3060 / 4060 (12GB VRAM + 16GB Host)",
    profile: "Full Stack + Vision Profile",
    llmInference: "Hermes 3 8B / Qwen 2.5 14B (CUDA)",
    voiceEngine: "GPT-SoVITS 32kHz (CUDA)",
    ttftMs: "50 - 90 ms",
    totalTurnaroundMs: "150 - 260 ms",
    status: "Ultra Low Latency Tier",
  },
  {
    platform: "Modern x86_64 CPU (16GB RAM, No GPU)",
    profile: "Heavy Mode (Local Whisper STT + Brain)",
    llmInference: "Llama 3.2 1B (AVX-512 / OpenVINO)",
    voiceEngine: "Bundled Pre-synthesized Reference",
    ttftMs: "450 - 650 ms",
    totalTurnaroundMs: "900 - 1400 ms",
    status: "Supported Baseline",
  },
  {
    platform: "Weak Laptop + Cloud Fallback (8GB RAM)",
    profile: "Light Mode (Claude 3.5 Sonnet Fallback)",
    llmInference: "Anthropic Claude API (Streaming)",
    voiceEngine: "Remote TTS or WebRTC Voice",
    ttftMs: "280 - 400 ms",
    totalTurnaroundMs: "600 - 850 ms",
    status: "Cloud Hybrid Tier",
  },
]

export const LATENCY_WATERFALL = [
  { step: "Speech Detection & VAD Cutoff", latencyMs: 15, agent: "stt-agent (Rust)", detail: "Energy-based thresholding & silero VAD" },
  { step: "Speculative Intent & Emotion", latencyMs: 135, agent: "SenseVoice (sherpa-onnx)", detail: "Early barge-in reflex & 7-class emotion classification" },
  { step: "Final Speech Transcription", latencyMs: 180, agent: "whisper.cpp (Rust)", detail: "High-precision word-level transcript generation" },
  { step: "Appraisal & Endocrine State", latencyMs: 4, agent: "brain_agent (Python)", detail: "PAD computation, boundary check, cortisol/dopamine update" },
  { step: "Deliberation & Intent MAUT", latencyMs: 12, agent: "brain_agent (Python)", detail: "Behavior tree traversal and candidate scoring" },
  { step: "LLM Time-To-First-Token (TTFT)", latencyMs: 62, agent: "Ollama (Hermes 3 8B)", detail: "Empirical streaming first token dispatch (61.9ms measured on Tesla T4)" },
  { step: "GPT-SoVITS 32kHz Synthesis", latencyMs: 160, agent: "voice-agent (Rust)", detail: "Streaming chunk synthesis with prosody trajectory & pause bias" },
  { step: "LiveKit WebRTC Transmission", latencyMs: 18, agent: "transport_agent (Python)", detail: "PCM audio frames + visemes data channel dispatch" },
]


// ── Measured Cognitive & Continuity Evaluations ─────────────────────────────
export interface BrainEvalGate {
  gateId: string
  phase: string
  title: string
  baselineOrBefore: string
  measuredResult: string
  provenance: string
  status: "Verified"
}

export const BRAIN_EVAL_GATES: BrainEvalGate[] = [
  {
    gateId: "Long-Horizon Recall",
    phase: "Memory Evaluation",
    title: "Long-Horizon Memory Recall (hit@3)",
    baselineOrBefore: "2–4% hit@3 on multi-turn recall prior to semantic+episodic consolidation",
    measuredResult: "0.69 worst-case / 0.91 mean hit@3",
    provenance: "Semantic + Episodic Multi-Turn Evaluation Suite",
    status: "Verified",
  },
  {
    gateId: "Fact Supersession",
    phase: "Consistency Suite",
    title: "Contradiction Supersession (Obsolete Fact Rate)",
    baselineOrBefore: "0.67 obsolete answer rate when user facts changed over time",
    measuredResult: "0.00 obsolete answer rate across supersession suite",
    provenance: "Bitemporal Contradiction Supersession Benchmark",
    status: "Verified",
  },
  {
    gateId: "Role Discipline (Qwen 2.5)",
    phase: "240-Turn Harness",
    title: "4-Gate Prompt-Discipline Harness — Qwen 2.5 (3B)",
    baselineOrBefore: "4-gate structured verification across 240 conversational turns",
    measuredResult: "240 / 240 non-empty & schema-valid responses; 0 example-copy failures",
    provenance: "240-Turn Structured Discipline Verification Run",
    status: "Verified",
  },
  {
    gateId: "Negative Baseline (Llama 3.2)",
    phase: "240-Turn Harness",
    title: "4-Gate Prompt-Discipline Harness — Llama 3.2 (3B)",
    baselineOrBefore: "Identical 240-turn 4-gate harness used as negative baseline",
    measuredResult: "151 / 240 suffered verbatim prompt example-copying (motivated strict role split)",
    provenance: "240-Turn Structured Discipline Negative Baseline",
    status: "Verified",
  },
]

// ── Next-Generation Architecture Targets (Unmeasured) ───────────────────────
export interface MindOnAChipTarget {
  issueRange: string
  subsystem: string
  plannedStack: string
  targetMetricOrBehavior: string
  measuredStatus: "Not yet measured — Planned Target"
}

export const MIND_ON_A_CHIP_TARGETS: MindOnAChipTarget[] = [
  {
    issueRange: "Phase A · Compute",
    subsystem: "Unified Offline / Private Compute Fabric",
    plannedStack: "Sealed 32–64 GB 3nm/2nm Silicon + LAN/direct user GPU box (zero cloud)",
    targetMetricOrBehavior: "Identical cognition offline or tethered to private GPU box; automatic routing",
    measuredStatus: "Not yet measured — Planned Target",
  },
  {
    issueRange: "Phase A · Role Split",
    subsystem: "Appraisal vs. Response Role Split",
    plannedStack: "mmBERT-small (140M) appraisal/router + Qwen3.5-9B (Q4_K_M) / Qwen3-30B-A3B",
    targetMetricOrBehavior: "Sub-15ms deterministic affect/intent classification decoupled from 9B/30B synthesis",
    measuredStatus: "Not yet measured — Planned Target",
  },
  {
    issueRange: "Phase A · Memory",
    subsystem: "Consolidated Persistence + Household Isolation",
    plannedStack: "Single PostgreSQL + pgvector + bitemporal facts (no SQLite fallback) with row-level isolation",
    targetMetricOrBehavior: "ACID-transactional episodic/semantic/working memory + geometric centroid/covariance lookup",
    measuredStatus: "Not yet measured — Planned Target",
  },
  {
    issueRange: "Phase B · Perception",
    subsystem: "Perceptual Vision Gate & Voice Pipeline",
    plannedStack: "24 fps native-RAM frame gate + Qwen3-VL-4B + Nemotron 3.5 ASR + Qwen3-TTS / VoxCPM2 + LS-EEND",
    targetMetricOrBehavior: "Zero disk writes for transient frames; speaker-diarized full-duplex voice",
    measuredStatus: "Not yet measured — Planned Target",
  },
  {
    issueRange: "Phase B · Plasticity",
    subsystem: "Sleep-Cycle DoRA Plasticity & WASI/CaMeL Sandbox",
    plannedStack: "Rolling DoRA adapters (rank 8/16, 3-gate promotion + circuit breaker) + Wasmtime/WASI + CaMeL",
    targetMetricOrBehavior: "Overnight skill/preference stabilization without catastrophic forgetting or unguarded tools",
    measuredStatus: "Not yet measured — Planned Target",
  },
]

// ── Historical Proof-of-Work Origin (IEEE ICoICI-2026 Paper Tables I-III) ───
export interface ProofOfWorkMetric {
  metric: string
  publishedValue: string
  scopeAndCaveat: string
  whatChangedSince: string
}

export const HNNA_PROOF_OF_WORK_METRICS: ProofOfWorkMetric[] = [
  {
    metric: "Edge Pipeline & IPC Latency (Paper Table II)",
    publishedValue: "1.92 ms IPC / 5.44 ms optimized (9.56 ms buffered, 0.99 W orchestrator)",
    scopeAndCaveat: "Excludes GPU/NPU LLM inference & audio synthesis; single-user prototype.",
    whatChangedSince: "Core affect dynamics and audio detection run sub-millisecond in Rust; next-gen routes across unified SoC + private GPU box.",
  },
  {
    metric: "100k-Memory Recall@5 & Latency (Paper Fig. 5 / Table I)",
    publishedValue: "87.5% Recall@5 at 1.07 ms (3-hop cached graph 0.197 ms)",
    scopeAndCaveat: "Static 100,000-memory corpus in early prototype simulation; third-party baselines calibrated from published literature.",
    whatChangedSince: "Evolved through 0.91 mean hit@3 multi-turn recall and 0.00 obsolete fact supersession toward consolidated PostgreSQL + pgvector bitemporal recall.",
  },
  {
    metric: "Theory of Mind MAE (Paper Table III / Fig. 4)",
    publishedValue: "0.032 valence MAE / 0.041 arousal MAE across 1,000 scenarios",
    scopeAndCaveat: "Single-session v1 prototype; no isolated subsystem ablations published.",
    whatChangedSince: "Paired with Brier-calibrated metacognitive abstention and strict 240-turn role-split discipline.",
  },
  {
    metric: "Speculative Barge-In & Intent Routing",
    publishedValue: "103.9 ms semantic stop latency (93.0% acc); 162.79 ms intent (85.7% acc)",
    scopeAndCaveat: "Evaluated with early Llama 3.2 (3B) / Whisper v1 prototype baseline.",
    whatChangedSince: "240-turn verification exposed verbatim prompt copying on Llama 3.2 (3B), driving our shift to Qwen 2.5 (3B) and decoupled mmBERT-small + Qwen 3.5.",
  },
]

export const PAPER_TABLE_I_TRAVERSAL = [
  { hops: 1, cachedMs: 0.164, uncachedMs: 1.25, stdDbMs: 8.50 },
  { hops: 2, cachedMs: 0.181, uncachedMs: 3.42, stdDbMs: 24.20 },
  { hops: 3, cachedMs: 0.197, uncachedMs: 8.85, stdDbMs: 84.60 },
]

export const PAPER_TABLE_II_LATENCIES = [
  { component: "Audio Ingest", optMs: "0.04", budgetMs: "5.00", status: "Passed" },
  { component: "DSP Feature Extraction", optMs: "0.04", budgetMs: "1.00", status: "Passed" },
  { component: "Soft-Attenuation Reflex", optMs: "0.02", budgetMs: "1.00", status: "Passed" },
  { component: "Text Segmentation", optMs: "0.16", budgetMs: "10.00", status: "Passed" },
  { component: "Threat Scan", optMs: "0.24", budgetMs: "2.00", status: "Passed" },
  { component: "Memory Search (Bounded)", optMs: "1.07", budgetMs: "8.00", status: "Passed" },
  { component: "State Appraisal", optMs: "0.06", budgetMs: "5.00", status: "Passed" },
  { component: "Temporal Modulation", optMs: "0.002", budgetMs: "1.00", status: "Passed" },
  { component: "End-to-End Orchestrator", optMs: "5.44", budgetMs: "15.00", status: "Passed" },
]

export const PAPER_TABLE_III_SOTA = [
  { model: "GPT-4o (Calibrated Proxy)", tomMae: "0.280", recallAt5: "65.6%", latencyMs: "~300", vocalCoherence: "—" },
  { model: "Claude 3.5 (Calibrated Proxy)", tomMae: "0.320", recallAt5: "65.6%", latencyMs: "~350", vocalCoherence: "—" },
  { model: "Standard RAG (Baseline Proxy)", tomMae: "0.380", recallAt5: "77.0%", latencyMs: "84.60", vocalCoherence: "74.3%" },
  { model: "HNNA v1 Prototype (IEEE ICoICI-2026)", tomMae: "0.032", recallAt5: "87.5%", latencyMs: "1.07", vocalCoherence: "94.4%–95.3%" },
]
