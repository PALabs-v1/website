import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, test } from 'vitest'
import { ALL_DOC_PAGES, DOCS_NAV } from '@/lib/docs-nav'
import { HNNA_PROOF_OF_WORK_METRICS } from '@/lib/benchmark-data'
import { ARCHITECTURE_EVOLUTION } from '@/lib/comparison-data'
import { IEEE_PROOF_OF_WORK, RESEARCH_CITATIONS } from '@/lib/research-citations'

const WEBSITE_ROOT = path.resolve(__dirname, '../..')

function walkFiles(dir: string): string[] {
  const out: string[] = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      out.push(...walkFiles(full))
    } else if (/\.(ts|tsx|md|mdx)$/.test(entry.name)) {
      out.push(full)
    }
  }
  return out
}

describe('Full Website, Docs & Proof-of-Work Rework Integrity', () => {
  test('every DOCS_NAV slug resolves cleanly to an existing markdown file', () => {
    expect(ALL_DOC_PAGES.length).toBeGreaterThanOrEqual(20)
    for (const page of ALL_DOC_PAGES) {
      const mdPath = path.join(WEBSITE_ROOT, 'content/docs', `${page.slug}.md`)
      expect(fs.existsSync(mdPath), `Missing docs file for slug "${page.slug}": ${mdPath}`).toBe(true)
    }
  })

  test('app/docs/page.tsx defines a non-empty SECTION_BLURBS entry for every DOCS_NAV section', () => {
    const docsHomeSource = fs.readFileSync(path.join(WEBSITE_ROOT, 'app/docs/page.tsx'), 'utf8')
    for (const section of DOCS_NAV) {
      expect(
        docsHomeSource.includes(`"${section.title}":`),
        `Missing SECTION_BLURBS key for section "${section.title}" in app/docs/page.tsx`
      ).toBe(true)
    }
  })

  test('all download, installer, and getting-started/installation flows are cleanly removed', () => {
    expect(fs.existsSync(path.join(WEBSITE_ROOT, 'app/download'))).toBe(false)
    expect(fs.existsSync(path.join(WEBSITE_ROOT, 'components/os-install-tabs.tsx'))).toBe(false)
    expect(fs.existsSync(path.join(WEBSITE_ROOT, 'content/docs/getting-started'))).toBe(false)

    const sourceFiles = [
      ...walkFiles(path.join(WEBSITE_ROOT, 'app')),
      ...walkFiles(path.join(WEBSITE_ROOT, 'components')),
      ...walkFiles(path.join(WEBSITE_ROOT, 'lib')),
      ...walkFiles(path.join(WEBSITE_ROOT, 'content')),
    ]

    const bannedPatterns = [
      /href=["']\/download["']/,
      /\/#setup\b/,
      /getting-started\//,
      /ai-friend-runtime\.(tar\.gz|zip)/,
      /os-install-tabs/,
    ]

    for (const file of sourceFiles) {
      const text = fs.readFileSync(file, 'utf8')
      for (const pattern of bannedPatterns) {
        expect(pattern.test(text), `Stale download/install ref ${pattern} found in ${file}`).toBe(false)
      }
    }
  })

  test('reader-facing pages & white architecture visuals avoid GitHub issue numbers and internal file paths', () => {
    const publicAppFiles = walkFiles(path.join(WEBSITE_ROOT, 'app'))
    const internalPatterns = [/#2[0-9]{2}\b/, /\bD-10[0-9]\b/, /\bADR-001\b/, /\bDECISION_LOG\.md\b/, /tools\/measure\/out/]
    for (const file of publicAppFiles) {
      const text = fs.readFileSync(file, 'utf8')
      for (const p of internalPatterns) {
        expect(p.test(text), `Internal reference ${p} exposed in public route ${file}`).toBe(false)
      }
    }

    const diagramsSource = fs.readFileSync(path.join(WEBSITE_ROOT, 'components/architecture-diagrams.tsx'), 'utf8')
    expect(diagramsSource).toContain('HybridNeuromodulatoryWorkflowDiagram')
    expect(diagramsSource).toContain('UnifiedFabricDiagram')
    expect(diagramsSource).toContain('ThreeTimescalePlasticityDiagram')
    expect(diagramsSource).toContain('#fafaf8')
    expect(diagramsSource).toContain('#F5F4F0')

    const visualsSource = fs.readFileSync(path.join(WEBSITE_ROOT, 'components/paper-visuals.tsx'), 'utf8')
    expect(visualsSource).toContain('PaperMetricsCharts')
    expect(visualsSource).toContain('PaperTablesSection')
    expect(visualsSource).toContain('RepoTelemetryCharts')
  })

  test('IEEE_PROOF_OF_WORK carries exact verified ICoICI-2026 citation metadata', () => {
    expect(IEEE_PROOF_OF_WORK.doi).toBe('10.1109/ICoICI69824.2026.11723498')
    expect(IEEE_PROOF_OF_WORK.dates).toBe('1-3 Sept. 2026')
    expect(IEEE_PROOF_OF_WORK.pages).toBe('975-982')
    expect(IEEE_PROOF_OF_WORK.url).toBe('https://ieeexplore.ieee.org/document/11723498/')
    expect(IEEE_PROOF_OF_WORK.authors).toEqual(['A. Saha', 'S. Batra', 'E. Dey'])
    expect(IEEE_PROOF_OF_WORK.bibtex).toContain('@INPROCEEDINGS{11723498')
    expect(IEEE_PROOF_OF_WORK.ris).toContain('TY  - CONF')
    expect(IEEE_PROOF_OF_WORK.role.toLowerCase()).toContain('proof of work')
  })

  test('HNNA_PROOF_OF_WORK_METRICS and ARCHITECTURE_EVOLUTION track historical baseline vs Brain V4 / V4+', () => {
    expect(HNNA_PROOF_OF_WORK_METRICS.length).toBeGreaterThanOrEqual(4)
    expect(ARCHITECTURE_EVOLUTION.length).toBeGreaterThanOrEqual(5)
    expect(RESEARCH_CITATIONS.some((c) => c.id === 'liu-et-al-2024-dora')).toBe(true)
    expect(RESEARCH_CITATIONS.some((c) => c.id === 'debenedetti-et-al-2025-camel')).toBe(true)
  })
})
