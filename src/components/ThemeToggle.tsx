import { useEffect, useState } from 'react'
import { getTheme, setTheme } from '../lib/theme'
import { PhosphorIcon } from './icons'

export default function ThemeToggle() {
  const [theme, set] = useState(getTheme)
  const dark = theme === 'dark'
  // Re-sync with the saved theme when the page is restored from bfcache (Back/Forward)
  // or another tab changes it; the pre-paint script in head.html doesn't re-run then.
  useEffect(() => {
    const sync = () => {
      let saved: string | null = null
      try { saved = localStorage.getItem('theme') } catch { /* storage blocked */ }
      if (saved !== 'dark' && saved !== 'light') return
      setTheme(saved) // same value as stored, so no storage event fires back
      set(saved)
    }
    const onPageShow = (e: PageTransitionEvent) => { if (e.persisted) sync() }
    const onStorage = (e: StorageEvent) => { if (e.key === 'theme') sync() }
    window.addEventListener('pageshow', onPageShow)
    window.addEventListener('storage', onStorage)
    return () => {
      window.removeEventListener('pageshow', onPageShow)
      window.removeEventListener('storage', onStorage)
    }
  }, [])
  const toggle = () => {
    const next = dark ? 'light' : 'dark'
    setTheme(next)
    set(next)
  }
  return (
    <button className="theme" id="theme" aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} title="Switch theme" onClick={toggle}>
      <PhosphorIcon name={dark ? 'sun' : 'moon'} size={20} />
    </button>
  )
}
