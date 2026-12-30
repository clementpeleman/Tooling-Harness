# Private Mintlify preview

Runs `mint dev` for the pages in [`../mintlify/`](../mintlify/) at https://portward.peleman.io, so it looks the same as the local preview on port 3000. This is Clement's own preview, not a production docs site: Mintlify's supported self-hosting needs an Enterprise plan.

Coolify: Dockerfile build pack, base directory `/`, Dockerfile location `/docs-preview/Dockerfile`, port 8080. Redeploy after pushing changes to `mintlify/`.
