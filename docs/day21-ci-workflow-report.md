# Day 21 - GitHub Actions CI/CD Workflow

## Project Details
Project: SupportDesk
Branch: feat/githubactions-ci
Workflow: .github/workflows/ci.yml
Node.js: 22
Runner: ubuntu-latest

## Workflow Triggers
- Push to feat/supportdeskom
- Push to feat/githubactions-ci
- Pull requests targeting feat/supportdeskom

## CI Jobs

### Backend Build
- Clean dependency installation using npm ci
- Prisma Client generation
- TypeScript compilation and production build

### Frontend Lint and Build
- Clean dependency installation using npm ci
- ESLint validation
- TypeScript compilation and Vite production build

### Ticket CLI Build
- Clean dependency installation using npm ci
- TypeScript compilation

## Validation Results

| Check | Result |
|---|---|
| Dependency Installation | PASS |
| Frontend ESLint | PASS |
| TypeScript Compilation | PASS |
| Backend Build | PASS |
| Frontend Build | PASS |
| Ticket CLI Build | PASS |
| Prisma Client Generation | PASS |
| Push Trigger | PASS |
| Pull Request Trigger | PASS |
| Controlled Failure Detection | PASS |
| Merge Blocking | PASS |

## GitHub Actions Runs

Initial successful push run:
https://github.com/ompatil91669-ai/supportdesk/actions/runs/46847693254

Second successful push run:
https://github.com/ompatil91669-ai/supportdesk/actions/runs/46930558658

Controlled failure run:
https://github.com/ompatil91669-ai/supportdesk/actions/runs/46938842400

Successful pull request run:
https://github.com/ompatil91669-ai/supportdesk/actions/runs/46940840405

Final verified PR run duration: 32 seconds.
All three CI jobs passed.

## Branch Protection

Ruleset: SupportDesk CI Protection
Enforcement: Active
Protected branch: feat/supportdeskom

Required checks:
- Backend Build
- Frontend Lint and Build
- Ticket CLI Build

Pull requests are required.
Force pushes and branch deletion are restricted.
The bypass list is empty.
Status checks were added manually using Any source.
Independent approving reviews are not enforced.

## Failure Investigation

An intentional TypeScript error was introduced only inside the CI runner.
The backend build failed while the other two jobs passed.
GitHub disabled the pull request merge button.
The temporary workflow change was reverted.
All three jobs passed again on the pull request trigger.

No application bug was confirmed during this exercise.

## Security

- Minimum workflow permissions: contents read.
- Checkout credentials are not persisted.
- No actual database credentials or Gemini API keys are required.
- Prisma generation uses a dummy build-only database URL.
- No application code, Docker configuration or ports were changed.

## Unsupported or Excluded Checks

- Separate type-check scripts are not configured.
- TypeScript compilation is covered by existing build scripts.
- Backend and CLI lint scripts are not configured.
- No separate formatting check is configured.
- Existing testing frameworks were not executed or newly introduced.
- Exercise 7 has no relevant build or lint script.
- Cloud deployment is outside today's scope.

## Evidence

docs/evidence/day21-ci/

## Pull Request

https://github.com/ompatil91669-ai/supportdesk/pull/12

## Conclusion

The CI workflow was successfully configured and validated.
Both push and pull request triggers were verified.
Branch protection successfully blocked merging when a required check failed.
The original workflow was restored and all three jobs passed.

Final documentation submission and PR review are pending.
