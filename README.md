# SupportDesk

## Project Overview

SupportDesk is a support ticket management system designed to help users create, manage, track, and resolve support requests efficiently.

The project is being developed as a monorepo containing backend, web, mobile, automation, and infrastructure components.

## Repository Structure

```text
supportdesk/
├── apps/
│   ├── api/
│   ├── web/
│   └── mobile/
├── agents/
├── automation/
│   └── n8n/
├── postman/
├── infra/
├── docs/
├── .github/
│   └── workflows/
├── .gitignore
├── .env.example
└── README.md
```

## Directory Purpose

- **apps/api:** Backend API application.
- **apps/web:** Web application.
- **apps/mobile:** Mobile application.
- **agents:** AI agent components.
- **automation/n8n:** Workflow automation files.
- **postman:** API testing collections and environments.
- **infra:** Infrastructure and deployment configuration.
- **docs:** Project documentation and Prompt Journal.
- **.github/workflows:** CI/CD workflow configurations.

## Current Project Status

- Initial monorepo structure created.
- Git repository configured.
- Feature branch created.
- Application development and configuration are pending.

## Development Approach

The project follows a modular structure and uses Git branches and Pull Requests to manage changes safely.

## Security

Never commit real credentials, passwords, API keys, or environment secrets to the repository.
## Ticket CLI

The Ticket CLI is a small TypeScript command-line tool available inside `apps/api/ticket-cli`.

### Features

- Generate unique-format SupportDesk ticket IDs.
- Convert CSV ticket records into JSON.
- Validate required CSV columns and values.
- Validate email addresses and ticket statuses.

### Prerequisites

- Node.js
- npm

### Installation

Navigate to the CLI directory:

```bash
cd apps/api/ticket-cli
npm install
```

### Generate a Ticket ID

```bash
npm start -- generate-id
```

Example output:

```text
Generated Ticket ID: TKT-20261110-625814
```

### Convert CSV to JSON

```bash
npm start -- csv-to-json sample.csv output.json
```

Example success message:

```text
CSV successfully converted to JSON!
```

### CSV Input Format

The CSV file must contain these required columns:

| Column | Description |
|---|---|
| id | Ticket ID |
| name | Customer name |
| email | Valid email address |
| status | Open, Closed, or Pending |

Example:

```csv
id,name,email,status
1,Om,om@gmail.com,Open
2,Rahul,rahul@gmail.com,Closed
```
id,name,email,status
1,"Patil, Om",om@gmail.com,Open
2,Rahul,rahul@gmail.com,Closed

### Validation Rules

- All four required columns must be present.
- Missing or extra row values are rejected.
- Required fields cannot be empty.
- Email addresses must have a valid basic format.
- Status must be Open, Closed, or Pending.
- Empty CSV input is rejected.
- Quoted CSV values containing commas are supported.
### Run Tests

```bash
npm test
```

### Build the Project

```bash
npm run build
```

## Run the API with Docker

1. Copy `.env.example` to `.env` and replace the local-only PostgreSQL password
   and JWT secret placeholders. Do not commit `.env`.
2. Start the API and PostgreSQL:

   ```bash
   docker compose up --build
   ```

   The API applies pending migrations at startup. PostgreSQL data is kept in the
   `supportdesk-postgres` named volume; stopping the containers does not remove
   that data.
3. Open `http://localhost:5174` for the web app and check
   `http://localhost:5556/health` for the API. To load the sample tickets, register
   Customer accounts using matching `customer1@example.com` through
   `customer50@example.com` email addresses, then run:

   ```bash
   docker compose exec api sh -c "cd database && npm run seed"
   ```

   It assigns each sample only to an existing matching Customer; unmatched
   sample tickets remain unowned.
4. Import `postman/SupportDesk-Dashboard.postman_collection.json` into Postman.
   Set the customer and agent login variables in a local Postman environment,
   then run the collection. Agents (the current all-ticket role) see all
   tickets, while the API limits customers to tickets they own.
   Admin accounts can view all tickets and assign them to Agents. To create an
   Admin account, register the user normally, then change that user's role to
   `Admin` in Prisma Studio. Public registration always creates Customers.
5. Day 16 Gemini features are available only to Agent and Admin users. Add
   `GEMINI_API_KEY` to `apps/api/database/.env` for host-run API development.
   The key must never be added to frontend environment files or committed.

## Day 22 - Docker Containerization

### Prerequisites

- Docker Desktop with Linux containers
- Docker Compose
- Git
- Internet access for downloading images and dependencies

### Application Architecture

| Service | Runtime | Host Port | Container Port |
|---|---|---|---|
| Web | Nginx Alpine | 5174 | 80 |
| API | Node.js 22 Alpine | 5556 | 5000 |
| Database | PostgreSQL 16 Alpine | 5433 | 5432 |

The Ticket CLI is a standalone command-line tool and does not require
a continuously running container.

Gemini is an external managed API and is not containerized.

### Environment Configuration

For a fresh setup, copy .env.example to .env.
Do not overwrite an existing .env file.

Replace the PostgreSQL password and JWT secret placeholders.
The JWT secret must contain at least 32 characters.

Set API_PORT=5556, WEB_PORT=5174 and POSTGRES_PORT=5433
to reproduce the verified local setup.

The Compose fallback API port remains 5001.

Supply the existing Gemini API key securely at runtime.
The current backend validation rejects an empty GEMINI_API_KEY.
Never commit actual credentials or copy them into Docker images.

### Build and Start

```bash
docker compose config --quiet
docker compose build api web
docker compose up -d --no-build --wait --wait-timeout 120
docker compose ps
```

Frontend: http://localhost:5174

Backend health endpoint: http://localhost:5556/health

### Logs and Troubleshooting

```bash
docker compose logs --tail 50 api
docker compose logs --tail 50 web
docker compose logs --tail 50 postgres
docker compose ps -a
docker compose images
```

If the backend fails during startup, check runtime environment
variables, database readiness and Prisma migration logs.

If a port is already occupied, identify the conflicting process
before changing any configured port.

### Stop and Restart

```bash
docker compose stop
docker compose up -d --no-build --wait --wait-timeout 120
docker compose restart postgres
```

PostgreSQL data is stored in the supportdesk-postgres named volume.
Do not use docker compose down -v unless intentional data deletion
is required.

### Security Improvements

- Backend and frontend use multi-stage Docker builds.
- Dependencies are installed using committed lockfiles and npm ci.
- Backend runs as the non-root node user.
- Frontend runs as the non-root nginx user.
- Development dependencies are pruned from the backend runtime image.
- Local environment files and unnecessary files are excluded.
- All three services have health checks.
- Published ports are bound to localhost.
- The backend handles SIGTERM and SIGINT for graceful shutdown.

### CI Compatibility

Both application images use the repository root as their build context.

Backend Dockerfile: apps/api/Dockerfile

Frontend Dockerfile: apps/web/Dockerfile

Suggested standalone build commands for a future CI Docker build job:

```bash
docker build -f apps/api/Dockerfile -t supportdesk-api:ci .
docker build -f apps/web/Dockerfile --build-arg VITE_API_BASE_URL=http://localhost:5556 -t supportdesk-web:ci .
```

The frontend API URL is a non-secret build argument.
Database credentials, JWT secret and Gemini credentials are runtime
configuration and must not be supplied as image build arguments.

The existing GitHub Actions workflow performs lint and TypeScript
build checks. Docker image builds have been verified locally,
but have not been added to GitHub Actions.

### Cloud Deployment Follow-up

For future deployment, review production API URLs, managed secrets,
database hosting, TLS, image scanning and base image version pinning.

No cloud deployment or image registry publishing was performed.

### Reference

https://docs.docker.com/
