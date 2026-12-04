FROM node:22-alpine AS base

RUN apk add --no-cache openssl

WORKDIR /workspace/apps/api

# Build stage
FROM base AS build

COPY apps/api/package.json apps/api/package-lock.json ./
COPY apps/api/database ./database

RUN npm ci

COPY apps/api/src ./src
COPY apps/api/tsconfig.json ./tsconfig.json

RUN cd database && DATABASE_URL=postgresql://supportdesk:build-only@localhost:5432/supportdesk npx --no-install prisma generate

RUN npm run build

RUN npm prune --omit=dev

# Runtime stage
FROM base AS runtime

COPY --from=build --chown=node:node /workspace/apps/api/package.json ./
COPY --from=build --chown=node:node /workspace/apps/api/node_modules ./node_modules
COPY --from=build --chown=node:node /workspace/apps/api/database ./database
COPY --from=build --chown=node:node /workspace/apps/api/dist ./dist

USER node

EXPOSE 5000

CMD ["sh", "-c", "cd database && npx --no-install prisma migrate deploy && cd .. && exec node dist/server.js"]
