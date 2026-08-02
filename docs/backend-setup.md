# Backend Setup

## Environment

Create a local `.env` file from `.env.example` and provide:

- `DATABASE_URL`
- `AUTH_SECRET`
- `AUTH_URL`
- `ADMIN_SEED_EMAIL`
- `ADMIN_SEED_PASSWORD`
- `CAL_COM_BOOKING_URL` — Cal.com free consultation event link

### Cal.com booking URL format

```bash
CAL_COM_BOOKING_URL="https://cal.com/YOUR_USERNAME/YOUR_EVENT_SLUG"
```

Examples:

```bash
CAL_COM_BOOKING_URL="https://cal.com/venture-visionary/free-consultation"
CAL_COM_BOOKING_URL="https://cal.com/vvqatar/30min"
```

When this value is set, the Contact page and footer show an embedded Cal.com booking calendar.

Optional: set `CAL_COM_API_KEY` and run `npm run cal:link` to print your live event URLs.

For Supabase, use the **Session Pooler** connection string when the development
machine or deployment environment cannot reach the direct IPv6 database host.
Copy it from Supabase → Project Settings → Database → Connection string.

## Prisma Commands

```bash
npm run prisma:generate
npm run prisma:migrate -- --name init
npm run prisma:seed
npm run prisma:studio
```

For an empty development database, `npm run prisma:push` can be used before
`npm run prisma:seed`. Production deployments should use migration files and
`npm run prisma:migrate:deploy`.

## Current Backend Foundation

- PostgreSQL data model for content, leads, settings, media, and admin users
- Prisma client bootstrap in `src/lib/prisma.ts`
- Auth.js credentials login scaffold in `src/lib/auth.ts`
- Shared password helpers in `src/lib/password.ts`
- Initial public form validators in `src/lib/validators/`
- Database-backed public content query layer in `src/lib/content.ts`
- Idempotent seed for settings, page heroes, services, visa types, countries,
  embassies, testimonials, offices, blog samples, and the first admin user
- Bundled fallback content when the database is temporarily unavailable

## Next Backend Steps

1. Create and apply the first migration against the configured database.
2. Add protected admin layout and role-aware route guards.
3. Implement CRUD handlers for services, countries, visa types, blog, and leads.
4. Replace remaining UI-only labels with editable CMS settings where needed.
