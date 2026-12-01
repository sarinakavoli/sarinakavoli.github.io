import { describe, expect, it } from 'vitest'
import { buildField } from './binaryField'

describe('buildField', () => {
  it('returns rows lines of cols characters from 0, 1 or space', () => {
    const lines = buildField(40, 12, 1.3).split('\n')
    expect(lines).toHaveLength(12)
    for (const l of lines) {
      expect(l).toHaveLength(40)
      expect(l).toMatch(/^[01 ]*$/)
    }
  })

  it('is deterministic', () => {
    expect(buildField(50, 20, 2.1)).toBe(buildField(50, 20, 2.1))
  })

  it('moves over time', () => {
    expect(buildField(50, 20, 0)).not.toBe(buildField(50, 20, 3))
  })
})
