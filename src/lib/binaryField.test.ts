import { describe, expect, it } from 'vitest'
import { buildField } from './binaryField'

const cell = { w: 7.2, h: 12 }

describe('buildField', () => {
  it('returns rows lines of cols characters from 0, 1 or space', () => {
    const lines = buildField(40, 12, 1.3, null, cell).split('\n')
    expect(lines).toHaveLength(12)
    for (const l of lines) {
      expect(l).toHaveLength(40)
      expect(l).toMatch(/^[01 ]*$/)
    }
  })

  it('is deterministic', () => {
    const p = { x: 100, y: 60 }
    expect(buildField(50, 20, 2.1, p, cell)).toBe(buildField(50, 20, 2.1, p, cell))
  })

  it('clears the cells near the pointer', () => {
    const p = { x: 150, y: 100 }
    const near = (s: string) => {
      let n = 0
      s.split('\n').forEach((line, y) => {
        for (let x = 0; x < line.length; x++) {
          if (Math.hypot(x * cell.w - p.x, y * cell.h - p.y) <= 50 && line[x] !== ' ') n++
        }
      })
      return n
    }
    let without = 0, withP = 0
    for (let t = 0; t < 12; t += 0.5) {
      without += near(buildField(60, 24, t, null, cell))
      withP += near(buildField(60, 24, t, p, cell))
    }
    expect(without).toBeGreaterThan(0)
    expect(withP).toBeLessThan(without)
    expect(withP).toBe(0)
  })
})
