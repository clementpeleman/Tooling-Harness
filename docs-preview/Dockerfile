# Runs Mintlify's local preview (`mint dev`). Build from the repository root:
# docker build -f docs-preview/Dockerfile .
FROM node:24-bookworm-slim
RUN apt-get update && apt-get install -y --no-install-recommends nginx-light curl ca-certificates tini && rm -rf /var/lib/apt/lists/*
RUN npm install -g mint@4.3.206
COPY docs-preview/nginx.conf /etc/nginx/nginx.conf
COPY --chmod=755 docs-preview/start.sh docs-preview/warm.sh /usr/local/bin/
COPY --chown=node:node mintlify /home/node/docs
USER node
WORKDIR /home/node/docs
# Downloads the Mintlify client into the image and fails the build if the preview doesn't serve the docs.
RUN warm.sh
EXPOSE 8080
HEALTHCHECK --interval=10s --timeout=8s --start-period=90s --retries=6 CMD curl -fsS -o /dev/null http://127.0.0.1:8080/
ENTRYPOINT ["tini", "-g", "--", "start.sh"]
