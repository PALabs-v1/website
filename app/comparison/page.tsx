"use client"

import React, { useState } from "react"
import { MobileNav } from "@/components/mobile-nav"
import { SiteFooter } from "@/components/site-footer"
import { COMPARISON_DATA, ARCHITECTURE_EVOLUTION } from "@/lib/comparison-data"
import { IEEE_PROOF_OF_WORK } from "@/lib/research-citations"

const CATEGORIES = ["All", "Privacy", "Psychology", "Architecture", "Extensibility"] as const

export default function ComparisonPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All")

  const filteredRows = COMPARISON_DATA.filter(
    (row) => selectedCategory === "All" || row.category === selectedCategory
  )

  return (
    <div className="bg-[#F5F4F0] text-[#111] min-h-screen font-sans antialiased">
      <MobileNav />

      <main className="max-w-6xl mx-auto px-6 md:px-12 pt-36 pb-24 space-y-12">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs text-black/40">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
            Architectural & Ethical Comparison
          </div>
          <h1 className="text-4xl sm:text-5xl font-light tracking-tight text-[#111] mb-4" style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}>
            Why AI Friend vs Cloud Assistants
          </h1>
          <p className="text-base text-black/50 leading-relaxed">
            An objective architectural breakdown comparing our local-first Brain V4 cognitive runtime — and its locked Mind-on-a-Chip V4+ roadmap targets (D-107, #230–#262) — against hosted commercial APIs and cloud character bots.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 pb-4 border-b border-black/[0.08]">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-xl text-xs transition-all ${
                selectedCategory === cat
                  ? "bg-[#111] text-white shadow-2xs font-medium"
                  : "bg-white text-black/60 border border-black/[0.06] hover:bg-black/[0.04]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto rounded-2xl border border-black/[0.08] bg-white shadow-sm">
          <table className="w-full text-left text-xs font-sans">
            <thead className="bg-[#fafaf8] border-b border-black/[0.06] text-[10px] font-mono uppercase text-black/40 tracking-wider">
              <tr>
                <th className="p-4 min-w-[180px]">Feature Dimension</th>
                <th className="p-4 min-w-[220px] bg-black/[0.02] border-x border-black/[0.06] text-black/90 font-semibold">
                  AI Friend (Local-First)
                </th>
                <th className="p-4 min-w-[180px]">Character.ai</th>
                <th className="p-4 min-w-[180px]">OpenAI Realtime</th>
                <th className="p-4 min-w-[180px]">Hume AI (EVI)</th>
                <th className="p-4 min-w-[180px]">ElevenLabs Agents</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.04] text-black/70">
              {filteredRows.map((row) => (
                <tr key={row.dimension} className="hover:bg-black/[0.01] transition-colors">
                  <td className="p-4 font-medium text-black/90 align-top">
                    {row.dimension}
                    <span className="block text-[9px] font-mono text-black/35 mt-1 uppercase">
                      {row.category}
                    </span>
                  </td>
                  <td className="p-4 bg-emerald-50/25 border-x border-black/[0.06] text-black/90 font-medium align-top leading-relaxed">
                    {row.aiFriend}
                  </td>
                  <td className="p-4 align-top leading-relaxed text-black/55">{row.characterAi}</td>
                  <td className="p-4 align-top leading-relaxed text-black/55">{row.openAiRealtime}</td>
                  <td className="p-4 align-top leading-relaxed text-black/55">{row.humeEvi}</td>
                  <td className="p-4 align-top leading-relaxed text-black/55">{row.elevenLabsAgents}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Architecture Evolution: IEEE Proof of Work -> Brain V4 -> V4+ Target */}
        <section className="space-y-5 pt-4">
          <div className="border-b border-black/[0.08] pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-black/40">System Lineage</span>
              <h2 className="text-2xl font-light text-[#111] mt-1">Paper Proof-of-Work → Brain V4 → Mind-on-a-Chip V4+</h2>
              <p className="text-xs text-black/50 mt-1">
                Our{" "}
                <a href={IEEE_PROOF_OF_WORK.url} target="_blank" rel="noopener noreferrer" className="underline">
                  IEEE ICoICI-2026 paper
                </a>{" "}
                validates the initial v1 prototype; every core subsystem has since been hardened or redesigned below.
              </p>
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-black/[0.08] bg-white shadow-sm">
            <table className="w-full text-left text-xs font-sans">
              <thead className="bg-[#fafaf8] border-b border-black/[0.06] text-[10px] font-mono uppercase text-black/40 tracking-wider">
                <tr>
                  <th className="p-4 min-w-[160px]">Layer</th>
                  <th className="p-4 min-w-[200px]">ICoICI-2026 (Proof of Work)</th>
                  <th className="p-4 min-w-[220px] bg-emerald-50/30 border-x border-black/[0.06] text-emerald-900">Brain V4 (Shipped)</th>
                  <th className="p-4 min-w-[240px]">Mind-on-a-Chip V4+ (Target)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.04] text-black/70">
                {ARCHITECTURE_EVOLUTION.map((row) => (
                  <tr key={row.layer} className="hover:bg-black/[0.01] transition-colors">
                    <td className="p-4 font-medium text-black/90 align-top">{row.layer}</td>
                    <td className="p-4 align-top text-black/50 leading-relaxed">{row.publishedPaperHnna}</td>
                    <td className="p-4 bg-emerald-50/20 border-x border-black/[0.06] text-black/85 align-top leading-relaxed">
                      {row.shippedBrainV4}
                    </td>
                    <td className="p-4 align-top text-amber-900 leading-relaxed">{row.mindOnAChipTarget}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
