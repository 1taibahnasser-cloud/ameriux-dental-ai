# Next Session Handoff

Last updated: 2026-05-21

## Start Here

Open this repo:

```bash
cd /Users/tiba/ameriux-dental-ai
```

Check state:

```bash
git status --short --branch
git log --oneline --decorate -5
git remote -v
```

Run locally:

```bash
npm run dev
```

Open:

```bash
http://localhost:3000
```

## Current Local State

GitHub was checked on 2026-05-21. The latest dashboard redesign is committed and pushed.

Current latest commit:

```bash
7d86150 Update dashboard handoff docs
```

Important implementation commit:

```bash
0462496 Redesign AmeriUX dental AI dashboard
```

Expected clean state:

```bash
## main...origin/main
```

## Files To Review

- `app/page.tsx`: Logged-in overview dashboard entry point. This is what users see after entering from AmeriUX.
- `components/dashboard/dashboard-shell.tsx`: Shared AmeriUX dashboard shell with sidebar, mobile nav, and topbar.
- `components/dashboard/dashboard-sections.tsx`: Reusable professional dashboard sections.
- `components/dashboard/dashboard-data.ts`: Demo clinic data and route metadata.
- `app/dashboard/layout.tsx`: Shared dashboard layout wrapper.
- `app/dashboard/page.tsx`: Command center dashboard page.
- `app/dashboard/ai/page.tsx`: AI receptionist module.
- `app/dashboard/services/page.tsx`: Services module.
- `app/dashboard/appointments/page.tsx`: Appointments module.
- `app/dashboard/inbox/page.tsx`: Inbox/leads module.
- `app/dashboard/web-design/page.tsx`: Web design module.
- `app/dashboard/marketing/page.tsx`: Digital marketing module.
- `app/dashboard/branding/page.tsx`: Brand campaigns module.
- `app/dashboard/integrations/page.tsx`: AI integrations module.
- `app/dashboard/ux/page.tsx`: UX strategy module.
- `app/dashboard/social/page.tsx`: Social media module.

## Suggested Next Steps

1. Run `npm run lint` and `npm run build`.
2. Open `http://localhost:3000` and verify the dashboard visually.
3. Continue refining copy, real data models, and interactions for each module.
4. When new work is ready, commit with a focused message, for example:

```bash
git add app components README.md PROJECT_CONTEXT.md NEXT_SESSION.md
git commit -m "Update AmeriUX dashboard"
```

5. Push to GitHub:

```bash
git push origin main
```

## Important Notes

- The dashboard should stay professional and AmeriUX-branded: dark navy/charcoal, bold white text, blue/purple accents, modern cards, spacing, and soft shadows.
- Do not replace the shared shell with disconnected standalone pages.
- Keep `/` as the main logged-in dashboard experience.
- This is still a prototype using demo data. No real patient data should be added.
