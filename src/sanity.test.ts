import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

describe('site.css', () => {
  const css = readFileSync(resolve(__dirname, 'styles/site.css'), 'utf-8')
  it('defines the surface token', () => {
    expect(css).toContain('--surface-primary')
  })
  it('defines the grayscale-870 token', () => {
    expect(css).toContain('--grayscale-870:#181818')
  })
})
