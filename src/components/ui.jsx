import { createContext, useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import { images, clinic } from '../data/clinic.js'

/* ---------- Review mode (shows “to confirm” markers) ---------- */
const ReviewCtx = createContext({ on: true, toggle: () => {} })

export function ReviewProvider({ children }) {
  const [on, setOn] = useState(() => {
    try {
      return localStorage.getItem('aarohan-review') !== 'off'
    } catch {
      return true
    }
  })
  useEffect(() => {
    document.body.classList.toggle('review-on', on)
    try {
      localStorage.setItem('aarohan-review', on ? 'on' : 'off')
    } catch {
      /* ignore */
    }
  }, [on])
  return <ReviewCtx.Provider value={{ on, toggle: () => setOn((v) => !v) }}>{children}</ReviewCtx.Provider>
}
export const useReview = () => useContext(ReviewCtx)

export function ReviewToggle() {
  const { on, toggle } = useReview()
  return (
    <button className="review-toggle" aria-pressed={on} onClick={toggle} title="Show or hide the markers on information that still needs confirmation from the hospital">
      <span className="switch" />
      Review mode {on ? 'on' : 'off'}
    </button>
  )
}

/** Inline marker for information pending confirmation (visible in review mode only). */
export function Verify({ label = 'To confirm', note }) {
  return (
    <span className="verify" title={note || 'Sourced from public listings: confirm with the hospital before publishing'}>
      {label}
    </span>
  )
}

/* ---------- Logo ---------- */
export function LogoMark(props) {
  return (
    <svg viewBox="0 0 48 48" fill="currentColor" aria-hidden="true" {...props}>
      <circle cx="24" cy="24" r="22.6" fill="none" stroke="currentColor" strokeWidth="1" opacity=".55" />
      <path d="M24 8.5c6.3 6.8 6.3 17 0 26.2-6.3-9.2-6.3-19.4 0-26.2z" />
      <path d="M24 34.7c-7.2-1.7-12.1-7.3-13-15.4 6.1 1.9 10.5 6.8 13 15.4z" opacity=".75" />
      <path d="M24 34.7c7.2-1.7 12.1-7.3 13-15.4-6.1 1.9-10.5 6.8-13 15.4z" opacity=".75" />
      <rect x="16" y="37.4" width="16" height="1.4" rx=".7" />
    </svg>
  )
}

export function Brand({ onClick }) {
  return (
    <Link to="/" className="brand" aria-label={`${clinic.name}: home`} onClick={onClick}>
      <LogoMark className="brand-mark" />
      <span className="brand-text">
        <span className="brand-name">Aarohan Ayurveda</span>
        <span className="brand-sub">Multispeciality &amp; Lifestyle Hospital</span>
      </span>
    </Link>
  )
}

/* ---------- Responsive image ---------- */
export function Img({ img, sizes = '(max-width: 860px) 100vw, 50vw', eager = false, className, style }) {
  const data = typeof img === 'string' ? images[img] : img
  if (!data) return null
  const src720 = `${data.src}-720.webp`
  const srcSet = data.small ? undefined : `${src720} 720w, ${data.src}-1280.webp 1280w`
  return (
    <img
      src={data.small ? src720 : `${data.src}-1280.webp`}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      alt={data.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchpriority={eager ? 'high' : undefined}
      className={className}
      style={style}
    />
  )
}

/* ---------- SEO ---------- */
export function useSeo(title, description) {
  useEffect(() => {
    const full = title ? `${title} | Aarohan Ayurveda, Jaipur` : 'Aarohan Ayurveda | Ayurvedic Hospital & Panchakarma in Jaipur'
    document.title = full
    const set = (sel, attr, val) => {
      let el = document.head.querySelector(sel)
      if (!el) {
        el = document.createElement('meta')
        const [k, v] = attr
        el.setAttribute(k, v)
        document.head.appendChild(el)
      }
      el.setAttribute('content', val)
    }
    if (description) {
      set('meta[name="description"]', ['name', 'description'], description)
      set('meta[property="og:description"]', ['property', 'og:description'], description)
    }
    set('meta[property="og:title"]', ['property', 'og:title'], full)
    const canon = document.head.querySelector('link[rel="canonical"]')
    if (canon) canon.setAttribute('href', `https://www.aarohanayurveda.com${window.location.pathname}`)
  }, [title, description])
}

/* ---------- Page hero ---------- */
export function PageHero({ eyebrow, title, intro, crumbs = [], image = 'herbsBowls' }) {
  return (
    <section className="page-hero">
      <div className="page-hero-bg">
        <Img img={image} eager sizes="100vw" />
      </div>
      <div className="container hero-anim">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          {crumbs.map((c, i) => (
            <span key={c.label} style={{ display: 'contents' }}>
              <span aria-hidden="true">/</span>
              {c.to && i < crumbs.length - 1 ? <Link to={c.to}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
            </span>
          ))}
        </nav>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1>{title}</h1>
        {intro && <p>{intro}</p>}
      </div>
    </section>
  )
}

export function SectionHead({ eyebrow, title, children, center = false, light = false }) {
  return (
    <div className={`section-head reveal ${center ? 'center' : ''}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 style={light ? { color: 'var(--ivory)' } : undefined}>{title}</h2>
      {children && <p className="lead">{children}</p>}
    </div>
  )
}

/* ---------- CTA band ---------- */
export function CtaBand({ title = 'Begin your journey to balanced health', text }) {
  return (
    <section className="section--tight">
      <div className="container">
        <div className="cta-band reveal">
          <div>
            <span className="eyebrow">Book a consultation</span>
            <h2>{title}</h2>
            <p>{text || 'Speak with our Ayurvedic physicians about your health concerns. Book online, message us on WhatsApp or call the hospital directly.'}</p>
          </div>
          <div className="btn-row">
            <Link to="/book-appointment" className="btn btn--gold">
              <Icon name="calendar" /> Book Appointment
            </Link>
            <a href={`tel:${clinic.phone.tel}`} className="btn btn--ghost-light">
              <Icon name="phone" /> {clinic.phone.display}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- Scroll reveal for all .reveal elements ---------- */
export function useRevealAll(dep) {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal:not(.in), .reveal-fade:not(.in)')
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [dep])
}

export function Stars({ n = 5 }) {
  return (
    <span className="stars" aria-hidden="true">
      {Array.from({ length: n }).map((_, i) => (
        <Icon key={i} name="star" />
      ))}
    </span>
  )
}
