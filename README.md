# SAINT AMARI R&B Site

Premium, meeting-ready Next.js App Router website for a luxury R&B/Soul artist. It includes a cinematic public site, Supabase-backed content, gated listening room, booking capture, SEO metadata, JSON-LD, and an auth-ready admin dashboard.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- React Three Fiber with simple geometry only
- Supabase database and auth
- Vercel deployment-ready

## Install

```bash
npm install
```

## Create Supabase Project

1. Go to `https://supabase.com` and create a new project.
2. Open Project Settings > API.
3. Copy the Project URL and anon public key.
4. In Authentication > Users, create an admin user with email/password for `/admin/login`.

## Run Migration SQL

1. Open Supabase SQL Editor.
2. Paste `supabase/migrations/001_initial_schema.sql`.
3. Run the SQL.
4. Confirm the tables and RLS policies exist.

## Add Env Variables

Copy `.env.example` to `.env.local` and fill in the values:

```bash
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

No service role key is used in the frontend.

## Run Locally

```bash
npm run dev
```

Open `http://localhost:3000`.

## Push to GitHub

```bash
git init
git add .
git commit -m "Create SAINT AMARI artist site"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/saint-amari-rnb-site.git
git push -u origin main
```

## Deploy to Vercel

1. Import the GitHub repo in Vercel.
2. Keep the default Next.js build settings.
3. Add the same env variables from `.env.local`.
4. Set `NEXT_PUBLIC_SITE_URL` to the production URL.
5. Deploy.

## Replace Demo Content

If Supabase env vars are missing, the site uses local demo data in `lib/demo-data.ts` so the design can still be presented. For production, add records through `/admin` or directly in Supabase:

- `releases` for music cards
- `listening_room_items` for private fan content
- `journal_posts` for SEO-friendly articles
- `tour_dates` for shows
- `store_items` for merch preview
- `fan_emails` and `booking_requests` are captured from public forms

## Present This to a Client

Frame it as a premium artist platform, not a basic landing page:

- Cinematic hero with lightweight 3D and motion-safe fallback
- Music catalog with release stories and streaming CTAs
- Email-gated listening room for fan relationship building
- Journal system for SEO and storytelling
- Tour, store preview, and booking inquiry capture
- Supabase admin dashboard for content management
- Vercel-ready deployment and clean handoff documentation

## Quality Commands

```bash
npm run typecheck
npm run build
```

## Notes

- The listening room gate is enforced in app logic while public RLS only exposes active items.
- Admin permissions are granted to authenticated Supabase users. For larger teams, add a profile role table and tighten policies to a specific admin role.
- The 3D scene uses simple geometry and no GLB/model files.
