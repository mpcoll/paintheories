import { getCollection, getEntries, type CollectionEntry } from 'astro:content';
import { citationLabel } from '../scripts/remark-citations.mjs';
import { localizer } from './translate';
import { contentLang } from './content';
import type { Lang } from '../i18n';

export type Theory = CollectionEntry<'theories'>;
export type Reference = CollectionEntry<'references'>;
export type Mechanism = CollectionEntry<'mechanisms'>;

const BASE = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : import.meta.env.BASE_URL + '/';

/** Prefix an internal path with the site base (configured in astro.config.mjs). */
export const url = (path = '') => BASE + path.replace(/^\//, '');

/** Imaging findings: studies in patients are listed on /conditions/imaging/, acute pain in healthy volunteers on /biology/imaging/. */
export const imagingFindingUrl = (f: { id: string; data: { population: string } }) =>
  url(`${f.data.population === 'clinical' ? 'conditions' : 'biology'}/imaging/#f-${f.id}`);

/** Theories in chronological order; with lang 'fr', text fields come from the French translations. */
export async function getTheories(lang: Lang = contentLang()) {
  const all = await getCollection('theories');
  const loc = await localizer(lang);
  return all
    .sort((a, b) => a.data.year - b.data.year || a.data.title.localeCompare(b.data.title))
    .map((t) => loc(t) as Theory);
}

/** Mechanisms, localised like getTheories. */
export async function getMechanisms(lang: Lang = contentLang()) {
  const loc = await localizer(lang);
  return (await getCollection('mechanisms')).map((m) => loc(m) as Mechanism);
}

export async function getReferences() {
  const all = await getCollection('references');
  return all.sort(
    (a, b) =>
      a.data.authors[0].localeCompare(b.data.authors[0]) || a.data.year - b.data.year || a.id.localeCompare(b.id),
  );
}

export const cite = (r: Reference) => citationLabel(r.data);

const escHtml = (x: string) => x.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
/** Escapes plain text and renders [@a; @b] in it as linked citations "(Author et al., year; …)" (DOI link, else the bibliography). Unknown keys throw. */
/** Where a citation links: the DOI, else the work's own URL, else its entry on the references page. */
export const refHref = (r: Reference) => (r.data.doi ? `https://doi.org/${r.data.doi}` : r.data.url ?? url(`references/#${r.id}`));

export const citeHtml = (text: string, refs: Map<string, Reference>) =>
  escHtml(text).replace(/\[(@[^\]]+)\]/g, (_, keys: string) => '(' + keys.split(';').map((k) => {
    const id = k.trim().slice(1); const r = refs.get(id);
    if (!r) throw new Error(`citeHtml: reference ${id} not loaded`);
    const href = refHref(r);
    return `<a href="${escHtml(href)}" title="${escHtml(r.data.title)}">${escHtml(cite(r))}</a>`;
  }).join('; ') + ')');

/** APA-like plain-text formatting; used on pages and in exports. */
export function formatReference(r: Reference['data']): { text: string; doiUrl?: string; url?: string } {
  // Very long lists (consortium papers) are shortened to the first six authors, "et al."
  const authors =
    r.authors.length > 20
      ? `${r.authors.slice(0, 6).join(', ')}, et al.`
      : r.authors.length <= 1
      ? r.authors.join('')
      : r.authors.length === 2
        ? `${r.authors[0]}, & ${r.authors[1]}`
        : `${r.authors.slice(0, -1).join(', ')}, & ${r.authors.at(-1)}`;
  const end = (s: string) => (/[.?!]$/.test(s) ? s : s + '.');
  let text = `${authors} (${r.year}). ${end(r.title)}`;
  if (r.type === 'chapter') {
    const eds = r.editors?.length ? `In ${r.editors.join(', ')} (Ed${r.editors.length > 1 ? 's' : ''}.), ` : 'In ';
    text += ` ${eds}${r.container ?? ''}${r.pages ? ` (pp. ${r.pages})` : ''}.${r.publisher ? ` ${r.publisher}.` : ''}`;
  } else if (r.type === 'book') {
    text += r.publisher ? ` ${r.publisher}.` : '';
  } else if (r.container) {
    text += ` ${r.container}`;
    if (r.volume) text += `, ${r.volume}${r.issue ? `(${r.issue})` : ''}`;
    if (r.pages) text += `, ${r.pages}`;
    text += '.';
  }
  return { text, doiUrl: r.doi ? `https://doi.org/${r.doi}` : undefined, url: r.doi ? undefined : r.url };
}

export async function resolveRefs(refs: { id: string }[]) {
  return refs.length ? (await getEntries(refs as any)) as Reference[] : [];
}

/** Compact, JSON-serialisable view of a theory for client scripts and data exports. */
export function theoryRecord(t: Theory) {
  const d = t.data;
  return {
    id: t.id,
    title: d.title,
    shortTitle: d.shortTitle ?? d.title,
    aliases: d.aliases,
    kind: d.kind,
    year: d.year,
    proponents: d.proponents,
    summary: d.summary,
    domain: d.domain,
    levels: d.levels,
    questions: d.questions,
    painTypes: d.painTypes,
    status: d.status,
    coreClaims: d.coreClaims,
    predictions: d.predictions,
    mechanisms: d.mechanisms.map((m) => m.id),
    relations: d.relations.map((r) => ({ type: r.type, target: r.target.id, note: r.note ?? null })),
    evidence: d.evidence.map((e) => ({ finding: e.finding, direction: e.direction, method: e.method ?? null, refs: e.refs.map((r) => r.id) })),
    foundational: d.foundational.map((r) => r.id),
    keyReferences: d.keyReferences.map((r) => r.id),
    review: d.review,
    updated: d.updated.toISOString().slice(0, 10),
    url: url(`theories/${t.id}/`),
  };
}
export type TheoryRecord = ReturnType<typeof theoryRecord>;
