import { PhosphorIcon, type Icon } from './icons'
export type PageName = 'Home' | 'Projects' | 'Experience' | 'Skills'

const PAGES: { name: PageName; href: string; icon?: Icon }[] = [
  { name: 'Home', href: '/' },
  { name: 'Projects', href: '/projects/', icon: 'projects' },
  { name: 'Experience', href: '/experience/', icon: 'experience' },
  { name: 'Skills', href: '/skills/', icon: 'skills' },
]

// withIcons: show the Phosphor icon before each label (used on the home page row)
export default function PageLinks({ current, showHome, currentIsParent, withIcons }: { current?: PageName; showHome: boolean; currentIsParent?: boolean; withIcons?: boolean }) {
  return (
    <nav className="sitenav" aria-label="Pages">
      {PAGES.filter(p => showHome || p.name !== 'Home').map(p => (
        <a key={p.name} href={p.href} aria-current={p.name === current ? (currentIsParent ? 'true' : 'page') : undefined}>{withIcons && p.icon && <PhosphorIcon name={p.icon} size={20} />}{p.name}</a>
      ))}
    </nav>
  )
}
