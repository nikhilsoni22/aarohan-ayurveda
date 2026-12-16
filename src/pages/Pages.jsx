import { Link, useSearchParams } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import { CtaBand, Img, PageHero, SectionHead, Verify, useSeo } from '../components/ui.jsx'
import {
  ContactCards,
  DoctorSection,
  FacilitiesGrid,
  FaqSection,
  Hours,
  LocationSection,
  TestimonialsSection,
  galleryItems,
  useLightbox,
} from '../components/Sections.jsx'
import { AppointmentForm, ContactForm, MapEmbed } from '../components/Forms.jsx'
import { clinic, doctor, imageCredits, pendingConfirmation, schemes, waLink } from '../data/clinic.js'

/* ------------------------------ Doctors ------------------------------ */
export function Doctors() {
  useSeo('Our Doctor: Prof. Dr. K. V. Narasimha Raju', 'Meet Prof. Dr. K. V. Narasimha Raju (BAMS, MD Kayachikitsa, PhD Panchakarma), Ayurvedic doctor in Jaipur at Aarohan Ayurveda.')
  return (
    <>
      <PageHero
        eyebrow="Our Doctor"
        title={<>Guided by <em style={{ color: 'var(--gold-light)' }}>academic depth</em> and clinical experience</>}
        intro="Meet the physician who leads clinical care at Aarohan Ayurveda."
        crumbs={[{ label: 'Our Doctor' }]}
        image="herbsTable"
      />
      <DoctorSection detailed />
      <section className="section section--beige">
        <div className="container">
          <SectionHead eyebrow="Areas of Expertise" title="Specialist focus" center />
          <div className="grid-3">
            {[
              { icon: 'pulse', t: 'Kayachikitsa', d: 'Ayurvedic internal medicine. MD in Kayachikitsa; Professor & Head of the Kayachikitsa department.' },
              { icon: 'lotus', t: 'Panchakarma', d: 'Classical purification and rejuvenation therapies. Doctoral (PhD) training in Panchakarma.' },
              { icon: 'book', t: 'Teaching & Research', d: `Academic association with Ayurvedic institutions in Jaipur. ${doctor.publications}.` },
            ].map((x, i) => (
              <div className="scheme-card reveal" style={{ '--d': `${i * 0.08}s` }} key={x.t}>
                <span className="ic">
                  <Icon name={x.icon} />
                </span>
                <h4>
                  {x.t} {i === 2 && <Verify />}
                </h4>
                <p>{x.d}</p>
              </div>
            ))}
          </div>
          <div className="review-only" style={{ marginTop: 36 }}>
            <div className="review-note">
              <strong>◆ Team profiles:</strong> only one doctor is published here because no others could be verified. Add the remaining doctors once the hospital shares their names, qualifications, photographs and biographies.
            </div>
          </div>
        </div>
      </section>
      <CtaBand title="Consult with our Ayurvedic physician" />
    </>
  )
}

/* ------------------------------ Facilities ------------------------------ */
export function Facilities() {
  useSeo('Hospital Facilities', 'OPD, IPD, day-care, Ayurvedic therapy facilities and pharmacy at Aarohan Ayurveda hospital, Tilak Nagar, Jaipur.')
  return (
    <>
      <PageHero
        eyebrow="Hospital Facilities"
        title={<>Everything your treatment needs, <em style={{ color: 'var(--gold-light)' }}>under one roof</em></>}
        intro="Outpatient consultations, inpatient admission, day-care therapies and an in-house pharmacy."
        crumbs={[{ label: 'Facilities' }]}
        image="herbsDisplay"
      />
      <section className="section section--beige">
        <div className="container">
          <FacilitiesGrid dark={false} />
        </div>
      </section>
      <section className="section">
        <div className="container split">
          <div className="reveal">
            <span className="eyebrow">Inpatient Care</span>
            <h2>
              Supervised care for <em className="accent">intensive therapies</em>
            </h2>
            <p className="lead">Some Panchakarma programmes and treatments benefit from closer supervision. Our inpatient department lets patients stay under the care of the medical team.</p>
            <ul className="checklist">
              <li>
                <span className="tick"><Icon name="check" /></span>
                <span>Approximately 10 beds, as per the ABDM facility listing <Verify /></span>
              </li>
              <li>
                <span className="tick"><Icon name="check" /></span>
                <span>Day-care option for therapies that need no overnight stay</span>
              </li>
              <li>
                <span className="tick"><Icon name="check" /></span>
                <span>Medicines dispensed by the in-house pharmacy</span>
              </li>
            </ul>
            <Link to="/book-appointment" className="btn">
              <Icon name="calendar" /> Plan Your Visit
            </Link>
          </div>
          <div className="reveal" style={{ '--d': '.1s' }}>
            <div className="frame">
              <div className="frame-img">
                <Img img="shirodhara" />
                <span className="img-credit-tag">Representative image</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section section--dark">
        <div className="container">
          <SectionHead eyebrow="Schemes & Registrations" title="Making care accessible" light />
          <div className="grid-3">
            {schemes.map((s) => (
              <div className="f-card reveal" key={s.name}>
                <span className="ic"><Icon name="shield" /></span>
                <div>
                  <h4>{s.name} <Verify /></h4>
                  <p>{s.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}

/* ------------------------------ Gallery ------------------------------ */
export function Gallery() {
  useSeo('Gallery', 'Photo gallery of Ayurvedic therapies and traditions at Aarohan Ayurveda, Jaipur.')
  const [open, lightbox] = useLightbox(galleryItems)
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title={<>The art of <em style={{ color: 'var(--gold-light)' }}>Ayurvedic healing</em></>}
        intro="Therapies, herbs and traditions at the heart of Ayurveda."
        crumbs={[{ label: 'Gallery' }]}
        image="herbChips"
      />
      <section className="section">
        <div className="container">
          <div className="review-only" style={{ marginBottom: 32 }}>
            <div className="review-note">
              <strong>◆ Representative imagery:</strong> these openly licensed photographs (see <Link to="/credits" style={{ textDecoration: 'underline' }}>image credits</Link>) are placeholders. Replace them with original photographs of the hospital, reception, treatment rooms and team.
            </div>
          </div>
          <div className="gallery">
            {galleryItems.map((it, i) => (
              <button className="g-item reveal-fade" style={{ '--d': `${(i % 3) * 0.08}s` }} key={it.key} onClick={() => open(i)} aria-label={`Open image: ${it.caption}`}>
                <Img img={it.key} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                <figcaption>{it.caption}</figcaption>
              </button>
            ))}
          </div>
        </div>
        {lightbox}
      </section>
      <CtaBand />
    </>
  )
}

/* ------------------------------ Testimonials ------------------------------ */
export function Testimonials() {
  useSeo('Patient Testimonials', 'Patient reviews and experiences at Aarohan Ayurveda, an Ayurvedic hospital in Jaipur rated 4.9 on Google.')
  return (
    <>
      <PageHero
        eyebrow="Testimonials"
        title={<>In our patients’ <em style={{ color: 'var(--gold-light)' }}>own words</em></>}
        intro="We publish only genuine patient feedback, shared with permission."
        crumbs={[{ label: 'Testimonials' }]}
        image="plant"
      />
      <TestimonialsSection full />
      <section className="section--tight">
        <div className="container" style={{ textAlign: 'center', maxWidth: 720 }}>
          <h3>Have you been treated at Aarohan Ayurveda?</h3>
          <p className="muted">Your feedback helps other patients make informed decisions. Share your experience on Google or send it to us on WhatsApp.</p>
          <div className="btn-row" style={{ justifyContent: 'center' }}>
            <a href={waLink('Hello Aarohan Ayurveda, I would like to share feedback about my treatment.')} target="_blank" rel="noopener noreferrer" className="btn btn--wa">
              <Icon name="whatsapp" /> Share feedback
            </a>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}

/* ------------------------------ Contact ------------------------------ */
export function Contact() {
  useSeo('Contact Us', 'Contact Aarohan Ayurveda at B-35, Prabhu Marg, Tilak Nagar, Jaipur 302004. Call +91 97990 25140 or message us on WhatsApp.')
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title={<>We’re here to <em style={{ color: 'var(--gold-light)' }}>help</em></>}
        intro="Reach us by phone, WhatsApp or email, or visit the hospital in Tilak Nagar, Jaipur."
        crumbs={[{ label: 'Contact' }]}
        image="tulsi"
      />
      <section className="section">
        <div className="container split" style={{ alignItems: 'start' }}>
          <div className="reveal">
            <span className="eyebrow">Get in touch</span>
            <h2>Contact details</h2>
            <ContactCards />
            <div style={{ marginTop: 26, background: 'var(--ivory-2)', borderRadius: 16, padding: '10px 22px' }}>
              <h4 style={{ margin: '12px 0 0' }}>Hospital timings</h4>
              <Hours />
            </div>
          </div>
          <div className="form-card reveal" style={{ '--d': '.1s' }}>
            <h3>Send us a message</h3>
            <p className="muted" style={{ margin: 0 }}>We usually respond during hospital hours.</p>
            <ContactForm />
          </div>
        </div>
      </section>
      <section className="section--tight" style={{ paddingTop: 0 }}>
        <div className="container reveal">
          <MapEmbed height={460} />
        </div>
      </section>
      <FaqSection />
    </>
  )
}

/* ------------------------------ Book appointment ------------------------------ */
export function Book() {
  useSeo('Book an Appointment', 'Book an appointment with an Ayurvedic doctor in Jaipur at Aarohan Ayurveda, online or via WhatsApp.')
  const [params] = useSearchParams()
  const treatment = params.get('treatment') || ''
  return (
    <>
      <PageHero
        eyebrow="Book an Appointment"
        title={<>Schedule your <em style={{ color: 'var(--gold-light)' }}>consultation</em></>}
        intro="Complete the form and your request opens in WhatsApp, ready to send to the hospital. Our team will confirm your appointment."
        crumbs={[{ label: 'Book an Appointment' }]}
        image="shirodhara"
      />
      <section className="section section--beige">
        <div className="container detail-layout">
          <div className="form-card reveal">
            <h3>Appointment request</h3>
            <p className="muted" style={{ margin: 0 }}>Fields marked * are required.</p>
            <AppointmentForm defaultTreatment={treatment} />
          </div>
          <aside className="aside-card reveal" style={{ '--d': '.1s' }}>
            <span className="eyebrow">Prefer to talk?</span>
            <h3>Call or WhatsApp us</h3>
            <a href={`tel:${clinic.phone.tel}`} className="btn btn--gold">
              <Icon name="phone" /> {clinic.phone.display}
            </a>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn--wa">
              <Icon name="whatsapp" /> WhatsApp
            </a>
            <hr style={{ border: 0, borderTop: '1px solid var(--line-light)', margin: '24px 0 10px' }} />
            <h4 style={{ fontSize: '1.15rem' }}>Hospital timings</h4>
            <p style={{ margin: 0 }}>
              Mon – Sat: 9:00 AM – 7:00 PM <Verify />
              <br />
              Sunday: to be confirmed
            </p>
            <hr style={{ border: 0, borderTop: '1px solid var(--line-light)', margin: '20px 0 10px' }} />
            <h4 style={{ fontSize: '1.15rem' }}>Emergency</h4>
            <a href={`tel:${clinic.emergency.tel}`} style={{ color: 'var(--gold-light)', fontWeight: 700 }}>
              {clinic.emergency.display}
            </a>{' '}
            <Verify />
            <hr style={{ border: 0, borderTop: '1px solid var(--line-light)', margin: '20px 0 10px' }} />
            <h4 style={{ fontSize: '1.15rem' }}>RGHS beneficiaries</h4>
            <p style={{ margin: 0, fontSize: '.92rem' }}>
              Please select “RGHS beneficiary” as your visit type and bring your scheme card. Eligibility is confirmed by the hospital. <Verify />
            </p>
          </aside>
        </div>
      </section>
      <LocationSection />
    </>
  )
}

/* ------------------------------ Credits & pending info ------------------------------ */
export function Credits() {
  useSeo('Image Credits', 'Image credits and attributions for the Aarohan Ayurveda website.')
  return (
    <>
      <PageHero eyebrow="Credits" title="Image credits" intro="Representative photographs on this site are used under open licences from Wikimedia Commons." crumbs={[{ label: 'Image credits' }]} image="herbsTable" />
      <section className="section">
        <div className="container" style={{ maxWidth: 960 }}>
          <div style={{ overflowX: 'auto' }}>
            <table className="credits">
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Author</th>
                  <th>Licence</th>
                </tr>
              </thead>
              <tbody>
                {imageCredits.map((c) => (
                  <tr key={c.url}>
                    <td>
                      <a href={c.url} target="_blank" rel="noopener noreferrer">{c.title}</a>
                    </td>
                    <td>{c.author}</td>
                    <td>{c.license}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="muted" style={{ fontSize: '.88rem', marginTop: 16 }}>
            Images have been resized and compressed for web use. CC BY-SA licensed images are shared under the same licence.
          </p>

          <div className="review-only" style={{ marginTop: 50 }}>
            <h3>◆ Information pending confirmation from the hospital</h3>
            <div className="review-note">
              <ul style={{ margin: 0, paddingLeft: 18 }}>
                {pendingConfirmation.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export function NotFound() {
  useSeo('Page not found')
  return (
    <section className="section" style={{ textAlign: 'center' }}>
      <div className="container" style={{ maxWidth: 620 }}>
        <span className="eyebrow">404</span>
        <h1>Page not found</h1>
        <p className="lead">The page you are looking for may have moved. Let us help you find your way.</p>
        <div className="btn-row" style={{ justifyContent: 'center' }}>
          <Link to="/" className="btn">Go to Home</Link>
          <Link to="/book-appointment" className="btn btn--ghost">Book Appointment</Link>
        </div>
      </div>
    </section>
  )
}
