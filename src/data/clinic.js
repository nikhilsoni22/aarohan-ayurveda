/**
 * Aarohan Ayurveda: single source of truth for all website content.
 *
 * Every field marked `verify: true` (or listed in `pendingConfirmation`)
 * comes from public listings / prior research and MUST be confirmed with
 * the hospital before the site goes live.
 */

export const clinic = {
  name: 'Aarohan Ayurveda',
  fullName: 'Aarohan Ayurveda – The Multispeciality & Lifestyle Hospital',
  tagline: 'The Multispeciality & Lifestyle Hospital',
  category: 'Ayurvedic Multispeciality Hospital',
  city: 'Jaipur',
  address: {
    line1: 'B-35, Prabhu Marg',
    line2: 'Tilak Nagar',
    city: 'Jaipur',
    state: 'Rajasthan',
    pin: '302004',
    country: 'India',
  },
  phone: { display: '+91 97990 25140', tel: '+919799025140' },
  emergency: { display: '+91 95216 94140', tel: '+919521694140', verify: true },
  // WhatsApp number assumed to be the main line: confirm with hospital.
  whatsapp: { number: '919799025140', verify: true },
  email: { address: 'aarohanayurveda@gmail.com', verify: true },
  website: 'www.aarohanayurveda.com',
  rating: { value: 4.9, count: 299, source: 'Google', verify: true },
  mapsQuery: 'Aarohan Ayurveda, B-35, Prabhu Marg, Tilak Nagar, Jaipur, Rajasthan 302004',
  timings: [
    { days: 'Monday – Saturday', hours: '9:00 AM – 7:00 PM', verify: true },
    { days: 'Sunday', hours: 'To be confirmed', verify: true },
  ],
}

export const fullAddress = `${clinic.address.line1}, ${clinic.address.line2}, ${clinic.address.city}, ${clinic.address.state} – ${clinic.address.pin}`

export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(clinic.mapsQuery)}`
export const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(clinic.mapsQuery)}&output=embed`
export const googleReviewsLink = mapsLink

export const waLink = (text = 'Hello Aarohan Ayurveda, I would like to book an appointment.') =>
  `https://wa.me/${clinic.whatsapp.number}?text=${encodeURIComponent(text)}`

export const nabh = {
  certificate: 'AH-2024-0235',
  validUntil: '28 February 2027',
  scope: ['Panchakarma', 'Kayachikitsa (Ayurvedic Internal Medicine)'],
  verify: true,
}

export const doctor = {
  name: 'Prof. Dr. K. V. Narasimha Raju',
  role: 'Founder', // hospital role to be confirmed
  qualifications: ['BAMS', 'MD – Kayachikitsa', 'PhD – Panchakarma'],
  experience: '20+ years of clinical experience',
  experienceNote: 'Some online profiles state 26 years. Confirm the exact figure.',
  associations: [
    'Aarohan Ayurveda, Jaipur',
    'National Institute of Ayurveda, Jaipur',
    'Professor & Head, Department of Kayachikitsa, M.J.F. Ayurveda Mahavidyalaya, Chomu, Jaipur',
  ],
  publications: '100+ published articles (as per professional profiles)',
  verify: true,
}

/* Representative imagery (Wikimedia Commons). Replace with hospital photographs. */
export const images = {
  herbsBowls: { src: '/images/herbs-bowls', alt: 'Traditional Ayurvedic herbs and roots arranged in bowls', credit: 0 },
  kizhi: { src: '/images/kizhi-therapy', alt: 'Herbal potli (Kizhi) therapy being performed by a therapist', credit: 1, small: true },
  shirodhara: { src: '/images/shirodhara', alt: 'Shirodhara therapy: warm herbal oil poured in a steady stream', credit: 2 },
  plant: { src: '/images/ashwagandha', alt: 'Ayurvedic medicinal plant with ripening berries', credit: 3 },
  herbsDisplay: { src: '/images/herbs-display', alt: 'Display of Ayurvedic raw herbs and preparations', credit: 4 },
  herbChips: { src: '/images/herb-chips', alt: 'Dried medicinal bark used in Ayurvedic preparations', credit: 5 },
  gulkand: { src: '/images/gulkand-preparation', alt: 'Preparation of a traditional rose-petal Ayurvedic formulation', credit: 6 },
  tulsi: { src: '/images/tulsi-garden', alt: 'Tulsi (holy basil) plant in a herbal garden', credit: 7, small: true },
  herbsTable: { src: '/images/herbs-table', alt: 'Table of Ayurvedic plant materials and formulations', credit: 8 },
}

export const imageCredits = [
  { title: 'Ayurvedic herbs 02', author: 'Vis M', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Ayurvedic_herbs_02.jpg' },
  { title: 'Panchkarma', author: 'Rishikeshresorts', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Panchkarma.jpg' },
  { title: 'Ayurveda Tips 05', author: 'Lifecareayurveda', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Ayurveda_Tips_05.jpg' },
  { title: 'Ayurvedic herb… found mainly in South India', author: 'Mahakmittal061', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:AYURVEDIC_HERB...._Found_mainly_in_South_India.JPG' },
  { title: 'Ayurvedic herbs', author: 'Vis M', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Ayurvedic_herbs.jpg' },
  { title: 'Nalpamaram', author: 'Zuhairali', license: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Nalpamaram.jpg' },
  { title: 'Gulkand Preparation', author: 'संतोष गोरे', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Gulkand_Preparation.jpg' },
  { title: 'Ocimum Tenuiflorum', author: 'Aldrina A Manashe', license: 'CC0', url: 'https://commons.wikimedia.org/wiki/File:Ocimum_Tenuiflorum.jpg' },
  { title: 'Ayurvedic plant materials', author: 'Vis M', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Ayurvedic_plant_materials.jpg' },
]

export const treatments = [
  {
    slug: 'panchakarma',
    name: 'Panchakarma',
    sanskrit: 'पञ्चकर्म',
    nabh: true,
    icon: 'lotus',
    image: 'kizhi',
    summary: 'Classical Ayurvedic purification and rejuvenation therapies, planned individually by our physicians.',
    intro:
      'Panchakarma is the classical system of Ayurvedic purification described in the ancient texts. At Aarohan Ayurveda, Panchakarma is one of the two specialities listed within the hospital’s NABH-accredited scope. Every programme begins with a physician consultation, so that the therapies, their sequence and their duration suit the individual patient.',
    items: [
      { name: 'Traditional Panchakarma', text: 'Classical purification procedures carried out under physician supervision.' },
      { name: 'Ayurvedic Detoxification', text: 'Structured programmes that combine preparatory and main procedures.' },
      { name: 'Rejuvenation Therapies', text: 'Restorative therapies chosen after assessing the patient’s constitution.' },
      { name: 'Basti Therapy', text: 'Medicated enema therapy, a key procedure of classical Panchakarma.' },
      { name: 'Kerala Ayurvedic Therapies', text: 'Traditional Kerala-style therapies offered as part of individual treatment plans.' },
    ],
  },
  {
    slug: 'ksharasutra',
    name: 'Ksharasutra Therapy',
    sanskrit: 'क्षारसूत्र',
    icon: 'thread',
    image: 'herbChips',
    summary: 'Ayurvedic para-surgical care for piles, fistula and other anorectal conditions.',
    intro:
      'Ksharasutra is an Ayurvedic para-surgical technique that uses a medicated thread. It is traditionally used to manage anorectal conditions. At Aarohan Ayurveda, patients are assessed in consultation before any procedure is recommended.',
    items: [
      { name: 'Piles', text: 'Assessment and Ayurvedic management of haemorrhoids.' },
      { name: 'Fistula', text: 'Ksharasutra-based management of fistula-in-ano.' },
      { name: 'Anorectal Conditions', text: 'Consultation and care for related anorectal complaints.' },
      { name: 'Ksharasutra Procedures', text: 'Procedures performed by the hospital’s medical team.' },
    ],
  },
  {
    slug: 'kayachikitsa',
    name: 'Kayachikitsa',
    sanskrit: 'कायचिकित्सा',
    nabh: true,
    icon: 'pulse',
    image: 'herbsBowls',
    summary: 'Ayurvedic internal medicine for digestive, chronic and lifestyle-related health concerns.',
    intro:
      'Kayachikitsa, Ayurvedic internal medicine, is one of the eight classical branches of Ayurveda and the second speciality within the hospital’s NABH-accredited scope. It focuses on a thorough consultation, diagnosis according to Ayurvedic principles, and an individual treatment plan.',
    items: [
      { name: 'Ayurvedic Internal Medicine', text: 'Physician-led care grounded in classical Ayurvedic diagnosis.' },
      { name: 'General Ayurvedic Consultation', text: 'Detailed one-to-one consultation and health assessment.' },
      { name: 'Digestive Health', text: 'Consultation and care for digestive complaints.' },
      { name: 'Chronic Condition Management', text: 'Long-term Ayurvedic support for chronic health conditions.' },
      { name: 'Lifestyle-related Consultation', text: 'Guidance on daily routine, diet and habits.' },
    ],
  },
  {
    slug: 'lifestyle-wellness',
    name: 'Lifestyle & Wellness',
    sanskrit: 'स्वस्थवृत्त',
    icon: 'leaf',
    image: 'plant',
    summary: 'Diet, weight and lifestyle guidance rooted in Ayurvedic principles.',
    intro:
      'As a lifestyle hospital, Aarohan Ayurveda brings Ayurvedic principles of diet and daily routine into everyday care. Lifestyle programmes are advised after consultation and tailored to each patient.',
    items: [
      { name: 'Weight Management', text: 'Individual Ayurvedic plans for healthy weight management.' },
      { name: 'Obesity Management', text: 'Physician-guided programmes combining diet, routine and therapy.' },
      { name: 'Diet Consultation', text: 'Personalised dietary guidance based on Ayurvedic principles.' },
      { name: 'Lifestyle Counselling', text: 'Practical guidance on routine (dinacharya) and habits.' },
      { name: 'Diabetes Management', text: 'Ayurvedic support offered alongside the patient’s ongoing care.' },
    ],
  },
]

/** Listed online but NOT confirmed as hospital services: shown only in review mode. */
export const unverifiedConditions = ['Arthritis', 'Asthma', 'Infertility', 'Kidney stones', 'Skin conditions', 'Joint disorders', 'Migraine']

export const facilities = [
  { icon: 'stethoscope', name: 'Outpatient Department (OPD)', text: 'Consultations with Ayurvedic physicians.' },
  { icon: 'bed', name: 'Inpatient Department (IPD)', text: 'Admission for treatments that need closer supervision.', note: 'Approx. 10 beds (ABDM listing)' },
  { icon: 'sun', name: 'Day-care Services', text: 'Therapies completed within the day, without admission.' },
  { icon: 'mortar', name: 'Pharmacy', text: 'In-house dispensing of prescribed Ayurvedic medicines.' },
  { icon: 'lotus', name: 'Ayurvedic Therapy Facilities', text: 'Dedicated spaces for Panchakarma and other Ayurvedic therapies.' },
  { icon: 'alert', name: 'Emergency Services', text: 'Emergency contact line available.', note: 'Availability and hours to be confirmed', verify: true },
]

export const schemes = [
  { name: 'NABH Accredited', text: 'Scope: Panchakarma and Kayachikitsa.', verify: true },
  { name: 'RGHS Empanelment', text: 'Cashless Ayurvedic treatment for eligible Rajasthan Government Health Scheme beneficiaries.', verify: true },
  { name: 'ROHINI Registration', text: 'Registered on the ROHINI hospital registry.', verify: true },
]

export const reviewThemes = [
  'Supportive doctors',
  'Helpful staff',
  'Positive Panchakarma experiences',
  'Positive Ksharasutra treatment experiences',
  'Satisfaction with consultations',
]

export const faqs = [
  {
    q: 'How do I book an appointment?',
    a: 'You can book through the appointment form on this website, message us on WhatsApp, or call the hospital directly on +91 97990 25140. Our team will confirm your slot.',
  },
  {
    q: 'What are the hospital timings?',
    a: 'Online listings show Monday to Saturday, 9:00 AM – 7:00 PM. Please call ahead to confirm current OPD timings, and Sunday availability.',
    verify: true,
  },
  {
    q: 'Is Aarohan Ayurveda NABH accredited?',
    a: 'Aarohan Ayurveda is listed as NABH accredited (Certificate No. AH-2024-0235), with Panchakarma and Kayachikitsa within its accredited scope.',
    verify: true,
  },
  {
    q: 'Is cashless treatment available under RGHS?',
    a: 'The hospital is reported to be empanelled under the Rajasthan Government Health Scheme (RGHS) for eligible beneficiaries. Eligibility depends on the treatment and your scheme, so please contact the hospital to confirm before your visit.',
    verify: true,
  },
  {
    q: 'Do I need a consultation before Panchakarma?',
    a: 'Yes. Panchakarma therapies are planned individually, so every programme begins with a consultation with an Ayurvedic physician who will recommend suitable therapies and duration.',
  },
  {
    q: 'What should I bring to my first visit?',
    a: 'Please bring any previous medical reports, prescriptions and a list of medicines you currently take. This helps the physician understand your health history.',
  },
  {
    q: 'Does the hospital offer inpatient care?',
    a: 'Yes. Public listings describe outpatient (OPD), inpatient (IPD) and day-care services. The hospital can advise whether admission is suitable for your treatment.',
  },
]

export const pendingConfirmation = [
  'Current list of doctors, photographs and biographies',
  'Prof. Dr. K. V. Narasimha Raju: current designation, qualifications, experience and hospital role',
  'Complete treatment catalogue (incl. arthritis, asthma, infertility, kidney stones, skin, joint disorders, migraine)',
  'Consultation, OPD and IPD timings, plus Sunday hours',
  'Emergency service availability and hours',
  'Appointment fees and treatment pricing',
  'Current RGHS empanelment and eligible treatments',
  'Official NABH certificate (number, validity and scope)',
  'Original hospital, reception and treatment-room photographs',
  'Patient testimonials with written permission',
  'Official social media links',
  'Verified email address, and whether the main number is on WhatsApp',
  'Google rating and review count (to display live)',
]
