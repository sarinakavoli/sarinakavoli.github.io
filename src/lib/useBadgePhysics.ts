import { useCallback, useEffect, useRef, type RefObject } from 'react'

// Badge physics: hangs straight, swings when dragged, tilts toward the pointer.
// Returns wake() to restart the loop and consumeDrag() so the click handler can tell a drag from a click.
export function useBadgePhysics(
  swingRef: RefObject<HTMLElement | null>,
  sleeveRef: RefObject<HTMLElement | null>,
  opts: { reducedMotion: boolean },
) {
  const wakeRef = useRef<() => void>(() => {})
  const movedRef = useRef(0)
  const { reducedMotion: reduceMotion } = opts

  useEffect(() => {
    const swing = swingRef.current, sleeve = sleeveRef.current
    if (!swing || !sleeve) return
    let ang = 0, vel = 0, dragging = false, lastX = 0, t0 = 0, tx = 0, ty = 0, cx = 0, cy = 0
    let rect: DOMRect | null = null, running = false, visible = true, raf = 0

    const onPointerDown = (e: PointerEvent) => {
      if ((e.target as Element).closest('a')) return
      dragging = true; movedRef.current = 0; lastX = e.clientX; rect = sleeve.getBoundingClientRect()
      try { swing.setPointerCapture(e.pointerId) } catch { /* no active pointer */ }
      swing.classList.add('drag'); wake()
    }
    const onPointerEnter = () => { rect = sleeve.getBoundingClientRect(); if (!reduceMotion) vel += 1.2; wake() }
    const onPointerMove = (e: PointerEvent) => {
      if (!rect) rect = sleeve.getBoundingClientRect() // measured once per hover, not on every move
      if (!reduceMotion) { tx = (0.5 - (e.clientY - rect.top) / rect.height) * 14; ty = ((e.clientX - rect.left) / rect.width - 0.5) * 18 }
      if (dragging) {
        const dx = e.clientX - lastX; lastX = e.clientX; movedRef.current += Math.abs(dx)
        vel = dx * 0.35; ang = Math.max(-35, Math.min(35, ang + dx * 0.25))
      }
      wake()
    }
    const onPointerLeave = () => { tx = ty = 0; rect = null; wake() }
    const endDrag = () => { dragging = false; swing.classList.remove('drag') }
    const onResize = () => { rect = null }

    swing.addEventListener('pointerdown', onPointerDown)
    swing.addEventListener('pointerenter', onPointerEnter)
    swing.addEventListener('pointermove', onPointerMove)
    swing.addEventListener('pointerleave', onPointerLeave)
    swing.addEventListener('pointerup', endDrag)
    swing.addEventListener('pointercancel', endDrag)
    window.addEventListener('resize', onResize)

    // Run the animation only while the badge is on screen and the tab is visible.
    const io = typeof IntersectionObserver !== 'undefined'
      ? new IntersectionObserver(([en]) => { visible = en.isIntersecting; wake() })
      : undefined
    io?.observe(swing)
    document.addEventListener('visibilitychange', wake)

    function wake() {
      if (!running && visible && !document.hidden) { running = true; t0 = performance.now(); raf = requestAnimationFrame(tick) }
    }
    function tick(now: number) {
      if (!visible || document.hidden) { running = false; return }
      const dt = Math.min(0.033, (now - t0) / 1000); t0 = now
      if (!dragging) { vel += (-ang * 38) * dt; vel *= Math.pow(0.12, dt); ang += vel * dt * 6 }
      const idle = reduceMotion ? 0 : Math.sin(now / 1400) * 0.6
      swing!.style.transform = `rotate(${ang + idle}deg)`
      cx += (tx - cx) * Math.min(1, dt * 8); cy += (ty - cy) * Math.min(1, dt * 8)
      sleeve!.style.transform = sleeve!.classList.contains('flipped') ? '' : `rotateX(${cx}deg) rotateY(${cy}deg)`
      // With reduced motion there is no idle sway, so stop once everything has settled.
      if (reduceMotion && !dragging && Math.abs(ang) < 0.01 && Math.abs(vel) < 0.01 && Math.abs(tx - cx) < 0.01 && Math.abs(ty - cy) < 0.01) { running = false; return }
      raf = requestAnimationFrame(tick)
    }
    wakeRef.current = wake
    wake()

    return () => {
      cancelAnimationFrame(raf)
      running = false
      wakeRef.current = () => {}
      io?.disconnect()
      document.removeEventListener('visibilitychange', wake)
      window.removeEventListener('resize', onResize)
      swing.removeEventListener('pointerdown', onPointerDown)
      swing.removeEventListener('pointerenter', onPointerEnter)
      swing.removeEventListener('pointermove', onPointerMove)
      swing.removeEventListener('pointerleave', onPointerLeave)
      swing.removeEventListener('pointerup', endDrag)
      swing.removeEventListener('pointercancel', endDrag)
    }
  }, [swingRef, sleeveRef, reduceMotion])

  const wake = useCallback(() => wakeRef.current(), [])
  // True when the pointer travelled far enough that the click that follows is the end of a drag.
  const consumeDrag = useCallback(() => {
    if (movedRef.current > 6) { movedRef.current = 0; return true }
    return false
  }, [])
  return { wake, consumeDrag }
}
