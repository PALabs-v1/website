"use client"

import React, { useState } from "react"
import { IEEE_PROOF_OF_WORK } from "@/lib/research-citations"

type CitationFormat = "ieee" | "bibtex" | "ris"

export function IeeeProofOfWorkCard({ compact = false }: { compact?: boolean }) {
  const [format, setFormat] = useState<CitationFormat>("ieee")
  const [copied, setCopied] = useState(false)

  const content =
    format === "ieee"
      ? IEEE_PROOF_OF_WORK.ieeeCitation
      : format === "bibtex"
        ? IEEE_PROOF_OF_WORK.bibtex
        : IEEE_PROOF_OF_WORK.ris

  const handleCopy = () => {
    navigator.clipboard.writeText(content)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div className="rounded-2xl border border-black/[0.08] bg-white p-6 md:p-8 space-y-4 shadow-2xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-black/[0.06] pb-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-widest">
            <span className="px-2 py-0.5 rounded bg-black/[0.05] text-black/70 font-semibold">
              Published Proof of Work
            </span>
            <span className="text-black/45">
              IEEE ICoICI-2026 · {IEEE_PROOF_OF_WORK.dates} · {IEEE_PROOF_OF_WORK.location}
            </span>
          </div>
          <h3 className="text-lg sm:text-xl font-light text-[#111]">
            {IEEE_PROOF_OF_WORK.title}
          </h3>
          <p className="text-xs text-black/50">
            {IEEE_PROOF_OF_WORK.authors.join(", ")} · pp. {IEEE_PROOF_OF_WORK.pages} · DOI{" "}
            <span className="font-mono text-black/70">{IEEE_PROOF_OF_WORK.doi}</span>
          </p>
        </div>

        <a
          href={IEEE_PROOF_OF_WORK.url}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 rounded-full border border-black/15 bg-[#fafaf8] text-xs font-medium text-black/80 hover:border-black/40 hover:text-black transition-colors whitespace-nowrap self-start sm:self-center"
        >
          IEEE Xplore ↗
        </a>
      </div>

      <p className="text-xs text-black/60 leading-relaxed bg-[#fafaf8] border border-black/[0.06] rounded-xl p-3.5">
        <strong className="text-black/80 font-medium">Provenance scope:</strong>{" "}
        {IEEE_PROOF_OF_WORK.evolutionSummary}
      </p>

      {!compact && (
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex gap-1.5">
              {(["ieee", "bibtex", "ris"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFormat(tab)}
                  className={`px-3 py-1 rounded-lg font-mono text-[10px] uppercase tracking-wider transition-colors ${
                    format === tab
                      ? "bg-[#111] text-white font-semibold"
                      : "bg-black/[0.04] text-black/55 hover:text-black"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="px-3 py-1 rounded-lg border border-black/10 bg-[#fafaf8] font-mono text-[10px] uppercase tracking-wider text-black/70 hover:text-black transition-colors"
            >
              {copied ? "✓ Copied" : `Copy ${format.toUpperCase()}`}
            </button>
          </div>
          <pre className="rounded-xl border border-black/[0.06] bg-[#fafaf8] p-3.5 text-[11px] font-mono text-black/75 overflow-x-auto leading-relaxed whitespace-pre-wrap break-words">
            {content}
          </pre>
        </div>
      )}
    </div>
  )
}
