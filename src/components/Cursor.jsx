import { useEffect, useRef, useState } from 'react'

export function Cursor() {
  const ref = useRef(null)
  const [label, setLabel] = useState('')
  const [enabled] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    if (!enabled) return undefined
    let raf = 0
    let x = -100
    let y = -100
    let tx = -100
    let ty = -100
    const move = (e) => {
      tx = e.clientX
      ty = e.clientY
      const el = e.target.closest?.('[data-cursor]')
      setLabel(el?.dataset.cursor || '')
    }
    const loop = () => {
      x += (tx - x) * 0.22
      y += (ty - y) * 0.22
      if (ref.current) {
        ref.current.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`
      }
      raf = requestAnimationFrame(loop)
    }
    window.addEventListener('mousemove', move, { passive: true })
    raf = requestAnimationFrame(loop)
    return () => {
      window.removeEventListener('mousemove', move)
      cancelAnimationFrame(raf)
    }
  }, [enabled])

  if (!enabled) return null
  return (
    <div ref={ref} className={`cursor${label ? ' has-label' : ''}`} aria-hidden="true">
      {label && <span>{label}</span>}
    </div>
  )
}
