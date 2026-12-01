import { useEffect, useRef, useState } from 'react'

export function useInView(options = { threshold: 0.15 }) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true)
        io.disconnect()
      }
    }, options)
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return [ref, inView]
}

export function Reveal({ children, delay = 0, className = '', as: Tag = 'div', ...rest }) {
  const [ref, inView] = useInView()
  return (
    <Tag
      ref={ref}
      className={`reveal ${inView ? 'is-in' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

const AppleIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
    <path
      fill="currentColor"
      d="M16.37 12.73c.02 2.47 2.17 3.29 2.19 3.3-.02.06-.34 1.17-1.13 2.32-.68.99-1.39 1.98-2.5 2-1.1.02-1.45-.65-2.71-.65-1.25 0-1.65.63-2.69.67-1.07.04-1.89-1.07-2.58-2.06-1.4-2.03-2.48-5.73-1.03-8.23.72-1.24 2-2.03 3.39-2.05 1.06-.02 2.06.71 2.71.71.65 0 1.87-.88 3.15-.75.54.02 2.04.22 3.01 1.63-.08.05-1.8 1.05-1.78 3.13M14.3 5.6c.57-.7.96-1.66.85-2.62-.83.03-1.83.55-2.42 1.24-.53.61-1 1.6-.87 2.54.92.07 1.87-.47 2.44-1.16"
    />
  </svg>
)

const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
    <path
      fill="currentColor"
      d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5"
    />
  </svg>
)

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    <path fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" d="M7 17 17 7M8 7h9v9" />
  </svg>
)

export function StoreButton({ href, label = 'App Store' }) {
  return (
    <a className="btn btn-store" href={href} target="_blank" rel="noreferrer">
      <AppleIcon />
      <span>
        <small>Download on the</small>
        {label}
      </span>
    </a>
  )
}

export function GitHubButton({ href, label = 'View on GitHub' }) {
  return (
    <a className="btn btn-ghost" href={href} target="_blank" rel="noreferrer">
      <GitHubIcon />
      {label}
    </a>
  )
}

export function LinkButton({ href, children }) {
  return (
    <a className="btn btn-solid" href={href} target="_blank" rel="noreferrer">
      {children}
      <ArrowIcon />
    </a>
  )
}

export function Phone({ children, className = '' }) {
  return (
    <div className={`phone ${className}`}>
      <div className="phone-screen">{children}</div>
      <div className="phone-island" />
    </div>
  )
}

export function PhoneVideo({ src, poster, label }) {
  const ref = useRef(null)
  const [wrapRef, inView] = useInView({ threshold: 0.3 })
  useEffect(() => {
    if (inView) ref.current?.play().catch(() => {})
  }, [inView])
  return (
    <div ref={wrapRef}>
      <Phone>
        <video ref={ref} src={src} poster={poster} muted loop playsInline preload="metadata" aria-label={label} />
      </Phone>
    </div>
  )
}

export function AppHead({ icon, name, kicker }) {
  return (
    <div className="app-head">
      <img src={icon} alt="" width="72" height="72" />
      <div>
        <span className="kicker">{kicker}</span>
        <h3>{name}</h3>
      </div>
    </div>
  )
}
