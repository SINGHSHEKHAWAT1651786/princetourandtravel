# Prince Tour & Travel

A responsive travel website for exploring Rajasthan and India, planning customized tours, and browsing private car rental options. Built with React, Vite, Material UI, and GSAP.

## Run locally

```bash
npm install
npm run dev
npm run build
npm run preview
```

The development server runs at `http://localhost:5173`.

## Project configuration

| What | File |
|---|---|
| Business contact details, address, map, hours, and vehicle tariff rules | `src/config/site.js` |
| Fleet vehicles and rental details | `src/data/vehicles.js` |
| Tour package content | `src/data/packages.js`, `src/data/sourceTours.js`, `src/data/sourceTourItineraries.js` |
| Page and homepage content | `src/data/content.js`, `src/data/princeHome.js`, `src/data/sourcePages.js` |
| Theme and global styles | `src/theme.js`, `src/styles/global.css` |
| Pages and routes | `src/pages/`, `src/App.jsx` |
| Public images and branding | `public/images/` |

## Features

- Responsive pages for destinations, tour packages, experiences, car rentals, about, contact, and booking enquiries.
- Contact and enquiry links for phone, email, and WhatsApp.
- Fare estimation using the vehicle tariff settings in `src/config/site.js`.
- GSAP-based page and scroll animations, with reduced-motion support.

## Build and deployment

Run `npm run build` to generate the production site in `dist/`. Configure the web host to serve `index.html` for client-side routes; `public/_redirects` includes a Netlify rewrite rule.

The enquiry form opens WhatsApp with the submitted details. Connecting it to lead storage requires a backend or a form service.
