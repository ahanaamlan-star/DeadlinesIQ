#!/bin/bash

# ==============================================================================
# Google Cloud Run Automation Deployment Script
# This script uses Google Cloud Build to compile and push the Docker image,
# and then deploys the image onto Google Cloud Run.
# ==============================================================================

# Exit immediately on error
set -eo pipefail

# ----------------- CONFIGURATION (Customize These) -----------------
PROJECT_ID="YOUR_PROJECT_ID"      # Replace with your GCP Project ID
REGION="us-central1"              # Desired Deployment Region
SERVICE_NAME="deadline-iq"        # Cloud Run Service Name
IMAGE_TAG="latest"                # Docker Image Tag
# -------------------------------------------------------------------

# Color helpers
GREEN='\033[0;32m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${GREEN}======================================================================${NC}"
echo -e "        ⏱️  DeadlineIQ Deployment pipeline for Google Cloud Run"
echo -e "${GREEN}======================================================================${NC}"

# Ensure GCP Project ID is set
if [ "$PROJECT_ID" = "YOUR_PROJECT_ID" ] || [ -z "$PROJECT_ID" ]; then
  echo -e "${RED}Error: Project ID has not been set.${NC}"
  echo -e "Please edit this script 'deploy-cloudrun.sh' and configure your PROJECT_ID."
  exit 1
fi

# Ensure user is authenticated
if ! gcloud auth list --filter=status:ACTIVE --format="value(account)" | grep -q "@"; then
  echo -e "${RED}Error: You are not authenticated with Google Cloud SDK.${NC}"
  echo -e "Please run 'gcloud auth login' and 'gcloud auth configure-docker' first."
  exit 1
fi

# Set active project
echo -e "⚙️  Setting active GCP Project to: ${GREEN}${PROJECT_ID}${NC}..."
gcloud config set project "${PROJECT_ID}"

# Enable necessary Google API services
echo -e "⚡ Enabling required Google Cloud APIs..."
gcloud services enable \
  run.googleapis.com \
  build.googleapis.com \
  secretmanager.googleapis.com

IMAGE_URI="gcr.io/${PROJECT_ID}/${SERVICE_NAME}:${IMAGE_TAG}"

# Step 1: Submit building command to Cloud Build
echo -e "📦 ${GREEN}Step 1: Submitting build request to Google Cloud Build...${NC}"
gcloud builds submit --tag "${IMAGE_URI}" .

# Step 2: Deploy to Cloud Run
echo -e "🚀 ${GREEN}Step 2: Deploying container to Google Cloud Run...${NC}"
gcloud run deploy "${SERVICE_NAME}" \
  --image "${IMAGE_URI}" \
  --platform managed \
  --region "${REGION}" \
  --port 3000 \
  --allow-unauthenticated \
  --set-env-vars="NODE_ENV=production"

# Finished
echo -e "${GREEN}======================================================================${NC}"
echo -e "✅ ${GREEN}Success! DeadlineIQ is running on Google Cloud Run.${NC}"
echo -e "🔗 Locate your active service URL above or using: 'gcloud run services list'"
echo -e "${GREEN}======================================================================${NC}"
