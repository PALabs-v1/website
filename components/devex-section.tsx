"use client"

import { useState, useEffect } from "react"

const STEPS = [
  {
    num: "01",
    title: "Role-Split Appraisal",
    desc: "Fast classification separated from generator weights (D-105)",
    file: "contracts/appraisal_split.py",
    lang: "python",
    code: [
      { type: "comment", text: "# Brain V4 verified: qwen2.5:3b passed 240/240 (llama3.2:3b copied examples 151/240)" },
      { type: "command", text: "intent, affect = mmbert_small_140m.classify(utterance, pad_state)" },
      { type: "gap" },
      { type: "comment", text: "# Synthesis never sees raw prompt-copying templates" },
      { type: "command", text: "action = ma_utility_deliberate(intent, affect, memory_hits)" },
      { type: "gap" },
      { type: "output", text: "appraisal.latency  ~4–15 ms (decoupled from response generation)" },
      { type: "success", text: "✓ 240 / 240 schema-clean turns verified in D-105 harness" },
    ],
  },
  {
    num: "02",
    title: "Unified Compute Fabric",
    desc: "Offline silicon and private home GPU share one contract (D-107)",
    file: "fabric/topology.yaml",
    lang: "yaml",
    code: [
      { type: "comment", text: "# D-107: Offline SoC & Private GPU Box are not separate modes" },
      { type: "command", text: "soc_node: sealed 32–64 GB 3nm/2nm (Qwen3.5-9B Q4_K_M default)" },
      { type: "command", text: "lan_gpu_box: optional direct-linked host (Qwen3-30B-A3B-Instruct-2507)" },
      { type: "gap" },
      { type: "output", text: "wan_dependency: none  # identical cognition offline or tethered" },
      { type: "success", text: "✓ zero cloud API fallback required for core loop" },
    ],
  },
  {
    num: "03",
    title: "Bitemporal Postgres Spine",
    desc: "Single transactional store with SubQ lookup & RLS (#237, #252)",
    file: "sql/bitemporal_memory.sql",
    lang: "sql",
    code: [
      { type: "comment", text: "# Single PostgreSQL + pgvector spine — zero SQLite fallback" },
      { type: "command", text: "SELECT id, content, act_r_score + subq_mahalanobis(vec, mu, sigma)" },
      { type: "command", text: "FROM memory_bitemporal WHERE valid_to IS NULL" },
      { type: "command", text: "  AND person_id = current_setting('app.person_id')::uuid;" },
      { type: "gap" },
      { type: "output", text: "E7 supersession gate: 0.00 obsolete fact rate verified in Brain V2" },
      { type: "success", text: "✓ multi-person household isolation enforced at row level" },
    ],
  },
  {
    num: "04",
    title: "Perceptual Gate & Sleep DoRA",
    desc: "24 fps RAM-only vision, WASI sandbox & circuit-broken plasticity",
    file: "cognitive/sleep_dora.py",
    lang: "python",
    code: [
      { type: "comment", text: "# #243: 24 fps ring buffer lives strictly in native RAM (0 disk writes)" },
      { type: "command", text: "if frame_gate.salient(): emit_descriptor(qwen3_vl_4b(ring_ram))" },
      { type: "gap" },
      { type: "comment", text: "# #246–#247 & #254: Overnight DoRA + Wasmtime/WASI & CaMeL taint gate" },
      { type: "command", text: "promote_dora(rank=8, gates=[replay, safety, calibration], circuit_breaker=True)" },
      { type: "gap" },
      { type: "success", text: "✓ Planned V4+ pipeline (#243, #246–#247, #254) — not yet measured" },
    ],
  },
]

function CodeLine({ line }: { line: (typeof STEPS)[0]["code"][0] }) {
  if (line.type === "gap") return <div className="h-3" />
  if (line.type === "comment") return <div className="text-[#9ca3af]">{line.text}</div>
  if (line.type === "output") return <div className="text-[#6b7280]">{line.text}</div>
  if (line.type === "success") return <div className="text-[#16a34a]">{line.text}</div>
  if (line.type === "url") return <div className="text-[#2563eb] underline">{line.text}</div>
  if (line.type === "command") return (
    <div>
      <span className="text-[#16a34a]">$ </span>
      <span className="text-[#111]">{line.text}</span>
    </div>
  )
  if (line.type === "plain") return <div className="text-[#111]">{line.text}</div>
  return null
}

export function DevExSection() {
  const [active, setActive] = useState(0)
  const [visible, setVisible] = useState(true)

  function selectStep(i: number) {
    if (i === active) return
    setVisible(false)
    setTimeout(() => {
      setActive(i)
      setVisible(true)
    }, 180)
  }

  // Auto-advance every 3s
  useEffect(() => {
    const t = setInterval(() => {
      setVisible(false)
      setTimeout(() => {
        setActive(prev => (prev + 1) % STEPS.length)
        setVisible(true)
      }, 180)
    }, 3200)
    return () => clearInterval(t)
  }, [])

  const step = STEPS[active]

  return (
    <section id="architecture" className="py-32 px-6 md:px-12 lg:px-20 border-t border-black/[0.06]">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/[0.05] border border-black/[0.06] text-[10px] tracking-widest text-black/40 uppercase">
            System Contract
          </div>
          <h2 className="mt-5 text-4xl md:text-5xl font-light tracking-tight leading-[1.05]">
            Four invariants.<br />Engineered end to end.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 items-stretch">
          {/* Left — 4 clickable step cards, equal height, no flex stretch */}
          <div className="flex flex-col gap-3">
            {STEPS.map((s, i) => (
              <button
                key={s.num}
                onClick={() => selectStep(i)}
                className="flex-1 text-left rounded-2xl border transition-all duration-200 p-6 group"
                style={{
                  background: active === i ? "rgba(0,0,0,0.04)" : "rgba(255,255,255,0.7)",
                  borderColor: active === i ? "rgba(0,0,0,0.12)" : "rgba(0,0,0,0.06)",
                  boxShadow: active === i
                    ? "0 1px 3px rgba(0,0,0,0.06)"
                    : "0 1px 2px rgba(0,0,0,0.03)",
                }}
              >
                <div className="flex gap-4 items-start">
                  <div
                    className="flex items-center justify-center w-8 h-8 rounded-lg text-xs font-light shrink-0 transition-colors duration-200"
                    style={{
                      background: active === i ? "rgba(0,0,0,0.08)" : "rgba(0,0,0,0.04)",
                      color: active === i ? "rgba(0,0,0,0.7)" : "rgba(0,0,0,0.35)",
                    }}
                  >
                    {s.num}
                  </div>
                  <div className="min-w-0">
                    <p
                      className="text-sm font-light transition-colors duration-200"
                      style={{ color: active === i ? "rgba(0,0,0,0.8)" : "rgba(0,0,0,0.5)" }}
                    >
                      {s.title}
                    </p>
                    <p className="text-xs mt-0.5" style={{ color: "rgba(0,0,0,0.28)" }}>{s.desc}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Right — fixed-size code panel */}
          <div
            className="lg:col-span-2 rounded-2xl border border-black/[0.06] p-8 flex flex-col"
            style={{
              background: "rgba(255,255,255,0.7)",
              boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
              minHeight: "360px",
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-5 shrink-0">
              <div
                className="text-[10px] tracking-widest uppercase transition-all duration-200"
                style={{
                  opacity: visible ? 1 : 0,
                  filter: visible ? "blur(0px)" : "blur(4px)",
                  transition: "opacity 200ms ease, filter 200ms ease",
                  color: "rgba(0,0,0,0.3)",
                }}
              >
                {step.file}
              </div>
              <div className="flex gap-1.5">
                {[0, 1, 2].map(d => (
                  <div
                    key={d}
                    className="w-2 h-2 rounded-full transition-all duration-300"
                    style={{
                      background: d === active % 3 ? "rgba(0,0,0,0.25)" : "rgba(0,0,0,0.08)",
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Code block — fixed height, content doesn't affect layout */}
            <div className="flex-1 rounded-xl p-6 overflow-hidden" style={{ background: "rgba(0,0,0,0.03)", border: "1px solid rgba(0,0,0,0.06)" }}>
              <div
                className="font-mono text-[12px] leading-6"
                style={{
                  opacity: visible ? 1 : 0,
                  filter: visible ? "blur(0px)" : "blur(6px)",
                  transform: visible ? "translateY(0)" : "translateY(6px)",
                  transition: "opacity 220ms cubic-bezier(0.16,1,0.3,1), filter 220ms cubic-bezier(0.16,1,0.3,1), transform 220ms cubic-bezier(0.16,1,0.3,1)",
                }}
              >
                {step.code.map((line, i) => (
                  <CodeLine key={i} line={line} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
