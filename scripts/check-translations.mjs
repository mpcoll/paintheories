#!/usr/bin/env node
/**
 * Check entry translations in src/content/translations/<lang>/<collection>/<id>.(md|yaml) against the
 * English entries:
 *  - the English entry exists;
 *  - every translated field exists in the English data with the same type; arrays are not longer;
 *  - the body cites exactly the same keys ([@key]) as the English body, and has as many headings;
 *  - sourceUpdated is set, and reports translations older than the English entry's `updated`;
 *  - reports translations whose sourceHash differs from the English entry's current fingerprint
 *    (any change to the English entry since the translation was stamped), or that have no sourceHash.
 * Stale translations are reported (as GitHub warnings in CI) but do not fail the check.
 * Usage: node scripts/check-translations.mjs [lang] [collection]
 *        node scripts/check-translations.mjs --stamp lang collection [id ...]
 *          writes the current fingerprint into the given translations (after updating them).
 */
import { readFileSync, writeFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { english, fingerprint, split } from '../src/lib/translation-source.mjs';
import { parse } from 'yaml';
const yaml = { load: (s) => parse(s) };

const ROOT = 'src/content/translations';

const args = process.argv.slice(2);
const stamp = args[0] === '--stamp';
if (stamp) args.shift();
const [langArg, colArg, ...idArgs] = args;
if (stamp && (!langArg || !colArg)) { console.error('Usage: --stamp lang collection [id ...]'); process.exit(2); }
const CI = !!process.env.GITHUB_ACTIONS;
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
function report(name, file, why) {
  stale++;
  console.log(CI ? `::warning file=${file}::French translation out of date: ${why}` : `stale  ${name}: ${why}`);
}
for (const lang of readdirSync(ROOT).filter((d) => !langArg || d === langArg)) {
  for (const col of readdirSync(join(ROOT, lang)).filter((d) => !colArg || d === colArg)) {
    const dir = join(ROOT, lang, col);
    if (!statSync(dir).isDirectory()) continue;
    for (const f of readdirSync(dir)) {
      const id = f.replace(/\.(md|yaml)$/, '');
      if (stamp) {
        if (idArgs.length && !idArgs.includes(id)) continue;
        const en = english(col, id);
        if (!en) { console.log(`skip   ${lang}/${col}/${id}: no English entry`); continue; }
        const p = join(dir, f), src = readFileSync(p, 'utf8'), h = fingerprint(en);
        const out = /^sourceHash: .*$/m.test(src) ? src.replace(/^sourceHash: .*$/m, `sourceHash: "${h}"`) : src.replace(/^(sourceUpdated: .*)$/m, `$1\nsourceHash: "${h}"`);
        if (!/^sourceHash: /m.test(out)) { console.log(`ERROR  ${lang}/${col}/${id}: no sourceUpdated line to stamp after`); continue; }
        if (out !== src) { writeFileSync(p, out); n++; }
        continue;
      }
      const errs = [];
      n++;
      const tr = split(readFileSync(join(dir, f), 'utf8'));
      const en = english(col, id);
      if (!en) errs.push(`no English entry ${col}/${id}`);
      else {
        if (!tr.data.sourceUpdated) errs.push('sourceUpdated missing');
        else if (en.data.updated && new Date(en.data.updated) > new Date(tr.data.sourceUpdated)) report(`${lang}/${col}/${id}`, join(dir, f), `English updated ${new Date(en.data.updated).toISOString().slice(0, 10)}`);
        else if (!tr.data.sourceHash) report(`${lang}/${col}/${id}`, join(dir, f), 'no sourceHash (run npm run tr:stamp after checking it)');
        else if (tr.data.sourceHash !== fingerprint(en)) report(`${lang}/${col}/${id}`, join(dir, f), 'English entry changed since the translation was stamped');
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
if (stamp) { console.log(`${n} translations stamped`); process.exit(0); }
console.log(`${n} translations checked, ${bad} with errors, ${stale} stale`);
process.exit(bad ? 1 : 0);
