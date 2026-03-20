# EstateHub – Real Estate App

A responsive real estate listing app for **India**, built for **web**, **iPad**, and **mobile**. Built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- **India default** – All Indian states and union territories with major cities; prices in ₹ (INR)
- **State & city filters** – Dropdowns for state and city (city list depends on selected state)
- **Responsive layout** – Mobile-first design with breakpoints for phone, tablet, and desktop
- **Property listings** – Browse with search and filters (state, city, type, price)
- **Property details** – Full listing page with images, BHK, area, pincode
- **Role-based login** – **Super Admin** (full access), **Admin** (admin panel), **User** (website only). Admin panel is protected; only admin and super_admin can access `/admin`.
- **Admin panel** – Add properties at `/admin`; data is stored in `data/properties.json`
- **Touch-friendly** – Large tap targets and mobile navigation
- **Dark mode** – Respects system preference via CSS variables

## Run locally

**Recommended: use the dev server** (avoids chunk-loading issues):

```bash
cd real-estate-app
npm install
npm run dev
```

Optional: copy `cp .env.example .env.local` and set `NEXTAUTH_SECRET` for production. If `npm install` fails with cache permission errors, run `sudo chown -R $(whoami) ~/.npm` then try again.

Open [http://localhost:3000](http://localhost:3000) in a browser. Resize the window or use DevTools device emulation to test tablet and mobile.

If you see **"Cannot find module './XXX.js'"** when using `npm start` (production build), delete the build cache and rebuild from the project root: `rm -rf .next && npm run build && npm start`. Always run `npm start` from the same directory where you ran `npm run build`.

## Build for production

```bash
npm run build
npm start
```

## Project structure

- `src/app/` – Next.js App Router pages (home, listings, property detail, **admin**)
- `src/app/api/properties/` – API routes to list and create properties
- `src/components/` – Header, Footer, PropertyCard, SearchBar
- `src/lib/` – Types, **storage** (JSON file read/write), Indian states/cities, INR formatting
- `data/properties.json` – Stored properties (created on first run; seed data if missing)

## Role-based access

| Role        | Website (home, listings, property) | Admin panel (/admin) |
|------------|-------------------------------------|----------------------|
| **Super Admin** | Yes                                | Yes (full access)    |
| **Admin**      | Yes                                | Yes                  |
| **User**       | Yes                                | No (redirected home) |

- **Login** at `/login`. The **Admin** link in the header is only visible to Super Admin and Admin.
- **Demo accounts** (see also on the login page):
  - Super Admin: `superadmin@estatehub.com` / `superadmin123`
  - Admin: `admin@estatehub.com` / `admin123`
  - User: `user@estatehub.com` / `user123`

User accounts are stored in `data/users.json` (created on first run with the demo users). Set `NEXTAUTH_SECRET` in `.env.local` for production.

## Admin panel

1. Sign in as **Super Admin** or **Admin** and go to **Admin** in the header (or `/admin`).
2. Click **Add property** to open the form.
3. Fill in title, price, type, state, city, pincode, area, and optional description, address, images (one URL per line or comma-separated).
4. Submit; the property is saved to `data/properties.json` and appears on the site.

## Making it production-ready

- Set a strong `NEXTAUTH_SECRET` and use HTTPS (`NEXTAUTH_URL`)
- Optionally replace file storage with a database (e.g. Prisma + Postgres) and keep using the same API
- Add authentication if you need saved searches or favorites
- Add a PWA manifest and service worker for “Add to Home Screen” on iOS/Android
- Configure real image CDN and optimize with Next.js Image
