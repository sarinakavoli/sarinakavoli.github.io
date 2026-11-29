import { useEffect, useRef } from 'react'
import { buildField, CELL } from '../lib/binaryField'

// Drifting 0/1 field. Text is written straight to the <pre> so React never re-renders at 24fps.
export default function BinaryBackground({ fixed }: { fixed: boolean }) {
  const pre = useRef<HTMLPreElement>(null)
  const host = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = pre.current, h = host.current
    if (!el || !h) return
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let cols = 0, rows = 0, t = 0, last = 0, running = false, visible = true, raf = 0
    let pointer: { x: number; y: number } | null = null

    const size = () => {
      const r = h.getBoundingClientRect()
      cols = Math.ceil(r.width / CELL.w) + 1
      rows = Math.ceil(r.height / CELL.h) + 1
    }
    const draw = () => { el.textContent = buildField(cols, rows, t, pointer, CELL) }
    const tick = (now: number) => {
      if (!visible || document.hidden) { running = false; return }
      if (now - last > 42) { t += 0.035; last = now; draw() }
      raf = requestAnimationFrame(tick)
    }
    const wake = () => {
      if (still) { draw(); return }
      if (!running && visible && !document.hidden) { running = true; raf = requestAnimationFrame(tick) }
    }

    size(); draw()
    let rt: ReturnType<typeof setTimeout>
    const onResize = () => { clearTimeout(rt); rt = setTimeout(() => { size(); draw() }, 150) }
    window.addEventListener('resize', onResize)
    if (still) return () => { window.removeEventListener('resize', onResize); clearTimeout(rt) }

    // The layer sits behind the content, so track the pointer on the window.
    const onMove = (e: PointerEvent) => {
      const r = h.getBoundingClientRect()
      const x = e.clientX - r.left, y = e.clientY - r.top
      pointer = x < 0 || y < 0 || x > r.width || y > r.height ? null : { x, y }
    }
    const onLeave = () => { pointer = null }
    window.addEventListener('pointermove', onMove)
    document.documentElement.addEventListener('pointerleave', onLeave)
    document.addEventListener('visibilitychange', wake)
    let io: IntersectionObserver | undefined
    if (typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; wake() })
      io.observe(h)
    }
    wake()

    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(rt)
      io?.disconnect()
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      document.removeEventListener('visibilitychange', wake)
    }
  }, [])

  return (
    <div ref={host} className={fixed ? 'page-bg' : 'bgimg'} aria-hidden="true">
      <pre ref={pre} className="binary" id="binary"></pre>
    </div>
  )
}
