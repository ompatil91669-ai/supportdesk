# Day 22 - Docker and Containerization Report

Date: 3 December 2026
Project: SupportDesk
Branch: feat/docker-containerization

## Docker Environment

- OS: Windows with Linux Docker containers
- Docker Version: 29.9.3
- Docker Compose Version: v5.7.0
- Node.js Runtime: 22 Alpine
- PostgreSQL Version: 16 Alpine
- Frontend Runtime: Nginx Alpine

## Application Architecture

| Service | Host Port | Container Port |
|---|---|---|
| Frontend | 5174 | 80 |
| Backend | 5556 | 5000 |
| PostgreSQL | 5433 | 5432 |

The Ticket CLI does not require a continuously running container.
Gemini is an external managed API.

## Modified Files

| File | Changes |
|---|---|
| apps/api/Dockerfile | Multi-stage build, non-root user, production dependencies and direct Node.js execution |
| apps/web/Dockerfile | Lockfile-based npm ci and non-root Nginx configuration |
| .dockerignore | Excluded environment files, logs, backups and unnecessary content |
| compose.yaml | Added frontend health check |
| apps/api/src/server.ts | Added SIGTERM handling for graceful shutdown |
| README.md | Docker setup, commands, troubleshooting and CI compatibility documentation |

## Actual Verification Results

| Verification | Result |
|---|---|
| Docker Compose Configuration | PASS |
| Backend Image Build | PASS |
| Frontend Image Build | PASS |
| Initial Build Duration | 64.1 seconds |
| Backend Rebuild After Fix | 16.6 seconds |
| PostgreSQL Startup | Healthy |
| Backend Startup | Healthy |
| Frontend Startup | Healthy |
| Backend Health Endpoint | Status OK |
| Frontend HTTP Response | 200 |
| Backend Non-root User | UID 1000 |
| Frontend Non-root User | UID 101 |
| API to PostgreSQL Communication | PASS |
| Database Volume Persistence | PASS |
| Graceful Shutdown | PASS |
| Final Shutdown Exit Code | 0 |
| Final Startup Exit Code | 0 |

## Networking and Persistence

Network: supportdesk_default
Network Driver: bridge
Database Volume: supportdesk_supportdesk-postgres
Volume Mount: /var/lib/postgresql/data

Ticket count before database restart: 70
Ticket count after database restart: 70

The database connection and persistence checks passed.
No existing database records were intentionally modified or deleted.

## Bug Identified and Fixed

The backend initially exited with code 1 during Docker shutdown.

The logs showed npm receiving the SIGTERM signal.
The server previously handled SIGINT but not SIGTERM.

Solution:
- Added SIGTERM handling in apps/api/src/server.ts.
- Updated the backend Dockerfile to execute Node.js directly.

Retest:
- Backend rebuild successful.
- Backend shutdown exit code: 0.
- Shutdown log: API server stopped.
- All three containers stopped with exit code 0.
- All three containers restarted successfully.

## Security Decisions

- Both application containers run as non-root users.
- Both application builds use committed dependency lockfiles.
- Multi-stage image builds separate build and runtime files.
- Backend development dependencies are pruned.
- Local environment files are excluded from build context.
- No environment files were found in the checked runtime paths.
- Published ports remain bound to localhost.
- Runtime secrets are not passed as Docker build arguments.
- Existing application ports and business logic remain unchanged.

## CI Compatibility

Build context: repository root.

Backend Dockerfile: apps/api/Dockerfile
Frontend Dockerfile: apps/web/Dockerfile

The frontend API URL is a non-secret build argument.

Database credentials, JWT secret and Gemini API key must be
provided securely at runtime.

The existing GitHub Actions workflow remains unchanged.
Docker builds were verified locally, not on GitHub Actions.

## Challenges and Remaining Gaps

- An empty Gemini API key can cause backend startup failure.
  The existing key was supplied securely through the PowerShell session.
- The Compose fallback API port is 5001, while the verified local
  configuration uses 5556. Existing configuration was preserved.
- The existing example environment files contain placeholders only.
- Full browser login and ticket UI verification is not confirmed.
- Image vulnerability scanning and base image digest pinning
  are recommended follow-up improvements.

## Evidence

Folder: docs/evidence/day22-docker/

- application security verification.png
- container startup success.png
- database connectivity.png
- docker build success.png
- final clean shutdown.png
- volume persistence success.png

Separate screenshots for container logs and the shutdown bug fix
were not saved. Their actual terminal results are recorded above.

## Cloud Deployment Follow-up

Review production networking, TLS, managed secrets, database hosting,
image scanning and production API configuration.

No cloud deployment or image registry publishing was performed.

## GitHub Details

Repository:
https://github.com/ompatil91669-ai/supportdesk

Branch: feat/docker-containerization

PR: Pending creation and review.

## Conclusion

Docker configuration improvements, image builds, container startup,
HTTP connectivity, database communication, volume persistence and
graceful shutdown were successfully verified locally.

Final Git submission and PR review remain pending.

## Reference

https://docs.docker.com/
