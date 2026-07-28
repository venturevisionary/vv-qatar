# QTar Visa Platform Roadmap

## Delivery Goal

Build a conversion-focused visa and immigration consultancy platform with a public marketing website, content-managed admin dashboard, lead capture flows, and a PostgreSQL-backed CMS foundation.

## Build Principles

- Use `src/` for all application code.
- Keep public UI, admin UI, data definitions, validation, and server utilities separated by responsibility.
- Prefer reusable section components over page-local markup.
- Keep content models aligned with Prisma and API schemas from day one.
- Design public pages mobile-first and animation-lightweight so performance stays predictable.

## Recommended Execution Order

### Phase 1. Foundation

1. Brand shell, typography, colors, spacing scale, and global animations.
2. Route map and folder structure for public pages, admin pages, shared components, and server modules.
3. Shared data types and seed-like mock content to let frontend progress before backend is ready.
4. Base SEO metadata, Open Graph defaults, robots, sitemap planning.

### Phase 2. Public Website

1. Home page with conversion sections:
   - hero
   - trust stats
   - visa categories
   - destination countries
   - service process
   - testimonials
   - FAQ
2. Content pages:
   - about
   - services and service details
   - visa types and details
   - countries and details
   - embassies and details
   - news and blog
   - success stories
   - contact
3. Reusable CTAs:
   - WhatsApp deep links
   - free eligibility check
   - callback request

### Phase 3. Data Layer

1. Prisma schema for all content and lead models.
2. PostgreSQL migrations and local seed data.
3. Shared Zod validation for forms and API handlers.
4. Repository-style query helpers for public and admin reads.

### Phase 4. Admin Dashboard

1. Auth.js login and route protection.
2. Dashboard metrics and lead inbox.
3. CRUD modules for services, visa types, countries, embassies, blog, news, stories, testimonials, partners, offices, settings, and users.
4. Media upload flow and SEO field management.

### Phase 5. Integrations

1. WhatsApp deep links and CTA tracking.
2. GTM, GA4, and Meta Pixel event hooks.
3. Resend or SMTP notifications.
4. Claude-powered eligibility and chatbot APIs.
5. `next-sitemap`, JSON-LD, and canonical metadata.

### Phase 6. Hardening

1. Rate limiting and honeypot fields on public forms.
2. CSRF protection on admin mutations.
3. Security headers and cookie hardening.
4. Lighthouse tuning and image optimization.
5. CI pipeline for lint, typecheck, and production build.

## Proposed Source Structure

```text
src/
  app/
    (marketing)/
    admin/
    api/
  components/
    admin/
    layout/
    sections/
    shared/
    ui/
  content/
  data/
  lib/
    auth/
    cms/
    prisma/
    seo/
    validators/
  types/
prisma/
public/
docs/
```

## Immediate Milestone

The first implementation milestone should deliver:

1. branded homepage shell
2. reusable marketing sections
3. stable folder structure
4. mock data source
5. updated metadata and visual system

That milestone creates a clean base for the remaining 20 scoped sections without rework.
