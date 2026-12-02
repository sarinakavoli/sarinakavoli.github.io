import ThemeToggle from '../components/ThemeToggle'
import IconLinks from '../components/IconLinks'
import PageLinks from '../components/PageLinks'
import BinaryBackground from '../components/BinaryBackground'
import IdBadge from '../components/IdBadge'
import Footer from '../components/Footer'
import { useLayoutEffect, useRef } from 'react'

// Lines the text card up with the badge's card: measures the sleeve's offset inside .badge-wrap
// (offsetTop/offsetHeight ignore the swing transform) and exposes it as CSS variables.
function useAlignCardWithBadge() {
  const body = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const el = body.current
    if (!el) return
    const measure = () => {
      const wrap = el.querySelector<HTMLElement>('.badge-wrap')
      const sleeve = el.querySelector<HTMLElement>('#sleeve')
      if (!wrap || !sleeve) return
      let top = 0
      for (let n: HTMLElement | null = sleeve; n && n !== wrap; n = n.offsetParent as HTMLElement | null) top += n.offsetTop
      el.style.setProperty('--badge-top', `${top}px`)
      el.style.setProperty('--badge-h', `${sleeve.offsetHeight}px`)
    }
    measure()
    addEventListener('resize', measure)
    document.fonts?.ready.then(measure)
    return () => removeEventListener('resize', measure)
  }, [])
  return body
}

export default function Home() {
  const body = useAlignCardWithBadge()
  return (
    <>
      <ThemeToggle />
      <main className="hero">
        <BinaryBackground fixed={false} />
        <div className="herobody" ref={body}>
          <div className="intro card">
            <h1>Hi, I’m Sarina</h1>
            <p className="lead"><span className="nobr">Fourth-year</span> Computer Science student at York University, developing <span className="nobr">full-stack</span> applications, <span className="nobr">AI-powered</span> software, and interactive systems.</p>
            <div className="hero-links">
              <IconLinks variant="hero" />
              <PageLinks showHome={false} withIcons />
            </div>
          </div>
          <IdBadge />
        </div>
      </main>
      <Footer />
    </>
  )
}
