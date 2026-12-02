import { defineMiddleware } from 'astro:middleware';
import { setContentLang } from './lib/content';

// Sets the content language for the page being rendered (see src/lib/content.ts).
export const onRequest = defineMiddleware((ctx, next) => {
  setContentLang(ctx.currentLocale === 'fr' || ctx.url.pathname.startsWith('/fr/') ? 'fr' : 'en');
  return next();
});
