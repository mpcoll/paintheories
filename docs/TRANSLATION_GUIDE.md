# French version: translation guide

English is served at `/`, French at `/fr/`. Every page exists in both languages. A page without French
content renders its English text under the French interface with a notice ("Cette page n'est pas encore
traduite"). Links inside `/fr/` pages are rewritten to `/fr/...` after the build
(`src/integrations/localize-links.mjs`); write links with `url()` as usual.

## Variety and typography

- Quebec French, following the OQLF (Banque de dépannage linguistique, Grand dictionnaire terminologique).
- Non-breaking space before the colon and inside « guillemets »; no space before `;` `!` `?`.
  `tr()`, `t()` and `vocab()` add the non-breaking spaces automatically, so type a normal space.
- Sentence case in headings. Decimal comma in French prose (0,5); numbers computed in code use
  `fmtNum(lang, n)`. Values quoted from a source keep the source's numbers.
- Prefer epicene wording (« les personnes », « le personnel », « les spécialistes ») over doublets.
- Abbreviations: keep the international acronym when the French literature uses it (fMRI → IRMf,
  VAS → EVA, NRS → EN [échelle numérique], QST → QST, ICD-11 → CIM-11, IASP, IMMPACT, NICE, GRADE).

## Mechanics

- Language of a page: `const lang = getLang(Astro)` (from `src/i18n`). Inline strings:
  `const T = tr(lang); T('English', 'Français')`.
- Interface strings shared by many pages: `t(lang, key)` in `src/i18n/index.ts`.
- Vocabularies: French labels in `src/i18n/vocab/<module>.ts` as partial maps keyed like the English
  vocabulary; read with `const V = vocab(lang, ENGLISH_VOCAB, FRENCH_VOCAB); V(key).label`.
- Client scripts: pass strings from the server in a JSON `<script type="application/json">` block or
  `data-*` attributes; never hard-code English in a script.
- A page whose own text is translated passes `translated` to `<Base>` (French draft notice shown until
  reviewed). Entry content (titles, summaries, bodies of collection entries) is translated in waves.

## What is not translated

- Quotations of official texts are never translated by us. Use an official French version when the
  issuing body publishes one (WHO CIM-11 French titles, IASP's French definition); otherwise keep the
  original wording and add a translation marked « traduction libre, non officielle ».
- Reference lists, citation labels, titles of works, names of instruments and their items.
- Checked in December 2026, no official French version exists for: the IASP Declaration of Montréal
  (IASP offers English, German and Portuguese), the Canadian Pain Society 2015 opioid position
  statement, and the IASP terminology definitions (nociceptive, neuropathic, nociplastic; IASP's
  official French covers only the 2020 definition of pain). Keep these in English with a marked free
  translation. Authors who wrote in French (e.g. Descartes) are quoted in the original from a
  published edition, named in the reference's `note`.
- The brand "Pain Knowledge".

## Terminology (keep consistent)

| English | Français |
|---|---|
| pain | douleur |
| chronic pain / chronic primary pain | douleur chronique / douleur chronique primaire |
| condition (pain condition) | condition (condition douloureuse); owner's choice, not « affection » (WHO official titles keep their wording) |
| evidence | données probantes |
| guideline | ligne directrice |
| outcome / core outcomes | critère de jugement / critères de jugement essentiels |
| effect size / certainty | taille d'effet / certitude |
| theory / model / framework | théorie / modèle / cadre |
| gate control theory | théorie du portillon |
| neuromatrix | neuromatrice |
| mechanism | mécanisme |
| nociceptor / nociception | nocicepteur / nociception |
| nociceptive / neuropathic / nociplastic | nociceptive / neuropathique / nociplastique |
| central / peripheral sensitization | sensibilisation centrale / périphérique |
| allodynia / hyperalgesia | allodynie / hyperalgésie |
| dorsal horn | corne dorsale |
| descending modulation | modulation descendante |
| fear-avoidance | peur-évitement |
| catastrophizing | dramatisation (catastrophisme) |
| placebo / nocebo | placebo / nocebo |
| conditioned pain modulation | modulation conditionnée de la douleur |
| temporal summation | sommation temporelle |
| quantitative sensory testing | tests sensoriels quantitatifs (QST) |
| threshold / tolerance | seuil / tolérance |
| rating scale | échelle d'évaluation |
| evoked potential | potentiel évoqué |
| low back pain | lombalgie |
| meaningful change | changement cliniquement important (never « significatif ») |
| protective output | réponse protectrice |
| self-efficacy | sentiment d'efficacité personnelle |
| communal coping model | modèle d'adaptation interpersonnelle (communal coping) |
| cold pressor test | test d'immersion dans l'eau froide (cold pressor) |
| offset analgesia | analgésie de décrément (offset analgesia) |
| dorsal root ganglion | ganglion spinal (de la racine dorsale) |
| rostral ventromedial medulla (RVM) | bulbe rostral ventromédian (RVM) |
| PAG / ACC / aMCC / pgACC / dlPFC / vmPFC | SGPA / CCA / CCMa / CCAp / CPFDL / CPFVM (spelled out at first use) |
| fMRI / PET / NRS / VAS / VRS / LEP / ICC | IRMf / TEP / EN / EVA / EVS / PEL / CCI |
| whiplash-associated disorders | troubles associés à l'entorse cervicale |
| salience / sentience / total pain | saillance / sentience / douleur totale |
| participants | personnes participantes |
| draft / reviewed | version préliminaire / révisé |
| overview | survol |
| open question / gap | question ouverte / lacune |

Terminology approved by the owner in December 2026. English names in parentheses are added at the
first use in each entry. Theory status labels agree with the entry's kind (« théorie active »,
« modèle actif »: `statusLabel` in `src/i18n/vocab/theories.ts`).

## Entry content (waves)

Translations of collection entries live in `src/content/translations/<lang>/<collection>/<id>.md`
(Markdown collections: translated fields in front matter under `data:`, translated body below) or
`.yaml` (YAML collections: `review`, `sourceUpdated`, `data:` only). Example:
`src/content/translations/fr/theories/gate-control-theory.md`.

- `data` mirrors the English entry but holds only text fields (title, shortTitle, summary, claims,
  notes, findings, captions...). Never copy keys, ids, references, years, codes or numbers: they come
  from the English entry. Arrays are matched by position: give every item in the same order (an item
  can be `{}` or omitted at the end when it has nothing to translate).
- `sourceUpdated` = the English entry's `updated` date that was translated (or today for entries
  without `updated`). `npm run tr:check` reports a translation as stale when the English entry is newer.
- `sourceHash` = fingerprint of the English entry that was translated, written by
  `npm run tr:stamp -- fr <collection> [id ...]`. `tr:check` (also run in CI, as warnings) reports any
  translation whose English entry changed since it was stamped. After updating a translation, stamp it
  again; never stamp without checking the French against the current English.
- The body keeps every citation `[@key]` exactly (same keys, same number of headings). Translate,
  never summarise or add; keep hedges ("suggests", "in rats", "small sample").
- Proper names, titles of works and quoted official texts stay as published (see above).
- Use typographic apostrophes (’) in French text.
- `review: draft` until the owner checks the translation. The page /translation-status/ lists every
  translation with its state (draft, reviewed, stale, missing) and an edit link to its file.
- Pages pick translations up automatically: import `getCollection`, `getEntries`, `getEntry` and
  `render` from `src/lib/content.ts` (never from `astro:content`). On a French page they return
  entries with the translated text overlaid (`e.translated`, `e.stale`, `e.tr`); the language is set
  per page by `src/middleware.ts`, which is why the build runs with `concurrency: 1`. Entry pages
  (`[id].astro`) pass their getStaticPaths props through `localize()` and give `translated`,
  `translationReview` and `translationStale` to `<Base>`.
- Theory diagram labels: `src/diagrams/fr/<id>.json` maps each English SVG label to its French text.
- Run `npm run tr:check` (structure and citations) and `npm run check && npm run build`.
