# Nexus

Dark, futuristic SaaS website system — landing page, authentication, and a live dashboard.

**Stack:** Next.js 15 (App Router) · React 19 · Tailwind CSS v4 · Framer Motion · Supabase (Auth + Postgres + RLS)

## What's inside

| Route | Description |
| --- | --- |
| `/` | Marketing landing page — hero, features, pricing, testimonials, FAQ, CTA |
| `/signup` · `/login` | Email + password auth (Supabase, auto-confirm enabled) |
| `/dashboard` | Auth-gated command deck: live stats, 14-day event chart, project CRUD, activity feed |
| `/auth/callback` | OAuth / magic-link code exchange |

## Database (Supabase, project `X-01`)

Created via migration `nexus_core_tables` — all tables use **Row Level Security**, scoped to `auth.uid()`:

- `nexus_projects` — user-owned projects with status + health (full CRUD)
- `nexus_metrics` — 14 days of seeded event counts per user (read)
- `nexus_activity` — activity feed entries per user (read)
- Trigger `nexus_on_auth_user_created` seeds demo data for every new signup

## Run locally

```bash
npm install
npm run dev
```

Environment (already in `.env.local`, git-ignored):

```
NEXT_PUBLIC_SUPABASE_URL=https://bfwumtljdvoiybfgggyv.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

## Deploy

Push to GitHub and import into Vercel (framework: Next.js), or set the two env vars on any Node host and run `npm run build && npm start`.
