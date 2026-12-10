/**
 * Entry-content translations (collection `translations`, files at
 * src/content/translations/<lang>/<collection>/<id>.md|yaml). English entries stay the source of truth;
 * a translation overrides text fields only. Use:
 *   const loc = await localizer(lang);
 *   const t = loc(entry);            // { ...entry, data: merged } plus .tr (translation entry or undefined)
 *   const { Content } = await render(t.tr?.body ? t.tr : entry);
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n';
import { frTypo } from '../i18n';
import { englishFingerprint } from './translation-source.mjs';

type TrEntry = CollectionEntry<'translations'>;
let cache: Map<string, TrEntry> | undefined;

async function all() {
  // the glob loader lowercases ids (fr/philCases/x -> fr/philcases/x), so keys are compared in lower case
  if (!cache) cache = new Map((await getCollection('translations')).map((e) => [e.id.toLowerCase(), e]));
  return cache;
}

/** Recursively overlay translated text: objects merge by key, arrays by position, strings replace. */
export function overlay<T>(base: T, over: unknown, typo: (s: string) => string): T {
  if (over === undefined || over === null) return base;
  if (typeof over === 'string') return (typeof base === 'string' || base === undefined ? typo(over) : base) as T;
  if (Array.isArray(over)) {
    if (!Array.isArray(base)) return base;
    return base.map((b, i) => overlay(b, over[i], typo)) as T;
  }
  if (typeof over === 'object' && base && typeof base === 'object' && !Array.isArray(base)) {
    // references ({ id, collection }) are never translated
    if ('collection' in (base as object) && 'id' in (base as object)) return base;
    const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
    for (const [k, v] of Object.entries(over as Record<string, unknown>)) out[k] = overlay(out[k], v, typo);
    return out as T;
  }
  return base;
}

export type Localized<E> = E & { tr?: TrEntry; translated: boolean; stale: boolean };

/** Returns a function that localises entries of any collection for `lang`. */
export async function localizer(lang: Lang) {
  const map = lang === 'en' ? new Map<string, TrEntry>() : await all();
  return <E extends { id: string; collection: string; data: any }>(entry: E): Localized<E> => {
    const tr = map.get(`${lang}/${entry.collection}/${entry.id}`.toLowerCase());
    if (!tr) return { ...entry, translated: false, stale: false };
    const upd: Date | undefined = entry.data?.updated;
    // out of date: English `updated` is newer, or the English entry changed since the translation was stamped
    const stale =
      !!(upd && tr.data.sourceUpdated && upd.getTime() > tr.data.sourceUpdated.getTime()) ||
      !!(tr.data.sourceHash && tr.data.sourceHash !== englishFingerprint(entry.collection, entry.id));
    return { ...entry, data: overlay(entry.data, tr.data.data, frTypo), tr, translated: true, stale };
  };
}
