import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

const src = path.resolve(process.env.DOCS_SOURCE ?? '../mintlify');
const nav = JSON.parse(fs.readFileSync(path.join(src, 'docs.json'), 'utf8'));

export default defineConfig({
  site: process.env.DOCS_URL ?? 'https://portward.peleman.io',
  integrations: [
    starlight({
      title: nav.name,
      description: nav.description,
      favicon: nav.favicon,
      logo: { light: './src/logo/light.svg', dark: './src/logo/dark.svg', replacesTitle: true },
      customCss: ['./src/styles/custom.css'],
      social: [{ icon: 'github', label: 'GitHub', href: nav.footer.socials.github }],
      sidebar: nav.navigation.tabs.map((t) => ({
        label: t.tab,
        items: t.groups.map((g) => ({
          label: g.group,
          items: g.pages.map((p) => ({ slug: p === 'index' ? '' : p })),
        })),
      })),
    }),
  ],
});
