# REDWAN Perfume — Supabase Setup & Admin Security Guide

Follow these steps to connect your live Supabase database and Cloudinary image storage.

> **Important:** Before `.env.local` is configured with Supabase keys, the website runs in **Setup Preview Mode** using built-in luxury showcase data. As soon as `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are added, the application switches exclusively to **Live Supabase Data** (no hardcoded fallback data is mixed in).

---

## Step 1: Run Database Migrations (in order)

Open your **Supabase Dashboard → SQL Editor** and execute each migration file in order:

1. `supabase/migrations/001_initial_schema.sql` — Creates `admin_profiles`, `collections`, `products`, `enquiries`, `site_settings`, indexes, and `updated_at` triggers.
2. `supabase/migrations/002_rls_policies.sql` — Enables Row-Level Security (RLS) on all tables and configures strict admin-only write policies.
3. `supabase/migrations/003_seed_data.sql` — *(Optional)* Inserts default contact settings, 3 signature collections, and 4 starter fragrances.

---

## Step 2: Create Your Admin User & Grant Admin Role

1. Go to **Supabase Dashboard → Authentication → Users → Add User**.
2. Create your admin account (e.g., `admin@redwanperfume.in` with a strong password, and check **Auto Confirm User**).
3. Copy the newly created user's **UUID**.
4. Run the following SQL in the **SQL Editor** (replace the UUID and email):

```sql
INSERT INTO public.admin_profiles (id, email, full_name, role, is_active)
VALUES (
  'PASTE-YOUR-AUTH-USER-UUID-HERE',
  'admin@redwanperfume.in',
  'REDWAN Super Admin',
  'super_admin',
  TRUE
)
ON CONFLICT (id) DO UPDATE
SET role = 'super_admin', is_active = TRUE;
```

---

## Step 3: Configure `.env.local`

Copy `.env.example` to `.env.local` and fill in your credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...

NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
CLOUDINARY_UPLOAD_FOLDER=redwan-perfume
```

Restart `pnpm dev` after saving `.env.local`.

---

## Demo / Setup Mode Admin Credentials (before Supabase is connected)

- **URL:** `/admin/login`
- **Email:** `admin@redwanperfume.in` (configurable via `ADMIN_DEMO_EMAIL`)
- **Password:** `Redwan@2026!` (configurable via `ADMIN_DEMO_PASSWORD`)
