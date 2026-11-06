#!/usr/bin/env bash
# ==============================================================================
# Ambucare Monorepo Initialization Script
# ==============================================================================
# This script converts your current repo setup into a production-ready monorepo
# with clean app and package boundaries, preserving your existing Docs directory.
# ==============================================================================

set -e

echo "🚀 Initializing Ambucare Monorepo Structure..."

# 1. Archive/Organize Existing Setup
mkdir -p archive_docs
if [ -d "Docs" ]; then
    echo "📁 Preserving existing Docs directory..."
else
    mkdir -p Docs
fi

# 2. Create Monorepo Root Directory Structure
mkdir -p apps/web
mkdir -p apps/admin
mkdir -p apps/caregiver
mkdir -p apps/api

mkdir -p packages/api-client
mkdir -p packages/ui
mkdir -p packages/offline
mkdir -p packages/i18n
mkdir -p packages/config

mkdir -p infra/terraform
mkdir -p infra/docker

mkdir -p docs/adr
mkdir -p docs/architecture
mkdir -p docs/compliance
mkdir -p docs/runbooks

mkdir -p scripts

# 3. Create Root Configuration & Management Files

# Create root package.json for workspace management
cat << 'EOF' > package.json
{
  "name": "ambucare-monorepo",
  "private": true,
  "workspaces": [
    "apps/*",
    "packages/*"
  ],
  "scripts": {
    "dev:web": "npm run dev --workspace=apps/web",
    "dev:admin": "npm run dev --workspace=apps/admin",
    "dev:caregiver": "npm run dev --workspace=apps/caregiver",
    "dev:api": "cd apps/api && uvicorn app.main:app --reload",
    "gen:api-client": "python3 apps/api/scripts/export_openapi.py && npm run build --workspace=packages/api-client",
    "build": "npm run build --workspaces",
    "lint": "npm run lint --workspaces"
  },
  "devDependencies": {
    "typescript": "^5.3.3",
    "prettier": "^3.2.5"
  }
}
EOF

# Create Root Makefile
cat << 'EOF' > Makefile
.PHONY: dev dev-api dev-web migrate test lint gen-client clean

dev:
	docker-compose up -d postgres redis
	@echo "Starting API and Web apps..."
	npm run dev:web & npm run dev:api

dev-api:
	cd apps/api && uvicorn app.main:app --reload --port 8000

dev-web:
	npm run dev:web

migrate:
	cd apps/api && alembic upgrade head

gen-client:
	npm run gen:api-client

test:
	cd apps/api && pytest
	npm run test --workspaces

lint:
	cd apps/api && ruff check .
	npm run lint --workspaces
EOF

# Create Root docker-compose.yml
cat << 'EOF' > docker-compose.yml
version: '3.8'

services:
  postgres:
    image: postgis/postgis:16-3.4
    container_name: ambucare_postgres
    environment:
      POSTGRES_DB: ambucare_db
      POSTGRES_USER: ambucare_user
      POSTGRES_PASSWORD: ambucare_password
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

  redis:
    image: redis:7-alpine
    container_name: ambucare_redis
    ports:
      - "6379:6379"

  api:
    build:
      context: ./apps/api
      dockerfile: Dockerfile
    container_name: ambucare_api
    command: uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
    volumes:
      - ./apps/api:/app
    ports:
      - "8000:8000"
    environment:
      - DATABASE_URL=postgresql+asyncpg://ambucare_user:ambucare_password@postgres:5432/ambucare_db
      - REDIS_URL=redis://redis:6379/0
    depends_on:
      - postgres
      - redis

volumes:
  postgres_data:
EOF

# Create Root .gitignore
cat << 'EOF' > .gitignore
# Node & Frontend
node_modules/
.next/
dist/
out/
build/
*.tsbuildinfo

# Python & Backend
venv/
.venv/
__pycache__/
*.pyc
*.pyo
.pytest_cache/
.coverage
htmlcov/
*.egg-info/

# Environment & Secrets
.env
.env.local
.env.production

# IDEs & OS
.vscode/
.idea/
.DS_Store
EOF

# 4. Initialize Backend Structure (`apps/api`)
echo "🐍 Initializing FastAPI backend structure..."
mkdir -p apps/api/alembic/versions
mkdir -p apps/api/app/api/v1
mkdir -p apps/api/app/core
mkdir -p apps/api/app/db

# Domain Modules
MODULES=(identity patients consent caregivers bookings pricing dispatch trips tracking clinical payments notifications incidents facilities audit reporting)
for mod in "${MODULES[@]}"; do
    mkdir -p apps/api/app/modules/$mod
    touch apps/api/app/modules/$mod/__init__.py
    touch apps/api/app/modules/$mod/router.py
    touch apps/api/app/modules/$mod/schemas.py
    touch apps/api/app/modules/$mod/models.py
    touch apps/api/app/modules/$mod/repository.py
    touch apps/api/app/modules/$mod/service.py
    touch apps/api/app/modules/$mod/events.py
    touch apps/api/app/modules/$mod/deps.py
done

mkdir -p apps/api/app/integrations/payments
mkdir -p apps/api/app/integrations/messaging
mkdir -p apps/api/app/integrations/maps
mkdir -p apps/api/app/integrations/storage

mkdir -p apps/api/app/webhooks
mkdir -p apps/api/app/events
mkdir -p apps/api/app/workers/tasks

mkdir -p apps/api/tests/unit
mkdir -p apps/api/tests/integration
mkdir -p apps/api/tests/contract
mkdir -p apps/api/tests/e2e
mkdir -p apps/api/tests/factories
mkdir -p apps/api/scripts

# Backend config files
cat << 'EOF' > apps/api/pyproject.toml
[tool.poetry]
name = "ambucare-api"
version = "0.1.0"
description = "Ambucare FastAPI Backend Service"
authors = ["Ambucare Engineering <tech@ambucare.co.ke>"]

[tool.poetry.dependencies]
python = "^3.11"
fastapi = "^0.110.0"
uvicorn = {extras = ["standard"], version = "^0.28.0"}
pydantic = "^2.6.4"
pydantic-settings = "^2.2.1"
sqlalchemy = "^2.0.28"
asyncpg = "^0.29.0"
alembic = "^1.13.1"
redis = "^5.0.3"
celery = "^5.3.6"
httpx = "^0.27.0"
python-jose = {extras = ["cryptography"], version = "^3.3.0"}
passlib = {extras = ["bcrypt"], version = "^1.7.4"}

[tool.poetry.group.dev.dependencies]
pytest = "^8.1.1"
pytest-asyncio = "^0.23.6"
ruff = "^0.3.3"
mypy = "^1.9.0"

[build-system]
requires = ["poetry-core"]
build-backend = "poetry.core.masonry.api"
EOF

cat << 'EOF' > apps/api/app/main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

def create_app() -> FastAPI:
    app = FastAPI(
        title="Ambucare Kenya API",
        version="1.0.0",
        description="Healthcare escort and patient logistics platform backend API",
        docs_url="/docs",
        redoc_url="/redoc"
    )

    app.add_middleware(
        CORSMiddleware,
        allow_origins=["*"],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    @app.get("/health")
    async def health_check():
        return {"status": "healthy", "service": "Ambucare API"}

    return app

app = create_app()
EOF

# 5. Initialize Web App (`apps/web`)
echo "🌐 Initializing Next.js Web App structure..."
mkdir -p apps/web/src/app/\(public\)/how-it-works
mkdir -p apps/web/src/app/\(public\)/pricing
mkdir -p apps/web/src/app/\(public\)/legal
mkdir -p apps/web/src/app/\(auth\)/login
mkdir -p apps/web/src/app/\(auth\)/register
mkdir -p apps/web/src/app/\(auth\)/verify-otp
mkdir -p apps/web/src/app/\(sponsor\)/dashboard
mkdir -p apps/web/src/app/\(sponsor\)/bookings/new
mkdir -p apps/web/src/app/\(sponsor\)/patients
mkdir -p apps/web/src/app/\(sponsor\)/reports
mkdir -p apps/web/src/app/\(sponsor\)/payments
mkdir -p apps/web/src/app/t/\[token\]
mkdir -p apps/web/src/app/api/auth

mkdir -p apps/web/src/features/booking
mkdir -p apps/web/src/features/patients
mkdir -p apps/web/src/features/consent
mkdir -p apps/web/src/features/tracking
mkdir -p apps/web/src/features/payments
mkdir -p apps/web/src/components/shared
mkdir -p apps/web/src/lib
mkdir -p apps/web/src/store

cat << 'EOF' > apps/web/package.json
{
  "name": "@ambucare/web",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev -p 3000",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "next": "^14.1.4",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "@tanstack/react-query": "^5.28.9",
    "zustand": "^4.5.2",
    "lucide-react": "^0.359.0"
  }
}
EOF

# 6. Initialize Admin App (`apps/admin`)
echo "🖥️ Initializing Next.js Admin App structure..."
mkdir -p apps/admin/src/app/\(auth\)/login
mkdir -p apps/admin/src/app/\(console\)/dispatch
mkdir -p apps/admin/src/app/\(console\)/bookings
mkdir -p apps/admin/src/app/\(console\)/caregivers
mkdir -p apps/admin/src/app/\(console\)/incidents
mkdir -p apps/admin/src/app/\(console\)/payments
mkdir -p apps/admin/src/features/dispatch

cat << 'EOF' > apps/admin/package.json
{
  "name": "@ambucare/admin",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev -p 3001",
    "build": "next build",
    "start": "next start"
  },
  "dependencies": {
    "next": "^14.1.4",
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  }
}
EOF

# 7. Initialize Caregiver PWA (`apps/caregiver`)
echo "📱 Initializing Next.js Caregiver App structure..."
mkdir -p apps/caregiver/public
mkdir -p apps/caregiver/src/app/\(auth\)/login
mkdir -p apps/caregiver/src/app/onboarding
mkdir -p apps/caregiver/src/app/trips
mkdir -p apps/caregiver/src/app/earnings
mkdir -p apps/caregiver/src/app/sos
mkdir -p apps/caregiver/src/features/checkpoint

cat << 'EOF' > apps/caregiver/package.json
{
  "name": "@ambucare/caregiver",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev -p 3002",
    "build": "next build",
    "start": "next start"
  },
  "dependencies": {
    "next": "^14.1.4",
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  }
}
EOF

# 8. Initialize Shared Packages
echo "📦 Initializing shared packages..."
mkdir -p packages/api-client/src
mkdir -p packages/ui/src
mkdir -p packages/offline/src
mkdir -p packages/i18n/src
mkdir -p packages/config

cat << 'EOF' > packages/api-client/package.json
{
  "name": "@ambucare/api-client",
  "version": "0.1.0",
  "main": "./src/index.ts",
  "types": "./src/index.ts",
  "scripts": {
    "build": "tsc"
  }
}
EOF

cat << 'EOF' > packages/api-client/src/index.ts
// OpenAPI Generated Client Export Placeholder
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
EOF

# Make script executable
chmod +x setup_monorepo.sh

echo "✅ Ambucare Monorepo scaffold initialized successfully!"
