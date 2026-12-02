import { render, cleanup } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { PROJECTS, getProject } from '../data/projects'
import Projects from './Projects'
import Experience from './Experience'
import Skills from './Skills'
import Project from './Project'

beforeEach(() => {
  vi.stubGlobal('IntersectionObserver', class { observe() {} disconnect() {} unobserve() {} })
  vi.stubGlobal('matchMedia', () => ({ matches: true, addEventListener() {}, removeEventListener() {} }))
  document.head.innerHTML = '<meta name="theme-color" content="#FAFAFA"><meta property="og:title" content="Project · Sarina Kavoli">'
})
afterEach(() => { cleanup(); vi.unstubAllGlobals(); window.history.replaceState(null, '', '/') })

describe('project data', () => {
  it('falls back to Shaghayegh for unknown or missing ids', () => {
    expect(getProject('nope').name).toBe('Shaghayegh')
    expect(getProject(null).name).toBe('Shaghayegh')
    expect(getProject('bike').name).toBe('Bike Sharing Database')
  })

  it('has no middle dots, letter hyphens or arrows in its text', () => {
    for (const p of Object.values(PROJECTS)) {
      const text = [p.name, p.meta, p.summary, p.short, ...p.points].join('\n').replace(/GPT-4o/g, '')
      expect(text).not.toMatch(/·/)
      expect(text).not.toMatch(/\p{L}-\p{L}/u)
      expect(text).not.toMatch(/[→↗↓]/)
    }
  })
})

describe('pages', () => {
  it('Projects features MusicMind and shows the other five as cards', () => {
    const { container } = render(<Projects />)
    expect(container.querySelectorAll('.feature')).toHaveLength(1)
    expect(container.querySelector('.feature')).toHaveAttribute('href', '/project/?p=musicmind')
    const cards = container.querySelectorAll('.pgrid a.tile')
    expect(cards).toHaveLength(5)
    expect(cards[0]).toHaveAttribute('href', '/project/?p=shaghayegh')
  })

  it('Experience shows three roles, the education heading and no pills', () => {
    const { container } = render(<Experience />)
    expect(container.querySelectorAll('h2.rtitle')).toHaveLength(3)
    expect(container.querySelectorAll('.tile h2.rtitle')).toHaveLength(3)
    expect(container.querySelectorAll('h3.rtitle')).toHaveLength(1)
    expect(container.querySelector('.pill')).toBeNull()
  })

  it('Skills shows five groups', () => {
    const { container } = render(<Skills />)
    expect(container.querySelectorAll('h2.group')).toHaveLength(5)
    expect(container.querySelectorAll('.tile h2.group')).toHaveLength(5)
  })

  it('Project page for ?p=bike shows the project and updates the titles', () => {
    window.history.replaceState(null, '', '/project/?p=bike')
    const { container, getByRole } = render(<Project />)
    expect(getByRole('heading', { level: 1 })).toHaveTextContent('Bike Sharing Database')
    expect(document.title).toBe('Bike Sharing Database · Sarina Kavoli')
    expect(document.querySelector<HTMLMetaElement>('meta[property="og:title"]')!.content).toBe('Bike Sharing Database · Sarina Kavoli')
    expect(container.querySelector('a[aria-current="true"]')).toHaveTextContent('Projects')
  })
})
