#!/usr/bin/env bash
set -euo pipefail

PROJECT_ID="${PROJECT_ID:?PROJECT_ID is required}"
REGION="${REGION:-europe-west1}"
REPOSITORY="${REPOSITORY:-booking-saas}"
IMAGE_NAME="${IMAGE_NAME:-web}"
SERVICE_NAME="${SERVICE_NAME:-booking-saas-web}"

NEXT_PUBLIC_APP_URL="${NEXT_PUBLIC_APP_URL:?NEXT_PUBLIC_APP_URL is required}"
NEXT_PUBLIC_API_URL="${NEXT_PUBLIC_API_URL:?NEXT_PUBLIC_API_URL is required}"
NEXT_PUBLIC_SUPABASE_URL="${NEXT_PUBLIC_SUPABASE_URL:?NEXT_PUBLIC_SUPABASE_URL is required}"
NEXT_PUBLIC_SUPABASE_ANON_KEY="${NEXT_PUBLIC_SUPABASE_ANON_KEY:?NEXT_PUBLIC_SUPABASE_ANON_KEY is required}"

IMAGE_URI="${REGION}-docker.pkg.dev/${PROJECT_ID}/${REPOSITORY}/${IMAGE_NAME}:latest"

gcloud builds submit \
  --project "${PROJECT_ID}" \
  --config infra/cloudrun/cloudbuild.web.yaml \
  --substitutions "_IMAGE_URI=${IMAGE_URI},_NEXT_PUBLIC_APP_URL=${NEXT_PUBLIC_APP_URL},_NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_URL},_NEXT_PUBLIC_SUPABASE_URL=${NEXT_PUBLIC_SUPABASE_URL},_NEXT_PUBLIC_SUPABASE_ANON_KEY=${NEXT_PUBLIC_SUPABASE_ANON_KEY}" \
  .

sed \
  -e "s|REGION-docker.pkg.dev/PROJECT_ID/booking-saas/web:latest|${IMAGE_URI}|g" \
  -e "s|https://app.example.com|${NEXT_PUBLIC_APP_URL}|g" \
  -e "s|https://api.example.com|${NEXT_PUBLIC_API_URL}|g" \
  -e "s|https://your-project.supabase.co|${NEXT_PUBLIC_SUPABASE_URL}|g" \
  -e "s|your-anon-key|${NEXT_PUBLIC_SUPABASE_ANON_KEY}|g" \
  infra/cloudrun/service.web.yaml \
  | gcloud run services replace --project "${PROJECT_ID}" --region "${REGION}" -
