import { useEffect, useRef, useState } from 'react'
import Icon from './Icon.jsx'
import { Verify } from './ui.jsx'
import { clinic, mapsEmbed, mapsLink, treatments, waLink } from '../data/clinic.js'

const phoneOk = (v) => /^[+]?[\d\s-]{10,15}$/.test(v.trim()) && v.replace(/\D/g, '').length >= 10
const emailOk = (v) => !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)

function Field({ id, label, required, error, full, children }) {
  return (
    <div className={`field ${full ? 'full' : ''} ${error ? 'invalid' : ''}`}>
      <label htmlFor={id}>
        {label} {required && <span className="req">*</span>}
      </label>
      {children}
      {error && (
        <span className="err" id={`${id}-err`} role="alert">
          {error}
        </span>
      )}
    </div>
  )
}

const today = () => {
  const d = new Date()
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset())
  return d.toISOString().slice(0, 10)
}

const fmtDate = (iso) => {
  if (!iso) return 'Flexible'
  const [y, m, d] = iso.split('-')
  return new Date(+y, +m - 1, +d).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
}

/* ============================== Appointment ============================== */
export function AppointmentForm({ compact = false, defaultTreatment = '' }) {
  const [v, setV] = useState({ name: '', phone: '', email: '', treatment: defaultTreatment, date: '', slot: 'Morning', visit: 'New patient', message: '', consent: false })
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(null)

  const set = (k) => (e) => setV((s) => ({ ...s, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))

  const validate = () => {
    const er = {}
    if (v.name.trim().length < 2) er.name = 'Please enter your full name.'
    if (!phoneOk(v.phone)) er.phone = 'Please enter a valid 10-digit mobile number.'
    if (!emailOk(v.email)) er.email = 'Please enter a valid email address.'
    if (!v.treatment) er.treatment = 'Please choose a department.'
    if (!v.consent) er.consent = 'Please agree so that we can contact you.'
    return er
  }

  const message = () =>
    [
      'Hello Aarohan Ayurveda, I would like to book an appointment.',
      '',
      `Name: ${v.name.trim()}`,
      `Phone: ${v.phone.trim()}`,
      v.email && `Email: ${v.email.trim()}`,
      `Department: ${v.treatment}`,
      `Visit: ${v.visit}`,
      `Preferred date: ${fmtDate(v.date)}`,
      `Preferred time: ${v.slot}`,
      v.message.trim() && `Concern: ${v.message.trim()}`,
    ]
      .filter(Boolean)
      .join('\n')

  const submit = (e) => {
    e.preventDefault()
    const er = validate()
    setErrors(er)
    if (Object.keys(er).length) {
      const first = document.getElementById(`ap-${Object.keys(er)[0]}`)
      first?.focus()
      return
    }
    const link = waLink(message())
    window.open(link, '_blank', 'noopener')
    setDone(link)
  }

  if (done) {
    return (
      <div className="success" aria-live="polite">
        <div className="ic">
          <Icon name="check" />
        </div>
        <h3>Thank you, {v.name.split(' ')[0]}.</h3>
        <p className="muted" style={{ maxWidth: 460, margin: '0 auto 24px' }}>
          Your appointment request has been prepared in WhatsApp. Please press <strong>Send</strong> in WhatsApp to share it with the hospital. Our team will confirm your slot.
        </p>
        <div className="btn-row" style={{ justifyContent: 'center' }}>
          <a href={done} target="_blank" rel="noopener noreferrer" className="btn btn--wa">
            <Icon name="whatsapp" /> Open WhatsApp again
          </a>
          <a href={`tel:${clinic.phone.tel}`} className="btn btn--ghost">
            <Icon name="phone" /> Call {clinic.phone.display}
          </a>
        </div>
        <button className="link-arrow" style={{ marginTop: 26, background: 'none', borderTop: 0, borderLeft: 0, borderRight: 0, cursor: 'pointer' }} onClick={() => setDone(null)}>
          Book another appointment
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={submit} noValidate>
      <div className="form-grid">
        <Field id="ap-name" label="Full name" required error={errors.name}>
          <input id="ap-name" autoComplete="name" value={v.name} onChange={set('name')} placeholder="Your name" aria-invalid={!!errors.name} />
        </Field>
        <Field id="ap-phone" label="Mobile number" required error={errors.phone}>
          <input id="ap-phone" type="tel" inputMode="tel" autoComplete="tel" value={v.phone} onChange={set('phone')} placeholder="+91 98XXX XXXXX" aria-invalid={!!errors.phone} />
        </Field>
        {!compact && (
          <Field id="ap-email" label="Email (optional)" error={errors.email}>
            <input id="ap-email" type="email" autoComplete="email" value={v.email} onChange={set('email')} placeholder="you@example.com" aria-invalid={!!errors.email} />
          </Field>
        )}
        <Field id="ap-treatment" label="Department" required error={errors.treatment} full={compact}>
          <select id="ap-treatment" value={v.treatment} onChange={set('treatment')} aria-invalid={!!errors.treatment}>
            <option value="">Select a department</option>
            <option>General Ayurvedic Consultation</option>
            {treatments.map((t) => (
              <option key={t.slug}>{t.name}</option>
            ))}
            <option>Not sure: please advise</option>
          </select>
        </Field>
        <Field id="ap-date" label="Preferred date">
          <input id="ap-date" type="date" min={today()} value={v.date} onChange={set('date')} />
        </Field>
        <Field id="ap-visit" label="Visit type">
          <select id="ap-visit" value={v.visit} onChange={set('visit')}>
            <option>New patient</option>
            <option>Follow-up visit</option>
            <option>RGHS beneficiary</option>
          </select>
        </Field>
        <div className="field full">
          <label id="slot-label">Preferred time</label>
          <div className="slot-group" role="radiogroup" aria-labelledby="slot-label">
            {['Morning', 'Afternoon', 'Evening'].map((s) => (
              <label className="slot" key={s}>
                <input type="radio" name="slot" value={s} checked={v.slot === s} onChange={set('slot')} />
                <span>{s}</span>
              </label>
            ))}
          </div>
        </div>
        {!compact && (
          <Field id="ap-message" label="Briefly describe your concern (optional)" full>
            <textarea id="ap-message" value={v.message} onChange={set('message')} placeholder="E.g. symptoms, duration, previous treatment…" />
          </Field>
        )}
        <div className={`field full ${errors.consent ? 'invalid' : ''}`}>
          <label className="consent" style={{ fontWeight: 500 }}>
            <input id="ap-consent" type="checkbox" checked={v.consent} onChange={set('consent')} />
            <span>I agree to be contacted by Aarohan Ayurveda by phone or WhatsApp about my appointment.</span>
          </label>
          {errors.consent && <span className="err">{errors.consent}</span>}
        </div>
      </div>
      <div className="form-actions">
        <button type="submit" className="btn btn--gold">
          <Icon name="whatsapp" /> Request Appointment
        </button>
        <a href={`tel:${clinic.phone.tel}`} className="btn btn--ghost">
          <Icon name="phone" /> Or call us
        </a>
      </div>
      <p className="form-foot">
        Submitting opens WhatsApp with your details pre-filled for the hospital. Appointments are confirmed by the hospital team. For medical emergencies call {clinic.emergency.display}
        <Verify />.
      </p>
    </form>
  )
}

/* ============================== Contact ============================== */
export function ContactForm() {
  const [v, setV] = useState({ name: '', phone: '', subject: 'General enquiry', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState('')
  const set = (k) => (e) => setV((s) => ({ ...s, [k]: e.target.value }))

  const body = () => `Name: ${v.name}\nPhone: ${v.phone}\nSubject: ${v.subject}\n\n${v.message}`

  const send = (via) => (e) => {
    e.preventDefault()
    const er = {}
    if (v.name.trim().length < 2) er.name = 'Please enter your name.'
    if (!phoneOk(v.phone)) er.phone = 'Please enter a valid mobile number.'
    if (v.message.trim().length < 5) er.message = 'Please write a short message.'
    setErrors(er)
    if (Object.keys(er).length) return
    if (via === 'wa') {
      window.open(waLink(`Hello Aarohan Ayurveda,\n\n${body()}`), '_blank', 'noopener')
    } else {
      window.location.href = `mailto:${clinic.email.address}?subject=${encodeURIComponent(`${v.subject}: ${v.name}`)}&body=${encodeURIComponent(body())}`
    }
    setSent(via === 'wa' ? 'WhatsApp' : 'your email app')
  }

  return (
    <form onSubmit={send('wa')} noValidate>
      <div className="form-grid">
        <Field id="ct-name" label="Name" required error={errors.name}>
          <input id="ct-name" autoComplete="name" value={v.name} onChange={set('name')} placeholder="Your name" />
        </Field>
        <Field id="ct-phone" label="Mobile number" required error={errors.phone}>
          <input id="ct-phone" type="tel" autoComplete="tel" value={v.phone} onChange={set('phone')} placeholder="+91 98XXX XXXXX" />
        </Field>
        <Field id="ct-subject" label="Subject" full>
          <select id="ct-subject" value={v.subject} onChange={set('subject')}>
            <option>General enquiry</option>
            <option>Treatment information</option>
            <option>RGHS / cashless treatment</option>
            <option>Inpatient admission</option>
            <option>Feedback</option>
          </select>
        </Field>
        <Field id="ct-message" label="Message" required error={errors.message} full>
          <textarea id="ct-message" value={v.message} onChange={set('message')} placeholder="How can we help you?" />
        </Field>
      </div>
      <div className="form-actions">
        <button type="submit" className="btn btn--wa">
          <Icon name="whatsapp" /> Send via WhatsApp
        </button>
        <button type="button" className="btn btn--ghost" onClick={send('email')}>
          <Icon name="mail" /> Send via Email
        </button>
      </div>
      {sent && (
        <p className="form-foot" role="status" style={{ color: '#1f7a4d', fontWeight: 600 }}>
          Your message has been prepared in {sent}. Please press send there to deliver it.
        </p>
      )}
    </form>
  )
}

/* ============================== Map ============================== */
export function MapEmbed({ height = 420 }) {
  const [load, setLoad] = useState(false)
  const ref = useRef(null)
  useEffect(() => {
    if (!ref.current || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setLoad(true), io.disconnect()), { rootMargin: '300px' })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  return (
    <div className="map-wrap" ref={ref} style={{ minHeight: height }}>
      {load ? (
        <iframe title="Aarohan Ayurveda location on Google Maps" src={mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      ) : (
        <div className="map-cover">
          <div>
            <Icon name="pin" className="pin" />
            <h4>B-35, Prabhu Marg, Tilak Nagar</h4>
            <p className="muted">Jaipur, Rajasthan – 302004</p>
            <div className="btn-row" style={{ justifyContent: 'center' }}>
              <button className="btn btn--sm" onClick={() => setLoad(true)}>
                <Icon name="globe" /> Load interactive map
              </button>
              <a className="btn btn--ghost btn--sm" href={mapsLink} target="_blank" rel="noopener noreferrer">
                <Icon name="external" /> Get directions
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
