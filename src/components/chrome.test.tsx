import { render, screen, fireEvent, cleanup, act } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import ThemeToggle from './ThemeToggle'
import IconLinks from './IconLinks'
import PageLinks from './PageLinks'

afterEach(cleanup)

beforeEach(() => {
  localStorage.clear()
  delete document.documentElement.dataset.theme
  document.head.innerHTML = '<meta name="theme-color" content="#FAFAFA">'
})

const themeColor = () => document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')!.content

describe('ThemeToggle', () => {
  it('flips the theme, stores it and updates theme-color and the label', () => {
    document.documentElement.dataset.theme = 'light'
    render(<ThemeToggle />)
    const btn = screen.getByRole('button', { name: 'Switch to dark mode' })
    fireEvent.click(btn)
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(localStorage.getItem('theme')).toBe('dark')
    expect(themeColor()).toBe('#181818')
    expect(screen.getByRole('button', { name: 'Switch to light mode' })).toBeInTheDocument()
    fireEvent.click(btn)
    expect(document.documentElement.dataset.theme).toBe('light')
    expect(themeColor()).toBe('#FAFAFA')
  })

  it('re-syncs to the saved theme when restored from bfcache', () => {
    document.documentElement.dataset.theme = 'light'
    render(<ThemeToggle />)
    localStorage.setItem('theme', 'dark')
    act(() => {
      const e = new Event('pageshow') as Event & { persisted: boolean }
      e.persisted = true
      window.dispatchEvent(e)
    })
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(themeColor()).toBe('#181818')
    expect(screen.getByRole('button', { name: 'Switch to light mode' })).toBeTruthy()
  })

  it('re-syncs when another tab changes the theme', () => {
    document.documentElement.dataset.theme = 'light'
    render(<ThemeToggle />)
    localStorage.setItem('theme', 'dark')
    act(() => { window.dispatchEvent(new StorageEvent('storage', { key: 'theme', newValue: 'dark' })) })
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(themeColor()).toBe('#181818')
    expect(screen.getByRole('button', { name: 'Switch to light mode' })).toBeTruthy()
  })

  it('defaults to dark when nothing is saved, even if the device prefers light', () => {
    render(<ThemeToggle />)
    expect(screen.getByRole('button', { name: 'Switch to light mode' })).toBeInTheDocument()
  })

  it('reads the stored theme on a later render', () => {
    localStorage.setItem('theme', 'dark')
    render(<ThemeToggle />)
    expect(screen.getByRole('button', { name: 'Switch to light mode' })).toBeInTheDocument()
  })
})

describe('IconLinks', () => {
  it('uses mailto without a target and opens the résumé in a new tab', () => {
    render(<IconLinks variant="hero" />)
    const email = screen.getByRole('link', { name: 'Email' })
    expect(email).toHaveAttribute('href', 'mailto:kavolisarina@gmail.com')
    expect(email).not.toHaveAttribute('target')
    const resume = screen.getByRole('link', { name: 'Résumé' })
    expect(resume).toHaveAttribute('href', '/personal/files/Sarina_Kavoli_Resume.pdf')
    expect(resume).toHaveAttribute('target', '_blank')
  })
})

describe('PageLinks', () => {
  it('marks only the current page', () => {
    render(<PageLinks current="Experience" showHome />)
    expect(screen.getByRole('link', { name: 'Experience' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: 'Projects' })).not.toHaveAttribute('aria-current')
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/')
  })

  it('uses aria-current true when the current page is a parent', () => {
    render(<PageLinks current="Projects" showHome currentIsParent />)
    expect(screen.getByRole('link', { name: 'Projects' })).toHaveAttribute('aria-current', 'true')
  })
})
