import { type CollectionEntry } from 'astro:content';
import { getCollection } from './content';
import { PHIL_AREAS } from '../data/philosophy-taxonomy';
import { url } from './data';

export type Debate = CollectionEntry<'debates'>;
export type PhilCase = CollectionEntry<'philCases'>;
export const AREA_ORDER = Object.keys(PHIL_AREAS) as (keyof typeof PHIL_AREAS)[];

export async function getDebates() {
  return (await getCollection('debates')).sort((a, b) => a.data.order - b.data.order);
}
export async function getPhilCases() {
  return (await getCollection('philCases')).sort((a, b) => a.data.name.localeCompare(b.data.name));
}
export const debateUrl = (id: string) => url(`philosophy/${id}/`);
export const caseUrl = (id: string) => url(`philosophy/cases/#c-${id}`);

/** Cases with at least one verdict on this debate. */
export const casesFor = (cases: PhilCase[], debateId: string) => cases.filter((c) => c.data.verdicts.some((v) => v.debate.id === debateId));

/** Debates that link a theory, either as a position's matching theory or in `theories`. */
export const debatesForTheory = (debates: Debate[], theoryId: string) =>
  debates.filter((d) => d.data.theories.some((t) => t.id === theoryId) || d.data.positions.some((p) => p.theory?.id === theoryId));
