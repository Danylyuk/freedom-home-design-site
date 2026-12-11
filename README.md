# Freedom Home Design

Website for an interior design studio: a bilingual portfolio and a multi-step cost calculator that emails the client a report. Built and launched in 2026; I also run the hosting, SEO and Google Search Console setup.

**Live:** [freedom-home-design.art](https://freedom-home-design.art)

## What it does
- Portfolio of interior projects (Ukrainian and English)
- Step-by-step cost calculator; the result is sent to the client by email (Resend)
- Lead form with server-side validation; the API key lives only in environment variables

## Stack
Next.js (App Router), React, Framer Motion, Resend, PM2, Cloudflare.

## Run locally
```bash
npm install
cp .env.local.example .env.local   # add RESEND_API_KEY, or leave empty: leads are logged instead of emailed
npm run dev
```

---

More projects: [github.com/Danylyuk](https://github.com/Danylyuk)
