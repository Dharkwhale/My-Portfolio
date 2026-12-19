import { useEffect, useRef, useState } from 'react'

const MODES = [
  { id: 'light', label: 'Light' },
  { id: 'sunset', label: 'Sunset' },
  { id: 'dark', label: 'Dark' },
]

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" fill="currentColor" stroke="none" />
      <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.6 4.6l1.8 1.8M17.6 17.6l1.8 1.8M19.4 4.6l-1.8 1.8M6.4 17.6l-1.8 1.8" />
    </svg>
  )
}
function SunsetIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <path d="M6.5 17a5.5 5.5 0 0 1 11 0Z" fill="currentColor" stroke="none" />
      <path d="M12 4v2.5M4.9 7.9l1.7 1.7M19.1 7.9l-1.7 1.7M2.5 21h19M6 17.8h12" />
    </svg>
  )
}
function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
      <path d="M20.6 15.2A8.8 8.8 0 1 1 8.8 3.4a7.2 7.2 0 1 0 11.8 11.8Z" />
    </svg>
  )
}
const ICONS = { light: <SunIcon />, sunset: <SunsetIcon />, dark: <MoonIcon /> }

function lagosSunsetNow() {
  try {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Africa/Lagos', hour: '2-digit', minute: '2-digit', hour12: false,
    }).formatToParts(new Date())
    const mins = Number(parts.find((p) => p.type === 'hour')?.value) * 60
      + Number(parts.find((p) => p.type === 'minute')?.value)
    return mins >= 17 * 60 + 30 && mins <= 19 * 60 + 15
  } catch { return false }
}

/* Palettes mirrored from index.css so a drag can morph the whole
   page continuously Light -> Sunset -> Dark under the finger. */
const PALETTES = [
  { '--bg': '#f7f0e6', '--bg-2': '#f1e6d6', '--surface': '#fffaf1', '--ink': '#3b1118', '--muted': '#6e4a42', '--accent': '#8c2434', '--deep': '#5a1622', '--deep-ink': '#f7f0e6', '--blush': '#d8a48f', '--sun': '#d8a48f', '--sun-core': '#e9c4ae', '--closing-muted': '#e8c8b8', '--closing-accent': '#f0b49a', '--closing-btn-ink': '#3b1118' },
  { '--bg': '#f6d9c2', '--bg-2': '#eebd9f', '--surface': '#fbe7d2', '--ink': '#35121e', '--muted': '#4f2429', '--accent': '#6e1424', '--deep': '#4a1424', '--deep-ink': '#fbe7d2', '--blush': '#e8a58f', '--sun': '#ff7a4d', '--sun-core': '#f2a65a', '--closing-muted': '#eec9b8', '--closing-accent': '#ff9a70', '--closing-btn-ink': '#35121e' },
  { '--bg': '#1e1e24', '--bg-2': '#26262e', '--surface': '#2a2a33', '--ink': '#f4efea', '--muted': '#c3b2b6', '--accent': '#d8a0aa', '--deep': '#17171c', '--deep-ink': '#f4efea', '--blush': '#c98a94', '--sun': '#c98a94', '--sun-core': '#f4efea', '--closing-muted': '#cdb8bc', '--closing-accent': '#d8a0aa', '--closing-btn-ink': '#1e1e24' },
]
const NAV_BG = [[247, 240, 230], [248, 220, 198], [30, 30, 36]]
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t))
const rgb = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`

function morphTheme(t) {
  const root = document.documentElement
  const i = Math.min(Math.floor(t), 1)
  const f = Math.min(Math.max(t - i, 0), 1)
  const A = PALETTES[i]; const B = PALETTES[i + 1]
  Object.keys(A).forEach((k) => root.style.setProperty(k, rgb(mix(hex(A[k]), hex(B[k]), f))))
  root.style.setProperty('--nav-bg', rgb(mix(NAV_BG[i], NAV_BG[i + 1], f), 0.72))
  root.style.setProperty('--line', rgb(mix(hex(A['--ink']), hex(B['--ink']), f), 0.18))
  root.style.setProperty('--star-o', String(Math.max(0, t - 1)))
  root.dataset.morphing = 'true'
}
function clearMorph() {
  const root = document.documentElement
  ;[...Object.keys(PALETTES[0]), '--nav-bg', '--line', '--star-o'].forEach((k) => root.style.removeProperty(k))
  delete root.dataset.morphing
}

export function ModeToggle({ mode, setMode }) {
  const [hint, setHint] = useState(lagosSunsetNow)
  const [dragIcon, setDragIcon] = useState(null)
  const refs = useRef([])
  const trackRef = useRef(null)
  const drag = useRef(null)
  const spring = useRef(0)
  const suppressClick = useRef(0)

  useEffect(() => {
    const t = setInterval(() => setHint(lagosSunsetNow()), 60000)
    /* Chromium gets true SVG refraction; Safari/Firefox keep frosted glass */
    const ua = navigator.userAgent
    if (/Chrome\/|Chromium\/|Edg\//.test(ua) && !/OPR\//.test(ua)) {
      document.documentElement.classList.add('liquid-refract')
    }
    return () => { clearInterval(t); cancelAnimationFrame(spring.current); clearMorph() }
  }, [])

  const index = MODES.findIndex((m) => m.id === mode)
  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const setThumb = (t, stretch = 1, skew = 0) => {
    const el = trackRef.current
    if (!el) return
    el.style.setProperty('--thumb-t', String(t))
    el.style.setProperty('--thumb-stretch', String(stretch))
    el.style.setProperty('--thumb-skew', `${skew}deg`)
  }

  const settle = (target, velocity) => {
    const done = () => {
      clearMorph()
      setDragIcon(null)
      trackRef.current?.classList.remove('is-dragging')
      setMode(MODES[target].id)
      try { navigator.vibrate?.(10) } catch { /* unsupported */ }
    }
    if (reduced()) { setThumb(target); done(); return }
    let t = drag.current?.t ?? index
    let v = velocity
    let last = performance.now()
    const step = (now) => {
      const dt = Math.min((now - last) / 1000, 0.032); last = now
      const force = -170 * (t - target) - 22 * v
      v += force * dt; t += v * dt
      t = Math.min(2.08, Math.max(-0.08, t))
      setThumb(t, 1 + Math.min(Math.abs(v) * 0.05, 0.28), Math.max(-7, Math.min(7, v * 1.6)))
      morphTheme(Math.min(2, Math.max(0, t)))
      setDragIcon(MODES[Math.round(Math.min(2, Math.max(0, t)))].id)
      if (Math.abs(t - target) < 0.002 && Math.abs(v) < 0.02) { setThumb(target); done(); return }
      spring.current = requestAnimationFrame(step)
    }
    cancelAnimationFrame(spring.current)
    spring.current = requestAnimationFrame(step)
  }

  const tFromEvent = (e) => {
    const r = trackRef.current.getBoundingClientRect()
    return Math.min(2, Math.max(0, ((e.clientX - r.left) / r.width) * 3 - 0.5))
  }

  const onPointerDown = (e) => {
    if (e.button !== undefined && e.button !== 0) return
    cancelAnimationFrame(spring.current)
    trackRef.current.setPointerCapture?.(e.pointerId)
    const t = tFromEvent(e)
    drag.current = { id: e.pointerId, t, lastT: t, lastTime: performance.now(), v: 0, moved: false }
    trackRef.current.classList.add('is-dragging')
    setThumb(t, 1.18, 0)
    if (!reduced()) morphTheme(t)
    setDragIcon(MODES[Math.round(t)].id)
  }
  const onPointerMove = (e) => {
    const d = drag.current
    if (!d || e.pointerId !== d.id) return
    const t = tFromEvent(e)
    const now = performance.now()
    const dt = Math.max(now - d.lastTime, 1) / 1000
    d.v = 0.75 * d.v + 0.25 * ((t - d.lastT) / dt)
    if (Math.abs(t - d.t) > 0.01) d.moved = true
    d.t = t; d.lastT = t; d.lastTime = now
    setThumb(t, 1.18 + Math.min(Math.abs(d.v) * 0.06, 0.3), Math.max(-8, Math.min(8, d.v * 2)))
    if (!reduced()) morphTheme(t)
    setDragIcon(MODES[Math.round(t)].id)
  }
  const endDrag = (e, cancelled = false) => {
    const d = drag.current
    if (!d || e.pointerId !== d.id) return
    drag.current = null
    suppressClick.current = Date.now()
    const target = cancelled ? index : Math.round(Math.min(2, Math.max(0, d.t + d.v * 0.08)))
    drag.current = { t: d.t }
    settle(target, cancelled ? 0 : d.v)
    drag.current = null
  }

  const onKeyDown = (e) => {
    let next = null
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (index + 1) % MODES.length
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (index + MODES.length - 1) % MODES.length
    if (e.key === 'Home') next = 0
    if (e.key === 'End') next = MODES.length - 1
    if (next !== null) { e.preventDefault(); setThumb(next); setMode(MODES[next].id); refs.current[next]?.focus() }
  }

  const shown = dragIcon || mode
  return (
    <div className="mode-toggle-wrap glass">
      {hint && mode !== 'sunset' && <span className="sunset-hint">Lagos sunset</span>}
      <div
        ref={trackRef}
        className="mode-toggle"
        role="radiogroup"
        aria-label="Colour mode: light, sunset or dark. Drag the droplet or tap."
        data-mode={shown}
        style={{ '--thumb-t': index }}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={(e) => endDrag(e)}
        onPointerCancel={(e) => endDrag(e, true)}
      >
        <span className="mode-track" aria-hidden="true">
          <span className="mode-thumb">{ICONS[shown]}</span>
        </span>
        {MODES.map((m, i) => (
          <button
            key={m.id}
            ref={(el) => { refs.current[i] = el }}
            type="button"
            role="radio"
            aria-checked={mode === m.id}
            aria-label={m.id === 'sunset' && hint ? 'Sunset mode, it is sunset in Lagos now' : `${m.label} mode`}
            tabIndex={mode === m.id ? 0 : -1}
            className={`mode-stop${shown === m.id ? ' is-active' : ''}${m.id === 'sunset' && hint && mode !== 'sunset' ? ' is-hinting' : ''}`}
            onClick={() => { if (Date.now() - suppressClick.current > 350) { setThumb(i); setMode(m.id) } }}
          >
            <span className="mode-stop-icon">{ICONS[m.id]}</span>
            <span className="mode-stop-label">{m.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
