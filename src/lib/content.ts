/**
 * Language-aware drop-ins for astro:content. Import getCollection / getEntries / getEntry / render from
 * here instead of 'astro:content': in French pages they return entries with translated text fields
 * (src/content/translations/fr/...) and render the translated body. The page language is set per page
 * by src/middleware.ts; pages are built one at a time (build.concurrency 1 in astro.config.mjs).
 * getStaticPaths runs before any page renders, so its props are English: pass them through `localize`.
 */
import { getCollection as gc, getEntries as ge, getEntry as gn, render as rd } from 'astro:content';
import type { Lang } from '../i18n';
import { localizer, type Localized } from './translate';

let current: Lang = 'en';
export const setContentLang = (l: Lang) => { current = l; };
export const contentLang = () => current;

export const getCollection: typeof gc = (async (name: any, filter?: any) => {
  const all = await gc(name, filter);
  if (current === 'en') return all;
  const loc = await localizer(current);
  return (all as any[]).map((e) => loc(e));
}) as typeof gc;

export const getEntries: typeof ge = (async (refs: any) => {
  const all = await ge(refs);
  if (current === 'en') return all;
  const loc = await localizer(current);
  return (all as any[]).map((e) => (e ? loc(e) : e));
}) as typeof ge;

export const getEntry: typeof gn = (async (...args: any[]) => {
  const e = await (gn as any)(...args);
  if (current === 'en' || !e) return e;
  return (await localizer(current))(e);
}) as typeof gn;

/** Localise an entry (e.g. from getStaticPaths props) for the current page language. */
export async function localize<E extends { id: string; collection: string; data: any }>(e: E): Promise<Localized<E>> {
  return (await localizer(current))(e);
}

/** Renders the translated body when the entry has one. */
export const render: typeof rd = ((e: any) => rd(e?.tr?.body ? e.tr : e)) as typeof rd;
