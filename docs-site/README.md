# Portward docs site

Public docs at https://portward.peleman.io. Built with [Starlight](https://starlight.astro.build) (open source) from the pages in [`../mintlify/`](../mintlify/), because Mintlify's own static export and self-hosting need an Enterprise plan. Edit the pages there; `src/content/docs`, `src/logo` and `public` are generated.

- Preview: `npm install && npm run dev`
- Container, from the repository root: `docker build -f docs-site/Dockerfile -t portward-docs .`
- Coolify: Dockerfile build pack, base directory `/`, Dockerfile location `/docs-site/Dockerfile`, port 80, health check `/healthz`.

A new page must be listed in `mintlify/docs.json`. The build stops on a Mintlify component that has no counterpart in `src/components`.
