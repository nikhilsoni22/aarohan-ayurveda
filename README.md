# Aarohan Ayurveda: Hospital Website (demo)

React + Vite website for **Aarohan Ayurveda – The Multispeciality & Lifestyle Hospital, Jaipur**.

## Run

```bash
npm install
npm run dev       # local development
npm run build     # production build in dist/
npm run preview   # serve the production build
```

Deploy `dist/` to any static host. SPA fallbacks are included for Netlify (`public/_redirects`) and Vercel (`vercel.json`).

## Editing content

All clinic facts (address, phones, timings, doctor, NABH, treatments, facilities, FAQs, image credits) live in
**`src/data/clinic.js`**. Update that file once the hospital confirms details.

## Review mode

A **Review mode** toggle (bottom-left) shows yellow **◆ TO CONFIRM** markers on every item sourced from public
listings that still needs confirmation, plus notes on content held back (unverified treatments, testimonial
placeholders, pending doctor profiles). Turn it off to preview the clean public version. A full checklist
appears on `/credits` while review mode is on.

Before launch: confirm everything in `pendingConfirmation` (in `src/data/clinic.js`), remove the toggle
(`<ReviewToggle />` in `src/components/Layout.jsx`), and set review mode to off by default (`ReviewProvider` in `src/components/ui.jsx`).

## Forms

There is no backend. The appointment form and contact form open **WhatsApp** (to the number in `clinic.whatsapp`) with
the patient's details pre-filled; the contact form can also open the user's email app. To store submissions,
connect a form service or API in `src/components/Forms.jsx`.

## Images

No original hospital photographs were available (the clinic domain is parked). The site uses openly licensed
photos from Wikimedia Commons as **representative imagery**, credited on `/credits`. Replace the files in
`public/images/` (keep the `-720.webp` / `-1280.webp` naming) with real hospital photos, then update `images` and
`imageCredits` in `src/data/clinic.js`.

## Pages

Home · About · Treatments (+ Panchakarma, Ksharasutra, Kayachikitsa, Lifestyle & Wellness) · Our Doctor ·
Facilities · Gallery · Testimonials · Contact · Book an Appointment · Image credits · 404
