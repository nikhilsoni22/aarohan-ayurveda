import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import { CtaBand, Img, PageHero, SectionHead, Verify, useSeo } from '../components/ui.jsx'
import { NabhSection, WhyChoose } from '../components/Sections.jsx'
import { clinic, schemes } from '../data/clinic.js'

const values = [
  { icon: 'book', title: 'Classical foundations', text: 'Treatment rooted in the principles of the classical Ayurvedic texts.' },
  { icon: 'stethoscope', title: 'Physician-led care', text: 'Every treatment plan begins with, and is guided by, a qualified Ayurvedic physician.' },
  { icon: 'shield', title: 'Accountable standards', text: 'Hospital processes are aligned with NABH accreditation requirements.' },
  { icon: 'heart', title: 'Patient-first approach', text: 'Clear communication, compassionate staff and care that respects each patient.' },
]

export default function About() {
  useSeo('About Us', 'Learn about Aarohan Ayurveda, a NABH-accredited multispeciality and lifestyle Ayurvedic hospital in Tilak Nagar, Jaipur.')
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title={<>A hospital built on the <em style={{ color: 'var(--gold-light)' }}>science of life</em></>}
        intro="Aarohan Ayurveda – The Multispeciality & Lifestyle Hospital brings classical Ayurvedic care to Jaipur, inside a structured, accredited hospital setting."
        crumbs={[{ label: 'About Us' }]}
        image="herbsDisplay"
      />

      <section className="section">
        <div className="container split">
          <div className="reveal">
            <span className="eyebrow">Our Story</span>
            <h2>
              <em className="accent">Aarohan</em>, the ascent towards wellbeing
            </h2>
            <p className="lead">
              In Sanskrit, <em>Aarohan</em> means “ascent”. The name reflects what we hope for every patient: a steady rise towards balanced health.
            </p>
            <p>
              Located at B-35, Prabhu Marg in Tilak Nagar, Jaipur, Aarohan Ayurveda is an {clinic.category.toLowerCase()} offering outpatient, inpatient and day-care services. The hospital is listed as NABH accredited, with Panchakarma and Kayachikitsa (Ayurvedic internal medicine) within its accredited scope.
            </p>
            <p>
              Our clinical work is led by Prof. Dr. K. V. Narasimha Raju, an Ayurvedic physician with postgraduate and doctoral training in Kayachikitsa and Panchakarma and a long association with Ayurvedic academia in Jaipur.
            </p>
            <div className="btn-row" style={{ marginTop: 10 }}>
              <Link to="/doctors" className="btn">
                Meet Our Doctor <Icon name="arrow" />
              </Link>
              <Link to="/treatments" className="btn btn--ghost">
                Our Treatments
              </Link>
            </div>
          </div>
          <div className="reveal" style={{ '--d': '.12s' }}>
            <div className="frame">
              <div className="frame-img">
                <Img img="kizhi" />
                <span className="img-credit-tag">Representative image</span>
              </div>
              <div className="frame-float">
                <span className="ic">
                  <Icon name="bed" />
                </span>
                <span>
                  <strong>
                    ~10-bed facility <Verify />
                  </strong>
                  <small>As per ABDM listing</small>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--beige">
        <div className="container">
          <SectionHead eyebrow="Our Values" title="The principles that guide our care" center />
          <div className="grid-4">
            {values.map((v, i) => (
              <div className="why-card reveal" style={{ '--d': `${i * 0.08}s` }} key={v.title}>
                <span className="ic">
                  <Icon name={v.icon} />
                </span>
                <h4>{v.title}</h4>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <NabhSection />

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Registrations & Schemes" title="Recognised and accessible care" center>
            Details below are compiled from public listings and are being confirmed with the hospital.
          </SectionHead>
          <div className="grid-3">
            {schemes.map((s, i) => (
              <div className="scheme-card reveal" style={{ '--d': `${i * 0.08}s` }} key={s.name}>
                <span className="ic">
                  <Icon name={i === 0 ? 'shield' : i === 1 ? 'card' : 'award'} />
                </span>
                <h4>
                  {s.name} <Verify />
                </h4>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WhyChoose />
      <CtaBand />
    </>
  )
}
