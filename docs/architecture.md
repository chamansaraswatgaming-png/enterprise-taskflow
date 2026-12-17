# Architecture and deployment notes

## Runtime flow
Browser -> Nginx frontend -> Spring Boot REST API -> PostgreSQL.

The frontend container proxies `/api/*` and `/actuator/*` to the backend service. In Compose, service DNS name `backend` resolves inside the Compose network.

## CI/CD flow
Git push -> Jenkins checkout -> Maven tests -> npm build -> Docker image builds -> (later) registry push -> (later) deployment.

## Environment separation
Use separate development, staging, and production secrets and databases. Never commit `.env`, registry credentials, SSH private keys, or Kubernetes Secret values.

## Before production
1. Replace Hibernate `ddl-auto: update` with Flyway/Liquibase migrations.
2. Store secrets in a managed secret store.
3. Configure TLS and secure cookies/token storage strategy.
4. Add rate limiting, audit logging, and dependency/container scanning.
5. Configure backups and restore tests for PostgreSQL.
6. Pin frontend dependency versions and commit package-lock.json.
7. Review Kubernetes resource requests/limits, network policies, persistent storage, and ingress/TLS.
