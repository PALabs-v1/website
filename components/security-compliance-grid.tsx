"use client"

import React from "react"

const SECURITY_PILLARS = [
  {
    title: "Unified Offline / Private Fabric",
    tag: "ZERO CLOUD",
    desc: "Current runtime binds locally with zero external egress. Next-generation Mind-on-a-Chip connects portable 32–64 GB silicon and private GPU servers over LAN/direct link with zero internet dependency.",
    benefit: "Conversation text, 24 fps transient frames, audio, and memories never leave your premise.",
  },
  {
    title: "Least-Privilege Bus & Row Isolation",
    tag: "HOUSEHOLD ISOLATION",
    desc: "Internal services use scoped topic permissions today, evolving into consolidated PostgreSQL + pgvector with strict per-person row isolation and zero legacy SQLite fallback.",
    benefit: "Protects multi-person household timelines and keeps subsystems tightly bounded.",
  },
  {
    title: "WebAssembly + Data-Taint Sandbox",
    tag: "PLANNED SANDBOX",
    desc: "Replaces unguarded tool calls with capability-isolated WebAssembly execution and control-flow/data-taint separation (CaMeL) before any external side effect executes.",
    benefit: "Stops prompt-injected inputs from exfiltrating private state or mutating local files.",
  },
  {
    title: "Immutable Floor & Hardware Mute LED",
    tag: "CONSTITUTIONAL",
    desc: "Non-overridable ethical and honesty boundaries sit beneath every prompt, backed on reference silicon by a physically wired microphone mute LED and split user-held encryption keys.",
    benefit: "Verifiable refusal integrity alongside physical acoustic privacy.",
  },
  {
    title: "Portable Encrypted Archives",
    tag: "PORTABILITY",
    desc: "Single-command encrypted snapshots capture memories, relational graphs, and identity history cleanly — migrating toward unified bitemporal Postgres backups.",
    benefit: "Zero vendor lock-in with complete cross-machine recovery.",
  },
  {
    title: "Permissive MIT Open-Core",
    tag: "OPEN SOURCE",
    desc: "Full transparency under the MIT license with public evaluation benchmarks, security testing, and transparent release provenance.",
    benefit: "Inspect, audit, compile, and extend every cognitive guarantee yourself.",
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
