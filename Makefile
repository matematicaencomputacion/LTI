.PHONY: up down build logs test lint format install

# Start the full stack (db, backend, frontend) with Docker Compose
up:
	docker compose up --build

# Stop and remove containers, networks
down:
	docker compose down

# Build all images without starting
build:
	docker compose build

# Tail logs from all services
logs:
	docker compose logs -f

# Install dependencies for the whole monorepo
install:
	npm install

# Run tests in both packages (no Docker required)
test:
	npm run test --workspaces --if-present

# Lint both packages
lint:
	npm run lint --workspaces --if-present

# Format the whole repo with Prettier
format:
	npm run format
