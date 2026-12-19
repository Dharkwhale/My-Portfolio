import { useEffect, useRef, useState } from 'react'

const COVER_MS = 2000
const SHOT_MS = 3600

export function ProjectPanel({ project, flip, onVisible, index }) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  const [phase, setPhase] = useState('cover') // cover | shots
  const [shot, setShot] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const hasShots = project.shots.length > 0
  const touch = useRef(null)
  const suppressClick = useRef(false)
  const [dragX, setDragX] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting)
        if (entry.isIntersecting) onVisible?.(index)
      },
      { threshold: 0.3 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [onVisible, index])

  // Leaving view fully resets the sequence; returning restarts from the cover.
  useEffect(() => {
    if (!inView) {
      setPhase('cover')
      setShot(0)
      setPaused(false)
    }
  }, [inView])

  useEffect(() => {
    if (!inView || !hasShots || reduced || paused) return undefined
    const delay = phase === 'cover' ? COVER_MS : SHOT_MS
    const t = setTimeout(() => {
      if (phase === 'cover') {
        setPhase('shots')
        setShot(0)
      } else {
        setShot((s) => (s + 1) % project.shots.length)
      }
    }, delay)
    return () => clearTimeout(t)
  }, [inView, hasShots, reduced, paused, phase, shot, project.shots.length])

  const showShots = hasShots && (phase === 'shots' || reduced)

  return (
    <article ref={ref} className={`project${flip ? ' project-flip' : ''}`}>
      <div className="project-meta">
        <p className="project-index">{project.index}</p>
        <h3 className="project-title">{project.title}</h3>
        <p className="project-kind">{project.kind}</p>
        <p className="project-summary">{project.summary}</p>
        <ul className="chip-row" aria-label={`${project.title} stack`}>
          {project.stack.map((s) => (
            <li key={s} className="chip">{s}</li>
          ))}
        </ul>
        <div className="project-links">
          {project.href && (
            <a href={project.href} target="_blank" rel="noopener noreferrer" data-cursor="View live">
              View live <span aria-hidden="true">↗</span>
            </a>
          )}
          {project.repo && (
            <a href={project.repo} target="_blank" rel="noopener noreferrer" data-cursor="View code">
              GitHub <span aria-hidden="true">↗</span>
            </a>
          )}
          {!project.href && project.note && <span className="project-note">{project.note}</span>}
        </div>
      </div>

      <div
        className="project-stage"
        data-cursor={hasShots ? (paused ? 'Play' : 'Pause') : undefined}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        onClick={() => {
          if (suppressClick.current) { suppressClick.current = false; return }
          if (hasShots) setPaused((p) => !p)
        }}
        onTouchStart={(e) => {
          touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY, horizontal: false }
        }}
        onTouchMove={(e) => {
          if (!touch.current || !hasShots) return
          const dx = e.touches[0].clientX - touch.current.x
          const dy = e.touches[0].clientY - touch.current.y
          if (!touch.current.horizontal && Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 1.4) {
            touch.current.horizontal = true
          }
          if (touch.current.horizontal) setDragX(Math.max(-90, Math.min(90, dx)))
        }}
        onTouchEnd={(e) => {
          if (!touch.current) return
          const dx = e.changedTouches[0].clientX - touch.current.x
          const wasHorizontal = touch.current.horizontal
          touch.current = null
          setDragX(0)
          if (!wasHorizontal || !hasShots) return
          suppressClick.current = true
          if (Math.abs(dx) > 44) {
            setPhase('shots')
            setPaused(true)
            setShot((s) => (s + (dx < 0 ? 1 : project.shots.length - 1)) % project.shots.length)
          }
        }}
        onTouchCancel={() => { touch.current = null; setDragX(0) }}
      >
        <div className={`project-cover${showShots ? ' is-hidden' : ''}`} aria-hidden={showShots}>
          <p className="cover-index">{project.index}</p>
          <p className="cover-title">{project.title}</p>
          <p className="cover-kind">{project.kind}</p>
          {!hasShots && <p className="cover-note">{project.note}</p>}
        </div>

        {hasShots && !reduced && (
          <div className={`project-shots${showShots ? ' is-visible' : ''}`}>
            {project.shots.map((s, i) => (
              <img
                key={s.src}
                src={s.src}
                alt={i === shot ? s.alt : ''}
                loading="lazy"
                className={i === shot ? 'is-active' : ''}
                style={i === shot && dragX ? { transform: `translateX(${dragX}px) scale(1.02)`, transition: 'none' } : undefined}
                draggable={false}
              />
            ))}
          </div>
        )}

        {hasShots && reduced && (
          <div className="project-shots-static">
            {project.shots.map((s) => (
              <img key={s.src} src={s.src} alt={s.alt} loading="lazy" />
            ))}
          </div>
        )}

        {hasShots && !reduced && (
          <div className="project-stage-bar">
            <span className="shot-caption" aria-live="off">
              {showShots ? project.shots[shot].caption : 'Selected work'}
            </span>
            <span className="shot-dots">
              {project.shots.map((s, i) => (
                <button
                  key={s.src}
                  type="button"
                  aria-label={`Show screenshot ${i + 1} of ${project.title}: ${s.caption}`}
                  aria-current={showShots && i === shot}
                  className={showShots && i === shot ? 'is-active' : ''}
                  onClick={(e) => {
                    e.stopPropagation()
                    setPhase('shots')
                    setShot(i)
                  }}
                />
              ))}
            </span>
            <span className="shot-counter">
              {showShots ? String(shot + 1).padStart(2, '0') : '00'} / {String(project.shots.length).padStart(2, '0')}
            </span>
          </div>
        )}
      </div>
    </article>
  )
}
