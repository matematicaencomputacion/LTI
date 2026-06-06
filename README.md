# LTI — Applicant Tracking System (skeleton)

Base skeleton for the **LTI** ATS. This slice contains only infrastructure,
code-quality tooling and a single end-to-end health endpoint. **No domain
logic yet.**

## Stack

- **Frontend:** React + Vite + TypeScript (strict)
- **Backend:** Node + Express + TypeScript (strict)
- **ORM / DB:** Prisma + PostgreSQL
- **Testing:** Vitest (Supertest in backend, React Testing Library + jsdom in frontend)
- **Orchestration:** Docker Compose (frontend, backend, db)

## Repository layout

```
lti/
├── backend/    # Express API with a single GET /health endpoint
├── frontend/   # Vite + React single page that consumes /health
└── docker-compose.yml
```

## Prerequisites

- Node.js >= 20
- npm >= 10
- Docker + Docker Compose (only for the containerized workflow)

## Getting started

### Option A — Docker (full stack)

Brings up Postgres, backend and frontend with hot reload:

```bash
make up
# or: docker compose up --build
```

Then open:

- Frontend: http://localhost:5173 → shows **Backend: OK** and **DB: OK**
- Backend health: http://localhost:4000/health

Tear everything down:

```bash
make down
```

### Option B — Local (without Docker)

1. Install dependencies for the whole monorepo:

   ```bash
   npm install
   ```

2. Copy the environment templates and adjust as needed:

   ```bash
   cp backend/.env.example backend/.env
   cp frontend/.env.example frontend/.env
   ```

3. Start a Postgres instance and point `DATABASE_URL` at it (e.g. `docker compose up db`).

4. Generate the Prisma client and run each app:

   ```bash
   npm run prisma:generate --workspace @lti/backend
   npm run dev --workspace @lti/backend
   npm run dev --workspace @lti/frontend
   ```

## Testing

Tests run **without** the Docker stack (the backend mocks the DB check, the
frontend mocks `fetch`):

```bash
# both packages
make test

# individually
npm run test --workspace @lti/backend
npm run test --workspace @lti/frontend
```

## Linting & formatting

```bash
make lint            # ESLint in both packages
npm run format       # Prettier write across the repo
npm run format:check # Prettier check
```

## Commit conventions

This repo uses [Conventional Commits](https://www.conventionalcommits.org/),
enforced by **commitlint** through a Husky `commit-msg` hook. A pre-commit hook
runs **lint-staged** (ESLint + Prettier) on staged files.

Example of a valid message:

```
feat(backend): add health endpoint
```

## Environment variables

Each package documents its variables in its own `.env.example`:

- `backend/.env.example` — `PORT`, `NODE_ENV`, `CORS_ORIGIN`, `LOG_LEVEL`, `DATABASE_URL`
- `frontend/.env.example` — `VITE_API_URL`

No real credentials are committed to the repository.
