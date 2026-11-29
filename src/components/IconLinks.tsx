import { PhosphorIcon, type Icon } from './icons'

const LINKS: { icon: Icon; label: string; href: string; external: boolean }[] = [
  { icon: 'github', label: 'GitHub', href: 'https://github.com/sarinakavoli', external: true },
  { icon: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/sarina-kavoli', external: true },
  { icon: 'email', label: 'Email', href: 'mailto:kavolisarina@gmail.com', external: false },
  { icon: 'resume', label: 'Résumé', href: '/personal/files/Sarina_Kavoli_Resume.pdf', external: true },
]

function Links() {
  return (
    <>
      {LINKS.map(l => (
        <a key={l.label} className="ico" href={l.href} {...(l.external ? { target: '_blank', rel: 'noopener' } : {})} aria-label={l.label} title={l.label}>
          <PhosphorIcon name={l.icon} size={18} />
          <PhosphorIcon name="caret" size={12} className="chev" />
        </a>
      ))}
    </>
  )
}

export default function IconLinks({ variant }: { variant: 'hero' | 'footer' }) {
  if (variant === 'footer') return <span className="icons"><Links /></span>
  return <nav className="hero-icons" aria-label="Links"><Links /></nav>
}
