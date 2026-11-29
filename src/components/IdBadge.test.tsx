import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import IdBadge from './IdBadge'
import Home from '../pages/Home'

class IO {
  observe() {}
  disconnect() {}
  unobserve() {}
}

function mockMotion(reduce: boolean) {
  vi.stubGlobal('matchMedia', (q: string) => ({
    matches: reduce && q.includes('prefers-reduced-motion'),
    media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}, onchange: null, dispatchEvent: () => false,
  }))
}

beforeEach(() => {
  vi.stubGlobal('IntersectionObserver', IO)
  mockMotion(false)
  vi.stubGlobal('requestAnimationFrame', vi.fn(() => 1))
  vi.stubGlobal('cancelAnimationFrame', vi.fn())
})
afterEach(() => { cleanup(); vi.unstubAllGlobals() })

const sleeve = (c: HTMLElement) => c.querySelector('.sleeve')!
const frontBtn = () => document.getElementById('front')!
const backFace = () => document.getElementById('back')!

describe('IdBadge flip', () => {
  it('keyboard activation flips, swaps inert and focuses the GitHub link', () => {
    const { container } = render(<IdBadge />)
    expect(backFace()).toHaveAttribute('inert')
    fireEvent.click(frontBtn(), { detail: 0 })
    expect(sleeve(container)).toHaveClass('flipped')
    expect(backFace()).not.toHaveAttribute('inert')
    expect(frontBtn()).toHaveAttribute('inert')
    expect(document.activeElement).toBe(screen.getByRole('link', { name: 'GitHub' }))
  })

  it('Show the front flips back and returns focus to the front only for keyboard', () => {
    const { container } = render(<IdBadge />)
    fireEvent.click(frontBtn(), { detail: 0 })
    fireEvent.click(screen.getByRole('button', { name: 'Show the front' }), { detail: 0 })
    expect(sleeve(container)).not.toHaveClass('flipped')
    expect(frontBtn()).not.toHaveAttribute('inert')
    expect(backFace()).toHaveAttribute('inert')
    expect(document.activeElement).toBe(frontBtn())

    fireEvent.click(frontBtn(), { detail: 0 })
    const flipBack = screen.getByRole('button', { name: 'Show the front' })
    flipBack.focus()
    fireEvent.click(flipBack, { detail: 1 })
    expect(sleeve(container)).not.toHaveClass('flipped')
    expect(document.activeElement).not.toBe(frontBtn())
    expect(document.activeElement).toBe(document.body)
  })

  it('a pointer click flips without moving focus', () => {
    const { container } = render(<IdBadge />)
    frontBtn().focus()
    fireEvent.click(frontBtn(), { detail: 1 })
    expect(sleeve(container)).toHaveClass('flipped')
    expect(document.activeElement).not.toBe(screen.getByRole('link', { name: 'GitHub' }))
    expect(document.activeElement).toBe(document.body)
  })

  it('does not flip after a drag past 6px', () => {
    const { container } = render(<IdBadge />)
    const swing = container.querySelector('#swing')!
    fireEvent.pointerDown(swing, { clientX: 0, pointerId: 1 })
    fireEvent.pointerMove(swing, { clientX: 20, pointerId: 1 })
    fireEvent.pointerUp(swing, { pointerId: 1 })
    fireEvent.click(frontBtn(), { detail: 1 })
    expect(sleeve(container)).not.toHaveClass('flipped')
  })
})

describe('reduced motion', () => {
  it('stops the badge loop once settled and draws the 0/1 field once', () => {
    mockMotion(true)
    const frames: FrameRequestCallback[] = []
    const raf = vi.fn((cb: FrameRequestCallback) => { frames.push(cb); return frames.length })
    vi.stubGlobal('requestAnimationFrame', raf)
    const { container } = render(<Home />)
    const pre = container.querySelector('pre.binary')!
    const first = pre.textContent
    expect(first && first.length).toBeGreaterThan(0)
    let now = 1000
    for (let i = 0; i < 5 && frames.length; i++) { frames.shift()!(now); now += 16 }
    expect(frames.length).toBe(0)
    const calls = raf.mock.calls.length
    for (let i = 0; i < 3; i++) { now += 16 }
    expect(raf.mock.calls.length).toBe(calls)
    expect(pre.textContent).toBe(first)
  })
})
