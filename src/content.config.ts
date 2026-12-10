import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { KINDS, DOMAINS, LEVELS, QUESTIONS, PAIN_TYPES, STATUSES, RELATIONS, EVIDENCE_DIRECTIONS, EVIDENCE_METHODS, keys } from './data/taxonomy';
import { FAMILIES, REGIONS, DESCRIPTORS, DESCRIPTOR_ROLES } from './data/conditions-taxonomy';
import { MODALITIES, TARGETS, GROUPS, EFFECT_SIZES, CERTAINTY, RECOMMENDATIONS, GUIDELINES } from './data/treatments-taxonomy';
import { PHIL_AREAS, CASE_KINDS, FITS } from './data/philosophy-taxonomy';
import { LANES, ERAS, ESSAY_KINDS } from './data/history-taxonomy';
import { CATEGORIES, CONSTRUCTS, POPULATIONS, SETTINGS, IMMPACT_DOMAINS, PROPERTY_KINDS, AVAILABILITY, MODEL_MODALITIES, MODEL_TISSUES, MODEL_USES, PARADIGM_FAMILIES } from './data/assessment-taxonomy';

/**
 * Bibliography. One shared list so that a paper cited by several theories is
 * stored once. Entries with a DOI are generated and checked with
 * `npm run ref:add -- <doi>` / `npm run ref:verify` (Crossref).
 */
const references = defineCollection({
  loader: file('src/data/references.yaml'),
  schema: z.object({
    type: z.enum(['article', 'book', 'chapter', 'other']).default('article'),
    authors: z.array(z.string()).min(1), // "Family, G." format
    year: z.number().int(),
    title: z.string(),
    container: z.string().optional(), // journal or book title
    volume: z.string().optional(),
    issue: z.string().optional(),
    pages: z.string().optional(),
    publisher: z.string().optional(),
    editors: z.array(z.string()).optional(),
    doi: z.string().optional(),
    url: z.url().optional(),
    // crossref = metadata pulled from Crossref by DOI; manual = typed by hand and needs checking
    source: z.enum(['crossref', 'manual']),
    note: z.string().optional(),
  }),
});

/** Mechanisms and constructs that theories invoke (nodes theories point to). */
const mechanisms = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/mechanisms' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    levels: z.array(z.enum(keys(LEVELS))).min(1),
    references: z.array(reference('references')).default([]),
  }),
});

const theories = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/theories' }),
  schema: z.object({
    title: z.string(),
    shortTitle: z.string().optional(), // label used on the map
    aliases: z.array(z.string()).default([]),
    kind: z.enum(keys(KINDS)),
    year: z.number().int(), // year of the founding publication (negative = BCE)
    proponents: z.array(z.string()).min(1),
    summary: z.string().max(400), // one or two sentences
    domain: z.enum(keys(DOMAINS)),
    levels: z.array(z.enum(keys(LEVELS))).min(1),
    questions: z.array(z.enum(keys(QUESTIONS))).min(1),
    painTypes: z.array(z.enum(keys(PAIN_TYPES))).min(1),
    status: z.enum(keys(STATUSES)),
    coreClaims: z.array(z.string()).min(1),
    predictions: z.array(z.string()).default([]),
    mechanisms: z.array(reference('mechanisms')).default([]),
    relations: z
      .array(
        z.object({
          type: z.enum(keys(RELATIONS)),
          target: reference('theories'),
          note: z.string().optional(),
        }),
      )
      .default([]),
    // Key empirical findings bearing on the theory; each must cite at least one paper.
    evidence: z
      .array(
        z.object({
          finding: z.string(),
          direction: z.enum(keys(EVIDENCE_DIRECTIONS)),
          method: z.enum(keys(EVIDENCE_METHODS)).optional(),
          refs: z.array(reference('references')).min(1),
        }),
      )
      .default([]),
    // Original schematic in src/diagrams/<id>.svg; caption shown under it.
    diagram: z.object({ caption: z.string(), after: z.array(reference('references')).default([]) }).optional(),
    foundational: z.array(reference('references')).min(1), // the papers that proposed it
    keyReferences: z.array(reference('references')).default([]), // reviews, critiques, tests
    // draft = written but not yet reviewed by a domain expert; reviewed = checked
    review: z.enum(['stub', 'draft', 'reviewed']).default('draft'),
    updated: z.coerce.date(),
  }),
});

/**
 * Open questions / research gaps: where theories make competing, testable predictions.
 * Predictions are derived by the editors from each theory's core claims.
 */
const gaps = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/gaps' }),
  schema: z.object({
    title: z.string(), // phrased as a question
    order: z.number().int(),
    summary: z.string().max(500), // why it matters
    questions: z.array(z.enum(keys(QUESTIONS))).min(1),
    predictions: z
      .array(z.object({ theory: reference('theories'), prediction: z.string() }))
      .min(2),
    test: z.object({
      design: z.string(), // a study that would discriminate between the predictions
      decisive: z.string(), // what result would favour which theory
    }),
    references: z.array(reference('references')).default([]),
    review: z.enum(['stub', 'draft', 'reviewed']).default('draft'),
    updated: z.coerce.date(),
  }),
});

/** Pain Biology: stations and pathways of the pain-circuit figure (/biology/). */
const LEVELS_ANAT = ['spinal', 'medulla', 'pons', 'midbrain', 'limbic', 'striatum', 'thalamus', 'cortex'] as const;
const circuitStations = defineCollection({
  loader: file('src/data/circuit-stations.yaml'),
  schema: z.object({
    name: z.string(),
    short: z.string(),
    level: z.enum(LEVELS_ANAT),
    role: z.string(),
    refs: z.array(reference('references')).min(1),
    theories: z.array(reference('theories')).default([]),
    mechanisms: z.array(reference('mechanisms')).default([]),
    planum: z.object({
      region: z.string(),
      atlas: z.string().default('destrieux'),
      detail: z.string().default('learning'),
      view: z.enum(['oblique', 'left', 'right', 'anterior', 'posterior', 'superior', 'inferior']),
      cortex: z.boolean(),
      hemi: z.enum(['left', 'right']).optional(),
      mark: z.array(z.string()).max(12).optional(), // extra regions highlighted together (whole structure)
    }),
    note: z.string().optional(),
  }),
});
const circuitPathways = defineCollection({
  loader: file('src/data/circuit-pathways.yaml'),
  schema: z.object({
    name: z.string(),
    kind: z.enum(['ascending', 'descending', 'cortical']),
    summary: z.string(),
    stations: z.array(reference('circuitStations')).min(2),
    edges: z
      .array(
        z.object({
          from: reference('circuitStations'),
          to: reference('circuitStations'),
          reciprocal: z.boolean().default(false), // drawn with arrowheads at both ends
          note: z.string(), // what the connection is and what kind of evidence shows it
          refs: z.array(reference('references')).min(1),
        }),
      )
      .min(1),
    refs: z.array(reference('references')).min(1),
    planumTour: z.string().optional(),
  }),
});

/** Pain Biology: periphery page (/biology/periphery/). */
const fibreTypes = defineCollection({
  loader: file('src/data/fibre-types.yaml'),
  schema: z.object({
    name: z.string(),
    short: z.string(),
    myelin: z.string(),
    diameter: z.string(),
    velocity: z.string(),
    velocityMid: z.number().positive(), // m/s, for the travel-time comparison
    threshold: z.string(),
    signals: z.string(),
    laminae: z.array(z.enum(['I', 'IIo', 'IIi', 'III', 'IV', 'V'])).min(1),
    markers: z.string(),
    role: z.string(),
    refs: z.array(reference('references')).min(1),
    theories: z.array(reference('theories')).default([]),
  }),
});
const transducers = defineCollection({
  loader: file('src/data/transducers.yaml'),
  schema: z.object({
    name: z.string(),
    modality: z.enum(['mechanical', 'thermal', 'chemical', 'encoding']),
    kind: z.string(),
    detects: z.string(),
    role: z.string(),
    refs: z.array(reference('references')).min(1),
  }),
});

/** Pain Biology: sensitization page (/biology/sensitization/). */
const inflammatoryMediators = defineCollection({
  loader: file('src/data/inflammatory-mediators.yaml'),
  schema: z.object({
    name: z.string(),
    short: z.string(),
    source: z.string(),
    sourceCell: z.enum(['plasma', 'immune', 'mast', 'tissue']),
    receptor: z.string(),
    effect: z.string(),
    refs: z.array(reference('references')).min(1),
  }),
});

/** Pain Biology: neuroimaging page (/biology/imaging/). */
const IMAGING_METHODS = ['eeg', 'meg', 'ieeg', 'fmri', 'spinal-fmri', 'pet', 'structural'] as const;
const imagingMethods = defineCollection({
  loader: file('src/data/imaging-methods.yaml'),
  schema: z.object({
    name: z.string(),
    short: z.string(),
    measures: z.string(), // what the signal is
    spatial: z.tuple([z.number().positive(), z.number().positive()]), // typical range, mm (approximate orders of magnitude)
    temporal: z.tuple([z.number().positive(), z.number().positive()]), // typical range, seconds
    strengths: z.string(),
    limits: z.string(),
    painUse: z.string(), // how it is used in pain research
    refs: z.array(reference('references')).min(1),
  }),
});
const imagingFindings = defineCollection({
  loader: file('src/data/imaging-findings.yaml'),
  schema: z.object({
    title: z.string(),
    year: z.number().int(),
    method: z.enum(IMAGING_METHODS),
    kind: z.enum(['mapping', 'specificity', 'decoding', 'modulation', 'timing', 'molecular', 'connectivity', 'structure', 'prognosis', 'rhythm']), // rhythm = resting brain rhythms (e.g. peak alpha frequency)
    population: z.enum(['experimental', 'clinical']), // acute experimental pain in healthy people vs patients (clinical = chronic pain section)
    finding: z.string().max(500),
    significance: z.string().max(400),
    evidence: z.enum(['robust', 'debated', 'single-study']),
    evidenceNote: z.string().max(420).optional(), // why it is debated: one sentence with [@key] citations, all from the finding's refs; required when evidence is 'debated'
    stations: z.array(reference('circuitStations')).default([]),
    theories: z.array(reference('theories')).default([]),
    conditions: z.array(reference('conditions')).default([]),
    refs: z.array(reference('references')).min(1),
  }).superRefine((d, ctx) => {
    if (d.evidence === 'debated' && !d.evidenceNote) ctx.addIssue({ code: 'custom', message: 'evidence: debated needs an evidenceNote saying why' });
    const own = new Set(d.refs.map((r) => r.id));
    for (const m of (d.evidenceNote ?? '').matchAll(/@([a-z0-9]+)/g)) if (!own.has(m[1]!)) ctx.addIssue({ code: 'custom', message: `evidenceNote cites ${m[1]}, which is not in refs` });
  }),
});
const painSignatures = defineCollection({
  loader: file('src/data/pain-signatures.yaml'),
  schema: z.object({
    name: z.string(),
    short: z.string(),
    year: z.number().int(),
    method: z.enum(IMAGING_METHODS),
    target: z.string(), // what it is meant to track
    development: z.string(), // training data
    validation: z.string(), // tests and performance, as reported
    specificity: z.string(), // tests against other states (warmth, rejection, anticipation...)
    caveats: z.string(),
    availability: z.enum(['open', 'on-request', 'not-shared']),
    availabilityNote: z.string().optional(),
    refs: z.array(reference('references')).min(1),
  }),
});

/**
 * Pain Conditions (/conditions/): chronic pain conditions seen through three lenses,
 * traditional family, ICD-11 (MG30 chronic pain codes) and IASP mechanistic descriptors.
 * ICD codes/titles are checked against the WHO release with `npm run icd:check`.
 */
const icdCode = z.object({ code: z.string(), title: z.string() });
const conditions = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/conditions' }),
  schema: z.object({
    title: z.string(),
    aliases: z.array(z.string()).default([]),
    summary: z.string().max(400),
    family: z.enum(keys(FAMILIES)),
    regions: z.array(z.enum(keys(REGIONS))).min(1),
    icd: z.object({
      // MG30 chronic pain code(s); `when` explains a conditional mapping (e.g. primary vs secondary);
      // `descriptors` (optional) limits which of the condition's descriptors apply under this code
      pain: z.array(icdCode.extend({ code: z.string().regex(/^MG30\.\d/), when: z.string().optional(), descriptors: z.array(z.enum(keys(DESCRIPTORS))).optional() })).min(1),
      condition: z.array(icdCode).default([]), // underlying disease code(s) to "code also"
      note: z.string().optional(),
      refs: z.array(reference('references')).min(1),
    }),
    descriptors: z
      .array(
        z.object({
          type: z.enum(keys(DESCRIPTORS)),
          role: z.enum(keys(DESCRIPTOR_ROLES)),
          note: z.string(),
          refs: z.array(reference('references')).min(1),
        }),
      )
      .min(1),
    prevalence: z
      .object({
        value: z.string(),
        population: z.string(),
        refs: z.array(reference('references')).min(1),
        // Numbers for the prevalence chart (percent). basis: population = % of the general (or stated
        // sub-)population; group = % of people with an underlying condition. rangeOnly: no point estimate.
        // derived: computed by us (e.g. global count / world population), shown as a hollow marker.
        chart: z
          .object({
            basis: z.enum(['population', 'group']),
            pct: z.number().positive().optional(),
            low: z.number().positive().optional(),
            high: z.number().positive().optional(),
            derived: z.boolean().default(false),
            group: z.string().optional(),
            note: z.string().optional(),
          })
          .optional(),
      })
      .optional(),
    criteria: z.object({ name: z.string(), summary: z.string(), refs: z.array(reference('references')).min(1) }).optional(),
    mechanisms: z.array(reference('mechanisms')).default([]),
    theories: z.array(reference('theories')).default([]),
    related: z.array(reference('conditions')).default([]),
    references: z.array(reference('references')).default([]),
    review: z.enum(['stub', 'draft', 'reviewed']).default('draft'),
    updated: z.coerce.date(),
  }),
});

/**
 * Pain Treatments (/treatments/). Evidence records are per condition group, with the
 * effect as the source reports it (e.g. NNT) and GRADE certainty when given.
 * Guideline records state the guideline's own direction and cite its wording in `note`.
 */
const treatments = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/treatments' }),
  schema: z.object({
    title: z.string(),
    aliases: z.array(z.string()).default([]),
    summary: z.string().max(400),
    modality: z.enum(keys(MODALITIES)),
    class: z.string(), // e.g. "Serotonin-noradrenaline reuptake inhibitor"
    targets: z.array(z.enum(keys(TARGETS))).min(1),
    mechanism: z.object({ summary: z.string(), refs: z.array(reference('references')).min(1) }),
    evidence: z
      .array(
        z.object({
          group: z.enum(keys(GROUPS)),
          condition: reference('conditions').optional(), // when the evidence is for one specific condition
          comparator: z.string(),
          outcome: z.string(),
          effect: z.string(), // as the source reports it, e.g. "NNT 7.4 (95% CI 5.6 to 10.9) for 50% pain relief"
          size: z.enum(keys(EFFECT_SIZES)),
          certainty: z.enum(keys(CERTAINTY)),
          refs: z.array(reference('references')).min(1),
        }),
      )
      .default([]),
    harms: z.object({ summary: z.string(), refs: z.array(reference('references')).min(1) }).optional(),
    guidelines: z
      .array(
        z.object({
          guideline: z.enum(keys(GUIDELINES)),
          recommendation: z.enum(keys(RECOMMENDATIONS)),
          population: z.string(),
          note: z.string(), // the guideline's direction in its own terms, briefly quoted or paraphrased
        }),
      )
      .default([]),
    mechanisms: z.array(reference('mechanisms')).default([]),
    theories: z.array(reference('theories')).default([]),
    related: z.array(reference('treatments')).default([]),
    references: z.array(reference('references')).default([]),
    review: z.enum(['stub', 'draft', 'reviewed']).default('draft'),
    updated: z.coerce.date(),
  }),
});

/** Pain Assessment (/assessment/): instruments, what they measure, and their measurement properties. */
const instruments = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/instruments' }),
  schema: z.object({
    title: z.string(),
    short: z.string(), // acronym or short name
    aliases: z.array(z.string()).default([]),
    summary: z.string().max(400),
    category: z.enum(keys(CATEGORIES)),
    constructs: z.array(z.enum(keys(CONSTRUCTS))).min(1),
    populations: z.array(z.enum(keys(POPULATIONS))).min(1),
    settings: z.array(z.enum(keys(SETTINGS))).min(1),
    format: z.object({ items: z.number().int().positive().optional(), time: z.string(), scale: z.string() }),
    properties: z
      .array(z.object({ kind: z.enum(keys(PROPERTY_KINDS)), value: z.string(), population: z.string().optional(), refs: z.array(reference('references')).min(1) }))
      .default([]),
    immpact: z.object({ domain: z.enum(keys(IMMPACT_DOMAINS)), note: z.string(), refs: z.array(reference('references')).min(1) }).optional(),
    availability: z.object({ status: z.enum(keys(AVAILABILITY)), note: z.string(), url: z.url().optional() }),
    mechanisms: z.array(reference('mechanisms')).default([]),
    theories: z.array(reference('theories')).default([]),
    conditions: z.array(reference('conditions')).default([]),
    related: z.array(reference('instruments')).default([]),
    references: z.array(reference('references')).default([]),
    review: z.enum(['stub', 'draft', 'reviewed']).default('draft'),
    updated: z.coerce.date(),
  }),
});

const painModels = defineCollection({
  loader: file('src/data/pain-models.yaml'),
  schema: z.object({
    name: z.string(),
    aliases: z.array(z.string()).default([]),
    summary: z.string().max(300),
    modality: z.enum(keys(MODEL_MODALITIES)),
    tissue: z.enum(keys(MODEL_TISSUES)),
    uses: z.array(z.enum(keys(MODEL_USES))).min(1),
    /** Typical duration of the pain or of its after-effects, in seconds [shortest, longest]; used to place it on the figure. */
    duration: z.tuple([z.number().positive(), z.number().positive()]),
    durationNote: z.string(),
    procedure: z.string(),
    fibres: z.string(),
    measures: z.array(reference('instruments')).default([]),
    strengths: z.string(),
    limits: z.string(),
    refs: z.array(reference('references')).min(1),
    mechanisms: z.array(reference('mechanisms')).default([]),
    review: z.enum(['stub', 'draft', 'reviewed']).default('draft'),
  }),
});

const painParadigms = defineCollection({
  loader: file('src/data/pain-paradigms.yaml'),
  schema: z.object({
    name: z.string(),
    family: z.enum(keys(PARADIGM_FAMILIES)),
    summary: z.string().max(320),
    manipulation: z.string(),
    phases: z.array(z.object({ label: z.string(), detail: z.string() })).min(1),
    readouts: z.string(),
    measures: z.array(reference('instruments')).default([]),
    models: z.array(reference('painModels')).default([]),
    findings: z.array(z.object({ text: z.string(), refs: z.array(reference('references')).min(1) })).min(1),
    cautions: z.string(),
    cautionRefs: z.array(reference('references')).default([]),
    /** Schematic graph of the expected pattern of results (illustrative values, not data). */
    expected: z.object({
      kind: z.enum(['bars', 'lines']),
      yLabel: z.string(),
      x: z.array(z.string()).min(2),
      xRoles: z.array(z.enum(['effect', 'control'])).optional(),
      series: z.array(z.object({ label: z.string(), values: z.array(z.number()), role: z.enum(['effect', 'control', 'other']).default('effect') })).min(1),
      caption: z.string(),
    }).optional(),
    theories: z.array(reference('theories')).default([]),
    mechanisms: z.array(reference('mechanisms')).default([]),
    review: z.enum(['stub', 'draft', 'reviewed']).default('draft'),
  }),
});

const cite = z.object({ text: z.string(), refs: z.array(reference('references')).min(1) });
const objection = cite.extend({ replies: z.array(cite).default([]) }); // published replies to an objection
const debates = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/debates' }),
  schema: z.object({
    title: z.string(), // the question
    short: z.string(), // short label for navigation
    order: z.number().int(),
    area: z.enum(keys(PHIL_AREAS)),
    summary: z.string().max(500),
    positions: z
      .array(
        z.object({
          id: z.string(),
          name: z.string(),
          claim: z.string(),
          proponents: z.array(reference('references')).min(1), // works that defend it
          for: z.array(cite).default([]),
          against: z.array(objection).default([]),
          theory: reference('theories').optional(), // matching entry in the Theories module
        }),
      )
      .min(2),
    tests: z.array(z.object({ text: z.string(), refs: z.array(reference('references')).default([]) })).default([]),
    theories: z.array(reference('theories')).default([]),
    mechanisms: z.array(reference('mechanisms')).default([]),
    instruments: z.array(reference('instruments')).default([]),
    paradigms: z.array(reference('painParadigms')).default([]),
    conditions: z.array(reference('conditions')).default([]),
    pages: z.array(z.object({ label: z.string(), path: z.string() })).default([]), // internal paths without base
    references: z.array(reference('references')).default([]),
    review: z.enum(['stub', 'draft', 'reviewed']).default('draft'),
    updated: z.coerce.date(),
  }),
});
const philCases = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/phil-cases' }),
  schema: z.object({
    name: z.string(),
    kind: z.enum(keys(CASE_KINDS)),
    summary: z.string().max(400),
    description: z.string(),
    refs: z.array(reference('references')).min(1),
    verdicts: z
      .array(z.object({ debate: reference('debates'), position: z.string(), fit: z.enum(keys(FITS)), note: z.string(), refs: z.array(reference('references')).default([]) }))
      .default([]),
    review: z.enum(['stub', 'draft', 'reviewed']).default('draft'),
  }),
});

const glossary = defineCollection({
  loader: file('src/data/phil-glossary.yaml'),
  schema: z.object({
    term: z.string(),
    aliases: z.array(z.string()).default([]),
    definition: z.string().max(450),
    refs: z.array(reference('references')).min(1),
    debates: z.array(reference('debates')).default([]),
    seeAlso: z.array(z.string()).default([]), // other glossary ids
  }),
});

const historyImage = z.object({
  file: z.string(), // path under public/, e.g. history/ether-1846.jpg
  alt: z.string(),
  caption: z.string(),
  credit: z.string(), // author or institution as stated by the source
  licence: z.string(), // e.g. Public domain, CC0, CC BY 4.0, exactly as stated by the source
  source: z.url(), // page where the licence is stated
});
const siteLinks = {
  theories: z.array(reference('theories')).default([]),
  treatments: z.array(reference('treatments')).default([]),
  instruments: z.array(reference('instruments')).default([]),
  conditions: z.array(reference('conditions')).default([]),
  debates: z.array(reference('debates')).default([]),
  pages: z.array(z.object({ label: z.string(), path: z.string() })).default([]),
};
const historyEvents = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/history-events' }),
  schema: z.object({
    year: z.number().int(), // negative = BCE
    endYear: z.number().int().optional(),
    approx: z.boolean().default(false), // the source gives an approximate date
    title: z.string(),
    lane: z.enum(keys(LANES)),
    summary: z.string().max(500),
    refs: z.array(reference('references')).min(1),
    people: z.array(reference('historyPeople')).default([]),
    image: historyImage.optional(),
    ...siteLinks,
    review: z.enum(['stub', 'draft', 'reviewed']).default('draft'),
  }),
});
const historyPeople = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/history-people' }),
  schema: z.object({
    name: z.string(),
    born: z.number().int().optional(),
    died: z.number().int().optional(),
    approx: z.boolean().default(false),
    roles: z.array(z.string()).min(1), // e.g. physician, philosopher, anaesthetist
    summary: z.string().max(400),
    contributions: z.array(z.object({ text: z.string(), refs: z.array(reference('references')).min(1) })).min(1),
    image: historyImage.optional(),
    ...siteLinks,
    review: z.enum(['stub', 'draft', 'reviewed']).default('draft'),
  }),
});
const historyEssays = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/history-essays' }),
  schema: z.object({
    title: z.string(),
    kind: z.enum(keys(ESSAY_KINDS)),
    era: z.enum(keys(ERAS)),
    order: z.number().int(),
    year: z.number().int().optional(), // for turning points
    summary: z.string().max(500),
    events: z.array(reference('historyEvents')).default([]),
    people: z.array(reference('historyPeople')).default([]),
    image: historyImage.optional(),
    ...siteLinks,
    references: z.array(reference('references')).default([]),
    review: z.enum(['stub', 'draft', 'reviewed']).default('draft'),
    updated: z.coerce.date(),
  }),
});

/**
 * Translations of entry content. One file per entry and language:
 * src/content/translations/<lang>/<collection>/<id>.md (or .yaml for data collections).
 * `data` holds the translated text fields only (same shape as the English entry; arrays are matched
 * by position); the Markdown body, if any, replaces the English body. See docs/TRANSLATION_GUIDE.md.
 */
const translations = defineCollection({
  loader: glob({ pattern: '**/*.{md,yaml}', base: './src/content/translations' }),
  schema: z.object({
    review: z.enum(['draft', 'reviewed']).default('draft'),
    // the English entry's `updated` date (or the date of the English text) that was translated
    sourceUpdated: z.coerce.date().optional(),
    // fingerprint of the English entry that was translated (npm run tr:stamp); tr:check reports a mismatch as stale
    sourceHash: z.string().optional(),
    data: z.record(z.string(), z.any()).default({}),
  }),
});

export const collections = { translations, references, mechanisms, theories, gaps, circuitStations, circuitPathways, fibreTypes, transducers, inflammatoryMediators, conditions, imagingMethods, imagingFindings, painSignatures, treatments, instruments, painModels, painParadigms, debates, philCases, glossary, historyEvents, historyPeople, historyEssays };
