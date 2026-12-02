#!/usr/bin/env node
/**
 * Check entry translations in src/content/translations/<lang>/<collection>/<id>.(md|yaml) against the
 * English entries:
 *  - the English entry exists;
 *  - every translated field exists in the English data with the same type; arrays are not longer;
 *  - the body cites exactly the same keys ([@key]) as the English body, and has as many headings;
 *  - sourceUpdated is set, and reports translations older than the English entry's `updated`.
 * Usage: node scripts/check-translations.mjs [lang] [collection]
 */
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
const yaml = { load: (s) => parse(s) };

const ROOT = 'src/content/translations';
// collection name -> English source (directory of .md/.yaml files, or a single YAML list file)
const SOURCES = {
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

const [langArg, colArg] = process.argv.slice(2);
const split = (s) => {
  const m = s.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  return m ? { data: yaml.load(m[1]) ?? {}, body: m[2] } : { data: yaml.load(s) ?? {}, body: '' };
};
function english(col, id) {
  const src = SOURCES[col];
  if (!src) return undefined;
  if (src.endsWith('.yaml')) {
    const list = yaml.load(readFileSync(src, 'utf8'));
    const e = Array.isArray(list) ? list.find((x) => x.id === id) : list?.[id];
    return e ? { data: e, body: '' } : undefined;
  }
  for (const ext of ['.md', '.yaml']) {
    const p = join(src, id + ext);
    if (existsSync(p)) return split(readFileSync(p, 'utf8'));
  }
}
const cites = (s) => [...s.matchAll(/@([A-Za-z0-9_:-]+)/g)].map((m) => m[1]).filter((k) => !/^\d/.test(k)).sort();
const headings = (s) => (s.match(/^#{2,6} /gm) ?? []).length;
const type = (v) => (Array.isArray(v) ? 'array' : v === null ? 'null' : typeof v);

function compare(en, fr, path, errs) {
  if (fr === undefined || fr === null) return;
  if (en === undefined) return errs.push(`${path}: not in the English entry`);
  if (type(en) !== type(fr) && !(type(en) === 'object' && en instanceof Date)) return errs.push(`${path}: ${type(fr)} where English has ${type(en)}`);
  if (Array.isArray(fr)) {
    if (fr.length > en.length) errs.push(`${path}: ${fr.length} items, English has ${en.length}`);
    fr.forEach((x, i) => compare(en[i], x, `${path}[${i}]`, errs));
  } else if (type(fr) === 'object') {
    for (const k of Object.keys(fr)) compare(en[k], fr[k], `${path}.${k}`, errs);
  } else if (typeof fr === 'string' && typeof en === 'string') {
    const a = cites(en).join(','), b = cites(fr).join(',');
    if (/\[@/.test(en) && a !== b) errs.push(`${path}: citations differ (${b} vs ${a})`);
  }
}

let n = 0, bad = 0, stale = 0;
for (const lang of readdirSync(ROOT).filter((d) => !langArg || d === langArg)) {
  for (const col of readdirSync(join(ROOT, lang)).filter((d) => !colArg || d === colArg)) {
    const dir = join(ROOT, lang, col);
    if (!statSync(dir).isDirectory()) continue;
    for (const f of readdirSync(dir)) {
      const id = f.replace(/\.(md|yaml)$/, '');
      const errs = [];
      n++;
      const tr = split(readFileSync(join(dir, f), 'utf8'));
      const en = english(col, id);
      if (!en) errs.push(`no English entry ${col}/${id}`);
      else {
        if (!tr.data.sourceUpdated) errs.push('sourceUpdated missing');
        else if (en.data.updated && new Date(en.data.updated) > new Date(tr.data.sourceUpdated)) { stale++; console.log(`stale  ${lang}/${col}/${id}: English updated ${new Date(en.data.updated).toISOString().slice(0, 10)}`); }
        if (!['draft', 'reviewed', undefined].includes(tr.data.review)) errs.push(`review: ${tr.data.review}`);
        compare(en.data, tr.data.data ?? {}, 'data', errs);
        if (tr.body.trim()) {
          const a = cites(en.body).join(','), b = cites(tr.body).join(',');
          if (a !== b) errs.push(`body citations differ:\n    fr: ${b}\n    en: ${a}`);
          if (headings(en.body) !== headings(tr.body)) errs.push(`body has ${headings(tr.body)} headings, English ${headings(en.body)}`);
        } else if (en.body.trim()) errs.push('body not translated');
      }
      if (errs.length) { bad++; console.log(`ERROR  ${lang}/${col}/${id}\n  ${errs.join('\n  ')}`); }
    }
  }
}
console.log(`${n} translations checked, ${bad} with errors, ${stale} stale`);
process.exit(bad ? 1 : 0);
