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
            background: "#ffffff",
            primaryColor: "#fafaf8",
            primaryTextColor: "#111111",
            primaryBorderColor: "#d4d4d0",
            secondaryColor: "#ffffff",
            secondaryTextColor: "#262626",
            secondaryBorderColor: "#e5e5e0",
            tertiaryColor: "#f5f4f0",
            tertiaryTextColor: "#111111",
            lineColor: "#525252",
            textColor: "#111111",
            mainBkg: "#ffffff",
            nodeBorder: "#d4d4d0",
            clusterBkg: "#fafaf8",
            clusterBorder: "#e5e5e0",
            edgeLabelBackground: "#ffffff",
            actorBkg: "#ffffff",
            actorBorder: "#d4d4d0",
            actorTextColor: "#111111",
            actorLineColor: "#a3a3a3",
            signalColor: "#111111",
            signalTextColor: "#111111",
            labelBoxBkgColor: "#ffffff",
            labelBoxBorderColor: "#d4d4d0",
            noteBkgColor: "#fafaf8",
            noteBorderColor: "#d4d4d0",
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
      <div className="mb-4 rounded-2xl border border-black/[0.08] bg-white p-4 text-xs text-black/60">
        Diagram preview unavailable ({error}).
      </div>
    )
  }

  if (!svg) {
    return <div className="mb-4 h-36 animate-pulse rounded-2xl border border-black/[0.08] bg-white" />
  }

  return (
    <div
      className="mb-6 flex justify-center overflow-x-auto rounded-2xl border border-black/[0.08] bg-white p-6 shadow-2xs [&_svg]:max-w-full [&_svg]:h-auto"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  )
}
