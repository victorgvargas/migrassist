# Migrassist

A personal migration companion for immigrants in Portugal. It turns fragmented AIMA/CNAIM bureaucracy into a personalized, multilingual, step-by-step roadmap with document tracking and local resources.

## Features (MVP)

- **Auth** — email/password accounts with hashed passwords (bcrypt) and JWT session cookies (jose). Protected routes via middleware.
- **Personalized roadmap** — an onboarding wizard (nationality, journey, location, key date) feeds a JSON rules engine (`src/lib/roadmaps/journeys.ts`) that generates a checklist with per-step deadlines. Journeys covered: AR renewal, work permit, study permit, family reunification. Steps can be conditional (e.g. consulate steps only shown if still abroad).
- **Progress tracking** — mark steps done/undone; progress bar; deadline countdown badges (overdue / due soon).
- **Document manager** — store passport, AR card, NIF, NISS, AIMA receipts with optional file upload (PDF/images, 10 MB max, stored in `uploads/`), expiry dates, and expiring-soon warnings surfaced on the dashboard (60-day window).
- **Local resources** — curated directory of CNAIM offices, legal aid, Portuguese classes, health, housing and employment services, filterable by category and city.
- **i18n** — Portuguese (default) and English, switchable in the header; all roadmap/resource content is bilingual. Adding a locale = add a dictionary + translate journey/resource strings.

## Stack

Next.js 15 (App Router, server actions) · React 19 · Tailwind CSS 4 · Prisma 6 + SQLite · bcryptjs · jose

SQLite keeps local development credential-free; swap `datasource` in `prisma/schema.prisma` to PostgreSQL for production.

## Getting started

```bash
npm install
npx prisma migrate dev   # creates prisma/dev.db
npm run dev
```

`.env` needs:

```
DATABASE_URL="file:./dev.db"
SESSION_SECRET="<long random string>"
```

## Structure

- `src/lib/roadmaps/journeys.ts` — journey definitions + roadmap generator (the rules engine)
- `src/lib/resources/data.ts` — resources dataset
- `src/lib/i18n/` — locale config + dictionaries
- `src/lib/actions/` — server actions (auth, profile, documents, locale)
- `src/app/` — pages: landing, auth, onboarding, dashboard, documents, resources
- `src/middleware.ts` — route protection

## Roadmap (post-MVP)

- Email/SMS expiry & deadline reminders (SendGrid/Twilio + cron)
- Calendar integration (ICS export of deadlines, AIMA appointment parsing)
- More locales (ES, FR, AR) and journeys (asylum, CPLP, nationality)
- Encrypted document storage at rest; GDPR export/delete
- Anonymous wait-time analytics for advocacy
