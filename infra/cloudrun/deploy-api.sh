#!/usr/bin/env bash
set -euo pipefail

PROJECT_ID="${PROJECT_ID:?PROJECT_ID is required}"
REGION="${REGION:-europe-west1}"
REPOSITORY="${REPOSITORY:-booking-saas}"
IMAGE_NAME="${IMAGE_NAME:-api}"
SERVICE_NAME="${SERVICE_NAME:-booking-saas-api}"

IMAGE_URI="${REGION}-docker.pkg.dev/${PROJECT_ID}/${REPOSITORY}/${IMAGE_NAME}:latest"

gcloud builds submit \
  --project "${PROJECT_ID}" \
  --tag "${IMAGE_URI}" \
  --file "infra/cloudrun/Dockerfile.api" \
  .

sed "s|REGION-docker.pkg.dev/PROJECT_ID/booking-saas/api:latest|${IMAGE_URI}|g" infra/cloudrun/service.api.yaml \
  | gcloud run services replace --project "${PROJECT_ID}" --region "${REGION}" -
