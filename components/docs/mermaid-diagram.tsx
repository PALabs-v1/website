"use client"

import { useEffect, useId, useState } from "react"

export function MermaidDiagram({ chart }: { chart: string }) {
  const rawId = useId().replace(/:/g, "")
  const [svg, setSvg] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false

    import("mermaid")
      .then(async (mod) => {
        const mermaid = mod.default
        mermaid.initialize({
          startOnLoad: false,
          theme: "base",
          securityLevel: "loose",
          fontFamily: '"IBM Plex Sans", system-ui, sans-serif',
          themeVariables: {
            background: "#fafaf8",
            primaryColor: "#F5F4F0",
            primaryTextColor: "#111111",
            primaryBorderColor: "#d6d3cb",
            secondaryColor: "#fafaf8",
            secondaryTextColor: "#262626",
            secondaryBorderColor: "#e2dfd7",
            tertiaryColor: "#F5F4F0",
            tertiaryTextColor: "#111111",
            lineColor: "#6b6860",
            textColor: "#111111",
            mainBkg: "#F5F4F0",
            nodeBorder: "#d6d3cb",
            clusterBkg: "#F5F4F0",
            clusterBorder: "#d6d3cb",
            edgeLabelBackground: "#fafaf8",
            actorBkg: "#F5F4F0",
            actorBorder: "#d6d3cb",
            actorTextColor: "#111111",
            actorLineColor: "#a8a49c",
            signalColor: "#111111",
            signalTextColor: "#111111",
            labelBoxBkgColor: "#F5F4F0",
            labelBoxBorderColor: "#d6d3cb",
            noteBkgColor: "#fafaf8",
            noteBorderColor: "#d6d3cb",
            noteTextColor: "#111111",
          },
        })
        const { svg: rendered } = await mermaid.render(`mermaid-${rawId}`, chart)
        if (!cancelled) setSvg(rendered)
      })
      .catch((e) => {
        if (!cancelled) setError(e instanceof Error ? e.message : "Failed to render diagram")
      })

    return () => {
      cancelled = true
    }
  }, [chart, rawId])

  if (error) {
    return (
      <div className="mb-4 rounded-xl border border-black/[0.08] bg-[#fafaf8] p-4 text-xs text-black/60">
        Diagram preview unavailable ({error}).
      </div>
    )
  }

  if (!svg) {
    return <div className="mb-4 h-36 animate-pulse rounded-xl border border-black/[0.07] bg-[#fafaf8]" />
  }

  return (
    <div
      className="mb-6 flex justify-center overflow-x-auto rounded-2xl border border-black/[0.08] bg-[#fafaf8] p-6 shadow-2xs [&_svg]:max-w-full [&_svg]:h-auto"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  )
}
