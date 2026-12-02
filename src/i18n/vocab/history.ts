/**
 * French labels for the Pain History vocabularies (src/data/history-taxonomy.ts).
 * Read with vocab(lang, LANES, LANES_FR) etc. Keys must match the English vocabularies.
 */
import type { LANES, ERAS, ESSAY_KINDS } from '../../data/history-taxonomy';

type FR<V> = Partial<Record<keyof V, { label: string; description?: string }>>;

export const LANES_FR: FR<typeof LANES> = {
  ideas: { label: 'Idées et théories', description: 'Comment la douleur a été expliquée.' },
  biology: { label: 'Corps et biologie', description: 'Découvertes sur les nerfs, la moelle épinière et le cerveau.' },
  treatment: { label: 'Traitement', description: 'Remèdes, médicaments, anesthésie, chirurgie et soins.' },
  measurement: { label: 'Mesure et définition', description: 'Comment la douleur a été nommée, classée et mesurée.' },
  institutions: { label: 'Institutions et pratique', description: 'Cliniques, sociétés savantes, lignes directrices et professions.' },
  society: { label: 'Société et culture', description: 'Religion, guerre, droit, éthique, inégalités et significations de la douleur.' },
};

export const ERAS_FR: FR<typeof ERAS> = {
  ancient: { label: 'Antiquité et monde médiéval' },
  early: { label: 'Époque moderne' },
  c19: { label: 'Le XIXe siècle' },
  c20a: { label: 'De 1900 à 1964' },
  c20b: { label: 'De 1965 à 1989' },
  recent: { label: 'De 1990 à aujourd’hui' },
};

export const ESSAY_KINDS_FR: FR<typeof ESSAY_KINDS> = {
  era: { label: 'Époque', description: 'Le survol d’une période.' },
  turning: { label: 'Tournant', description: 'Un moment qui a changé la façon de comprendre ou de traiter la douleur.' },
};
