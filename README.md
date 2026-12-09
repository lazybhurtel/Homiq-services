# Homiq website (React + Vite)

```
npm install
npm run dev       # local development
npm run build     # production build into dist/
npm run preview   # serve the production build
```

## Structure
- `src/pages/`      One file per route (Home, Services, About, Request, Careers, Contact, NotFound)
- `src/layouts/`    `SiteLayout` (header, footer, scroll handling around every page)
- `src/components/` Reusable UI (Header, Footer, Button, Field, HouseCutaway, ...)
- `src/data/`       Business content: `site.js` (contact details) and `services.js` (trades, jobs, rooms)
- `src/hooks/`      `useForm`: shared validation and submit lifecycle for all three forms
- `src/lib/`        `validators.js` and `api.js` (the only place that talks to a server)
- `src/styles/`     `tokens.css` (colour, type, spacing), then base, layout, components, pages

Colour carries meaning: pipe blue is plumbing, wire yellow is electrical.

## What needs a backend
The forms validate and submit in the browser, but **nothing is stored or emailed** until a server exists.
Set `VITE_API_BASE_URL` (copy `.env.example` to `.env`) to a server that accepts:

| Form | Route | Body |
| --- | --- | --- |
| Service request | `POST /service-requests` | JSON |
| Join our team | `POST /applications` | multipart (optional `resume` file, 5 MB) |
| Contact | `POST /contact` | JSON |

Without it, forms run in demo mode and say so on the success screen.
The server should also handle email delivery, spam protection (rate limiting or CAPTCHA), file storage and data retention.

## Content to supply
Edit `src/data/site.js` to add phone, email, address and hours. Empty fields are hidden.
The service descriptions, About copy and "how a request works" steps are drafts: confirm they match how Homiq actually operates.
No reviews, statistics, licences or certifications are included, on purpose. Add them only when they are real.
For production hosting, configure the host to serve `index.html` for all routes (single-page app fallback).

## Photography
`src/data/photos.js` has three slots (About, Plumbing, Electrical). They render nothing until you add real photos to `public/photos/` and reference them there, so the site never shows placeholder or generated imagery.
