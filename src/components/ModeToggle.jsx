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
    const h = Number(parts.find((p) => p.type === 'hour')?.value)
    const m = Number(parts.find((p) => p.type === 'minute')?.value)
    const mins = h * 60 + m
    return mins >= 17 * 60 + 30 && mins <= 19 * 60 + 15
  } catch {
    return false
  }
}

export function ModeToggle({ mode, setMode }) {
  const [hint, setHint] = useState(lagosSunsetNow)
  const refs = useRef([])

  useEffect(() => {
    const t = setInterval(() => setHint(lagosSunsetNow()), 60000)
    return () => clearInterval(t)
  }, [])

  const index = MODES.findIndex((m) => m.id === mode)

  const onKeyDown = (e) => {
    let next = null
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (index + 1) % MODES.length
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (index + MODES.length - 1) % MODES.length
    if (e.key === 'Home') next = 0
    if (e.key === 'End') next = MODES.length - 1
    if (next !== null) {
      e.preventDefault()
      setMode(MODES[next].id)
      refs.current[next]?.focus()
    }
  }

  return (
    <div className="mode-toggle-wrap">
      {hint && mode !== 'sunset' && <span className="sunset-hint">Lagos sunset</span>}
      <div
        className="mode-toggle"
        role="radiogroup"
        aria-label="Colour mode: light, sunset or dark"
        data-mode={mode}
        onKeyDown={onKeyDown}
      >
        <span className="mode-track" aria-hidden="true">
          <span className="mode-thumb" style={{ '--thumb-i': index }}>
            {ICONS[mode]}
          </span>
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
            className={`mode-stop${mode === m.id ? ' is-active' : ''}${m.id === 'sunset' && hint && mode !== 'sunset' ? ' is-hinting' : ''}`}
            onClick={() => setMode(m.id)}
          >
            <span className="mode-stop-icon">{ICONS[m.id]}</span>
            <span className="mode-stop-label">{m.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
