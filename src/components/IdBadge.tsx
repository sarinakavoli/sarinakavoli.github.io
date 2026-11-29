import { useRef, type MouseEvent } from 'react'
import { useBadgePhysics } from '../lib/useBadgePhysics'

const reducedMotion = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches

export default function IdBadge() {
  const swing = useRef<HTMLDivElement>(null)
  const sleeve = useRef<HTMLDivElement>(null)
  const front = useRef<HTMLButtonElement>(null)
  const back = useRef<HTMLDivElement>(null)
  const { wake, consumeDrag } = useBadgePhysics(swing, sleeve, { reducedMotion: reducedMotion() })

  // Only one side can be reached at a time; focus follows the side that is showing.
  // The inert attribute is toggled on the DOM nodes directly, matching the mockup.
  const flip = (byKeyboard: boolean) => {
    const s = sleeve.current!, f = front.current!, b = back.current!
    const toBack = !s.classList.contains('flipped')
    s.classList.toggle('flipped', toBack)
    f.toggleAttribute('inert', toBack)
    b.toggleAttribute('inert', !toBack)
    if (byKeyboard) (toBack ? b.querySelector('a') : f)?.focus({ preventScroll: true })
    else if (document.activeElement && s.contains(document.activeElement)) (document.activeElement as HTMLElement).blur()
    wake()
  }
  const onClick = (e: MouseEvent) => {
    if (consumeDrag()) return // that was a drag, not a click
    if ((e.target as Element).closest('a')) return // let the contact links work
    flip(e.detail === 0) // detail is 0 when Enter or Space pressed the button
  }

  return (
    <div className="badge-wrap">
      <div className="swing" id="swing" ref={swing} onClick={onClick}>
        <span className="strap" aria-hidden="true"></span>
        <svg className="hw" viewBox="0 0 46 74" aria-hidden="true">
          <defs>
            <linearGradient id="mt" x1="0" x2="1"><stop offset="0" stopColor="#8d939c" /><stop offset=".35" stopColor="#f4f6f8" /><stop offset=".6" stopColor="#c4c9d0" /><stop offset="1" stopColor="#7c828b" /></linearGradient>
            <linearGradient id="mt2" x1="0" x2="1"><stop offset="0" stopColor="#9aa0a8" /><stop offset=".45" stopColor="#ffffff" /><stop offset="1" stopColor="#8a9098" /></linearGradient>
          </defs>
          <rect x="8" y="0" width="30" height="16" rx="2.5" fill="url(#mt)" />
          <rect x="8" y="5" width="30" height="1.4" fill="#7a8089" opacity=".6" /><rect x="8" y="10" width="30" height="1.4" fill="#7a8089" opacity=".6" />
          <path d="M23 16 v6" stroke="#9aa0a8" strokeWidth="3" />
          <circle cx="23" cy="26" r="5.5" fill="none" stroke="url(#mt2)" strokeWidth="3" />
          <path d="M23 31.5 C14 33 12 46 15 54 C17 60 21 63 23 66 C25 63 29 60 31 54 C34 46 32 33 23 31.5 Z" fill="url(#mt)" stroke="#6f757e" strokeWidth=".8" />
          <path d="M23 36 C18 37.5 17.5 46 19 52 C20.5 57 22 59 23 61" fill="none" stroke="#5f656e" strokeWidth="1.6" />
          <rect x="27" y="43" width="5" height="7" rx="1.5" fill="#d9dde2" stroke="#6f757e" strokeWidth=".6" />
          <path d="M23 61 L23 74" stroke="url(#mt2)" strokeWidth="3" strokeLinecap="round" />
        </svg>
        <div className="tilt"><div className="sleeve" id="sleeve" ref={sleeve}>
          <button type="button" className="face front" id="front" ref={front} aria-label="ID badge for Sarina Kavoli. Flip it for contact links.">
            <span className="band"><b>SK</b><span>Portfolio</span></span>
            <img className="photo" src="/me.jpg" alt="" width={880} height={1100} {...{ fetchpriority: "high" }} draggable={false} />
            <span className="idinfo"><span className="idname">Sarina Kavoli</span><span className="idrole">Software Developer</span>
              <span className="idmeta"><span>Toronto, ON</span><span>CS, York U</span></span></span>
          </button>
          {/* React 18 passes unknown attributes through as strings, so inert needs ''. React 19 treats
              inert as a boolean ('' would mean not inert): on upgrade use inert (or inert={true}). */}
          <div className="face back" id="back" ref={back} {...{ inert: '' }}>
            <div className="band"><b>Say hi</b><span>Contact</span></div>
            <ul>
              <li><a href="https://github.com/sarinakavoli" target="_blank" rel="noopener">GitHub</a></li>
              <li><a href="https://www.linkedin.com/in/sarina-kavoli" target="_blank" rel="noopener">LinkedIn</a></li>
              <li><a href="mailto:kavolisarina@gmail.com">Email</a></li>
              <li><a href="/personal/files/Sarina_Kavoli_Resume.pdf" target="_blank" rel="noopener">Résumé</a></li>
            </ul>
            <button type="button" className="flipback" id="flipback">Show the front</button>
            <div className="bars" aria-hidden="true"></div>
          </div>
        </div></div>
        <p className="hint"><span className="h-mouse">Drag to swing, click to flip</span><span className="h-touch">Tap to flip, drag to swing</span></p>
      </div>
    </div>
  )
}
