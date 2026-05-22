# AmeriUX Dental AI

Next.js prototype for an AmeriUX-branded dental clinic AI dashboard.

The dashboard is designed as the logged-in client portal for dental offices to review AI receptionist activity, appointment requests, patient leads, AmeriUX service operations, analytics, settings, and growth opportunities.

Current product shape: a compact SaaS client portal with a short sidebar, useful topbar, focused pages, and Services filters for AmeriUX workstreams.

## Local Setup

```bash
npm install
npm run dev
```

Open:

```bash
http://localhost:3000
```

## Main Paths

- `/`: Main logged-in AmeriUX dashboard experience.
- `/dashboard`: Command center dashboard route.
- `/dashboard/ai`: AI receptionist route.
- `/dashboard/appointments`: Appointment requests and schedule route.
- `/dashboard/leads`: CRM inbox for new patient leads.
- `/dashboard/inbox`: Legacy alias for leads.
- `/dashboard/services`: AmeriUX service operations workspace with internal filters.
- `/dashboard/analytics`: Growth analytics route.
- `/dashboard/settings`: Clinic and AI settings route.

The sidebar intentionally only shows:

- Overview
- AI Receptionist
- Appointments
- Leads
- Services
- Analytics
- Settings

Service areas like Web, Marketing, AI, Brand, Social, and UX live inside the Services page as filter chips instead of separate sidebar items.

## Project Notes

Read these before continuing work:

- `PROJECT_CONTEXT.md`
- `NEXT_SESSION.md`
- `AGENTS.md`

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- npm

## Safety

This is a prototype with demo data. Do not add real patient data or private health information.
