// Turns ../mintlify (the source of truth) into Starlight content. Never edit src/content by hand.
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const src = path.resolve(process.env.DOCS_SOURCE ?? path.join(root, '../mintlify'));
const out = path.join(root, 'src/content/docs');
const pub = path.join(root, 'public');
const known = ['Accordion', 'AccordionGroup', 'Card', 'CardGroup', 'Frame', 'Info', 'Note', 'Step', 'Steps', 'Tab', 'Tabs', 'Tip', 'Warning'];

for (const d of [out, pub, path.join(root, 'src/logo')]) fs.rmSync(d, { recursive: true, force: true });
fs.mkdirSync(pub, { recursive: true });
fs.cpSync(path.join(src, 'images'), path.join(pub, 'images'), { recursive: true });
fs.copyFileSync(path.join(src, 'favicon.svg'), path.join(pub, 'favicon.svg'));
fs.cpSync(path.join(src, 'logo'), path.join(root, 'src/logo'), { recursive: true });

const nav = JSON.parse(fs.readFileSync(path.join(src, 'docs.json'), 'utf8'));
const pages = nav.navigation.tabs.flatMap((t) => t.groups.flatMap((g) => g.pages));

for (const page of pages) {
  const raw = fs.readFileSync(path.join(src, `${page}.mdx`), 'utf8');
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`${page}: no front matter`);
  const front = m[1]
    .split('\n')
    .filter((l) => !/^icon:/.test(l))
    .map((l) => l.replace(/^sidebarTitle:\s*(.*)$/, 'sidebar:\n  label: $1'))
    .join('\n');
  const body = m[2].replace(/^([ \t]*)```mermaid\n([\s\S]*?)\n\1```$/gm, (_, indent, code) =>
    // Mermaid 13 rejects literal backticks inside labels.
    `${indent}<Mermaid code={${JSON.stringify(code.replaceAll('`', ''))}} />`);
  const prose = body.replace(/^[ \t]*```[\s\S]*?^[ \t]*```/gm, '').replace(/`[^`\n]*`/g, '');
  const used = [...new Set([...prose.matchAll(/<([A-Z]\w*)/g)].map((x) => x[1]))];
  const unknown = used.filter((c) => c !== 'Mermaid' && !known.includes(c));
  if (unknown.length) throw new Error(`${page}: no component for ${unknown.join(', ')}`);
  const imports = used.map((c) => `import ${c} from '@components/${c}.astro';`).join('\n');
  const lead = m[1].match(/^description:\s*(".*")\s*$/m);
  const intro = lead ? `<p class="pw-lead">{${lead[1]}}</p>\n\n` : '';
  const file = path.join(out, `${page}.mdx`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, `---\n${front}\n---\n${imports}\n\n${intro}${body}`);
}
console.log(`Prepared ${pages.length} pages from ${src}`);
