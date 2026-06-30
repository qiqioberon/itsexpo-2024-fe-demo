# ITS Expo 2024 Frontend Demo

Public demo build of the ITS Expo 2024 frontend. This repository is prepared for Vercel deployment without the original private backend.

## Demo mode

- API calls use the same-origin mock backend at `/api/mock`.
- All returned data is deterministic and synthetic.
- Form submissions are accepted only by mock route handlers; no real event registration, account, or short link is created.

## Demo accounts

Use any password.

- Admin: `admin@demo.local`
- User: `user@demo.local` or any other email

The demo user has GIGS access enabled, so `/gigs/register` can be opened and submitted.

## Local development

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Open `http://localhost:3000`.

## Validation

```bash
pnpm lint
pnpm typecheck
pnpm build
```

Key demo flows:

- `/` renders the landing page.
- Public pages render without backend access: `/convex`, `/gala-premiere`, `/gigs`, `/main-event`, `/whats-on`.
- Login as `admin@demo.local` and open `/admin/gigs`.
- Login as `user@demo.local` and submit `/gigs/register`.
- Create a synthetic link from `/link-shortener`.

## Vercel deployment

No backend URL is required. The app defaults to `/api/mock`.

Optional environment variables:

```env
NEXT_PUBLIC_API_URL_DEMO=/api/mock
SITE_URL=https://your-vercel-domain.vercel.app/
```
