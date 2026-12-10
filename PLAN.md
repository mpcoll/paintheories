# Pain Theories Map — project plan

An exhaustive, structured map of pain theories that serves both teaching and research.
Every theory is stored once as a structured record; all views (pages, network map,
timeline, comparison, exports) are generated from those records.

## Decisions (2026-11-25)

| Question | Decision |
|---|---|
| Language | English only |
| Audience | Researchers and advanced students |
| Scope | All theories, with a focus on scientific ones; philosophical, evolutionary and sociocultural accounts included where they bear on research |
| Editors | Project owner + Claude, via the Git repository |
| Classification | Kind, domain, level, question, pain type, status and relation vocabularies as below (open to revision) |
| Stack | Astro static site, Cytoscape.js map, Pagefind search, GitHub Pages |
| Licence | Content CC BY 4.0, code MIT |

## 1. Conceptual model

**Inclusion tiers** (`kind`): *theory* (general account of what pain is, why it varies or
persists), *model* (narrower, testable account of a process), *framework* (integrative /
meta-level). Narrower **mechanisms and constructs** are a separate collection that theories link to.

**Classification** (controlled vocabularies in `src/data/taxonomy.ts`):

- **Domain** (one per entry; drives colour + shape on the map): neurobiological, cognitive &
  computational, behavioural & psychosocial, integrative, conceptual/evolutionary/sociocultural.
- **Levels of explanation** (several): cellular, circuit, brain systems, cognitive/computational,
  behavioural/learning, psychosocial, sociocultural, evolutionary, philosophical.
- **Question addressed**: what pain is, how noxious input is signalled, why pain varies, why it
  persists, why it disables, what it is for.
- **Pain type**: acute, chronic, nociceptive, neuropathic, nociplastic, general.
- **Status**: historical, superseded, active, contested, emerging.
- **Relations** (map edges): builds on, extends, challenges, integrates, related to.

## 2. Entry structure

Front matter (validated at build): title, aliases, kind, year, proponents, summary, domain,
levels, questions, pain types, status, core claims, predictions, mechanisms, relations,
foundational references, key references, review state, last updated.
Body sections: Overview · Historical context · Evidence for · Evidence against and critiques ·
Legacy · Teaching notes. Inline citations use `[@key]`.

References live in one shared bibliography (`src/data/references.yaml`). DOI entries are
generated from and verified against Crossref (`npm run ref:add`, `npm run ref:verify`); entries
without a DOI are marked `source: manual`.

## 3. Views

| View | Status |
|---|---|
| Theory pages | ✅ |
| Network map (time × domain and force layouts, mechanisms toggle, focus links) | ✅ |
| Timeline | ✅ |
| Filterable / sortable table with shareable URLs | ✅ |
| Side-by-side comparison (2–4 theories, shareable URLs) | ✅ |
| Mechanism pages | ✅ |
| Bibliography with BibTeX export | ✅ |
| Data exports: JSON, CSV, edge list, BibTeX | ✅ |
| Full-text search (Pagefind) | ✅ |
| Key findings per theory (supporting / contradicting / mixed, linked to papers) | ✅ |
| Evidence page (all findings, balance table, filters) + evidence.csv | ✅ |
| Gaps page: open questions with competing predictions + decisive tests; automatic coverage analysis | ✅ |
| Learning paths, case vignettes, glossary | ⬜ Phase 5 |

## 4. Phases

1. **Foundations** — schema, taxonomy, site scaffold, deployment. ✅
2. **Exemplar entries** — 11 draft entries (Cartesian, specificity, intensive, pattern, gate
   control, Melzack–Casey, neuromatrix, central sensitization, fear-avoidance, biopsychosocial,
   predictive processing). ✅ drafted → **owner review** ⬜, then revise schema if needed.
3. **Core views** — ✅ (see table above).
4. **Breadth** — 53 draft entries with 336 key findings and 522 Crossref-verified references (2026-11-26). ✅ drafted → **owner review** ⬜
5. **Teaching layer** — learning paths, case vignettes, glossary. ⬜
6. **Research layer** — prediction matrix, Zenodo DOI per release, contributor guide. ⬜

## Pain Biology module (started 2026-11-26)

- `/biology/`: interactive pain-circuit figure (lateral, medial, spinoparabrachial,
  descending) with 14 stations, each shown in 3D through embedded Planum views.
- `/biology/periphery/`: nociceptor classes (skin → DRG → laminae), gate-control simulator, stimulus–response functions (heat, force), transduction by modality (mechanical, thermal, chemical, encoding).
- `/biology/sensitization/`: allodynia vs hyperalgesia (stimulus–response shift), primary vs secondary hyperalgesia zones by test stimulus, inflammatory soup and neurogenic inflammation.
- `/biology/imaging/`: neuroimaging of acute experimental pain: methods chart, Neurosynth maps via Planum (pain, painful, noxious, touch, salience, placebo, comparisons), reverse-inference demo, LEP figure, signatures (NPS, SIIPS1, ToPS, gamma ERS), 20 acute findings, and a timeline; chronic pain moved to `/conditions/imaging/` (40 patient studies: structure and reversibility, activity and connectivity, subacute-to-chronic back pain, receptor and TSPO PET, biomarkers, then nerve pain, headache and visceral/pelvic pain); condition pages link their imaging studies.
- Next: station pages; deeper cellular level (nociceptor types, dorsal horn laminae and
  interneurons, receptors/channels); more circuits (trigeminal, spinoreticular);
  propose pain tours to Planum (descending PAG–RVM, spinoparabrachial).

## 5. Candidate entries still to add

- Müller's doctrine of specific nerve energies (separate from specificity theory?)
- Sherrington's nociception concept; Hardy–Wolff–Goodell
- Peripheral sensitization as its own entry
- Pain as need state (Wall 1999)
- Social/interpersonal: empathy and vicarious pain accounts
- Sex/gender and developmental accounts (e.g. early-life programming of pain)
- Computational: reinforcement-learning models of pain avoidance

## Pain Conditions module (started 2026-11-27)

- `/conditions/`: explorer with three lenses (traditional family, ICD-11 MG30 category, IASP descriptor), body-map and descriptor filters.
- `/conditions/prevalence/`: ranked prevalence chart (general population vs people with an underlying condition, never mixed).
- `/conditions/classification/`: ICD-11 chronic pain tree (WHO 2026-01), primary vs secondary, extension codes, worked example, history.
- `/conditions/descriptors/`: nociceptive / neuropathic / nociplastic, grading flowcharts (Finnerup 2016; Kosek 2021 simplified), mixed pain, condition matrix, debates.
- `/conditions/imaging/`: brain imaging in chronic pain (moved from Biology): cross-condition themes with sourced synthesis paragraphs, then nerve pain, headache and orofacial, visceral and pelvic; resting rhythms (peak alpha frequency in patients, kind `rhythm`, kept in one section); all 46 patient studies as cards.
- `/conditions/crosswalk/`: alluvial strands family → ICD-11 → descriptor, plus category × descriptor matrix.
- Decisions (owner, 2026-11-27): chronic conditions only; ICD-11 only (no ICD-10); no AAPT lens; prevalence included; treatment left for the Pain Treatments module; body map included.
- Next: owner review of all condition entries (review: draft); more conditions on request.

## Pain Treatments module (started 2026-11-27)

- `/treatments/`: "where it acts" figure (periphery → spinal → descending → brain → thoughts and emotions → behaviour) and the list by modality, with evidence for a chosen condition group.
- `/treatments/evidence/`: evidence map (treatments × condition groups; marker size = effect, fill = GRADE certainty).
- `/treatments/guidelines/`: NICE NG193/NG59/NG226, NeuPSIG 2025/2015, CDC 2022, EULAR 2017, ACP 2017; matrix and per-guideline lists with quoted wording.
- `/treatments/reading-evidence/`: NNT demo with placebo response, effect-size rules, GRADE, recommendation strength, sources of bias.
- Treatment pages; links from conditions, theories and mechanisms; treatments.json export.
- Next: owner review of entries (review: draft); more treatments and condition groups on request.

## Pain Assessment module (started 2026-11-27)

- `/assessment/`: "what can be measured" matrix (constructs × method: self-report, observation, psychophysics, neurophysiology) with a population filter, and the list of instruments with terms of use.
- `/assessment/core-outcomes/`: the six IMMPACT domains (Turk 2003) and the measures recommended for the four core domains (Dworkin 2005, 2008).
- `/assessment/meaningful-change/`: calculator (Farrar 2001 benchmarks, Moore 2010 responder levels), absolute versus relative change, cautions, MIC values on the site.
- `/assessment/psychophysics/`: DFNS QST profile demo (illustrative z-scores shaped after the Baron 2017 clusters), temporal summation, conditioned pain modulation.
- Instrument pages; links from conditions, theories and mechanisms; instruments.json export.
- Next: owner review (review: draft); possible additions: imaging markers of pain (link to /biology/imaging/ signatures), paediatric self-report, ecological momentary assessment, PROMIS profiles.

### Experimental side (added 2026-11-30)

- `/assessment/experimental/`: 13 human experimental pain models (contact and laser heat, cold pressor, electrical, pressure, ischaemic, hypertonic saline, capsaicin, HFS, UVB, DOMS, NGF, visceral distension) on a duration × tissue figure with model cards.
- 8 experimental measures: intensity and unpleasantness ratings, threshold and tolerance, continuous ratings, offset analgesia, nociceptive flexion reflex, autonomic responses, facial expression, CHEPs. New category "Reflex and autonomic", constructs unpleasantness and evoked physiological response, population healthy volunteers, `settings` on every instrument and a setting filter on the overview.
- Psychophysics: intensity vs unpleasantness, method of limits vs levels demo, offset analgesia.
- `/assessment/paradigms/` (added 2026-11-30): 10 paradigms in five families (expectation and suggestion, associative learning, instrumental learning and relief, social learning, attention) with phase diagrams, sourced findings, cautions and the theories they test.
- Possible next: more paradigms (open-label placebo, extinction and generalization of pain-related fear, reversal learning, social modulation by others' pain), thermal grill, heat/capsaicin model as its own entry, EEG and fMRI markers beyond evoked potentials.

- `/assessment/eeg/` (added 2026-11-30): evoked responses (LEPs, CHEPs, intra-epidermal ERPs; pain versus salience), oscillations to brief stimuli (S1 gamma ERS, alpha ERD) and sustained pain (sensorimotor alpha/beta for stimulus, medial prefrontal gamma for pain; chronic back pain), resting peak alpha frequency. Placed in Assessment for now; could move to Biology next to Neuroimaging.

## Pain Philosophy module (started 2026-12-01)

- Audience pain scientists and students; question-led debates; sensitive areas included; other traditions included; theory pages linked, not moved.
- `/philosophy/`: questions grouped by area. `/philosophy/definition/`: IASP 1979, 2019 proposal, 2020 and rival definitions with a word-level comparison, the 2020 notes and the task force's reasons. `/philosophy/cases/`: case × position matrix per question. `/philosophy/<id>/`: debate pages.
- Questions: what is pain?, is pain necessarily bad?, where is pain?, is social pain really pain?, can pain be known from outside?, who can feel pain?, what do we owe people in pain?, whose pain is believed?, how have traditions understood pain and suffering?
- Added 2026-12-01: argument maps on each debate page, glossary, reading paths, more cases.
- Added 2026-12-01: sourced replies to objections (argument trees) and /philosophy/map/ linking questions, theories and cases.

## Pain History module (started 2026-12-02)

- Decisions: equal weight to science and medicine and to social and cultural history; non-Western traditions as brief notes; unethical episodes included; openly licensed images; keep the Theories timeline and pull theory years into the history timeline.
- `/history/`: six-lane timeline, era cards, turning points, people, all events by era. `/history/<essay>/`: six era essays and three turning points (ether 1846, gate control 1965, neonatal pain 1987). `/history/people/`.
- Next: more turning points (WHO ladder, opioid crisis), primary-source excerpts, deeper non-Western history, Jeffrey Lawson case once sources are read.

## French version (started 2026-12-02)

Bilingual site with an EN/FR toggle on every page; French at `/fr/` (Quebec French, OQLF). Decisions:
official texts only in their official French versions (WHO CIM-11, IASP 2020), otherwise original wording
plus a marked unofficial translation; every translation is a draft until the owner reviews it.

- [x] Infrastructure: i18n routing with fallback, toggle, interface strings, link rewriting, typography.
- [x] Interface of all modules and portal pages; vocabulary labels.
- [x] Entry content, wave 1: theories, mechanisms, open questions.
- [x] Theory diagram labels.
- [x] Wave 2: conditions, treatments, philosophy (debates, cases, glossary); all pages read translations automatically.
- [x] Instruments.
- [x] Wave 3: history (events, people, essays), biology data (stations, pathways, fibres, transducers,
      mediators, imaging), experimental models and paradigms.
- [ ] Owner review of translations (set `review: reviewed`).
