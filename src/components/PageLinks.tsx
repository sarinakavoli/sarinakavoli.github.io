export type PageName = 'Home' | 'Projects' | 'Experience' | 'Skills'

const PAGES: { name: PageName; href: string }[] = [
  { name: 'Home', href: '/' },
  { name: 'Projects', href: '/projects/' },
  { name: 'Experience', href: '/experience/' },
  { name: 'Skills', href: '/skills/' },
]

export default function PageLinks({ current, showHome, currentIsParent }: { current?: PageName; showHome: boolean; currentIsParent?: boolean }) {
  return (
    <nav className="sitenav" aria-label="Pages">
      {PAGES.filter(p => showHome || p.name !== 'Home').map(p => (
        <a key={p.name} href={p.href} aria-current={p.name === current ? (currentIsParent ? 'true' : 'page') : undefined}>{p.name}</a>
      ))}
    </nav>
  )
}
