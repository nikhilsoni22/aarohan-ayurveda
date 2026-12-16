import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import { Img, SectionHead, Stars, Verify } from './ui.jsx'
import { AppointmentForm, MapEmbed } from './Forms.jsx'
import {
  clinic,
  doctor,
  facilities,
  faqs,
  fullAddress,
  googleReviewsLink,
  images,
  mapsLink,
  nabh,
  reviewThemes,
  schemes,
  treatments,
  unverifiedConditions,
  waLink,
} from '../data/clinic.js'

/* ------------------------------ Treatments ------------------------------ */
export function TreatmentsGrid({ heading = true }) {
  return (
    <section className="section section--beige" id="treatments">
      <div className="container">
        {heading && (
          <SectionHead eyebrow="Treatments & Therapies" title={<>Classical Ayurveda, <em className="accent">personalised</em> for you</>} center>
            Our care spans four core areas. Each treatment plan begins with a physician consultation and follows classical Ayurvedic principles.
          </SectionHead>
        )}
        <div className="grid-4">
          {treatments.map((t, i) => (
            <Link to={`/treatments/${t.slug}`} className="t-card reveal" style={{ '--d': `${i * 0.08}s` }} key={t.slug}>
              <div className="t-card-img">
                <Img img={t.image} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" />
                {t.nabh && (
                  <span className="chip">
                    <Icon name="shield" /> NABH scope
                  </span>
                )}
                <span className="t-card-icon">
                  <Icon name={t.icon} />
                </span>
              </div>
              <div className="t-card-body">
                <span className="sanskrit">{t.sanskrit}</span>
                <h3>{t.name}</h3>
                <p>{t.summary}</p>
                <span className="link-arrow">
                  Explore <Icon name="arrow" />
                </span>
              </div>
            </Link>
          ))}
        </div>
        <div className="review-only" style={{ marginTop: 36 }}>
          <div className="review-note">
            <strong>◆ Not published as confirmed services:</strong> online directories also list {unverifiedConditions.join(', ')}. Add these only after the hospital confirms them.
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------ Doctor ------------------------------ */
export function DoctorSection({ detailed = false }) {
  return (
    <section className="section" id="doctor">
      <div className="container split">
        <div className="reveal">
          <div className="frame">
            <div className="portrait">
              <span className="portrait-ring" />
              <span className="portrait-ring r2" />
              <span className="portrait-mono">KVN</span>
              <span className="portrait-cap">Official photograph to be provided by the hospital</span>
            </div>
          </div>
        </div>
        <div className="reveal" style={{ '--d': '.12s' }}>
          <span className="eyebrow">Our Founder</span>
          <h2 className="doc-name">{doctor.name}</h2>
          <p className="doc-role">
            Ayurvedic Physician · Kayachikitsa &amp; Panchakarma <Verify note="Confirm current designation and hospital role" />
          </p>
          <div className="quals">
            {doctor.qualifications.map((q) => (
              <span className="qual" key={q}>
                <Icon name="cap" /> {q}
              </span>
            ))}
            <Verify note="Confirm qualifications" />
          </div>
          <div className="doc-meta">
            <div>
              <strong>20+ yrs</strong>
              <span>
                Clinical experience <Verify note={doctor.experienceNote} />
              </span>
            </div>
            <div>
              <strong>100+</strong>
              <span>
                Published articles <Verify />
              </span>
            </div>
          </div>
          <ul className="checklist">
            {doctor.associations.map((a) => (
              <li key={a}>
                <span className="tick">
                  <Icon name="check" />
                </span>
                <span>{a}</span>
              </li>
            ))}
          </ul>
          {detailed ? (
            <div className="review-only">
              <div className="review-note" style={{ marginBottom: 24 }}>
                <strong>◆ Pending from hospital:</strong> official photograph, a full biography, and the current designation and experience. {doctor.experienceNote} Details of other doctors on the team are also still needed.
              </div>
            </div>
          ) : null}
          <div className="btn-row">
            <Link to="/book-appointment" className="btn">
              <Icon name="calendar" /> Book a Consultation
            </Link>
            {!detailed && (
              <Link to="/doctors" className="btn btn--ghost">
                Full Profile <Icon name="arrow" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------ NABH / Trust ------------------------------ */
function Seal() {
  return (
    <div className="seal" aria-hidden="true">
      <svg viewBox="0 0 300 300">
        <defs>
          <path id="circ" d="M150,150 m-118,0 a118,118 0 1,1 236,0 a118,118 0 1,1 -236,0" />
        </defs>
        <circle cx="150" cy="150" r="146" fill="none" stroke="currentColor" strokeWidth="1" opacity=".5" />
        <circle cx="150" cy="150" r="134" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 6" opacity=".7" />
        <g className="seal-text">
          <text fill="currentColor" fontSize="13.5" letterSpacing="5.2" fontFamily="Manrope, sans-serif" fontWeight="700">
            <textPath href="#circ">NABH ACCREDITED · PANCHAKARMA · KAYACHIKITSA ·</textPath>
          </text>
        </g>
        <circle cx="150" cy="150" r="96" fill="rgba(212,184,119,.08)" stroke="currentColor" strokeWidth="1.2" />
        <g transform="translate(118 92) scale(1.35)" fill="currentColor">
          <path d="M24 8.5c6.3 6.8 6.3 17 0 26.2-6.3-9.2-6.3-19.4 0-26.2z" />
          <path d="M24 34.7c-7.2-1.7-12.1-7.3-13-15.4 6.1 1.9 10.5 6.8 13 15.4z" opacity=".75" />
          <path d="M24 34.7c7.2-1.7 12.1-7.3 13-15.4-6.1 1.9-10.5 6.8-13 15.4z" opacity=".75" />
        </g>
        <text x="150" y="182" textAnchor="middle" fill="#faf6ee" fontSize="30" fontFamily="Cormorant Garamond, serif" fontWeight="600" letterSpacing="3">NABH</text>
        <text x="150" y="203" textAnchor="middle" fill="currentColor" fontSize="10" fontFamily="Manrope, sans-serif" fontWeight="700" letterSpacing="3">ACCREDITED</text>
      </svg>
    </div>
  )
}

export function NabhSection() {
  return (
    <section className="section section--dark" id="nabh">
      <div className="container split">
        <div className="reveal">
          <Seal />
        </div>
        <div className="reveal" style={{ '--d': '.12s' }}>
          <span className="eyebrow">Accreditation &amp; Trust</span>
          <h2>
            Care measured against <em className="accent" style={{ color: 'var(--gold-light)' }}>national standards</em>
          </h2>
          <p className="lead">
            Aarohan Ayurveda is listed as accredited by the National Accreditation Board for Hospitals &amp; Healthcare Providers (NABH), India’s benchmark for quality and patient safety in healthcare.
          </p>
          <div className="cert-grid">
            <div className="cert">
              <small>Certificate No.</small>
              <strong>
                {nabh.certificate} <Verify />
              </strong>
            </div>
            <div className="cert">
              <small>Valid until</small>
              <strong>
                {nabh.validUntil} <Verify />
              </strong>
            </div>
            <div className="cert" style={{ gridColumn: '1 / -1' }}>
              <small>Accredited scope</small>
              <strong>{nabh.scope.join(' · ')}</strong>
            </div>
          </div>
          <div className="chip-list">
            {schemes.slice(1).map((s) => (
              <span className="chip chip--plain" key={s.name}>
                <Icon name="check" width="14" height="14" /> {s.name} <Verify />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------ Why choose ------------------------------ */
const whyItems = [
  { icon: 'shield', title: 'NABH-accredited care', text: 'Panchakarma and Kayachikitsa are listed within the hospital’s NABH-accredited scope.' },
  { icon: 'cap', title: 'Academic expertise', text: 'Led by an Ayurvedic physician with postgraduate and doctoral training in Kayachikitsa and Panchakarma.' },
  { icon: 'bed', title: 'OPD, IPD & day-care', text: 'Outpatient, inpatient and day-care services under one roof, with an in-house pharmacy.' },
  { icon: 'card', title: 'RGHS cashless treatment', text: 'Cashless Ayurvedic treatment is reported for eligible RGHS beneficiaries. Please confirm before your visit.', verify: true },
]

export function WhyChoose() {
  return (
    <section className="section">
      <div className="container">
        <SectionHead eyebrow="Why Aarohan Ayurveda" title={<>An established institution, <em className="accent">rooted in tradition</em></>} center />
        <div className="grid-4">
          {whyItems.map((w, i) => (
            <div className="why-card reveal" style={{ '--d': `${i * 0.08}s` }} key={w.title}>
              <span className="num">0{i + 1}</span>
              <span className="ic">
                <Icon name={w.icon} />
              </span>
              <h4>
                {w.title} {w.verify && <Verify />}
              </h4>
              <p>{w.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------ Facilities ------------------------------ */
export function FacilitiesGrid({ dark = true }) {
  return (
    <div className={`grid-3 ${dark ? '' : 'light-cards'}`}>
      {facilities.map((f, i) => (
        <div className="f-card reveal" style={{ '--d': `${(i % 3) * 0.08}s` }} key={f.name}>
          <span className="ic">
            <Icon name={f.icon} />
          </span>
          <div>
            <h4>
              {f.name} {f.verify && <Verify />}
            </h4>
            <p>{f.text}</p>
            {f.note && (
              <span className="note">
                {f.note} {!f.verify && <Verify />}
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

export function FacilitiesSection() {
  return (
    <section className="section section--dark" id="facilities">
      <div className="container">
        <div className="split" style={{ alignItems: 'end', marginBottom: 56 }}>
          <SectionHead eyebrow="Hospital Facilities" title="Comprehensive Ayurvedic care under one roof" light />
          <div className="reveal">
            <p className="lead">From consultation to therapy, admission and pharmacy, every stage of your treatment is supported within the hospital.</p>
            <Link to="/facilities" className="link-arrow">
              Explore facilities <Icon name="arrow" />
            </Link>
          </div>
        </div>
        <FacilitiesGrid />
      </div>
    </section>
  )
}

/* ------------------------------ Testimonials ------------------------------ */
export function TestimonialsSection({ full = false }) {
  return (
    <section className="section section--sand" id="testimonials">
      <div className="container">
        <SectionHead eyebrow="Patient Experiences" title={<>Trusted by <em className="accent">our patients</em></>} center>
          We share only genuine patient feedback. Read what patients say directly on Google.
        </SectionHead>
        <div className="split" style={{ alignItems: 'stretch' }}>
          <div className="rating-card reveal">
            <span className="eyebrow" style={{ justifyContent: 'center' }}>Google Rating</span>
            <div className="rating-big">{clinic.rating.value}</div>
            <Stars />
            <p style={{ color: 'rgba(250,246,238,.78)' }}>
              Based on approximately {clinic.rating.count} Google reviews <Verify note="Confirm live rating and count before publishing" />
            </p>
            <a href={googleReviewsLink} target="_blank" rel="noopener noreferrer" className="btn btn--gold" style={{ marginTop: 10 }}>
              Read reviews on Google <Icon name="external" />
            </a>
          </div>
          <div className="reveal" style={{ '--d': '.1s' }}>
            <h3 style={{ marginBottom: 20 }}>What patients often mention</h3>
            <div className="theme-list">
              {reviewThemes.map((t) => (
                <div className="theme" key={t}>
                  <Icon name="heart" /> {t}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className={`grid-3 ${full ? '' : 'review-only'}`} style={{ marginTop: 40 }}>
          {[1, 2, 3].map((n) => (
            <div className="quote-card placeholder" key={n}>
              <Icon name="quote" className="q" />
              <p>“Approved patient testimonial will appear here.”</p>
              <span className="muted" style={{ fontSize: '.85rem' }}>
                Patient name, published with written consent · Treatment
              </span>
              <div style={{ marginTop: 10 }}>
                <Verify label="Awaiting approval" note="Add only genuine testimonials collected with the patient’s permission" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------ Gallery + Lightbox ------------------------------ */
export const galleryItems = [
  { key: 'herbsBowls', caption: 'Classical Ayurvedic herbs and roots' },
  { key: 'kizhi', caption: 'Herbal potli (Kizhi) therapy' },
  { key: 'shirodhara', caption: 'Shirodhara therapy' },
  { key: 'herbsDisplay', caption: 'Ayurvedic raw herbs and formulations' },
  { key: 'plant', caption: 'Medicinal plants' },
  { key: 'herbChips', caption: 'Dried medicinal bark' },
  { key: 'tulsi', caption: 'Tulsi (holy basil)' },
  { key: 'gulkand', caption: 'Traditional preparation' },
  { key: 'herbsTable', caption: 'Ayurvedic plant materials' },
]

export function Lightbox({ items, index, onClose, onNav }) {
  const item = items[index]
  const onKey = useCallback(
    (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNav(1)
      if (e.key === 'ArrowLeft') onNav(-1)
    },
    [onClose, onNav]
  )
  useEffect(() => {
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onKey])
  if (!item) return null
  const data = images[item.key]
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={item.caption} onClick={onClose}>
      <figure onClick={(e) => e.stopPropagation()}>
        <img src={`${data.src}-${data.small ? 720 : 1280}.webp`} alt={data.alt} />
        <figcaption>
          {item.caption} · {index + 1} / {items.length} · <em>Representative image</em>
        </figcaption>
      </figure>
      <button className="lb-btn lb-close" aria-label="Close" onClick={onClose}>
        <Icon name="close" />
      </button>
      <button className="lb-btn lb-prev" aria-label="Previous image" onClick={(e) => (e.stopPropagation(), onNav(-1))}>
        <Icon name="left" />
      </button>
      <button className="lb-btn lb-next" aria-label="Next image" onClick={(e) => (e.stopPropagation(), onNav(1))}>
        <Icon name="right" />
      </button>
    </div>
  )
}

export function useLightbox(items) {
  const [index, setIndex] = useState(-1)
  const nav = useCallback((d) => setIndex((i) => (i + d + items.length) % items.length), [items.length])
  const close = useCallback(() => setIndex(-1), [])
  const el = index >= 0 ? <Lightbox items={items} index={index} onClose={close} onNav={nav} /> : null
  return [setIndex, el]
}

export function GalleryPreview() {
  const items = galleryItems.slice(0, 5)
  const [open, lightbox] = useLightbox(items)
  return (
    <section className="section" id="gallery">
      <div className="container">
        <div className="split" style={{ alignItems: 'end', marginBottom: 48 }}>
          <SectionHead eyebrow="Gallery" title={<>A glimpse of <em className="accent">Ayurvedic care</em></>} />
          <div className="reveal">
            <p className="lead">The traditions, therapies and natural ingredients at the heart of Ayurveda.</p>
            <Link to="/gallery" className="link-arrow">
              View full gallery <Icon name="arrow" />
            </Link>
          </div>
        </div>
        <div className="g-strip reveal">
          {items.map((it, i) => (
            <button className="g-item" key={it.key} onClick={() => open(i)} aria-label={`Open image: ${it.caption}`}>
              <Img img={it.key} sizes={i === 0 ? '(max-width: 860px) 100vw, 45vw' : '(max-width: 860px) 50vw, 25vw'} />
              <figcaption>{it.caption}</figcaption>
            </button>
          ))}
        </div>
        <p className="muted" style={{ fontSize: '.82rem', marginTop: 16 }}>
          Representative imagery. <Verify label="Replace with hospital photos" note="Replace with original hospital, reception and treatment-room photographs" />
        </p>
      </div>
      {lightbox}
    </section>
  )
}

/* ------------------------------ FAQ ------------------------------ */
export function FaqSection({ items = faqs }) {
  return (
    <section className="section section--beige" id="faq">
      <div className="container split" style={{ alignItems: 'start' }}>
        <div className="reveal">
          <span className="eyebrow">FAQs</span>
          <h2>
            Questions patients <em className="accent">often ask</em>
          </h2>
          <p className="lead">Can’t find your answer? Our team is happy to help on call or WhatsApp.</p>
          <div className="btn-row">
            <a href={waLink('Hello Aarohan Ayurveda, I have a question.')} target="_blank" rel="noopener noreferrer" className="btn btn--wa">
              <Icon name="whatsapp" /> Ask on WhatsApp
            </a>
            <a href={`tel:${clinic.phone.tel}`} className="btn btn--ghost">
              <Icon name="phone" /> Call us
            </a>
          </div>
        </div>
        <div className="faq reveal" style={{ '--d': '.1s' }}>
          {items.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>
                <span>
                  {f.q} {f.verify && <Verify />}
                </span>
                <span className="pm" aria-hidden="true" />
              </summary>
              <div className="ans">
                <p>{f.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------ Contact block ------------------------------ */
export function ContactCards() {
  return (
    <div className="contact-list">
      <a className="contact-item" href={mapsLink} target="_blank" rel="noopener noreferrer">
        <span className="ic">
          <Icon name="pin" />
        </span>
        <span>
          <small>Address</small>
          <strong>{fullAddress}</strong>
        </span>
      </a>
      <a className="contact-item" href={`tel:${clinic.phone.tel}`}>
        <span className="ic">
          <Icon name="phone" />
        </span>
        <span>
          <small>Appointments</small>
          <strong>{clinic.phone.display}</strong>
        </span>
      </a>
      <a className="contact-item" href={`tel:${clinic.emergency.tel}`}>
        <span className="ic">
          <Icon name="alert" />
        </span>
        <span>
          <small>
            Emergency <Verify note="Confirm emergency availability and hours" />
          </small>
          <strong>{clinic.emergency.display}</strong>
        </span>
      </a>
      <a className="contact-item" href={`mailto:${clinic.email.address}`}>
        <span className="ic">
          <Icon name="mail" />
        </span>
        <span>
          <small>
            Email <Verify />
          </small>
          <strong>{clinic.email.address}</strong>
        </span>
      </a>
      <a className="contact-item" href={waLink()} target="_blank" rel="noopener noreferrer">
        <span className="ic" style={{ background: '#1f7a4d', color: '#fff' }}>
          <Icon name="whatsapp" />
        </span>
        <span>
          <small>
            WhatsApp <Verify note="Confirm the WhatsApp number" />
          </small>
          <strong>Chat to book an appointment</strong>
        </span>
      </a>
    </div>
  )
}

export function Hours() {
  return (
    <table className="hours">
      <tbody>
        {clinic.timings.map((t) => (
          <tr key={t.days}>
            <td>{t.days}</td>
            <td>
              {t.hours} <Verify />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export function BookingSection() {
  return (
    <section className="section section--sand" id="book">
      <div className="container split" style={{ alignItems: 'start' }}>
        <div className="reveal">
          <span className="eyebrow">Book an Appointment</span>
          <h2>
            Your consultation, <em className="accent">arranged in minutes</em>
          </h2>
          <p className="lead">Share a few details and our team will confirm a convenient time. Prefer to talk? Call or WhatsApp us directly.</p>
          <ul className="checklist">
            {['Consultation with an Ayurvedic physician', 'Personalised treatment plan', 'RGHS cashless treatment for eligible beneficiaries'].map((x, i) => (
              <li key={x}>
                <span className="tick">
                  <Icon name="check" />
                </span>
                <span>
                  {x} {i === 2 && <Verify />}
                </span>
              </li>
            ))}
          </ul>
          <div style={{ background: '#fff', borderRadius: 16, padding: '6px 22px', border: '1px solid var(--line)' }}>
            <Hours />
          </div>
        </div>
        <div className="form-card reveal" style={{ '--d': '.1s' }}>
          <h3>Request an appointment</h3>
          <p className="muted" style={{ margin: 0 }}>
            Fields marked * are required.
          </p>
          <AppointmentForm compact />
        </div>
      </div>
    </section>
  )
}

export function LocationSection() {
  return (
    <section className="section" id="contact">
      <div className="container">
        <SectionHead eyebrow="Visit the Hospital" title={<>Find us in <em className="accent">Tilak Nagar, Jaipur</em></>} />
        <div className="split split--map">
          <div className="reveal">
            <ContactCards />
          </div>
          <div className="reveal" style={{ '--d': '.1s' }}>
            <MapEmbed height={520} />
          </div>
        </div>
      </div>
    </section>
  )
}
