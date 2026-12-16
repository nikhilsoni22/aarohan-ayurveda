import { Suspense, lazy } from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'

const pick = (loader, name) => lazy(() => loader().then((m) => ({ default: m[name] })))
const pages = () => import('./pages/Pages.jsx')
const treat = () => import('./pages/Treatments.jsx')

const About = lazy(() => import('./pages/About.jsx'))
const TreatmentsIndex = pick(treat, 'TreatmentsIndex')
const TreatmentDetail = pick(treat, 'TreatmentDetail')
const Doctors = pick(pages, 'Doctors')
const Facilities = pick(pages, 'Facilities')
const Gallery = pick(pages, 'Gallery')
const Testimonials = pick(pages, 'Testimonials')
const Contact = pick(pages, 'Contact')
const Book = pick(pages, 'Book')
const Credits = pick(pages, 'Credits')
const NotFound = pick(pages, 'NotFound')

const Fallback = () => <div style={{ minHeight: '70vh' }} aria-busy="true" />

export default function App() {
  return (
    <Suspense fallback={<Fallback />}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="treatments" element={<TreatmentsIndex />} />
          <Route path="treatments/:slug" element={<TreatmentDetail />} />
          <Route path="doctors" element={<Doctors />} />
          <Route path="facilities" element={<Facilities />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="testimonials" element={<Testimonials />} />
          <Route path="contact" element={<Contact />} />
          <Route path="book-appointment" element={<Book />} />
          <Route path="credits" element={<Credits />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
