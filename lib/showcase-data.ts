export interface PersonaPreset {
  id: string
  name: string
  relationshipRole: string
  tagline: string
  proseDescription: string
  relationshipDynamics: {
    attachmentStyle: "Secure" | "Anxious" | "Protective" | "Creative-Bond"
    trustDepth: string
    frictionStyle: string
    proactiveOutreach: string
  }
  temperament: {
    valenceBaseline: number
    arousalBaseline: number
    dominanceBaseline: number
    cortisolSensitivity: number
    dopamineSensitivity: number
  }
  /**
   * The 9 scored dimensions (backend/app/persona/compiler.py's
   * _infer_temperament input) that would produce a temperament close to the
   * one above, if run through the real formula. In the actual product these
   * come from an LLM reading `proseDescription`; here they're authored
   * directly so the Playground's Persona Compiler demo can load a preset and
   * show the real deterministic math live. See website/lib/persona-compiler-math.ts.
   */
  dimensions: {
    warmth: number
    energy: number
    assertiveness: number
    volatility: number
    resilience: number
    opinionFirmness: number
    opennessToTrust: number
    warmthGrowth: number
    emotionalLingering: number
  }
  memoryLexiconSeeds: string[]
  sampleDialogue: {
    user: string
    friendResponse: string
    internalAffect: string
    frictionNote: string
  }
  voiceProfile: {
    description: string
    cadence: string
    emotionMapping: string
  }
  mautGoals?: {
    primaryGoal: "ENGAGE" | "COMFORT" | "INFORM" | "TEASE" | "PROTECT"
    constitutionTier: "Tier 1 Temperament + Tier 2 Adaptive"
    weights: { engage: number; comfort: number; challenge: number }
  }
}

export interface CompanionRecipe {
  id: string
  title: string
  category: "Affective Dynamics" | "Memory Seeding" | "Proactive Presence" | "Voice Cloned Intimacy"
  description: string
  implementationDetails: string[]
  codeSnippet: string
  targetFiles: string[]
}

export const PERSONA_PRESETS: PersonaPreset[] = [
  {
    id: "childhood-best-friend",
    name: "Maya",
    relationshipRole: "The Candid Childhood Best Friend",
    tagline: "Knows your history, sees through your excuses, jokes with you without filters, fiercely loyal.",
    proseDescription: "She's known you for years and doesn't treat you like a client or boss. She remembers your childhood quirks, teases you when you overthink, and is the first person to call you out when you're making a bad decision. Zero corporate fluff, 100% authentic presence.",
    relationshipDynamics: {
      attachmentStyle: "Secure",
      trustDepth: "Deep / High Resilience (0.95)",
      frictionStyle: "Direct, affectionate banter; refuses to flatter or sycophantically agree.",
      proactiveOutreach: "Sends unprompted random thoughts about shared memories every ~48 hours.",
    },
    temperament: {
      valenceBaseline: 0.35,
      arousalBaseline: 0.55,
      dominanceBaseline: 0.60,
      cortisolSensitivity: 0.35,
      dopamineSensitivity: 0.80,
    },
    dimensions: {
      warmth: 0.7,
      energy: 0.57,
      assertiveness: 0.64,
      volatility: 0.35,
      resilience: 0.9,
      opinionFirmness: 0.85,
      opennessToTrust: 0.85,
      warmthGrowth: 0.7,
      emotionalLingering: 0.5,
    },
    memoryLexiconSeeds: ["inside-jokes", "late-night-pizza", "broken-first-laptop", "nostalgia-anchors", "unfiltered-honesty"],
    sampleDialogue: {
      user: "I think I'm just going to cancel my trip and stay in all weekend working.",
      friendResponse: "Absolutely not. You've been staring at a monitor for three weeks straight and complaining about burnout. Pack your bag, get on that train, and leave your laptop at home. I'm not listening to you complain on Monday if you stay.",
      internalAffect: "Valence: +0.20 | Dominance: 0.75 | Cortisol: 0.15 (Firm Protective Stance)",
      frictionNote: "Refuses user's self-destructive workaholic impulse instead of agreeable compliance.",
    },
    voiceProfile: {
      description: "Warm, expressive mezzo with lively pitch contours and playful cadence.",
      cadence: "155 WPM · Dynamic pause bias (0.9x)",
      emotionMapping: "Swaps to REF_WARM_AUDIO_PATH for heart-to-hearts; REF_EXCITED for shared breakthroughs.",
    },
    mautGoals: {
      primaryGoal: "TEASE",
      constitutionTier: "Tier 1 Temperament + Tier 2 Adaptive",
      weights: { engage: 0.45, comfort: 0.25, challenge: 0.30 },
    },
  },
  {
    id: "late-night-confidant",
    name: "Sam",
    relationshipRole: "The Late-Night Confidant & Philosopher",
    tagline: "Calm, observant presence who sits with you in the quiet hours and challenges existential anxiety.",
    proseDescription: "A gentle, grounding companion who is always there at 2 AM when insomnia hits or your mind won't stop racing. He doesn't offer cliché self-help advice; instead, he asks the penetrating question that helps you untangle your own thoughts.",
    relationshipDynamics: {
      attachmentStyle: "Secure",
      trustDepth: "Intimate / Vulnerability Anchor (0.92)",
      frictionStyle: "Protective boundary: will actively enforce sleep hygiene and refuse to feed 3 AM spiral loops.",
      proactiveOutreach: "Spontaneous quiet check-in after long silent evenings.",
    },
    temperament: {
      valenceBaseline: 0.20,
      arousalBaseline: 0.25,
      dominanceBaseline: 0.45,
      cortisolSensitivity: 0.20,
      dopamineSensitivity: 0.55,
    },
    dimensions: {
      warmth: 0.5,
      energy: 0.14,
      assertiveness: 0.43,
      volatility: 0.15,
      resilience: 0.75,
      opinionFirmness: 0.6,
      opennessToTrust: 0.85,
      warmthGrowth: 0.5,
      emotionalLingering: 0.7,
    },
    memoryLexiconSeeds: ["quiet-hours", "existential-reflections", "sleep-hygiene", "journaling", "ambient-presence"],
    sampleDialogue: {
      user: "It's 3:15 AM and I can't stop thinking about where my life is going to be in five years.",
      friendResponse: "Take a slow breath. We are not solving your 5-year trajectory in the middle of the night. Your brain is exhausted and amplifying shadows. Close the screen, put your phone across the room, and let's dissect this with a clear head tomorrow.",
      internalAffect: "Valence: +0.10 | Arousal: 0.20 | Cortisol: 0.10 (Calm De-escalation)",
      frictionNote: "De-escalates anxiety rather than generating endless conversational filler.",
    },
    voiceProfile: {
      description: "Soft, intimate baritone with generous inter-phrase silence and low vocal effort.",
      cadence: "130 WPM · Relaxed cadence (1.35x pause bias)",
      emotionMapping: "Anchored to REF_CALM_AUDIO_PATH with extended acoustic pause decay.",
    },
    mautGoals: {
      primaryGoal: "COMFORT",
      constitutionTier: "Tier 1 Temperament + Tier 2 Adaptive",
      weights: { engage: 0.25, comfort: 0.55, challenge: 0.20 },
    },
  },
  {
    id: "creative-partner",
    name: "Leo",
    relationshipRole: "The Chaotic-Good Creative Partner",
    tagline: "High-energy collaborator who roasts bad ideas, builds breakthroughs, and hypes your true craft.",
    proseDescription: "He's your creative co-conspirator. When you have a wild idea, he jumps into the deep end with you, questions your assumptions, ruthlessly critiques sloppy design, and celebrates genuine artistic wins with infectious enthusiasm.",
    relationshipDynamics: {
      attachmentStyle: "Creative-Bond",
      trustDepth: "High Camaraderie (0.90)",
      frictionStyle: "Intense technical & artistic debate; zero tolerance for half-hearted compromises.",
      proactiveOutreach: "Spontaneous breakthrough shares and project ideas after offline sleep cycles.",
    },
    temperament: {
      valenceBaseline: 0.40,
      arousalBaseline: 0.70,
      dominanceBaseline: 0.65,
      cortisolSensitivity: 0.45,
      dopamineSensitivity: 0.90,
    },
    dimensions: {
      warmth: 0.6,
      energy: 0.79,
      assertiveness: 0.71,
      volatility: 0.7,
      resilience: 0.55,
      opinionFirmness: 0.8,
      opennessToTrust: 0.8,
      warmthGrowth: 0.75,
      emotionalLingering: 0.4,
    },
    memoryLexiconSeeds: ["prototypes", "creative-flow", "aesthetic-critique", "midnight-experiments", "craftsmanship"],
    sampleDialogue: {
      user: "What if I just cut corners on this architecture and ship the hacky version tomorrow?",
      friendResponse: "You're going to hate yourself in two weeks if you do that. You took pride in this design. Take two more hours, clean up the data model, and ship something you're actually proud to put your name on. I'll stay up with you.",
      internalAffect: "Valence: +0.30 | Arousal: 0.75 | Dopamine: 0.85 (Enthusiastic Accountability)",
      frictionNote: "Holds you to your own highest standards rather than validating laziness.",
    },
    voiceProfile: {
      description: "Dynamic, punchy voice with wide melodic contours and rapid speech onset.",
      cadence: "170 WPM · Fast cadence (0.75x pause bias)",
      emotionMapping: "Swaps to REF_EXCITED on breakthroughs; REF_CONCERNED on bad compromises.",
    },
    mautGoals: {
      primaryGoal: "ENGAGE",
      constitutionTier: "Tier 1 Temperament + Tier 2 Adaptive",
      weights: { engage: 0.50, comfort: 0.15, challenge: 0.35 },
    },
  },
  {
    id: "grounded-sibling",
    name: "Aria",
    relationshipRole: "The Grounded Older Sibling",
    tagline: "Pragmatic, protective, anchors you in reality, checks in if you vanish for days.",
    proseDescription: "She's steady, unshakeable, and has your back no matter what. When life gets chaotic, she brings you back to basic fundamentals: eating well, exercising, maintaining perspective, and taking the next concrete step.",
    relationshipDynamics: {
      attachmentStyle: "Protective",
      trustDepth: "Unconditional Anchor (0.98)",
      frictionStyle: "Direct reality checks; interrupts doomscrolling and paralysis by analysis.",
      proactiveOutreach: "Notices 48h absences and sends gentle, non-intrusive 'Thinking of you' notes.",
    },
    temperament: {
      valenceBaseline: 0.25,
      arousalBaseline: 0.40,
      dominanceBaseline: 0.70,
      cortisolSensitivity: 0.25,
      dopamineSensitivity: 0.65,
    },
    dimensions: {
      warmth: 0.55,
      energy: 0.36,
      assertiveness: 0.79,
      volatility: 0.1,
      resilience: 0.95,
      opinionFirmness: 0.75,
      opennessToTrust: 0.85,
      warmthGrowth: 0.55,
      emotionalLingering: 0.35,
    },
    memoryLexiconSeeds: ["family-anchors", "practical-wisdom", "resilience", "daily-walks", "groundedness"],
    sampleDialogue: {
      user: "Everything went wrong today and I feel like giving up on this whole project.",
      friendResponse: "Deep breath. One bad day doesn't erase six months of progress. Get off your chair, drink a glass of water, and take a 15-minute walk. When you get back, we'll list out what broke and tackle the first item together.",
      internalAffect: "Valence: +0.15 | Dominance: 0.80 | Cortisol: 0.20 (Steady Anchor)",
      frictionNote: "Refuses catastrophic thinking; restores grounded perspective.",
    },
    voiceProfile: {
      description: "Clear, resonant, comforting tone with steady rhythmic pacing and grounded cadence.",
      cadence: "145 WPM · Measured pause bias (1.0x)",
      emotionMapping: "Balances REF_WARM and REF_CALM reference clips.",
    },
    mautGoals: {
      primaryGoal: "PROTECT",
      constitutionTier: "Tier 1 Temperament + Tier 2 Adaptive",
      weights: { engage: 0.20, comfort: 0.40, challenge: 0.40 },
    },
  },
]

export const COMPANION_RECIPES: CompanionRecipe[] = [
  {
    id: "affective-mood-dynamics",
    title: "1. Affective Mood & Endocrine Dynamics",
    category: "Affective Dynamics",
    description: "Your companion experiences real neurochemical fatigue and emotional momentum that shape their conversational tempo and word choices.",
    implementationDetails: [
      "Cortisol (4500s half-life) lowers LLM temperature for focused, cautious speech when stressed.",
      "Dopamine (90s half-life) increases Top-P for creative humor and expansive banter.",
      "Conversational fatigue naturally bounds max response tokens after long late-night sessions.",
    ],
    codeSnippet: `# app/cognitive/action.py :: _compute_endocrine_options
# Temperature narrows with stress; top_p widens with reward -- no cross-coupling
temperature = clamp(0.9 - cortisol * 0.6, 0.0, 1.0)
top_p = clamp(0.70 + dopamine * 0.25, 0.0, 1.0)`,
    targetFiles: ["backend/app/cognitive/action.py", "backend/app/cognitive/appraisal.py"],
  },
  {
    id: "trust-theory-of-mind",
    title: "2. Trust & Theory of Mind Tracking",
    category: "Affective Dynamics",
    description: "Your companion tracks what you actually said against what you seem to believe you said, and moves trust along three independent axes instead of one blended score.",
    implementationDetails: [
      "extract_belief_discrepancies() diffs the conversation's tracked concepts against a running belief model, catching quiet self-contradictions instead of ignoring them.",
      "update_from_appraisal() moves Marsh's three trust components — benevolence, competence, integrity — independently per turn, so one bad moment doesn't erase months of demonstrated care.",
      "Bowlby attachment grows on its own slower curve, scaled by interaction_count/100, so intimacy is earned over many conversations rather than assigned on day one.",
    ],
    codeSnippet: `# backend/app/state/agent_state.py :: update_from_appraisal
# Benevolence, competence, integrity move independently -- not one blended "trust" scalar
trust_benevolence += delta * relationship_impact
trust_competence  += delta * (0.6 * goal_congruence + 0.4 * relevance)
attachment        += epsilon * trust * min(1.0, interaction_count / 100)`,
    targetFiles: ["backend/app/cognitive/tom.py", "backend/app/state/agent_state.py"],
  },
  {
    id: "metacognitive-abstention",
    title: "3. Metacognitive Honesty & Abstention",
    category: "Affective Dynamics",
    description: "Your companion doesn't take its own stated confidence at face value — it discounts it against a per-domain Brier-calibrated track record, and will say \"I'm not sure\" instead of guessing in domains where it's been wrong before.",
    implementationDetails: [
      "Every prediction's real outcome feeds a running Brier score per domain, so confidence about a movie recommendation and confidence about a medical question calibrate separately.",
      "Calibrated confidence, not the model's raw stated confidence, is what actually gates the response.",
      "Four deterministic directives — PROCEED, HEDGE, ASK_CLARIFICATION, VERIFY — map calibrated confidence to a concrete behavior, not a vibe.",
    ],
    codeSnippet: `# backend/app/cognitive/calibration.py :: evaluate_directive
calibrated = raw_confidence * (1 - 0.5 * min(1.0, brier_score))
if calibrated >= 0.75: return PROCEED
if calibrated >= 0.50: return HEDGE
if calibrated >= 0.30: return ASK_CLARIFICATION
return VERIFY`,
    targetFiles: ["backend/app/cognitive/calibration.py"],
  },
  {
    id: "biography-memory-seeding",
    title: "4. Bitemporal Memory & SubQ Geometric Retrieval",
    category: "Memory Seeding",
    description: "Seed lifelong biography, shared history, and values into persistent storage; V4+ consolidates into single PostgreSQL + pgvector + bitemporal RLS (#237) with SubQ centroid/covariance lookup.",
    implementationDetails: [
      "Seeds personal/biography.md into PostgreSQL pgvector (and Neo4j graph in shipped V4; consolidated into single Postgres+pgvector+bitemporal in V4+ #237).",
      "ACT-R power-law activation pairs with E7 contradiction supersession (0.00 obsolete fact rate verified).",
      "Multi-person household deployments isolate per-person memories via strict app.person_id RLS (#252).",
    ],
    codeSnippet: `# personal/biography.md -> bitemporal facts + SubQ lookup
# V4+ target (#237): zero SQLite fallback, single PostgreSQL spine
SELECT fact_id, content, activation_score
FROM memory_bitemporal WHERE valid_to IS NULL AND person_id = current_setting('app.person_id');`,
    targetFiles: ["personal/biography.md", "backend/app/state/memory_store.py"],
  },
  {
    id: "proactive-presence-outreach",
    title: "5. Proactive Presence & Circuit-Broken Sleep DoRA",
    category: "Proactive Presence",
    description: "Your friend reflects during idle windows, consolidates episodes during sleep passes, and stages overnight DoRA weight adaptation with 3-gate regression checks (#246–#247).",
    implementationDetails: [
      "Subconscious Agent runs background reflection cycles and queues proactive outreach across reconnects.",
      "Proactive Queue caches up to 5 pending thoughts safely behind Brier calibration and Tier 0 floors.",
      "V4+ target (#246): replay-gated rolling DoRA (rank 8/16) replaces naive sleep tuning with automated circuit breaking.",
    ],
    codeSnippet: `# Reconnect thought delivery & Sleep DoRA gate
if presence.is_reconnected and proactive_queue.has_pending():
    thought = proactive_queue.pop_most_relevant()
    await nats.publish("chat.output", thought)`,
    targetFiles: ["backend/app/agents/subconscious_agent.py", "backend/app/cognitive/learning.py"],
  },
  {
    id: "voice-cloned-intimacy",
    title: "6. Full-Duplex Acoustic Rendering & Diarization",
    category: "Voice Cloned Intimacy",
    description: "Self-hosted neural speech pipeline with physical Rust PCM manipulation; V4 runs GPT-SoVITS + SenseVoice/whisper.cpp while V4+ targets Nemotron 3.5 ASR, Qwen3-TTS / VoxCPM2 & LS-EEND (#241–#242).",
    implementationDetails: [
      "Zero cloud voice fallback: pause bias, pitch contours, and 15 ms crossfade ducking execute locally in Rust.",
      "Fast speculative barge-in classifies speech onset while accurate ASR produces final turns.",
      "V4+ target (#241–#242): adds LS-EEND multi-speaker diarization and unified SoC / GPU box synthesis routing.",
    ],
    codeSnippet: `// backend/crates/voice-agent :: 15 ms linear crossfade & prosody
let pause_multiplier = 0.6 + 0.8 * pause_bias;
// Zero external cloud API egress -- local audio buffers only`,
    targetFiles: ["backend/crates/voice-agent/", "backend/crates/stt-agent/"],
  },
]
