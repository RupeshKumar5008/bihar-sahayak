# Bihar Sahayak — architecture and production plan

## Services

- `frontend/`: React + Vite citizen guide, served by Nginx in production. English and Hindi copy, service search, detail panels, and assistant guide links.
- `backend/`: Java 21 / Spring Boot REST API. Uses PostgreSQL via `JdbcTemplate`; the catalogue schema is initialized from `schema.sql`, and the reviewed starter rows are inserted idempotently at startup.
- `ai-service/`: FastAPI deterministic keyword retriever. Reads live titles and official links from the backend catalogue. No third-party model is configured and question text is not persisted.
- `database`: PostgreSQL 18. In production the database container is on an internal Compose network and persists data in a named volume.
- `gateway`: Caddy terminates HTTPS and proxies to the Nginx frontend. Nginx routes API calls internally and adds browser security headers plus assistant request limiting.

## API

- `GET /api/v1/health`
- `GET /api/v1/services`
- `GET /api/v1/services/{slug}`
- `GET /health` on port 8001
- `POST /api/v1/assistant/query` on port 8001

## Current product boundary

The first release helps people discover services and continue on government portals. It does not authenticate citizens, submit applications, check private application status, collect documents, or process payments. It is not a general legal or benefits eligibility adviser.

The starter contains a separate citizen-query intake module that stores user-submitted text. Its controller is disabled by default (`QUERY_INTAKE_ENABLED=false`) and it is not part of the public UI. Do not enable it until consent, retention, and follow-up handling are defined.

## Safety and reliability principles

1. The official department page is the source of truth. The guide links out rather than taking applications.
2. Each service guide identifies the source-check date. Exact document lists, eligibility, fees, timelines, addresses, and application status are not inferred.
3. Do not ask for Aadhaar numbers, OTPs, passwords, application documents, or unnecessary personal information.
4. Keep Bihar services distinct from central-government services.
5. Expand the reviewed catalogue only with a named official source and review date.
6. The current question helper is deterministic keyword matching, not a generative or legal-advice system.

## Source review

Checked 13 December 2026:

- Bihar ServicePlus: <https://serviceonline.bihar.gov.in/>
- Bihar Police Citizen Services: <https://police.bihar.gov.in/services>

## Deployment shape

`docker compose up --build -d` runs the frontend, backend, guidance API, PostgreSQL, and Caddy. Public ingress is limited to ports 80 and 443 at the gateway. Set the domain, ACME email, and database password in an ignored `.env` file. Caddy manages TLS; PostgreSQL is not published to the host.

## Follow-on production work

1. Select a hosting provider, domain, and backup-retention policy.
2. Add a versioned schema migration tool before making future schema changes.
3. Expand the curated knowledge base after the relevant government sources are reviewed.
4. Add a tested update and rollback process for service content.
5. Add automated API and browser tests before public launch.
