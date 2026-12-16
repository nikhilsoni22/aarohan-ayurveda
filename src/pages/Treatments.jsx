import { Link, Navigate, useParams } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import { CtaBand, Img, PageHero, SectionHead, Verify, useSeo } from '../components/ui.jsx'
import { FaqSection, TreatmentsGrid } from '../components/Sections.jsx'
import { clinic, treatments, unverifiedConditions, waLink } from '../data/clinic.js'

const journey = [
  { t: 'Consultation', d: 'A detailed one-to-one consultation and assessment with an Ayurvedic physician.' },
  { t: 'Diagnosis', d: 'Understanding your constitution and condition according to Ayurvedic principles.' },
  { t: 'Treatment plan', d: 'A personalised plan of therapies, medicines, diet and routine.' },
  { t: 'Follow-up', d: 'Regular review of your progress, with the plan adjusted as needed.' },
]

function Journey({ dark = true }) {
  return (
    <section className={`section ${dark ? 'section--dark' : ''}`}>
      <div className="container">
        <SectionHead eyebrow="Your Treatment Journey" title="A thoughtful, step-by-step approach" light={dark} />
        <div className="steps">
          {journey.map((s, i) => (
            <div className="step reveal" style={{ '--d': `${i * 0.08}s` }} key={s.t}>
              <h4>{s.t}</h4>
              <p>{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function TreatmentsIndex() {
  useSeo('Ayurvedic Treatments in Jaipur', 'Panchakarma, Ksharasutra, Kayachikitsa and lifestyle care at Aarohan Ayurveda, an Ayurvedic hospital in Tilak Nagar, Jaipur.')
  return (
    <>
      <PageHero
        eyebrow="Treatments & Therapies"
        title={<>Ayurvedic treatments, <em style={{ color: 'var(--gold-light)' }}>physician-led</em></>}
        intro="Explore the treatment areas at Aarohan Ayurveda. Each begins with a consultation, so that your care is planned around you."
        crumbs={[{ label: 'Treatments' }]}
        image="kizhi"
      />
      <TreatmentsGrid heading={false} />

      {treatments.map((t, i) => (
        <section className={`section ${i % 2 ? 'section--beige' : ''}`} key={t.slug} id={t.slug}>
          <div className={`container split ${i % 2 ? 'split--rev' : ''}`}>
            <div className="reveal">
              <div className="frame">
                <div className="frame-img" style={{ aspectRatio: '5 / 4' }}>
                  <Img img={t.image} />
                  <span className="img-credit-tag">Representative image</span>
                </div>
              </div>
            </div>
            <div className="reveal" style={{ '--d': '.1s' }}>
              <span className="eyebrow">
                {t.sanskrit} · {t.name}
              </span>
              <h2>{t.name}</h2>
              {t.nabh && (
                <p>
                  <span className="chip">
                    <Icon name="shield" /> Within NABH-accredited scope
                  </span>
                </p>
              )}
              <p className="lead">{t.summary}</p>
              <div className="chip-list" style={{ marginBottom: 28 }}>
                {t.items.map((it) => (
                  <span className="chip chip--plain" key={it.name}>
                    {it.name}
                  </span>
                ))}
              </div>
              <div className="btn-row">
                <Link to={`/treatments/${t.slug}`} className="btn">
                  Learn more <Icon name="arrow" />
                </Link>
                <Link to={`/book-appointment?treatment=${encodeURIComponent(t.name)}`} className="btn btn--ghost">
                  Book consultation
                </Link>
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="section--tight review-only">
        <div className="container">
          <div className="review-note">
            <strong>◆ Other treatment categories found online, not yet confirmed:</strong> {unverifiedConditions.join(' · ')}. These are kept off the public pages until the hospital confirms them.
          </div>
        </div>
      </section>

      <Journey />
      <CtaBand />
    </>
  )
}

export function TreatmentDetail() {
  const { slug } = useParams()
  const t = treatments.find((x) => x.slug === slug)
  useSeo(t ? `${t.name} Treatment in Jaipur` : 'Treatment', t ? `${t.name} at Aarohan Ayurveda, Tilak Nagar, Jaipur. ${t.summary}` : undefined)
  if (!t) return <Navigate to="/treatments" replace />
  const others = treatments.filter((x) => x.slug !== slug)

  return (
    <>
      <PageHero
        eyebrow={t.sanskrit}
        title={t.slug === 'ksharasutra' ? 'Ksharasutra Treatment' : t.name}
        intro={t.summary}
        crumbs={[{ label: 'Treatments', to: '/treatments' }, { label: t.name }]}
        image={t.image}
      />
      <section className="section">
        <div className="container detail-layout">
          <div>
            <div className="reveal">
              <span className="eyebrow">Overview</span>
              <h2>
                About <em className="accent">{t.name}</em>
              </h2>
              {t.nabh && (
                <p>
                  <span className="chip">
                    <Icon name="shield" /> Within NABH-accredited scope
                  </span>{' '}
                  <Verify />
                </p>
              )}
              <p className="lead">{t.intro}</p>
            </div>
            <div className="frame reveal" style={{ margin: '40px 22px 60px 0' }}>
              <div className="frame-img" style={{ aspectRatio: '16 / 9' }}>
                <Img img={t.image} sizes="(max-width: 1024px) 100vw, 60vw" />
                <span className="img-credit-tag">Representative image</span>
              </div>
            </div>
            <h3 className="reveal">What we offer</h3>
            <div className="detail-list">
              {t.items.map((it, i) => (
                <div className="detail-item reveal" style={{ '--d': `${i * 0.05}s` }} key={it.name}>
                  <span className="n">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h4>{it.name}</h4>
                    <p>{it.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="muted" style={{ fontSize: '.88rem', marginTop: 28 }}>
              Suitability, duration and cost of any treatment are decided after consultation. Please speak with our physicians for advice specific to your condition.
              <Verify label="Pricing pending" note="Treatment pricing and appointment fees to be provided by the hospital" />
            </p>
          </div>
          <aside className="aside-card reveal">
            <span className="eyebrow">Book a consultation</span>
            <h3>Speak with our physician about {t.name}</h3>
            <p>Our team will help you plan your visit and answer your questions.</p>
            <Link to={`/book-appointment?treatment=${encodeURIComponent(t.name)}`} className="btn btn--gold">
              <Icon name="calendar" /> Book Appointment
            </Link>
            <a href={waLink(`Hello Aarohan Ayurveda, I would like to know more about ${t.name}.`)} target="_blank" rel="noopener noreferrer" className="btn btn--wa">
              <Icon name="whatsapp" /> Ask on WhatsApp
            </a>
            <a href={`tel:${clinic.phone.tel}`} className="btn btn--ghost-light">
              <Icon name="phone" /> {clinic.phone.display}
            </a>
            <hr style={{ border: 0, borderTop: '1px solid var(--line-light)', margin: '26px 0 18px' }} />
            <h4 style={{ fontSize: '1.15rem' }}>Other treatments</h4>
            <div style={{ display: 'grid', gap: 8 }}>
              {others.map((o) => (
                <Link key={o.slug} to={`/treatments/${o.slug}`} className="link-arrow" style={{ border: 0 }}>
                  {o.name} <Icon name="arrow" />
                </Link>
              ))}
            </div>
          </aside>
        </div>
      </section>
      <Journey />
      <FaqSection />
      <CtaBand title={`Begin your ${t.name} consultation`} />
    </>
  )
}
