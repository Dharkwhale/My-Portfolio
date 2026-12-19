import { useCallback, useEffect, useRef, useState } from 'react'
import { ModeToggle } from './components/ModeToggle'
import { ProjectPanel } from './components/ProjectPanel'
import { Cursor } from './components/Cursor'
import { projects, experience, capabilities, hirePaths } from './data/content'

const EMAIL = 'tstundes@gmail.com'
const SECTIONS = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'hire', label: 'Hire' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true)
          io.disconnect()
        }
      },
      { threshold: 0.12 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div
      ref={ref}
      className={`reveal${inView ? ' is-in' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

function Magnetic({ children }) {
  const ref = useRef(null)
  const onMove = (e) => {
    const el = ref.current
    if (!el || !window.matchMedia('(pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = el.getBoundingClientRect()
    const x = ((e.clientX - r.left) / r.width - 0.5) * 10
    const y = ((e.clientY - r.top) / r.height - 0.5) * 8
    el.style.transform = `translate(${x}px, ${y}px)`
  }
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = ''
  }
  return (
    <span
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ display: 'inline-block', transition: 'transform 0.3s cubic-bezier(0.22,1,0.36,1)' }}
    >
      {children}
    </span>
  )
}

function useLagosTime() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const tick = () => {
      try {
        setTime(
          new Intl.DateTimeFormat('en-GB', {
            timeZone: 'Africa/Lagos',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false,
          }).format(new Date()),
        )
      } catch {
        setTime('')
      }
    }
    tick()
    const t = setInterval(tick, 1000)
    return () => clearInterval(t)
  }, [])
  return time
}

const QR_PATTERN = [
  1,1,1,0,1,0,1,1,1,
  1,0,1,0,0,1,1,0,1,
  1,1,1,1,0,0,1,1,1,
  0,0,1,0,1,1,0,1,0,
  1,0,0,1,1,0,1,0,1,
  0,1,1,0,0,1,0,1,1,
  1,1,1,0,1,0,1,0,0,
  1,0,1,1,0,1,0,1,1,
  1,1,1,0,1,1,1,0,1,
]


/* Deterministic starfield: Dark hero + footer only, fades with morph */
function Stars({ count = 70, className = '' }) {
  const stars = Array.from({ length: count }, (_, i) => {
    const x = ((i * 37.31 + 11) % 100)
    const y = ((i * 53.77 + 7) % 100)
    const size = 1 + ((i * 7) % 3) * 0.7
    return (
      <i key={i} style={{
        left: `${x}%`, top: `${y}%`, width: size, height: size,
        animationDelay: `${(i % 9) * 0.45}s`, opacity: 0.35 + ((i * 13) % 60) / 100,
      }} />
    )
  })
  return <div className={`stars ${className}`} aria-hidden="true">{stars}</div>
}

function Ticket() {
  const [checked, setChecked] = useState(false)
  const touchX = useRef(null)
  return (
    <div
      className={`ticket${checked ? ' is-checked' : ''}`}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return
        const dx = e.changedTouches[0].clientX - touchX.current
        touchX.current = null
        if (Math.abs(dx) > 56) setChecked(true)
      }}
    >
      <div className="ticket-head">
        <div>
          <p className="mono-label" style={{ margin: 0 }}>Admit one</p>
          <p style={{ margin: '0.3rem 0 0', fontWeight: 800, fontSize: '1.3rem' }}>
            Frontend <span className="serif-i" style={{ color: 'var(--accent)' }}>engineer</span>
          </p>
        </div>
        <span className="script" style={{ fontSize: '1.8rem', color: 'var(--accent)' }}>Salman</span>
      </div>
      <div className="ticket-body">
        <div>
          <p className="mono-label">Passenger</p>
          <p style={{ fontWeight: 700, margin: '0.2rem 0 1rem' }}>Salman Babatunde Sanusi</p>
          <p className="mono-label">Route</p>
          <p style={{ fontWeight: 700, margin: '0.2rem 0 1.2rem' }}>Open to remote · GMT+1</p>
          <button
            type="button"
            className="btn btn-solid"
            data-cursor="Check in"
            aria-pressed={checked}
            onClick={() => setChecked((c) => !c)}
          >
            {checked ? 'Checked in' : 'Check in'}
          </button>
        </div>
        <div className="qr" aria-hidden="true">
          {QR_PATTERN.map((on, i) => (
            <i key={i} className={on ? 'on' : ''} />
          ))}
        </div>
      </div>
      <span className="stamp" aria-hidden="true">Checked-in</span>
      <span aria-live="polite" className="mono-label" style={{ display: 'block', marginTop: '1rem' }}>
        {checked ? 'Boarding now: full-time, contract and Web3.' : 'Tap check in, or swipe the ticket, to reveal the code.'}
      </span>
    </div>
  )
}

function ContactForm() {
  const formRef = useRef(null)
  const [status, setStatus] = useState('')
  const serviceId = import.meta.env.VITE_SERVICE_ID
  const templateId = import.meta.env.VITE_TEMPLATE_ID
  const publicKey = import.meta.env.VITE_PUBLIC_KEY
  const wired = Boolean(serviceId && templateId && publicKey)

  if (!wired) {
    return (
      <div>
        <p style={{ color: 'var(--muted)', lineHeight: 1.65 }}>
          The fastest route is email. Tell me about the role or the product,
          and I usually reply within a day.
        </p>
        <Magnetic>
          <a className="btn btn-solid" href={`mailto:${EMAIL}?subject=Frontend%20opportunity`} data-cursor="Email me">
            Email me <span className="arrow" aria-hidden="true">↗</span>
          </a>
        </Magnetic>
      </div>
    )
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const emailjs = (await import('emailjs-com')).default
      await emailjs.sendForm(serviceId, templateId, formRef.current, publicKey)
      setStatus('sent')
      formRef.current?.reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <form ref={formRef} onSubmit={onSubmit}>
      <label className="field">
        <span className="mono-label">Name</span>
        <input name="name" required autoComplete="name" placeholder="Your name" />
      </label>
      <label className="field">
        <span className="mono-label">Email</span>
        <input name="email" type="email" required autoComplete="email" placeholder="you@example.com" />
      </label>
      <label className="field">
        <span className="mono-label">Message</span>
        <textarea name="message" rows={5} required placeholder="Tell me about your project or role…" />
      </label>
      <button type="submit" className="btn btn-solid" disabled={status === 'sending'} data-cursor="Send">
        {status === 'sending' ? 'Sending…' : 'Send message'}
      </button>
      <p aria-live="polite" style={{ minHeight: '1.4em', color: 'var(--muted)' }}>
        {status === 'sent' && 'Received. I will get back to you soon.'}
        {status === 'error' && `Something went wrong. Email me directly at ${EMAIL}.`}
      </p>
    </form>
  )
}

export default function App() {
  const [mode, setModeState] = useState(() => {
    try {
      const saved = localStorage.getItem('portfolio-mode')
      return ['light', 'sunset', 'dark'].includes(saved) ? saved : 'light'
    } catch {
      return 'light'
    }
  })
  const [active, setActive] = useState('')
  const [copied, setCopied] = useState(false)
  const [activeProject, setActiveProject] = useState(0)
  const marqueeRef = useRef(null)
  const markProject = useCallback((i) => setActiveProject(i), [])
  const lagosTime = useLagosTime()

  const setMode = (next) => {
    setModeState(next)
    try {
      localStorage.setItem('portfolio-mode', next)
    } catch {
      /* private mode: choice lasts for the visit */
    }
  }

  useEffect(() => {
    document.documentElement.dataset.mode = mode
    const theme = { light: '#f7f0e6', sunset: '#f8dcc6', dark: '#1e1e24' }[mode]
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme)
  }, [mode])

  useEffect(() => {
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight
        const p = max > 0 ? Math.min(window.scrollY / max, 1) : 0
        const root = document.documentElement.style
        root.setProperty('--scrollp', String(p))
        root.setProperty('--dusk', String(p))
        root.setProperty('--dusk-hero', String(Math.min(window.scrollY / window.innerHeight, 1)))
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  // Mobile marquee: drift + scroll-velocity reaction (desktop keeps CSS loop)
  useEffect(() => {
    const track = marqueeRef.current
    if (!track) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    let raf = 0
    let pos = 0
    let vel = 0
    let lastY = window.scrollY
    const onScroll = () => {
      vel += (window.scrollY - lastY) * 0.55
      lastY = window.scrollY
    }
    const loop = () => {
      if (window.innerWidth <= 860) {
        pos -= 0.45 + vel
        vel *= 0.92
        const half = track.scrollWidth / 2
        if (half > 0) {
          if (pos <= -half) pos += half
          if (pos > 0) pos -= half
        }
        track.style.transform = `translateX(${pos}px)`
      } else {
        track.style.transform = ''
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  return (
    <>
            <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <defs>
          <filter id="liquid-lens" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.008 0.012" numOctaves="2" seed="7" result="noise" />
            <feGaussianBlur in="noise" stdDeviation="6" result="soft" />
            <feDisplacementMap in="SourceGraphic" in2="soft" scale="26" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>
      <div className="scroll-progress" aria-hidden="true" />
      <Cursor />
      <header className="nav glass">
        <a className="nav-brand" href="#top" aria-label="Salman Babatunde Sanusi, back to top">
          Salman<span className="brand-dot" aria-hidden="true">.</span>
        </a>
        <nav className="nav-links" aria-label="Sections">
          {SECTIONS.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className={`nav-link${active === id ? ' is-active' : ''}${['work', 'hire', 'contact'].includes(id) ? ' keep-mobile' : ''}`}
              aria-current={active === id ? 'true' : undefined}
            >
              <span className="roll">
                <span>{label}</span>
                <span aria-hidden="true">{label}</span>
              </span>
            </a>
          ))}
        </nav>
      </header>
      <ModeToggle mode={mode} setMode={setMode} />

      <main id="top">
        <section className="hero">
          <Stars count={80} className="stars-hero" />
          <div className="hero-sun" aria-hidden="true" />
          <div className="hero-horizon" aria-hidden="true" />
          <div className="hero-top">
            <span className="availability">
              <span className="availability-dot" aria-hidden="true" />
              Available for full-time, contract and Web3
            </span>
            <span className="mono-label">Nigeria · Remote · GMT+1</span>
            {lagosTime && <span className="mono-label">Lagos {lagosTime}</span>}
          </div>

          <h1 className="hero-name">
            <span className="line"><span>Salman</span></span>
            <span className="line"><span className="serif-i">Babatunde</span></span>
            <span className="line"><span>Sanusi</span></span>
          </h1>

          <p className="hero-role">
            <strong>Frontend Engineer</strong> building elegant, premium interfaces with
            React, Next.js, TypeScript and Tailwind CSS, from immersive sound
            platforms to live on-chain dashboards.
          </p>

          <div className="hero-ctas">
            <Magnetic>
              <a className="btn btn-solid" href="#work" data-cursor="View work">
                View selected work <span className="arrow" aria-hidden="true">↘</span>
              </a>
            </Magnetic>
            <Magnetic>
              <a
                className="btn"
                href="/cv/Salman_Sanusi_Frontend_Engineer_CV.pdf"
                download
                data-cursor="Download CV"
              >
                Download CV <span className="arrow" aria-hidden="true">↓</span>
              </a>
            </Magnetic>
            <Magnetic>
              <button type="button" className="btn" onClick={copyEmail} data-cursor="Copy">
                {copied ? 'Copied' : EMAIL}
              </button>
            </Magnetic>
          </div>

          <div className="proof-strip">
            <div>
              <b>The Incubator Collective</b>
              <span>Frontend Developer, Soundscape, Jan 2025 – Present</span>
            </div>
            <div>
              <b>ASAPYOU</b>
              <span>Lead Frontend Developer, multi-tenant delivery</span>
            </div>
            <div>
              <b>TicketingVilla</b>
              <span>Paid contract shipped end to end in about two weeks</span>
            </div>
            <div>
              <b>Bourse</b>
              <span>Live Robinhood Chain analytics, mainnet data</span>
            </div>
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track" ref={marqueeRef}>
            {[0, 1].map((copy) => (
              <span key={copy} style={{ display: 'contents' }}>
                <span>React</span><span className="serif-i">Next.js</span>
                <span>TypeScript</span><span className="serif-i">Tailwind CSS</span>
                <span>Storybook</span><span className="serif-i">Framer Motion</span>
                <span>Solidity</span><span className="serif-i">viem</span>
                <span>Foundry</span><span className="serif-i">Base UI</span>
              </span>
            ))}
          </div>
        </div>

        <section className="section" id="work">
          <div className="section-head">
            <h2 className="section-title">Selected <span className="serif-i">work</span></h2>
            <span className="mono-label">2025 – 2026</span>
          </div>
          <div className="work-progress glass" aria-hidden="true">
            <span className="work-progress-index">{projects[activeProject].index} / 06</span>
            <span className="work-progress-title">{projects[activeProject].title}</span>
            <span className="work-progress-dots">
              {projects.map((p, i) => (
                <i key={p.id} className={i === activeProject ? 'is-active' : ''} />
              ))}
            </span>
          </div>
          {projects.map((project, i) => (
            <Reveal key={project.id} delay={(i % 3) * 80}>
              <ProjectPanel project={project} flip={i % 2 === 1} onVisible={markProject} index={i} />
            </Reveal>
          ))}
        </section>

        <section className="section" aria-label="Check in">
          <div className="ticket-wrap">
            <Reveal>
              <p className="mono-label">One interactive moment</p>
              <h2 className="section-title" style={{ margin: '0.6rem 0 1rem' }}>
                Your <span className="serif-i">ticket</span> in
              </h2>
              <p style={{ color: 'var(--muted)', lineHeight: 1.65, maxWidth: '48ch' }}>
                TicketingVilla taught me that entry should feel effortless:
                buy, get a QR code by email, scan, walk in. This ticket works
                the same way. Check in.
              </p>
            </Reveal>
            <Reveal delay={120}>
              <Ticket />
            </Reveal>
          </div>
        </section>

        <section className="section" id="experience">
          <div className="section-head">
            <h2 className="section-title">Experi<span className="serif-i">ence</span></h2>
            <span className="mono-label">2023 – Present</span>
          </div>
          {experience.map((job) => (
            <Reveal key={`${job.org}-${job.period}`}>
              <div className="exp-row">
                <div>
                  <p className="exp-role">{job.role}</p>
                  <span className="exp-org">{job.org}</span>
                </div>
                <p className="exp-detail">{job.detail}</p>
                <span className="exp-period">{job.period}</span>
              </div>
            </Reveal>
          ))}

          <Reveal>
            <p className="mono-label" style={{ marginTop: '3.5rem' }}>Capabilities</p>
            <ul className="chip-row" aria-label="Capabilities">
              {capabilities.map((c, i) => (
                <li key={c} className="chip" style={{ transitionDelay: `${(i % 8) * 30}ms` }}>{c}</li>
              ))}
            </ul>
          </Reveal>
        </section>

        <section className="section" id="hire">
          <div className="section-head">
            <h2 className="section-title">Three ways to <span className="serif-i">hire me</span></h2>
            <span className="mono-label">CV for each path</span>
          </div>
          <div className="hire-grid">
            {hirePaths.map((path, i) => (
              <Reveal key={path.title} delay={i * 110}>
                <article className="hire-card">
                  <h3>{path.title}</h3>
                  <p>{path.detail}</p>
                  <a className="btn" href={path.cv} download data-cursor="Download CV">
                    {path.label} <span className="arrow" aria-hidden="true">↓</span>
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="section" id="about">
          <Reveal>
            <p className="mono-label">About</p>
            <p className="manifesto" style={{ marginTop: '1.2rem' }}>
              I build interfaces people <span className="serif-i">remember</span>,
              with the engineering discipline to make them{' '}
              <span className="serif-i">last</span>.
            </p>
            <p style={{ color: 'var(--muted)', lineHeight: 1.7, maxWidth: '62ch', marginTop: '1.8rem' }}>
              From leading a multi-tenant delivery frontend to shipping a
              ticketing platform end to end, and reading live chain data into
              a dashboard anyone can open, my work sits where visual craft
              meets real product constraints: payments, roles, scheduling,
              and data that never stops moving.
            </p>
          </Reveal>
        </section>

        <section className="section closing-zone" id="contact">
          <Reveal>
            <p className="mono-label">Contact</p>
            <h2 className="contact-big" style={{ marginTop: '1rem' }}>
              Let’s build<br />
              <span className="serif-i">something</span>
            </h2>
          </Reveal>
          <div className="contact-grid">
            <Reveal>
              <div style={{ display: 'grid', gap: '1.1rem', fontWeight: 650 }}>
                <button
                  type="button"
                  onClick={copyEmail}
                  data-cursor="Copy"
                  style={{
                    background: 'none', border: 0, padding: 0, font: 'inherit',
                    color: 'inherit', cursor: 'pointer', textAlign: 'left',
                  }}
                >
                  {copied ? 'Copied to clipboard' : EMAIL}
                </button>
                <a href="https://github.com/Dharkwhale" target="_blank" rel="noopener noreferrer" data-cursor="GitHub" style={{ color: 'inherit' }}>
                  github.com/Dharkwhale ↗
                </a>
                <a
                  href="https://www.linkedin.com/in/salman-sanusi-1bba08406/"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="LinkedIn"
                  style={{ color: 'inherit' }}
                >
                  LinkedIn ↗
                </a>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <ContactForm />
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="footer closing-zone">
        <Stars count={46} className="stars-footer" />
        <div className="footer-top">
          <p className="footer-wordmark" aria-hidden="true">
            Salman<span className="brand-dot">.</span>
          </p>
          <nav className="footer-nav" aria-label="Footer">
            <a href="#work">Work</a>
            <a href="#experience">Experience</a>
            <a href="#hire">Hire</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
        <div className="footer-row">
          <span className="mono-label">
            Designed and built by Salman Sanusi · © 2026
          </span>
          <div className="footer-links">
            <a href={`mailto:${EMAIL}`} data-cursor="Email me">Email</a>
            <a href="https://github.com/Dharkwhale" target="_blank" rel="noopener noreferrer" data-cursor="GitHub">
              GitHub ↗
            </a>
            <a
              href="https://www.linkedin.com/in/salman-sanusi-1bba08406/"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="LinkedIn"
            >
              LinkedIn ↗
            </a>
          </div>
          <button
            type="button"
            className="back-top glass"
            aria-label="Back to top"
            data-cursor="Top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <svg width="52" height="52" viewBox="0 0 52 52" aria-hidden="true">
              <circle cx="26" cy="26" r="25" />
            </svg>
            ↑
          </button>
        </div>
      </footer>
      <div className={`copy-toast glass${copied ? ' is-visible' : ''}`} role="status" aria-live="polite">
        Email copied · {EMAIL}
      </div>
    </>
  )
}
