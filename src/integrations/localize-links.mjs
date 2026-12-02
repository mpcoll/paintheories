/**
 * After the build, rewrite internal links inside the French pages (dist/fr/**) so that navigation
 * stays in French: "/theories/x/" -> "/fr/theories/x/", "/" -> "/fr/". Files (images, data downloads,
 * scripts, styles) and links already under /fr/ are left alone. Pages render English content at /fr/
 * through Astro's i18n fallback until a French translation exists.
 */
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SECTIONS = ['theories', 'biology', 'mechanisms', 'conditions', 'treatments', 'assessment', 'philosophy', 'history', 'references', 'search', 'about', 'gaps', 'map', 'timeline', 'compare', 'evidence', 'data'];
// internal page paths only (end with "/" or "#..."), never files with an extension
const PAGE = new RegExp(`(["'(=])/((?:${SECTIONS.join('|')})/(?:[^"'()#?\\s.]*/)?)((?:\\?[^"'()#\\s]*)?(?:#[^"'()\\s]*)?)(?=["')\\s])`, 'g');
const ROOT = /(href=["'])\/(["'#])/g;

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}

export default function localizeLinks({ locale = 'fr' } = {}) {
  return {
    name: 'localize-links',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = join(fileURLToPath(dir), locale);
        let files = [];
        try { files = await walk(root); } catch { return; }
        for (const f of files) {
          const s = await readFile(f, 'utf8');
          // language-switch links (data-keep-lang before href) must keep pointing at the English page
          const r = s.replace(/data-keep-lang href="\//g, 'data-keep-lang href="\u0000/').replace(PAGE, (m, pre, path, hash = '') => (path.startsWith('data/') && !path.endsWith('/') ? m : `${pre}/${locale}/${path}${hash}`)).replace(ROOT, `$1/${locale}/$2`).replace(/\u0000/g, '');
          if (r !== s) await writeFile(f, r);
        }
        logger.info(`localized links in ${files.length} ${locale} pages`);
      },
    },
  };
}
