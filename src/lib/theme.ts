export type Theme = 'light' | 'dark'

export function getTheme(): Theme {
  const set = document.documentElement.dataset.theme
  if (set === 'dark' || set === 'light') return set
  let stored: string | null = null
  try { stored = localStorage.getItem('theme') } catch { /* storage blocked */ }
  if (stored === 'dark' || stored === 'light') return stored
  const dark = typeof matchMedia === 'function' && matchMedia('(prefers-color-scheme: dark)').matches
  return dark ? 'dark' : 'light'
}

export function setTheme(t: Theme): void {
  document.documentElement.dataset.theme = t
  try { localStorage.setItem('theme', t) } catch { /* storage blocked */ }
  const tc = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
  if (tc) tc.content = t === 'dark' ? '#181818' : '#FAFAFA'
}
