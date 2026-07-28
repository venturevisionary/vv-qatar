# Backend Setup

## Environment

Create a local `.env` file from `.env.example` and provide:

- `DATABASE_URL`
- `AUTH_SECRET`
- `AUTH_URL`
- `ADMIN_SEED_EMAIL`
- `ADMIN_SEED_PASSWORD`

## Prisma Commands

```bash
npm run prisma:generate
npm run prisma:migrate -- --name init
npm run prisma:studio
```

## Current Backend Foundation

- PostgreSQL data model for content, leads, settings, media, and admin users
- Prisma client bootstrap in `src/lib/prisma.ts`
- Auth.js credentials login scaffold in `src/lib/auth.ts`
- Shared password helpers in `src/lib/password.ts`
- Initial public form validators in `src/lib/validators/`

## Next Backend Steps

1. Add first migration and seed script.
2. Connect contact and eligibility routes to database persistence.
3. Add protected admin layout and role-aware route guards.
4. Implement CRUD handlers for services, countries, visa types, blog, and leads.
