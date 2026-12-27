# Tooling Harness — Visual Product Book (Mintlify)

Visual product documentation for **Tooling Harness**, covering the end-to-end UX tour (with screenshots from [`../web/`](../web/)), the four-zone EU-sovereign security architecture, the 4-stage offline **Gate**, NIS2 / EU AI Act compliance mapping, dual-track CLI/MCP + Git intake, `tool.toml`, and canonical domain blueprint.

## Preview locally

From this `mintlify/` directory, run:

```bash
npx mint dev
```

This starts a live preview at `http://localhost:3000` (no cloud account required).

## Validate links

```bash
npx mint broken-links
```

## Deploy to Mintlify Cloud

1. Connect the `clementpeleman/Tooling-Harness` GitHub repository in the [Mintlify Dashboard](https://dashboard.mintlify.com).
2. Set the **Monorepo / Subdirectory** path to `mintlify`.
