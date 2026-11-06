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
