# syntax=docker/dockerfile:1
#
# Eén container: Express beantwoordt /api (de proxy naar NB Wallet Connect, met
# de API-key) en serveert de gebouwde site. Zelfde origin: dat heeft de
# wallet-knop nodig als hij zonder apiKey-prop draait.
#
# Bouwen:  docker build --build-arg VITE_SERVICE_ID=EH_... -t zzpg-voorbeeld .
# Draaien: docker run --env-file .env -p 8080:8080 zzpg-voorbeeld

FROM node:22-alpine AS client
ARG VITE_SERVICE_ID
ENV VITE_SERVICE_ID=$VITE_SERVICE_ID
WORKDIR /build
COPY client/package.json client/package-lock.json ./
RUN npm ci
COPY client/ ./
RUN npm run build

FROM node:22-alpine AS deps
WORKDIR /build
COPY server/package.json server/package-lock.json ./
RUN npm ci --omit=dev

FROM node:22-alpine
ENV NODE_ENV=production
ENV PORT=8080
WORKDIR /app
COPY --from=deps /build/node_modules ./node_modules
COPY server/ ./
COPY --from=client /build/dist ./public
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s CMD wget -q --spider http://localhost:8080/healthz || exit 1
CMD ["node", "index.js"]
