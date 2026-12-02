import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import * as tax from '../../data/history-taxonomy';

const ids = (rs: { id: string }[]) => rs.map((r) => r.id);
const links = (d: any) => ({ theories: ids(d.theories), treatments: ids(d.treatments), instruments: ids(d.instruments), conditions: ids(d.conditions), debates: ids(d.debates), pages: d.pages });

export const GET: APIRoute = async () => {
  const events = (await getCollection('historyEvents')).sort((a, b) => a.data.year - b.data.year).map((e) => ({ id: e.id, year: e.data.year, endYear: e.data.endYear ?? null, approx: e.data.approx, title: e.data.title, lane: e.data.lane, summary: e.data.summary, refs: ids(e.data.refs), people: ids(e.data.people), image: e.data.image ?? null, ...links(e.data) }));
  const people = (await getCollection('historyPeople')).map((p) => ({ id: p.id, name: p.data.name, born: p.data.born ?? null, died: p.data.died ?? null, roles: p.data.roles, summary: p.data.summary, contributions: p.data.contributions.map((c) => ({ text: c.text, refs: ids(c.refs) })), image: p.data.image ?? null, ...links(p.data) }));
  const essays = (await getCollection('historyEssays')).map((e) => ({ id: e.id, title: e.data.title, kind: e.data.kind, era: e.data.era, year: e.data.year ?? null, summary: e.data.summary }));
  const body = {
    name: 'Pain Knowledge: Pain History', license: 'CC-BY-4.0 (text); images keep their own licences as listed', source: 'https://github.com/mpcoll/paintheories',
    generated: new Date().toISOString(),
    vocabularies: { lanes: tax.LANES, eras: tax.ERAS, essayKinds: tax.ESSAY_KINDS },
    events, people, essays,
  };
  return new Response(JSON.stringify(body, null, 2), { headers: { 'Content-Type': 'application/json' } });
};
