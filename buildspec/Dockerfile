# ---------- Base ----------
FROM node:22-alpine AS base
WORKDIR /app


# ---------- Dependencies ----------
FROM base AS deps
ENV NODE_ENV=production

# Solo copiamos lo necesario para instalar deps
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# ---------- Build ----------
FROM base AS build

# Necesitamos deps de dev para compilar TS
ENV NODE_ENV=development

COPY package.json package-lock.json ./
RUN npm ci

COPY tsconfig.json ./
COPY src ./src

RUN npm run build

# ---------- Runtime ----------
FROM node:22-alpine AS runtime
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000

# Usuario no-root (seguridad)
RUN addgroup -S nodejs && adduser -S nodejs -G nodejs

# Copiamos solo lo necesario para correr con permisos correctos
COPY --from=deps --chown=nodejs:nodejs /app/node_modules ./node_modules
COPY --from=build --chown=nodejs:nodejs /app/dist ./dist
COPY --chown=nodejs:nodejs package.json ./

USER nodejs

EXPOSE ${PORT}

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:${PORT}/health', (r) => process.exit(r.statusCode === 200 ? 0 : 1))"

CMD ["node", "dist/index.js"]
