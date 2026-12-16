import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import { CtaBand, Img, LogoMark, Verify, useSeo } from '../components/ui.jsx'
import {
  BookingSection,
  DoctorSection,
  FacilitiesSection,
  FaqSection,
  GalleryPreview,
  LocationSection,
  NabhSection,
  TestimonialsSection,
  TreatmentsGrid,
  WhyChoose,
} from '../components/Sections.jsx'
import { clinic, waLink } from '../data/clinic.js'

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-bg">
        <Img img="herbsBowls" eager sizes="100vw" />
      </div>
      <LogoMark className="hero-ornament" />
      <div className="container">
        <div className="hero-inner hero-anim">
          <span className="hero-badge">
            <span className="dot">
              <Icon name="shield" />
            </span>
            NABH Accredited Ayurvedic Hospital · Jaipur <Verify />
          </span>
          <h1 id="hero-title">
            Authentic Ayurveda, <em>elevated</em> by clinical excellence
          </h1>
          <p className="lead">
            {clinic.fullName}. Classical Panchakarma, Kayachikitsa and Ksharasutra care in Tilak Nagar, Jaipur, guided by experienced Ayurvedic physicians.
          </p>
          <div className="btn-row">
            <Link to="/book-appointment" className="btn btn--gold">
              <Icon name="calendar" /> Book Appointment
            </Link>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn--ghost-light">
              <Icon name="whatsapp" /> WhatsApp Us
            </a>
            <a href={`tel:${clinic.phone.tel}`} className="btn btn--ghost-light">
              <Icon name="phone" /> {clinic.phone.display}
            </a>
          </div>
        </div>
      </div>
      <div className="hero-stats">
        <div className="container">
          <div className="stat">
            <span className="stat-value">
              {clinic.rating.value} <Icon name="star" />
            </span>
            <span className="stat-label">
              Google rating · ~{clinic.rating.count} reviews <Verify />
            </span>
          </div>
          <div className="stat">
            <span className="stat-value">20+</span>
            <span className="stat-label">
              Years of clinical experience <Verify />
            </span>
          </div>
          <div className="stat">
            <span className="stat-value">NABH</span>
            <span className="stat-label">Panchakarma &amp; Kayachikitsa</span>
          </div>
          <div className="stat">
            <span className="stat-value">RGHS</span>
            <span className="stat-label">
              Cashless for eligible patients <Verify />
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

function Intro() {
  return (
    <section className="section" id="about">
      <div className="container split">
        <div className="reveal">
          <div className="frame">
            <div className="frame-img">
              <Img img="shirodhara" />
              <span className="img-credit-tag">Representative image</span>
            </div>
            <div className="frame-float">
              <span className="ic">
                <Icon name="lotus" />
              </span>
              <span>
                <strong>Multispeciality &amp; Lifestyle</strong>
                <small>OPD · IPD · Day-care · Pharmacy</small>
              </span>
            </div>
          </div>
        </div>
        <div className="reveal" style={{ '--d': '.12s' }}>
          <span className="eyebrow">Welcome to Aarohan Ayurveda</span>
          <h2>
            Where classical wisdom meets <em className="accent">modern hospital care</em>
          </h2>
          <p className="lead">
            Aarohan Ayurveda is an Ayurvedic multispeciality and lifestyle hospital in Tilak Nagar, Jaipur. We bring the depth of classical Ayurveda to patients within the structure, safety and accountability of an accredited hospital.
          </p>
          <p>
            Every patient begins with a careful consultation. From there, our physicians build a treatment plan that may include Panchakarma therapies, internal medicine, Ksharasutra procedures or lifestyle guidance, depending on the patient’s needs.
          </p>
          <ul className="checklist">
            {['Physician-led, individual treatment plans', 'Outpatient, inpatient and day-care services', 'In-house Ayurvedic pharmacy'].map((x) => (
              <li key={x}>
                <span className="tick">
                  <Icon name="check" />
                </span>
                {x}
              </li>
            ))}
          </ul>
          <Link to="/about" className="btn btn--ghost">
            About the Hospital <Icon name="arrow" />
          </Link>
        </div>
      </div>
    </section>
  )
}

function TrustStrip() {
  const items = [
    { icon: 'shield', text: 'NABH Accredited', v: true },
    { icon: 'star', text: `${clinic.rating.value}/5 on Google`, v: true },
    { icon: 'cap', text: 'BAMS · MD · PhD Physician' },
    { icon: 'bed', text: 'OPD · IPD · Day-care' },
    { icon: 'card', text: 'RGHS Cashless', v: true },
  ]
  return (
    <div className="trust-strip">
      <div className="container">
        {items.map((i) => (
          <span className="trust-item" key={i.text}>
            <Icon name={i.icon} /> {i.text} {i.v && <Verify />}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Home() {
  useSeo(null, 'Discover Aarohan Ayurveda, a multispeciality Ayurvedic hospital in Tilak Nagar, Jaipur, offering Panchakarma, Kayachikitsa, Ksharasutra and traditional Ayurvedic therapies.')
  return (
    <>
      <Hero />
      <TrustStrip />
      <Intro />
      <TreatmentsGrid />
      <DoctorSection />
      <NabhSection />
      <WhyChoose />
      <FacilitiesSection />
      <TestimonialsSection />
      <GalleryPreview />
      <FaqSection />
      <BookingSection />
      <LocationSection />
      <CtaBand />
    </>
  )
}
