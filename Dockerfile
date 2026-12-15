# ==================================================
# Stage 1: Standalone application build
# ==================================================
FROM node:26-alpine AS builder

RUN apk add --no-cache bash ca-certificates coreutils curl flock

WORKDIR /app

COPY package*.json ./
COPY .npmrc ./

RUN npm ci

COPY . .

RUN npm run assets:generate
RUN npm run build


# ==================================================
# Stage 2: CI build output
# Uses prebuilt output from GitHub Actions
# ==================================================
FROM alpine:latest AS ci

WORKDIR /app

COPY out/ ./out/


# ==================================================
# Stage 3: Common Nginx base
# ==================================================
FROM nginx:alpine-slim AS nginx-base

RUN rm -rf /usr/share/nginx/html/*

COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]


# ==================================================
# Stage 4: Standalone production image
# Builds Next.js inside Docker
# ==================================================
FROM nginx-base AS production

COPY --from=builder /app/out/ /usr/share/nginx/html/


# ==================================================
# Stage 5: CI production image
# Uses externally built Next.js output
# ==================================================
FROM nginx-base AS ci-production

COPY --from=ci /app/out/ /usr/share/nginx/html/
