# Build from the repository root: docker build -f docs-site/Dockerfile .
FROM node:24-alpine AS build
WORKDIR /repo/docs-site
ENV ASTRO_TELEMETRY_DISABLED=1
COPY docs-site/package.json docs-site/package-lock.json ./
RUN npm ci
COPY mintlify /repo/mintlify
COPY docs-site ./
RUN npm run build

FROM nginx:1-alpine
COPY docs-site/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /repo/docs-site/dist /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://127.0.0.1/healthz || exit 1
