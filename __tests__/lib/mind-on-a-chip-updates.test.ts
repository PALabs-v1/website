import { describe, expect, test } from 'vitest'
import { BRAIN_EVAL_GATES, MIND_ON_A_CHIP_TARGETS } from '@/lib/benchmark-data'
import { CHANGELOG_DATA } from '@/lib/changelog-data'
import { COMPARISON_DATA } from '@/lib/comparison-data'

describe('Mind-on-a-Chip & Brain V4 Website Updates', () => {
  test('BRAIN_EVAL_GATES preserves verified Brain V2 and V4 eval gates', () => {
    expect(BRAIN_EVAL_GATES).toHaveLength(4)
    const ids = BRAIN_EVAL_GATES.map((g) => g.gateId)
    expect(ids).toEqual(['ADR-001', 'E7', 'D-105-QWEN', 'D-105-LLAMA'])
    BRAIN_EVAL_GATES.forEach((gate) => {
      expect(gate.status).toBe('Verified')
      expect(gate.provenance.length).toBeGreaterThan(5)
    })
  })

  test('MIND_ON_A_CHIP_TARGETS explicitly marks all unbuilt specs as not yet measured', () => {
    expect(MIND_ON_A_CHIP_TARGETS.length).toBeGreaterThanOrEqual(5)
    MIND_ON_A_CHIP_TARGETS.forEach((target) => {
      expect(target.measuredStatus).toBe('Not yet measured — Target (#230–#262)')
      expect(target.issueRange).toContain('#2')
    })
  })

  test('COMPARISON_DATA includes unified offline/private fabric & V4+ dimensions', () => {
    const dimensions = COMPARISON_DATA.map((r) => r.dimension)
    expect(dimensions).toContain('Offline & Private Server Equivalence')
    expect(dimensions).toContain('Appraisal vs. Synthesis Split')
    expect(dimensions).toContain('Multi-Person Household Isolation')
    expect(dimensions).toContain('Sleep-Cycle Weight Plasticity')

    const validCategories = new Set(['Privacy', 'Psychology', 'Architecture', 'Extensibility'])
    COMPARISON_DATA.forEach((row) => {
      expect(validCategories.has(row.category)).toBe(true)
    })
  })

  test('CHANGELOG_DATA includes Brain V4 / D-107 release and updated #230-#262 Unscheduled entry', () => {
    const unscheduled = CHANGELOG_DATA.find((c) => c.version === 'Unscheduled')
    expect(unscheduled).toBeDefined()
    expect(unscheduled?.status).toBe('Coming Soon')
    expect(unscheduled?.highlights.join(' ')).toContain('#230–#235')

    const brainV4 = CHANGELOG_DATA.find((c) => c.version === 'Brain V4 / D-107')
    expect(brainV4).toBeDefined()
    expect(brainV4?.date).toBe('December 2026')
    expect(brainV4?.status).toBe('Released')
  })
})
