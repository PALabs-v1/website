"use client"

import React from "react"

const SECURITY_PILLARS = [
  {
    title: "Unified Offline / Private Fabric",
    tag: "ZERO CLOUD",
    desc: "Current runtime binds all stores & Ollama/LiveKit to 127.0.0.1. Mind-on-a-Chip V4+ connects sealed 32–64 GB local silicon and user GPU boxes over LAN/direct link with zero internet dependency.",
    benefit: "Conversation text, 24 fps transient frames, audio, and vectors never leave your premise.",
  },
  {
    title: "NATS RBAC + Postgres RLS",
    tag: "LEAST PRIVILEGE",
    desc: "Scoped NATS JetStream agent ACLs today; V4+ (#237, #252) consolidates persistence into PostgreSQL + pgvector with strict app.person_id Row-Level Security and zero SQLite fallback.",
    benefit: "Isolates multi-person household memories and restricts agent bus capabilities.",
  },
  {
    title: "Wasmtime / WASI + CaMeL Sandbox",
    tag: "V4+ TARGET (#254)",
    desc: "Replaces unguarded script/tool calls with Wasmtime/WASI capability isolation and CaMeL control-flow vs. data-taint tracking before any external side effect executes.",
    benefit: "Stops prompt-injected tools from exfiltrating local state or mutating host files.",
  },
  {
    title: "Immutable Floor & Hardware Mute LED",
    tag: "CONSTITUTIONAL",
    desc: "Tier 0 ethical and honesty boundaries are compiled below user prompts, backed in V4+ (#258) by a physically wired microphone mute LED and Shamir user-held key custody.",
    benefit: "Verifiable refusal integrity plus physical acoustic privacy.",
  },
  {
    title: "Portable Encrypted Snapshots",
    tag: "PORTABILITY",
    desc: "Single-command local export captures database, graph/vector, and endocrine snapshots — migrating cleanly to Mind-on-a-Chip consolidated bitemporal archives.",
    benefit: "Zero vendor lock-in with complete workstation/device disaster recovery.",
  },
  {
    title: "Permissive MIT Open-Core",
    tag: "OPEN SOURCE",
    desc: "Full transparency under the MIT license with public Brain V4 eval harnesses (D-101, D-105), DECISION_LOG.md, and hardware telemetry.",
    benefit: "Inspect, audit, compile, and extend every cognitive invariant yourself.",
  },
]

export function SecurityComplianceGrid() {
  return (
    <div className="rounded-2xl border border-black/[0.08] bg-white p-6 md:p-8 shadow-sm">
      <div className="mb-6 pb-6 border-b border-black/[0.06]">
        <span className="text-[10px] font-mono uppercase tracking-widest text-black/40 bg-black/[0.04] px-2.5 py-1 rounded-full">
          Data Sovereignty
        </span>
        <h3 className="text-2xl font-light tracking-tight mt-2 text-[#111]">
          Security, Privacy & Local Confinement
        </h3>
        <p className="text-xs text-black/45 mt-1">
          Designed for developers and researchers who demand verified local containment without cloud data leaks.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {SECURITY_PILLARS.map((p) => (
          <div key={p.title} className="p-5 rounded-xl border border-black/[0.06] bg-[#fafaf8] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-[9px] uppercase tracking-wider text-black/40 bg-black/[0.04] px-2 py-0.5 rounded">
                  {p.tag}
                </span>
              </div>
              <h4 className="text-base font-light text-black/90 mb-2">{p.title}</h4>
              <p className="text-xs text-black/50 leading-relaxed mb-4">{p.desc}</p>
            </div>
            <div className="pt-3 border-t border-black/[0.04] text-[11px] text-emerald-700/90 font-medium">
              ✓ {p.benefit}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
