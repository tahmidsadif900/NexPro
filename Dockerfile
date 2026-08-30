# ============================================================================
# PetMediCare Pro — one-command Docker deployment
#
#   docker compose up -d --build
#
# The entire store (app + embedded SQLite database) runs in one container.
# The database lives in the ./data volume — back it up by copying data/.
# ============================================================================
FROM node:20-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

FROM node:20-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN node setup-env.js && npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
# The .next build is fully self-contained at runtime (App Router).
# (No public/ needed — all product imagery is CDN-hosted.)
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/package.json ./
COPY --from=builder /app/next.config.js ./
COPY --from=builder /app/setup-env.js ./
COPY --from=builder /app/.env.example ./.env.local

VOLUME /app/data
EXPOSE 3000
CMD ["sh", "-c", "node setup-env.js && npx next start -p 3000 -H 0.0.0.0"]
