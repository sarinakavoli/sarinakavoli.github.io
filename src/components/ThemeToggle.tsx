import { useState } from 'react'
import { getTheme, setTheme } from '../lib/theme'
import { PhosphorIcon } from './icons'

export default function ThemeToggle() {
  const [theme, set] = useState(getTheme)
  const dark = theme === 'dark'
  const toggle = () => {
    const next = dark ? 'light' : 'dark'
    setTheme(next)
    set(next)
    // Pages that draw theme-dependent canvases listen for this after the colour transition.
    setTimeout(() => window.dispatchEvent(new Event('themechange')), 350)
  }
  return (
    <button className="theme" id="theme" aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} title="Switch theme" onClick={toggle}>
      <PhosphorIcon name={dark ? 'sun' : 'moon'} size={20} />
    </button>
  )
}
