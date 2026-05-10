# Tasks Tracker

Local-first habit tracker prototype built with Next.js, Tailwind, Zustand, Recharts, and Supabase auth/cloud sync.

## Run Locally

```bash
corepack pnpm install
corepack pnpm dev
```

Open `http://localhost:3000/dashboard`.

## Local Prototype Mode

Without Supabase env vars, the app still works locally and stores data in browser local storage.

## Enable Accounts + Cloud Sync

1. Create a Supabase project.
2. Open the Supabase SQL editor.
3. Run `supabase/schema.sql`.
4. Create `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

5. Restart the dev server.

When configured, dashboard routes require login and the app saves a per-user `app_state` JSON snapshot in Supabase.
