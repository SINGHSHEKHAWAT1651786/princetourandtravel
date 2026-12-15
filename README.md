# PRINCE Tour & Travel — React + MUI + GSAP taxi & tour website

Placeholder brand. Swap in your own name, contacts, photos, rates and copy before launch.

## Run it
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
npm run preview
```

## Where to edit
| What | File |
|---|---|
| Brand, phone, WhatsApp, email, address, map, stats, tariff rules | `src/config/site.js` |
| Fleet (rates, seats, features, pitch, local packages) | `src/data/vehicles.js` |
| Tour packages and itineraries | `src/data/packages.js` |
| Services, steps, FAQs, testimonials | `src/data/content.js` |
| Colours and fonts | `src/theme.js`, `src/styles/global.css`, `index.html` |
| Vehicle and place images | `public/images/cars/*`, `public/images/places/*` (SVG placeholders; replace with your own WebP photos, 4:3 for cars) |

Fare logic (`src/lib/fare.js`): `max(trip km, days × minKmPerDay) × ratePerKm + days × driverAllowance + nights × nightCharge`. Tolls, parking and state tax are shown as extras.

## Animations
- `src/hooks/useGsap.js`: wraps every animation in `gsap.context()` and reverts it on unmount, so it is StrictMode-safe. Skips everything when `prefers-reduced-motion` is set.
- `RevealText`: word or character mask reveals (hero uses characters driven by a timeline).
- `ClipImage`: clip-path wipe with the image easing down from a zoom.
- `Reveal`: `ScrollTrigger.batch` staggered entrances for any child marked `data-reveal`.
- `Counter`: number tween when it enters the viewport.
- Home: staged hero timeline, hero and image parallax (scrub), velocity-reactive marquee, pinned horizontal "How booking works" with a progress bar (desktop only; stacks on mobile through `gsap.matchMedia`).
- Package page: itinerary line that draws itself as you scroll.
- CSS hovers (`global.css`): card lift and scale, image zoom, sliding button fills, animated nav underline.

## Before launch
- The enquiry form opens WhatsApp with the details. To store leads, POST to a backend (Formspree, a serverless function, Google Sheets) in `EnquiryForm.jsx`, and add Cloudflare Turnstile.
- Add GA4. `track()` in `src/lib/links.js` already fires `click_call`, `click_whatsapp`, `form_submit` and `fare_estimate_whatsapp` once `gtag` is on the page.
- On your host, rewrite all routes to `index.html` so the single-page app works (Netlify `_redirects`: `/* /index.html 200`; Vercel does this automatically for Vite).
- For better SEO, prerender the routes (e.g. `vite-plugin-ssg`) or move to Next.js, since search engines index static HTML more reliably than a client-rendered SPA.
- Replace every placeholder testimonial, stat, legal page and photo with real, verifiable content.
