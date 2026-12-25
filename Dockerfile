FROM node:22-alpine AS base
RUN corepack enable && corepack prepare pnpm@latest --activate
WORKDIR /app

# ── Install dependencies ──
FROM base AS deps
COPY package.json package-lock.json ./
RUN npm install --frozen-lockfile --no-audit --no-fund

# ── Build Next.js ──
FROM deps AS build
COPY . .
RUN npx prisma generate
RUN npx next build

# ── Production ──
FROM node:22-alpine AS production
RUN corepack enable && corepack prepare pnpm@latest --activate
WORKDIR /app

ENV NODE_ENV=production
EXPOSE 3000

COPY --from=build /app/.next .next
COPY --from=build /app/node_modules node_modules
COPY --from=build /app/package.json package.json
COPY --from=build /app/prisma prisma

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://localhost:3000/api/auth/me || exit 1

USER node

CMD ["npx", "next", "start"]
