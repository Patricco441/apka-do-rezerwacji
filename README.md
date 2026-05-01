# Booking SaaS Monorepo

Monorepo for a multi-tenant booking SaaS built for small service businesses.

## Runtime architecture

- `apps/web` - Next.js App Router deployed to Cloud Run
- `apps/api` - NestJS REST API deployed to Cloud Run
- `packages/db` - Drizzle schema, migrations, seed helpers
- `packages/contracts` - shared Zod contracts and API types
- `packages/ui` - shared UI primitives
- `packages/config` - shared TypeScript, ESLint, and Prettier config
- `Supabase` - PostgreSQL, Auth, and Storage

## Requirements

- Node.js `20+`
- pnpm `9+`

## Quick start

```bash
pnpm install
pnpm dev
```

Run apps separately when needed:

```bash
pnpm --filter @booking-saas/web dev
pnpm --filter @booking-saas/api dev
```

## Scripts

```bash
pnpm lint
pnpm typecheck
pnpm build
pnpm test
pnpm format
```

## Cloud Run notes

- `apps/web` uses Next.js `output: "standalone"` for container deployment.
- `NEXT_PUBLIC_*` variables are build-time values in Next.js and must be available during the web image build.
- `apps/api` is a regular NestJS Node service listening on port `8080`.

See `infra/cloudrun/README.md` for deployment details.
