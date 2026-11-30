import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getInstruments, instrumentRecord } from '../../lib/assessment';
import * as tax from '../../data/assessment-taxonomy';

export const GET: APIRoute = async () => {
  const instruments = (await getInstruments()).map(instrumentRecord);
  const paradigms = (await getCollection('painParadigms')).map((p) => ({ id: p.id, ...p.data, measures: p.data.measures.map((r) => r.id), models: p.data.models.map((r) => r.id), findings: p.data.findings.map((f) => ({ text: f.text, refs: f.refs.map((r) => r.id) })), cautionRefs: p.data.cautionRefs.map((r) => r.id), theories: p.data.theories.map((r) => r.id), mechanisms: p.data.mechanisms.map((r) => r.id) }));
  const painModels = (await getCollection('painModels')).map((m) => ({ id: m.id, ...m.data, measures: m.data.measures.map((r) => r.id), refs: m.data.refs.map((r) => r.id), mechanisms: m.data.mechanisms.map((r) => r.id) }));
  const body = {
    name: 'Pain Knowledge: Pain Assessment',
    license: 'CC-BY-4.0',
    source: 'https://github.com/mpcoll/paintheories',
    note: 'Measurement properties are reported as the cited source reports them. Licence terms change: check the developer page before use. This file describes instruments; it does not reproduce them.',
    generated: new Date().toISOString(),
    vocabularies: { categories: tax.CATEGORIES, constructs: tax.CONSTRUCTS, populations: tax.POPULATIONS, settings: tax.SETTINGS, modelModalities: tax.MODEL_MODALITIES, modelTissues: tax.MODEL_TISSUES, modelUses: tax.MODEL_USES, paradigmFamilies: tax.PARADIGM_FAMILIES, immpactDomains: tax.IMMPACT_DOMAINS, propertyKinds: tax.PROPERTY_KINDS, availability: tax.AVAILABILITY },
    instruments,
    painModels,
    paradigms,
  };
  return new Response(JSON.stringify(body, null, 2), { headers: { 'Content-Type': 'application/json' } });
};
