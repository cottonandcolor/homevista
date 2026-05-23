# HomeVista – Real Estate Listing App

A full-stack real estate app with property listings, search & filters, agent dashboard, bulk CSV import, favorites, and a mortgage calculator.

**Stack:** Next.js 14 · Prisma (SQLite local / PostgreSQL prod) · TailwindCSS · Lucide Icons

## Pages

| Route | Description |
|---|---|
| `/` | Hero landing page |
| `/listings` | Search, filter, sort listings |
| `/listings/[id]` | Property detail + mortgage calculator |
| `/dashboard` | Agent dashboard (manage all listings) |
| `/dashboard/new` | Add a single listing with image upload |
| `/dashboard/edit/[id]` | Edit existing listing |
| `/dashboard/import` | Bulk CSV import |
| `/favorites` | Saved listings (localStorage) |

## Quick Start

```bash
npm install
npm run dev
```

The app runs on [http://localhost:3000](http://localhost:3000) with a pre-seeded SQLite database (8 sample listings).

## Image Uploads

Images are uploaded to **Cloudinary**. Add these to your `.env`:

```
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=homevista
```

Without Cloudinary, images are stored as base64 data URLs locally (fine for testing).

## Production Database (PostgreSQL)

Switch from SQLite to PostgreSQL for production:

1. Update `prisma/schema.prisma` — change `provider = "sqlite"` → `"postgresql"` and `url = "file:./dev.db"` → `url = env("DATABASE_URL")`
2. Add `DATABASE_URL` to your environment (Neon or Supabase — both free)
3. Run `npx prisma migrate deploy`

## Deploy to Vercel

```bash
npm install -g vercel
vercel
```

Set `DATABASE_URL` and Cloudinary env vars in the Vercel dashboard.
