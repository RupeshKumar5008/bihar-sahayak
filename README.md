# Bihar Sahayak

Bihar Sahayak is an English/Hindi citizen guide to Bihar government services. It helps people find a service, read a short guide, and continue on the official government website.

## What works

- Responsive service search and guides for Aadhaar, residence/caste/income certificates, character certificates, ration cards, and land records / mutation.
- English/Hindi summaries and steps.
- Browser-based assistant that matches questions to the guides. It is deterministic keyword retrieval; it does not send or save typed question text. English-letter Hindi spellings are supported for common services.
- Voice search in supported browsers, using English or Hindi recognition based on the selected interface language.
- Official source link and review date on every guide.
- Free static-site deployment path with Cloudflare Pages; no server, database, paid domain, or account is needed by visitors.
- Optional Spring Boot, FastAPI, PostgreSQL, and Docker Compose stack for developers who want to extend the guide.

The current catalogue is intentionally cautious. It does not guess exact documents, eligibility, fees, processing times, office addresses, or application status; check those details on the official department page.

## Free live demo (GitHub Pages)

The public guide works as a static site. It does not need the optional Java API or database; search and assistant matching run in the visitor's browser. This repository is configured to build and deploy the guide to GitHub Pages whenever code is pushed to `main`.

After pushing the project to a public GitHub repository named `bihar-sahayak`, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**. The workflow publishes the site at `https://<your-github-username>.github.io/bihar-sahayak/`.

GitHub Pages on the free plan requires a public repository. Keep secrets and personal data out of commits. The published site is public to everyone.

### Build locally

On a computer with Node.js installed, from the project folder run:

```bash
cd frontend
npm ci
npm run build
```

The generated site is in `frontend/dist`. No secrets or environment variables are needed for the static guide.

## Local development

### Requirements

- Java 21 and Maven 3.6.3+
- Node.js 22.12+ (or 20.19+) and npm
- Python 3.10+
- PostgreSQL, using the database credentials from your local setup. The original setup uses PostgreSQL 18 at `127.0.0.1:5433`, database `bihar_sahayak`, user `bihar_app`.

For the public guide, you can just start the frontend:

```bash
cd frontend
npm ci
npm run dev
```

Open <http://localhost:5173>. The backend and AI service below are optional and used only when developing or extending the full API stack.

### Optional: start the backend

In terminal 1:

```bash
cd backend
export DB_PASSWORD='your-local-database-password'
mvn spring-boot:run
```

Use the password you created locally. Keep it out of source files and Git. On first start, the backend creates the catalogue table and adds its initial service records. It serves on port `8080`.

### 2. Start the guidance API

In terminal 2, from the project root:

```bash
cd ai-service
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8001
```

The guidance API reads current catalogue titles and links from the backend. If the backend is unavailable, it can still match the small built-in starter list.

### 3. Start the frontend

In terminal 3:

```bash
cd frontend
npm ci
npm run dev
```

Open <http://localhost:5173>. Vite proxies the API routes to the local backend and guidance API. The page has fallback catalogue content while the backend starts.

## Optional self-hosted deployment

The deployment bundle expects a Linux host with Docker Engine and the Docker Compose plugin. Have a domain name, point its DNS A/AAAA record to the host, and allow inbound ports 80 and 443. Caddy obtains and renews HTTPS certificates automatically.

From the project root on the host:

```bash
cp .env.example .env
```

Edit `.env` with the real domain, ACME email, and a long unique database password. Keep `.env` private and out of Git. Then start the stack:

```bash
docker compose up --build -d
docker compose ps
docker compose logs -f
```

Only the HTTPS gateway exposes public ports. The API and PostgreSQL containers stay on the private Compose network; the database has a persistent volume. For a backup:

```bash
docker compose exec -T database sh -c 'pg_dump -U "$POSTGRES_USER" "$POSTGRES_DB"' > bihar-sahayak-backup.sql
```

Choose a hosting provider and domain before the live deployment. This repository does not include provider credentials or a domain yet.

## API

| Method | Route | Purpose |
|---|---|---|
| GET | `/api/v1/health` | Backend liveness |
| GET | `/api/v1/services` | List service guides |
| GET | `/api/v1/services/{slug}` | Read one service guide |
| GET | `/health` on port 8001 | Guidance API liveness |
| POST | `/api/v1/assistant/query` on port 8001 | Match a question to service names |

Example assistant request:

```json
{"question":"How do I apply for an income certificate?","language":"en"}
```

## Privacy and safety

- No login, application submission, payment, document upload, analytics, or assistant-question storage is enabled.
- The optional FastAPI matcher is available only in the full developer stack and does not send questions to an external model.
- Public guide search is processed in the visitor's browser. Voice recognition uses the browser's speech-recognition feature and may be processed by that browser provider; the site does not save a recording. Users should say only a general service name.
- In the optional self-hosted stack, the API input is length-limited and rate-limited at the production gateway.
- The interface tells users not to share Aadhaar numbers, OTPs, or passwords.
- Bihar Sahayak is an independent guide, not a government website. The linked department site owns current service instructions.

The backend folder contains a separate citizen-query intake module inherited from the project starter. It is feature-flagged off by default and is not linked from the public guide; do not enable it unless a consent notice, retention policy, and follow-up process are designed.

## Official source review

Checked 13 December 2026:

- [Bihar ServicePlus / RTPS portal](https://serviceonline.bihar.gov.in/) — certificate services, citizen instructions, and department service links.
- [Bihar Police Citizen Services](https://police.bihar.gov.in/services) — character certificate service listing.
- [UIDAI My Aadhaar](https://uidai.gov.in/en/my-aadhaar) — official enrolment, update, download, and appointment resources.

Recheck these sources before adding services or publishing updated information.

## Project structure

```text
bihar-sahayak/
├── ai-service/       FastAPI guided service matcher
├── backend/          Java 21 + Spring Boot REST API
├── documentation/    Architecture, sources, and safety notes
└── frontend/         React + Vite citizen interface
```
