import Link from "next/link"
import { REPO_URL } from "@/lib/site"

export function SiteFooter() {
  return (
    <footer className="py-16 px-6 md:px-12 lg:px-20 border-t border-black/[0.08] bg-[#fafaf8] text-[#111]">
      <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 mb-12">
        {/* Col 1: Architecture & Labs */}
        <div className="space-y-3">
          <span className="font-mono text-[10px] tracking-widest uppercase text-black/40 block">Architecture</span>
          <ul className="space-y-2 text-xs">
            <li><Link href="/research/mind-on-a-chip" className="text-black/60 hover:text-black transition-colors font-medium">Mind-on-a-Chip Report</Link></li>
            <li><Link href="/playground" className="text-black/60 hover:text-black transition-colors">Interactive Playground</Link></li>
            <li><Link href="/#architecture" className="text-black/60 hover:text-black transition-colors">System Contract</Link></li>
            <li><Link href="/#mesh" className="text-black/60 hover:text-black transition-colors">Cognitive Mesh</Link></li>
            <li><Link href="/showcase" className="text-black/60 hover:text-black transition-colors">Persona Showcase</Link></li>
            <li><Link href="/roadmap" className="text-black/60 hover:text-black transition-colors">Roadmap (#230–#262)</Link></li>
          </ul>
        </div>

        {/* Col 2: Research & Comparison */}
        <div className="space-y-3">
          <span className="font-mono text-[10px] tracking-widest uppercase text-black/40 block">Research &amp; Data</span>
          <ul className="space-y-2 text-xs">
            <li><Link href="/benchmarks" className="text-black/60 hover:text-black transition-colors">Hardware Benchmarks</Link></li>
            <li><Link href="/comparison" className="text-black/60 hover:text-black transition-colors">System Comparison</Link></li>
            <li><Link href="/research" className="text-black/60 hover:text-black transition-colors">Cognitive Science</Link></li>
            <li><Link href="/changelog" className="text-black/60 hover:text-black transition-colors">Release Ledger</Link></li>
            <li><a href="https://ieeexplore.ieee.org/document/11723498/" target="_blank" rel="noopener noreferrer" className="text-black/60 hover:text-black transition-colors">IEEE Proof of Work ↗</a></li>
          </ul>
        </div>

        {/* Col 3: Documentation */}
        <div className="space-y-3">
          <span className="font-mono text-[10px] tracking-widest uppercase text-black/40 block">Documentation</span>
          <ul className="space-y-2 text-xs">
            <li><Link href="/docs" className="text-black/60 hover:text-black transition-colors">Documentation Hub</Link></li>
            <li><Link href="/docs/concepts/architecture-of-mind" className="text-black/60 hover:text-black transition-colors">Architecture of Mind</Link></li>
            <li><Link href="/docs/concepts/unified-private-fabric" className="text-black/60 hover:text-black transition-colors">Offline &amp; Private Fabric</Link></li>
            <li><Link href="/docs/concepts/privacy" className="text-black/60 hover:text-black transition-colors">Privacy &amp; RLS Isolation</Link></li>
            <li><Link href="/docs/api-reference/rest-endpoints" className="text-black/60 hover:text-black transition-colors">API Specifications</Link></li>
          </ul>
        </div>

        {/* Col 4: Operations & Guides */}
        <div className="space-y-3">
          <span className="font-mono text-[10px] tracking-widest uppercase text-black/40 block">Guides & Ops</span>
          <ul className="space-y-2 text-xs">
            <li><Link href="/docs/guides/voice-training" className="text-black/60 hover:text-black transition-colors">GPU Voice Training</Link></li>
            <li><Link href="/docs/guides/colab-gpu-acceleration" className="text-black/60 hover:text-black transition-colors">Colab Acceleration</Link></li>
            <li><Link href="/docs/guides/backup-migration" className="text-black/60 hover:text-black transition-colors">Backup & Disaster Recovery</Link></li>
            <li><Link href="/docs/testing/eval-harness" className="text-black/60 hover:text-black transition-colors">Eval Harness</Link></li>
            <li><Link href="/docs/troubleshooting/common-issues" className="text-black/60 hover:text-black transition-colors">Troubleshooting</Link></li>
          </ul>
        </div>

        {/* Col 5: Community & Legal */}
        <div className="space-y-3">
          <span className="font-mono text-[10px] tracking-widest uppercase text-black/40 block">Community</span>
          <ul className="space-y-2 text-xs">
            <li><Link href="/about" className="text-black/60 hover:text-black transition-colors">About PALabs</Link></li>
            <li><a href={REPO_URL} target="_blank" rel="noopener noreferrer" className="text-black/60 hover:text-black transition-colors">GitHub Repository ↗</a></li>
            <li><a href={`${REPO_URL}/blob/main/LICENSE`} target="_blank" rel="noopener noreferrer" className="text-black/60 hover:text-black transition-colors">MIT License ↗</a></li>
            <li><a href={`${REPO_URL}/blob/main/SECURITY.md`} target="_blank" rel="noopener noreferrer" className="text-black/60 hover:text-black transition-colors">Security Policy ↗</a></li>
            <li><a href={`${REPO_URL}/blob/main/CONTRIBUTING.md`} target="_blank" rel="noopener noreferrer" className="text-black/60 hover:text-black transition-colors">Contributing ↗</a></li>
          </ul>
        </div>
      </div>

      <div className="max-w-6xl mx-auto pt-8 border-t border-black/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <img src="/icon.svg" alt="PALabs Logo" className="w-5 h-5 rounded-md" />
          <span className="font-mono text-xs font-semibold tracking-[0.25em] text-[#111]">PALABS</span>
          <span className="text-xs text-black/35 font-light hidden sm:inline">· An open-source, local-first Cognitive Voice System.</span>
        </div>
        <span className="text-xs text-black/40">MIT Licensed. 100% Data Sovereignty.</span>
      </div>
    </footer>
  )
}
