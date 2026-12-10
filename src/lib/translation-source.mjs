/**
 * English source of an entry translation and its fingerprint. Shared by scripts/check-translations.mjs
 * (tr:check, tr:stamp) and the site (src/lib/translate.ts, /translation-status/), so all three agree on
 * which French translations are out of date. Reads the raw English files (not the parsed collections),
 * relative to the project root.
 */
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import { parse } from 'yaml';
const yaml = { load: (s) => parse(s) };

// collection name -> English source (directory of .md/.yaml files, or a single YAML list file)
export const SOURCES = {
  theories: 'src/content/theories',
  mechanisms: 'src/content/mechanisms',
  gaps: 'src/content/gaps',
  conditions: 'src/content/conditions',
  treatments: 'src/content/treatments',
  instruments: 'src/content/instruments',
  debates: 'src/content/debates',
  philCases: 'src/content/phil-cases',
  historyEvents: 'src/content/history-events',
  historyPeople: 'src/content/history-people',
  historyEssays: 'src/content/history-essays',
  glossary: 'src/data/phil-glossary.yaml',
  painModels: 'src/data/pain-models.yaml',
  painParadigms: 'src/data/pain-paradigms.yaml',
  circuitStations: 'src/data/circuit-stations.yaml',
  circuitPathways: 'src/data/circuit-pathways.yaml',
  fibreTypes: 'src/data/fibre-types.yaml',
  transducers: 'src/data/transducers.yaml',
  inflammatoryMediators: 'src/data/inflammatory-mediators.yaml',
  imagingMethods: 'src/data/imaging-methods.yaml',
  imagingFindings: 'src/data/imaging-findings.yaml',
  painSignatures: 'src/data/pain-signatures.yaml',
};

// Stable fingerprint of an English entry: its data (keys sorted) and body.
export const canon = (v) => (Array.isArray(v) ? v.map(canon) : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, canon(v[k])])) : v);
export const fingerprint = (en) => createHash('sha256').update(JSON.stringify(canon(en.data)) + '\n' + en.body.trim()).digest('hex').slice(0, 12);
export const split = (s) => {
  const m = s.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  return m ? { data: yaml.load(m[1]) ?? {}, body: m[2] } : { data: yaml.load(s) ?? {}, body: '' };
};
const lists = new Map();
/** The raw English entry { data, body } for a translated collection, or undefined. */
export function english(col, id) {
  const src = SOURCES[col];
  if (!src) return undefined;
  if (src.endsWith('.yaml')) {
    const list = lists.get(src) ?? lists.set(src, yaml.load(readFileSync(src, 'utf8'))).get(src);
    const e = Array.isArray(list) ? list.find((x) => x.id === id) : list?.[id];
    return e ? { data: e, body: '' } : undefined;
  }
  for (const ext of ['.md', '.yaml']) {
    const p = join(src, id + ext);
    if (existsSync(p)) return split(readFileSync(p, 'utf8'));
  }
}

/** Fingerprint of the current English entry, or undefined if there is none. */
export const englishFingerprint = (col, id) => {
  const en = english(col, id);
  return en ? fingerprint(en) : undefined;
};
