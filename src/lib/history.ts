import { type CollectionEntry } from 'astro:content';
import { getCollection } from './content';
import { ERAS, eraOf } from '../data/history-taxonomy';
import { url } from './data';
import type { Lang } from '../i18n';

export type HEvent = CollectionEntry<'historyEvents'>;
export type HPerson = CollectionEntry<'historyPeople'>;
export type HEssay = CollectionEntry<'historyEssays'>;
export const ERA_ORDER = Object.keys(ERAS) as (keyof typeof ERAS)[];

/** A timeline item: a history event, or a theory's founding publication pulled from the Theories module. */
export type TimelineItem = {
  id: string; year: number; endYear?: number; approx: boolean; title: string; lane: string; summary: string;
  kind: 'event' | 'theory'; href?: string; refs: string[]; image?: HEvent['data']['image']; era: keyof typeof ERAS;
};

export async function getTimeline(lang: Lang = 'en'): Promise<TimelineItem[]> {
  const events = await getCollection('historyEvents');
  const theories = await getCollection('theories');
  const items: TimelineItem[] = [
    ...events.map((e) => ({
      id: e.id, year: e.data.year, endYear: e.data.endYear, approx: e.data.approx, title: e.data.title, lane: e.data.lane,
      summary: e.data.summary, kind: 'event' as const, refs: e.data.refs.map((r) => r.id), image: e.data.image, era: eraOf(e.data.year),
    })),
    ...theories.map((t) => ({
      id: `theory-${t.id}`, year: t.data.year, approx: false, title: lang === 'fr' ? `${t.data.shortTitle ?? t.data.title}\u00a0: publication fondatrice` : `${t.data.shortTitle ?? t.data.title} proposed`, lane: 'ideas',
      summary: t.data.summary, kind: 'theory' as const, href: url(`theories/${t.id}/`), refs: t.data.foundational.map((r: { id: string }) => r.id), era: eraOf(t.data.year),
    })),
  ];
  return items.sort((a, b) => a.year - b.year || a.title.localeCompare(b.title));
}

export const fmtYear = (y: number, approx = false, lang: Lang = 'en') =>
  lang === 'fr' ? `${approx ? 'v.\u00a0' : ''}${y < 0 ? `${-y}\u00a0av. J.-C.` : y}` : `${approx ? 'c. ' : ''}${y < 0 ? `${-y} BCE` : y}`;
export const essayUrl = (id: string) => url(`history/${id}/`);
export const personUrl = (id: string) => url(`history/people/#p-${id}`);
export async function getEssays() { return (await getCollection('historyEssays')).sort((a, b) => a.data.order - b.data.order); }
export async function getPeople() { return (await getCollection('historyPeople')).sort((a, b) => (a.data.born ?? 0) - (b.data.born ?? 0)); }
