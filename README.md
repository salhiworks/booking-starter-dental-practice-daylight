# Dental Practice Booking Website: "Daylight" Starter

A finished booking website for a small dental practice with one dentist and one chair, ready to make your own with Claude Code and publish on Hostinger.
It ships as **Marlow & Finch Dental**, a fictional dental practice in Clifton, Bristol (Europe/London, GBP, en-GB).

A website for people who have been putting off the dentist. It shows the room instead of teeth: a pale wall with the headline standing on it, one chair, a tall window, and a patch of sunlight that sits where the practice's own clock puts it. Below that, the first visit is drawn to scale minute by minute, every price is set as large as a headline, and four common worries get four short, honest answers.

- **First screen**: a full-screen photograph of the treatment room with the headline on its wall. The chair stands in front of the lettering, the window light falls behind it, and a bar along the bottom holds the real next free check-up.
- **Daylight**: the patch of light follows the practice's local time, long and warm in the morning, short and pale at midday. It is always lighter than the wall and behind the text, so it never makes anything harder to read.
- **Your first visit, drawn to scale**: a ruler with a tick for every minute and the part where you keep your mouth open shaded. It is as long as the service in your dashboard, and it stands upright on a phone.
- **The price board**: one full-width row per service, price first and largest, each one a Book link.
- **If you've been putting it off**: four worries and four plain answers in large type, and a free first chat to book.
- **The evening window**: four panes of light, each one something a patient would say, each one booking the visit that answers it.
- **Online booking**: One booking is one visit for one patient, in one chair. A day and time, contact details, an optional note and an emailed 6-digit code; the time is confirmed as soon as the code is entered.
- **The owner dashboard** at `/admin/`: visits, services and prices, hours and closures, email health, and the website's own text, pictures and brand colour.

**The look.** Porcelain and sky walls, ink navy lettering, and one warm peach used only as light. Wix Madefor Display at very large, tight sizes with Wix Madefor Text for reading. Photographs of one real-looking room in low morning sun, with no smiles and no teeth.

Booking runs on [`@profitstudio/booking-engine`](https://www.npmjs.com/package/@profitstudio/booking-engine) **2.0.1** (pinned) with your own Supabase project and Resend for email.

## 1. Try it (no accounts needed)

```bash
npm install
npm run dev:demo   # the full Live Demo: book, then see it at /admin/
npm run dev        # preview mode: the website with sample times, nothing saved
```

In the Live Demo everything stays in your browser. Nothing is sent anywhere.

## 2. Make it yours with Claude Code

Open this folder in a Claude Code session and paste the prompt in [`CUSTOMIZE.md`](CUSTOMIZE.md), filled in with your business. Claude edits a short list of files (name, city, words, colours); the booking system, the dashboard and the layout stay as they are.

Services, prices, lengths, hours and contact details are **not** code: you set them in the dashboard once the booking backend is connected.

**Nothing is invented.** The page claims no qualifications, registrations, awards, reviews or years of practice, and promises no result and no painless visit. Dental practices usually have to show registration numbers, a complaints procedure and other details: add the ones your regulator asks for.

## 3. Connect real bookings

You need a free Supabase project and a Resend account for booking emails.

```bash
cp .env.example .env.local    # your Supabase Project URL + Publishable key (Windows Command Prompt: copy .env.example .env.local)
npx supabase@2 login          # once, in your own terminal
npx booking-engine connect --admin you@example.com
```

`connect` links the project, sets up the database and the booking-email function, and tells you exactly what is left for you to do (your dashboard login and the two email secrets). Full steps: the Profit Studio guide *Build a Premium Booking Website with Claude Code*, Step 3, or `node_modules/@profitstudio/booking-engine/docs/INTEGRATION.md` §11.

Never put a Supabase **Secret** key or your Resend API key in `.env.local`, in a prompt or in Hostinger. The Resend key lives only in Supabase's Edge Function secrets.

**Currency.** Prices show in the business's own currency and locale (GBP, en-GB here). A new database starts at USD / en-US: set yours in the dashboard → Business before you open bookings.

## 4. Publish on Hostinger

Push this project to a private GitHub repository, then in Hostinger create a **Web App** from it (Websites → Create site → Web App → Import Git Repository):

| Setting | Value |
|---|---|
| Framework | Vite |
| Build command | `npm run build` (never `build:demo`) |
| Output directory | `dist` |
| Node.js | 22 or newer |
| Environment variables | `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` (public values only) |

`dist/` contains the website and `dist/admin/` the dashboard. Every push to `main` redeploys.

## The sample services

| Service | Length | Buffer after | Price |
|---|---|---|---|
| New Patient Check-up | 45 min | 15 min | £68 |
| Routine Check-up | 20 min | 10 min | £48 |
| Hygiene Appointment | 30 min | 10 min | £72 |
| Emergency Appointment | 30 min | 10 min | £95 |
| Whitening Consultation | 20 min | 10 min | free |
| Nervous Patient First Chat | 20 min | 10 min | free |

Hours: Monday 08:40–17:00 · Tuesday 10:00–19:00 · Wednesday 08:40–17:00 · Thursday 08:40–17:00 · Friday 08:40–14:00 · Saturday 09:00–13:00. Times every 20 minutes, 2 hours' notice, up to 60 days ahead.

## What is in this folder

| | |
|---|---|
| `src/site.config.ts` | The business name, time zone and preview contact details |
| `src/content/site.ts` | Everything the owner can edit in the dashboard → Website, with its default text and pictures |
| `src/content/words.ts` | The booking window's words (what a booking is called, the steps, the button) and its shape |
| `src/styles/tokens.css` | The design's colours, type and spacing in one file; [`DESIGN.md`](DESIGN.md) explains the system |
| `src/components/` | The website's sections; `src/components/booking/` is the booking flow |
| `src/lib/preset.ts` | The sample services and hours used by preview mode and offered in a new dashboard |
| `admin/` + `src/admin-main.tsx` | The packaged dashboard, mounted at `/admin/` |
| `src/demo/` | The Live Demo's in-browser engine and sample data, used only by `dev:demo` / `build:demo` |
| `supabase/` | The engine's database migrations and email function (managed by `npx booking-engine`; do not edit) |
| `CLAUDE.md`, `BOOKING_ENGINE.md` | Rules Claude Code follows in this project |
| `PHOTOS.md`, `photos.provenance.json`, `provenance/` | Where every picture comes from and what you may do with it |

## Commands

```bash
npm run dev          # preview mode (sample data) until .env.local exists: http://localhost:5410
npm run dev:demo     # the Live Demo (in-browser data, dashboard included)
npm run build        # production build → dist/
npm run build:demo   # the public Live Demo build → dist/ (never deploy this as your site)
npx booking-engine doctor             # checks versions, engine files and keys
npx booking-engine doctor --dist dist # after a build: also scans the output for secrets
```

## Licence

The code is MIT-licensed: see [`LICENSE`](LICENSE) (Copyright (c) 2026 Youssef Es-salhi). The pictures and typefaces keep their own terms, listed in [`ASSETS.md`](ASSETS.md) and [`PHOTOS.md`](PHOTOS.md).
