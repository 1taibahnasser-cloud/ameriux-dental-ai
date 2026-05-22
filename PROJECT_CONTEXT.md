# AmeriUX Dental AI Project Context

Last updated: 2026-05-21

## Project

AmeriUX Dental AI is a Next.js dashboard prototype for dental clinics. The product idea is an AmeriUX-branded AI command center where a clinic can manage appointment requests, new patient leads, AI receptionist activity, service modules, marketing tasks, website improvement suggestions, inbox messages, and growth strategy.

## Local Location

Primary local repo:

```bash
/Users/tiba/ameriux-dental-ai
```

There is also a `/Users/tiba/ameriux` path, but it is not the active Git repo for this dental AI app.

## GitHub

Remote:

```bash
origin https://github.com/1taibahnasser-cloud/ameriux-dental-ai.git
```

Branch:

```bash
main
```

As of this note, the latest committed/pushed handoff docs point to commit `c5a1665` (`Refresh handoff commit references`). Run `git log --oneline --decorate -5` for the current head after new work.

Recent important commits:

- `7d86150` - Updated Markdown handoff/context docs.
- `0462496` - Redesigned the AmeriUX dental AI dashboard with the professional shared shell, full sidebar routing, and dark AmeriUX visual style.
- `0c942d8` - Added the first handoff docs and dashboard route structure.

## Stack

- Next.js `16.2.6`
- React `19.2.4`
- TypeScript
- Tailwind CSS 4
- npm

Useful commands:

```bash
npm run dev
npm run build
npm run lint
```

Local dev URL:

```bash
http://localhost:3000
```

## Current Product Direction

The app should feel like a professional SaaS dashboard for dental offices, not a marketing landing page and not plain HTML. The clinic should land directly in a command center after entering from AmeriUX. The dashboard should match the AmeriUX website vibe:

- Dark navy / charcoal background
- White bold text
- Blue and purple accent colors
- Modern cards
- Soft shadows
- Large spacing
- Professional agency-built dashboard feel

The dashboard currently uses a shared shell with a sidebar, mobile nav, topbar, and reusable section components.

Main sidebar modules:

- Overview / Command Center
- AI Receptionist
- Appointments
- Leads
- Services
- Analytics
- Settings

The Services page contains internal filter chips for:

- All
- Web
- Marketing
- AI
- Brand
- Social
- UX

The prototype currently uses demo clinic data, especially `Bright Smile Dental`.

## Current Architecture

- `app/page.tsx` renders the logged-in overview dashboard directly.
- `app/dashboard/layout.tsx` wraps dashboard routes in the shared shell.
- `components/dashboard/dashboard-shell.tsx` owns the sidebar, topbar, mobile nav, and AmeriUX dark visual frame.
- `components/dashboard/dashboard-sections.tsx` owns reusable page sections and app-style views for Overview, AI Receptionist, Appointments, Leads, Services, Analytics, and Settings.
- `components/dashboard/dashboard-data.ts` owns demo data, route metadata, services, metrics, leads, and module copy.
- Legacy service URLs such as `/dashboard/web-design`, `/dashboard/marketing`, `/dashboard/branding`, `/dashboard/integrations`, `/dashboard/ux`, and `/dashboard/social` redirect to `/dashboard/services`.

All current dashboard pages are static prototype pages using demo data. No real patient data should be added.
