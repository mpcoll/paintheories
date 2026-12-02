/**
 * Vocabularies for the Pain History module (/history/).
 * Every event, person and essay is sourced; dates come from a history-of-medicine source
 * or the primary publication, with `approx` when the source gives an approximate date.
 */

type Vocab = Record<string, { label: string; description: string }>;

/** Timeline lanes. Five use the CVD-validated domain slots; the sixth uses neutral ink. */
export const LANES = {
  ideas: { label: 'Ideas and theories', description: 'How pain was explained.' },
  biology: { label: 'Body and biology', description: 'Discoveries about nerves, the spinal cord and the brain.' },
  treatment: { label: 'Treatment', description: 'Remedies, drugs, anaesthesia, surgery and care.' },
  measurement: { label: 'Measurement and definition', description: 'How pain was named, classified and measured.' },
  institutions: { label: 'Institutions and practice', description: 'Clinics, societies, guidelines and professions.' },
  society: { label: 'Society and culture', description: 'Religion, war, law, ethics, inequality and the meanings of pain.' },
} as const satisfies Vocab;

export const LANE_COLOUR: Record<string, string> = {
  ideas: 'var(--d2)', biology: 'var(--d1)', treatment: 'var(--d3)', measurement: 'var(--d4)', institutions: 'var(--d5)', society: 'var(--ink-2)',
};

/** Eras used to group events and essays. Years are inclusive bounds. */
export const ERAS = {
  ancient: { label: 'Antiquity and the medieval world', from: -3000, to: 1499 },
  early: { label: 'Early modern', from: 1500, to: 1799 },
  c19: { label: 'The nineteenth century', from: 1800, to: 1899 },
  c20a: { label: '1900 to 1964', from: 1900, to: 1964 },
  c20b: { label: '1965 to 1989', from: 1965, to: 1989 },
  recent: { label: '1990 to today', from: 1990, to: 2100 },
} as const;

export const ESSAY_KINDS = {
  era: { label: 'Era', description: 'An overview of a period.' },
  turning: { label: 'Turning point', description: 'A moment that changed how pain was understood or treated.' },
} as const satisfies Vocab;

export const eraOf = (year: number) => (Object.entries(ERAS).find(([, e]) => year >= e.from && year <= e.to)?.[0] ?? 'recent') as keyof typeof ERAS;
