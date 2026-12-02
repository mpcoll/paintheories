// @ts-check
import { defineConfig } from 'astro/config';
import remarkCitations from './src/scripts/remark-citations.mjs';
import localizeLinks from './src/integrations/localize-links.mjs';

const base = '/';

// Deployed to GitHub Pages with the custom domain https://painknowledge.com
export default defineConfig({
  site: 'https://painknowledge.com',
  base,
  trailingSlash: 'always',
  // English at /, French at /fr/. Pages without a French version render the English page at the
  // French URL (fallback rewrite) and pick their interface language from Astro.currentLocale.
  i18n: { locales: ['en', 'fr'], defaultLocale: 'en', routing: { prefixDefaultLocale: false, fallbackType: 'rewrite' }, fallback: { fr: 'en' } },
  integrations: [localizeLinks({ locale: 'fr' })],
  // Pages must render one at a time: src/middleware.ts sets the content language per page (src/lib/content.ts).
  build: { concurrency: 1 },
  markdown: {
    remarkPlugins: [[remarkCitations, { base }]],
  },
});
