# Cloud Run deployment

This project deploys both services to Google Cloud Run:

- `booking-saas-web` for `apps/web`
- `booking-saas-api` for `apps/api`

## Why web needs build-time env

Next.js inlines `NEXT_PUBLIC_*` values into the client bundle during `next build`.
Because of that, the web container image must receive these values while the image is being built, not only at runtime.

Required build-time variables for the web image:

- `NEXT_PUBLIC_APP_URL`
- `NEXT_PUBLIC_API_URL`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## Local verification

```bash
pnpm --filter @booking-saas/web build
pnpm --filter @booking-saas/api build
```

## Deploy web

```bash
PROJECT_ID=your-gcp-project \
REGION=europe-west1 \
NEXT_PUBLIC_APP_URL=https://app.example.com \
NEXT_PUBLIC_API_URL=https://api.example.com \
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co \
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key \
bash infra/cloudrun/deploy-web.sh
```

## Deploy api

```bash
PROJECT_ID=your-gcp-project \
REGION=europe-west1 \
bash infra/cloudrun/deploy-api.sh
```
