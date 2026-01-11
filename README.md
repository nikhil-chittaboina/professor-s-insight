# Professor's Insight (QuizAnalytics)

Lightweight real-time analytics for in-class quizzes. Shows session status, per-student performance, per-question analytics (difficulty detector), achievements, and role-based access for teachers vs students.

Deployed: https://professor-s-insight.vercel.app

## Features

- Real-time session status (live vs completed)
- Student performance listing (total points, accuracy, avg response time)
- Sort & filter students (e.g. accuracy < 40%)
- Per-question analytics with difficulty flags and correct-answer %
- Achievements/badges distribution
- Role-based access control: teacher dashboard (host) vs student portal

## Quick start (local)

Prerequisites: Node.js (16+), npm.

1. Install dependencies

```powershell
npm install
```

2. Set environment variables (create a `.env` or set in your environment)

- `VITE_SUPABASE_URL` — your Supabase URL
- `VITE_SUPABASE_PUBLISHABLE_KEY` — your Supabase anon/public key

Example `.env` (project root):

```
VITE_SUPABASE_URL=https://xyzcompany.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=eyJhbGciOiJI...
```

3. Start dev server (Vite)

```powershell
npm run dev
```

Open http://localhost:5173 (or the port printed by Vite).

Notes:

- The app uses Hot Module Replacement — changes save and update live while the dev server runs.
- If you change authentication/session-related code or env vars, sign out and sign back in to pick up new metadata.

## Authentication & roles

- Authentication is handled via Supabase. New users created from the app will have their `role` saved in the user's metadata during signup (see `src/hooks/useAuth.tsx`).
- The app also attempts to insert a row into `public.user_roles` for convenience, but this can fail if your Supabase RLS policies prevent client-side inserts. The client now reads `user_metadata.role` first to avoid mis-classifying users.

If teachers are still routed to the student UI, add the role server-side in Supabase SQL (Supabase SQL editor / Admin):

```sql
INSERT INTO public.user_roles (user_id, role)
VALUES ('<USER_UUID>', 'teacher')
ON CONFLICT (user_id, role) DO NOTHING;
```

Or update the user's metadata server-side via the Supabase Admin API to include `role: 'teacher'`.

## Project structure (important files)

- `src/hooks/useAuth.tsx` — auth provider and role detection logic
- `src/pages/Dashboard.tsx` — teacher dashboard (uses demo arrays; replace with live data)
- `src/pages/StudentDashboard.tsx` — student portal view
- `src/integrations/supabase/client.ts` — Supabase client factory (uses env vars)
- `supabase/migrations/*.sql` — database schema and RLS policies used by the project

## Realtime & next steps

- Realtime subscriptions use the `student_responses` table (see migrations). To enable instant updates, wire Supabase realtime listeners into the dashboard components and update state accordingly.
- Recommended improvements:
  - Replace demo arrays in `Dashboard` with computed aggregates from `student_responses` and `questions`.
  - Implement server-side endpoints (or RPCs) to compute heavy aggregates safely behind service role keys.
  - Add server-verified route guards for teacher-only endpoints if you want stronger enforcement beyond client checks.

## Testing the teacher/student flows

1. Sign up as a Teacher from the auth page (choose _Teacher_ at signup) and sign in — you should land on `/dashboard`.
2. Sign up as a Student and sign in — you should land on `/student`.
3. If a user is misclassified, ensure their `raw_user_meta_data` contains `role: 'teacher'` or run the SQL above to insert into `public.user_roles`.

## Where to find code to change

- Edit role & auth logic: `src/hooks/useAuth.tsx`
- Edit dashboard UI and integrate real-time updates: `src/pages/Dashboard.tsx` and `src/components/dashboard/*`
- Edit student UI: `src/pages/StudentDashboard.tsx` and `src/components/student/*`

---

If you want, I can wire real-time subscriptions into the teacher dashboard next, compute per-student aggregates, and replace demo data with live queries. Ask me to proceed and I'll update the TODO list and implementation files.

# Welcome to your Lovable project

## Project info

**URL**: https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID

"Professor's Insight (QuizAnalytics)"

Lightweight real-time analytics for in-class quizzes. Shows session status, per-student performance, per-question analytics (difficulty detector), achievements, and role-based access for teachers vs students.

## Features

- Real-time session status (live vs completed)
- Student performance listing (total points, accuracy, avg response time)
- Sort & filter students (e.g. accuracy < 40%)
- Per-question analytics with difficulty flags and correct-answer %
- Achievements/badges distribution
- Role-based access control: teacher dashboard (host) vs student portal

## Quick start (local)

Prerequisites: Node.js (16+), npm.

1. Install dependencies

```powershell
npm install
```

2. Set environment variables (create a `.env` or set in your environment)

- `VITE_SUPABASE_URL` — your Supabase URL
- `VITE_SUPABASE_PUBLISHABLE_KEY` — your Supabase anon/public key

Example `.env` (project root):

```
VITE_SUPABASE_URL=https://xyzcompany.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=eyJhbGciOiJI...
```

3. Start dev server (Vite)

```powershell
npm run dev
```

Open http://localhost:5173 (or the port printed by Vite).

Notes:

- The app uses Hot Module Replacement — changes save and update live while the dev server runs.
- If you change authentication/session-related code or env vars, sign out and sign back in to pick up new metadata.

## Authentication & roles

- Authentication is handled via Supabase. New users created from the app will have their `role` saved in the user's metadata during signup (see `src/hooks/useAuth.tsx`).
- The app also attempts to insert a row into `public.user_roles` for convenience, but this can fail if your Supabase RLS policies prevent client-side inserts. The client now reads `user_metadata.role` first to avoid mis-classifying users.

If teachers are still routed to the student UI, add the role server-side in Supabase SQL (Supabase SQL editor / Admin):

```sql
INSERT INTO public.user_roles (user_id, role)
VALUES ('<USER_UUID>', 'teacher')
ON CONFLICT (user_id, role) DO NOTHING;
```

Or update the user's metadata server-side via the Supabase Admin API to include `role: 'teacher'`.

## Project structure (important files)

- `src/hooks/useAuth.tsx` — auth provider and role detection logic
- `src/pages/Dashboard.tsx` — teacher dashboard (uses demo arrays; replace with live data)
- `src/pages/StudentDashboard.tsx` — student portal view
- `src/integrations/supabase/client.ts` — Supabase client factory (uses env vars)
- `supabase/migrations/*.sql` — database schema and RLS policies used by the project

## Realtime & next steps

- Realtime subscriptions use the `student_responses` table (see migrations). To enable instant updates, wire Supabase realtime listeners into the dashboard components and update state accordingly.
- Recommended improvements:
  - Replace demo arrays in `Dashboard` with computed aggregates from `student_responses` and `questions`.
  - Implement server-side endpoints (or RPCs) to compute heavy aggregates safely behind service role keys.
  - Add server-verified route guards for teacher-only endpoints if you want stronger enforcement beyond client checks.

## Testing the teacher/student flows

1. Sign up as a Teacher from the auth page (choose _Teacher_ at signup) and sign in — you should land on `/dashboard`.
2. Sign up as a Student and sign in — you should land on `/student`.
3. If a user is misclassified, ensure their `raw_user_meta_data` contains `role: 'teacher'` or run the SQL above to insert into `public.user_roles`.

## Where to find code to change

- Edit role & auth logic: `src/hooks/useAuth.tsx`
- Edit dashboard UI and integrate real-time updates: `src/pages/Dashboard.tsx` and `src/components/dashboard/*`
- Edit student UI: `src/pages/StudentDashboard.tsx` and `src/components/student/*`

---
