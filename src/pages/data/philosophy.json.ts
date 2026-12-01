import type { APIRoute } from 'astro';
import { getDebates, getPhilCases } from '../../lib/philosophy';
import * as tax from '../../data/philosophy-taxonomy';
import { DEFINITIONS, NOTES_2020, ETYMOLOGY } from '../../data/pain-definitions';

const ids = (rs: { id: string }[]) => rs.map((r) => r.id);
const cites = (xs: { text: string; refs: { id: string }[] }[]) => xs.map((x) => ({ text: x.text, refs: ids(x.refs) }));

export const GET: APIRoute = async () => {
  const debates = (await getDebates()).map((d) => ({
    id: d.id, title: d.data.title, area: d.data.area, summary: d.data.summary,
    positions: d.data.positions.map((p) => ({ id: p.id, name: p.name, claim: p.claim, proponents: ids(p.proponents), for: cites(p.for), against: cites(p.against), theory: p.theory?.id ?? null })),
    tests: d.data.tests.map((t) => ({ text: t.text, refs: ids(t.refs) })),
    theories: ids(d.data.theories), mechanisms: ids(d.data.mechanisms), review: d.data.review, updated: d.data.updated.toISOString().slice(0, 10),
  }));
  const cases = (await getPhilCases()).map((c) => ({ id: c.id, name: c.data.name, kind: c.data.kind, summary: c.data.summary, description: c.data.description, refs: ids(c.data.refs), verdicts: c.data.verdicts.map((v) => ({ debate: v.debate.id, position: v.position, fit: v.fit, note: v.note, refs: ids(v.refs) })) }));
  const body = {
    name: 'Pain Knowledge: Pain Philosophy',
    license: 'CC-BY-4.0',
    source: 'https://github.com/mpcoll/paintheories',
    note: 'Positions are attributed to their defenders; the site does not adjudicate them. Definitions quoted from Raja et al. 2020.',
    generated: new Date().toISOString(),
    vocabularies: { areas: tax.PHIL_AREAS, caseKinds: tax.CASE_KINDS, fits: tax.FITS },
    definitions: DEFINITIONS, notes2020: NOTES_2020, etymology: ETYMOLOGY,
    debates, cases,
  };
  return new Response(JSON.stringify(body, null, 2), { headers: { 'Content-Type': 'application/json' } });
};
