# Enterprise TaskFlow

A Java 21 + Spring Boot + PostgreSQL + React task-management application, packaged with DevOps learning assets.

## Application features
- Register and sign in with JWT authentication
- Create, list, update, and delete personal tasks
- Task status: TODO, IN_PROGRESS, DONE
- Health and readiness endpoints through Spring Boot Actuator
- PostgreSQL persistence and database migrations via Hibernate schema update (development)
- React/Vite frontend

## Prerequisites
- Java 21
- Maven 3.9+
- Node.js 22+
- Docker Engine + Docker Compose plugin

## Run locally without Docker

Terminal 1 — PostgreSQL:
```bash
docker compose up -d postgres
```

Terminal 2 — backend:
```bash
cd backend
mvn spring-boot:run
```

Terminal 3 — frontend:
```bash
cd frontend
npm install
npm run dev
```
Open http://localhost:5173

Default local API URL: http://localhost:8080

## Run the full stack with Docker
From the repository root:
```bash
docker compose up --build -d
docker compose ps
docker compose logs -f
```
Open http://localhost:8081

Stop:
```bash
docker compose down
```
Remove local database data too (destructive):
```bash
docker compose down -v
```

## Configuration
The backend reads these environment variables:
- `DB_URL` (default `jdbc:postgresql://localhost:5432/taskflow`)
- `DB_USERNAME` (default `taskflow`)
- `DB_PASSWORD` (default `taskflow_dev_only`)
- `JWT_SECRET` (development default only; set a long random secret in production)
- `JWT_EXPIRATION_MS` (default 86400000)

Never use the development credentials or JWT secret in production.

## API overview
- `POST /api/auth/register` — `{ "name": "...", "email": "...", "password": "..." }`
- `POST /api/auth/login` — `{ "email": "...", "password": "..." }`
- `GET /api/tasks` — authenticated
- `POST /api/tasks` — authenticated, `{ "title": "...", "description": "...", "status": "TODO" }`
- `PUT /api/tasks/{id}` — authenticated
- `DELETE /api/tasks/{id}` — authenticated
- `GET /actuator/health` — health check

Pass `Authorization: Bearer <token>` for task endpoints.

## DevOps learning assets
- `Dockerfile` — backend multi-stage image
- `docker-compose.yml` — frontend, backend, PostgreSQL
- `Jenkinsfile` — build/test and optional image push
- `k8s/` — Kubernetes manifests (update image name before use)
- `terraform/` — AWS EC2 infrastructure skeleton (configure variables)
- `ansible/` — Docker installation and deployment skeleton
- `.github/workflows/ci.yml` — GitHub Actions CI

## Important production hardening still required
Before a public production launch: use a managed/secrets service for credentials, HTTPS, strict CORS, rate limiting, database backups, observability, dependency/image scanning, non-root containers, and a production database migration strategy. The included setup is a learning baseline, not a security audit.
