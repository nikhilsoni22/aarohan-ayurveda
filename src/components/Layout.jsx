import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import Icon from './Icon.jsx'
import { Brand, ReviewToggle, Verify, useRevealAll } from './ui.jsx'
import { clinic, fullAddress, mapsLink, treatments, waLink } from '../data/clinic.js'

const nav = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/treatments', label: 'Treatments', dropdown: true },
  { to: '/doctors', label: 'Our Doctor' },
  { to: '/facilities', label: 'Facilities' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/testimonials', label: 'Testimonials' },
  { to: '/contact', label: 'Contact' },
]

function TopBar() {
  return (
    <div className="topbar">
      <div className="container">
        <div className="topbar-group">
          <span>
            <Icon name="pin" /> Tilak Nagar, Jaipur
          </span>
          <span>
            <Icon name="clock" /> Mon – Sat · 9:00 AM – 7:00 PM <Verify />
          </span>
        </div>
        <div className="topbar-group">
          <a href={`tel:${clinic.emergency.tel}`}>
            <Icon name="alert" /> Emergency: {clinic.emergency.display}
          </a>
          <a href={`mailto:${clinic.email.address}`}>
            <Icon name="mail" /> {clinic.email.address}
          </a>
        </div>
      </div>
    </div>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container">
          <Brand />
          <nav className="nav" aria-label="Main">
            {nav.map((n) =>
              n.dropdown ? (
                <div className="nav-dd" key={n.to}>
                  <NavLink to={n.to} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                    {n.label} <Icon name="chevron" />
                  </NavLink>
                  <div className="dd-panel">
                    {treatments.map((t) => (
                      <Link to={`/treatments/${t.slug}`} className="dd-item" key={t.slug}>
                        <span className="ic">
                          <Icon name={t.icon} />
                        </span>
                        <span>
                          <strong>{t.name}</strong>
                          <small>{t.summary}</small>
                        </span>
                      </Link>
                    ))}
                    <Link to="/treatments" className="dd-all">
                      View all treatments →
                    </Link>
                  </div>
                </div>
              ) : (
                <NavLink key={n.to} to={n.to} end={n.end} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                  {n.label}
                </NavLink>
              )
            )}
          </nav>
          <div className="header-cta">
            <a href={`tel:${clinic.phone.tel}`} className="btn btn--ghost btn--sm">
              <Icon name="phone" /> Call
            </a>
            <Link to="/book-appointment" className="btn btn--gold btn--sm">
              Book Appointment
            </Link>
            <button className="menu-btn" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="drawer" onClick={() => setOpen((v) => !v)}>
              <span />
            </button>
          </div>
        </div>
      </header>

      <div id="drawer" className={`drawer ${open ? 'open' : ''}`} aria-hidden={!open} inert={open ? undefined : ''}>
        {nav.map((n) => (
          <div key={n.to}>
            <NavLink to={n.to} end={n.end} className={({ isActive }) => `drawer-link ${isActive ? 'active' : ''}`}>
              {n.label} <Icon name="arrow" width="20" height="20" />
            </NavLink>
            {n.dropdown && (
              <div className="drawer-sub">
                {treatments.map((t) => (
                  <Link key={t.slug} to={`/treatments/${t.slug}`}>
                    {t.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
        <div className="drawer-contact">
          <Link to="/book-appointment" className="btn btn--gold btn--block">
            <Icon name="calendar" /> Book Appointment
          </Link>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn--wa btn--block">
            <Icon name="whatsapp" /> WhatsApp Us
          </a>
          <a href={`tel:${clinic.phone.tel}`} className="btn btn--ghost btn--block">
            <Icon name="phone" /> {clinic.phone.display}
          </a>
        </div>
      </div>
    </>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Brand />
            <p>
              A multispeciality Ayurvedic hospital in Tilak Nagar, Jaipur, offering Panchakarma, Kayachikitsa, Ksharasutra and lifestyle care under the guidance of experienced Ayurvedic physicians.
            </p>
            <p style={{ display: 'flex', gap: 10, alignItems: 'center', color: 'var(--gold-light)', fontWeight: 600, marginBottom: 0 }}>
              <Icon name="shield" width="18" height="18" /> NABH Accredited <Verify />
            </p>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/doctors">Our Doctor</Link></li>
              <li><Link to="/facilities">Hospital Facilities</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
              <li><Link to="/testimonials">Testimonials</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>
          <div>
            <h4>Treatments</h4>
            <ul>
              {treatments.map((t) => (
                <li key={t.slug}>
                  <Link to={`/treatments/${t.slug}`}>{t.name}</Link>
                </li>
              ))}
              <li><Link to="/book-appointment">Book an Appointment</Link></li>
            </ul>
          </div>
          <div>
            <h4>Visit Us</h4>
            <ul className="footer-contact">
              <li>
                <Icon name="pin" />
                <a href={mapsLink} target="_blank" rel="noopener noreferrer">{fullAddress}</a>
              </li>
              <li>
                <Icon name="phone" />
                <a href={`tel:${clinic.phone.tel}`}>{clinic.phone.display}</a>
              </li>
              <li>
                <Icon name="alert" />
                <span>
                  Emergency: <a href={`tel:${clinic.emergency.tel}`}>{clinic.emergency.display}</a> <Verify />
                </span>
              </li>
              <li>
                <Icon name="mail" />
                <span>
                  <a href={`mailto:${clinic.email.address}`}>{clinic.email.address}</a> <Verify />
                </span>
              </li>
              <li>
                <Icon name="clock" />
                <span>
                  Mon – Sat: 9:00 AM – 7:00 PM <Verify />
                  <br />
                  Sunday: To be confirmed
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer-word" aria-hidden="true">Aarohan</div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} {clinic.fullName}. All rights reserved.</span>
        <span>
          Information on this site is for general awareness and does not replace a consultation with a qualified physician. ·{' '}
          <Link to="/credits">Image credits</Link>
        </span>
      </div>
    </footer>
  )
}

function FloatingActions() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => setShow(window.scrollY > 700)
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <>
      <a className="wa-fab" href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="Book an appointment on WhatsApp">
        <Icon name="whatsapp" />
        <span className="wa-tip">Book on WhatsApp</span>
      </a>
      <button className={`back-top ${show ? 'show' : ''}`} aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        <Icon name="up" />
      </button>
      <nav className="mobile-bar" aria-label="Quick actions">
        <a href={`tel:${clinic.phone.tel}`}>
          <Icon name="phone" /> Call
        </a>
        <Link to="/book-appointment" className="primary">
          <Icon name="calendar" /> Book
        </Link>
        <a href={waLink()} target="_blank" rel="noopener noreferrer" className="wa">
          <Icon name="whatsapp" /> WhatsApp
        </a>
      </nav>
    </>
  )
}

export default function Layout() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash)
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60)
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  useRevealAll(pathname)

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <TopBar />
      <Header />
      <main id="main" key={pathname} className="page-enter">
        <Outlet />
      </main>
      <Footer />
      <FloatingActions />
      <ReviewToggle />
    </>
  )
}
