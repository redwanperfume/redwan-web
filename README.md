# REDWAN Perfume — Luxury Fragrance Brand & E-Commerce-Ready CMS

Built with **Next.js (App Router)**, **Tailwind CSS v4**, **Supabase**, **Cloudinary**, and **Sonner** right-side toast notifications.

## Features

- **Storefront Pages** (all dedicated routes):
  - `/` — Home (Hero, 4-Pillar Trust Strip, Signature Collections, Featured Fragrances, International Expertise, Grow With REDWAN, Luxury CTA)
  - `/about` — Brand Heritage & Craftsmanship
  - `/collections` & `/collections/[slug]` — Filterable Fragrance Catalogue with Olfactory Pyramid modal & WhatsApp Enquiry
  - `/business` — Distributor & Franchise Opportunities + Partner Enquiry Form
  - `/enquiry` — Concierge Contact & WhatsApp Enquiry
- **Admin CMS (`/admin`)**:
  - Secure login (`/admin/login`) using Supabase Auth + `admin_profiles` RLS in Live Mode (or Demo credentials in Setup Mode)
  - Collections CRUD, E-Commerce-Ready Fragrances CRUD, Enquiries Inbox with WhatsApp reply, and **Contact & Site Settings** editor
  - Cloudinary image uploader (`/api/upload`)
  - Reusable modern custom dropdowns (`Select`), modals (`Modal`), deletion confirmation dialogs (`ConfirmModal`), and right-side toast notifications
- **Dual-Mode Data Layer**:
  - Without Supabase env keys → runs in **Setup Preview Mode** with showcase data
  - Once Supabase env keys are set in `.env.local` → switches exclusively to **Live Supabase Data**

## Quick Start

```bash
pnpm install
pnpm dev
```

For Supabase migrations, RLS policies, and admin user setup, see [`supabase/README.md`](./supabase/README.md).
