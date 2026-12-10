/**
 * French labels for the Theories vocabularies in src/data/taxonomy.ts (Quebec usage, OQLF).
 * Keys mirror the English maps; read with vocab(lang, DOMAINS, DOMAINS_FR).
 * Status and relation labels agree with « théorie », the generic word for entries on the map.
 */
import type { KINDS, DOMAINS, LEVELS, QUESTIONS, PAIN_TYPES, RELATIONS, EVIDENCE_DIRECTIONS, EVIDENCE_METHODS } from '../../data/taxonomy';
import { STATUSES } from '../../data/taxonomy';
import type { Lang } from '../index';

type FR<V> = Partial<Record<keyof V, { label: string; description?: string; inverse?: string }>>;

export const KINDS_FR: FR<typeof KINDS> = {
  theory: {
    label: 'Théorie',
    description:
      'Explication générale de ce qu’est la douleur, de ses variations ou de sa persistance, destinée à rendre compte d’un large éventail de phénomènes douloureux.',
  },
  model: {
    label: 'Modèle',
    description:
      'Explication plus restreinte, souvent vérifiable, d’un processus ou d’une population en particulier (p. ex. comment une douleur aiguë devient une douleur chronique invalidante).',
  },
  framework: {
    label: 'Cadre',
    description:
      'Perspective intégrative ou de niveau méta qui organise d’autres théories et modèles plutôt que de proposer un mécanisme unique.',
  },
};

export const DOMAINS_FR: FR<typeof DOMAINS> = {
  neurobiological: {
    label: 'Neurobiologique',
    description: 'Explique la douleur principalement par des mécanismes périphériques, spinaux ou cérébraux.',
  },
  cognitive: {
    label: 'Cognitif et computationnel',
    description: 'Explique la douleur par le traitement de l’information, l’inférence, l’attention ou la prise de décision.',
  },
  psychosocial: {
    label: 'Comportemental et psychosocial',
    description: 'Explique la douleur et l’incapacité par l’apprentissage, les émotions, les croyances, le comportement et le contexte social.',
  },
  integrative: {
    label: 'Intégratif',
    description: 'Combine plusieurs domaines en un seul cadre.',
  },
  conceptual: {
    label: 'Conceptuel, évolutionniste et socioculturel',
    description: 'Explications philosophiques, évolutionnistes, historiques ou socioculturelles de la douleur.',
  },
};

export const LEVELS_FR: FR<typeof LEVELS> = {
  cellular: { label: 'Moléculaire / cellulaire', description: 'Récepteurs, canaux ioniques, cellules, glie, signalisation immunitaire.' },
  circuit: { label: 'Circuit neuronal', description: 'Fibres périphériques, moelle épinière, circuits du tronc cérébral.' },
  systems: { label: 'Systèmes cérébraux', description: 'Réseaux cérébraux à grande échelle et leur dynamique.' },
  computational: { label: 'Cognitif / computationnel', description: 'Traitement de l’information, inférence, attention, prédiction.' },
  behavioural: { label: 'Comportement / apprentissage', description: 'Conditionnement, évitement, renforcement, habitudes.' },
  psychosocial: { label: 'Psychosocial', description: 'Émotions, croyances, stratégies d’adaptation, contexte interpersonnel et social.' },
  sociocultural: { label: 'Socioculturel', description: 'Culture, signification, institutions, histoire.' },
  evolutionary: { label: 'Évolutionniste', description: 'Fonction et valeur adaptative de la douleur.' },
  philosophical: { label: 'Philosophique', description: 'La nature de la douleur en tant qu’état mental.' },
};

export const QUESTIONS_FR: FR<typeof QUESTIONS> = {
  nature: { label: 'Qu’est-ce que la douleur?', description: 'La nature, les constituants ou la définition de la douleur.' },
  transmission: { label: 'Comment les stimulus nocifs sont-ils signalés?', description: 'Comment l’information sur les lésions tissulaires parvient au cerveau.' },
  variability: { label: 'Pourquoi la douleur varie-t-elle?', description: 'Pourquoi une même stimulation produit une douleur différente selon les personnes et les contextes.' },
  chronicity: { label: 'Pourquoi la douleur persiste-t-elle?', description: 'Pourquoi la douleur devient chronique, ou persiste sans lésion tissulaire en cours.' },
  disability: { label: 'Pourquoi la douleur est-elle invalidante?', description: 'Pourquoi la douleur entraîne de l’incapacité, de la détresse et une diminution du fonctionnement.' },
  function: { label: 'À quoi sert la douleur?', description: 'La fonction biologique ou sociale de la douleur.' },
};

export const PAIN_TYPES_FR: FR<typeof PAIN_TYPES> = {
  acute: { label: 'Aiguë', description: 'Douleur de courte durée, généralement liée à une blessure ou à une stimulation nocive.' },
  chronic: { label: 'Chronique', description: 'Douleur qui persiste ou revient pendant plus de 3 mois.' },
  nociceptive: { label: 'Nociceptive', description: 'Douleur découlant d’une lésion réelle ou potentielle d’un tissu non neural.' },
  neuropathic: { label: 'Neuropathique', description: 'Douleur causée par une lésion ou une maladie du système nerveux somatosensoriel.' },
  nociplastic: { label: 'Nociplastique', description: 'Douleur découlant d’une nociception altérée sans signe clair de lésion tissulaire ou nerveuse.' },
  general: { label: 'Douleur en général', description: 'Non propre à un type de douleur.' },
};

export const STATUSES_FR: FR<typeof STATUSES> = {
  historical: { label: 'Historique', description: 'Intérêt surtout historique; a joué un rôle fondateur, mais sa forme d’origine n’est plus défendue.' },
  superseded: { label: 'Supplantée', description: 'Une proposition ultérieure en a pris la place pour l’essentiel, même si certains éléments subsistent.' },
  active: { label: 'Active', description: 'Fait l’objet d’un large usage et de recherches actives.' },
  contested: { label: 'Contestée', description: 'Fait l’objet de recherches actives, mais sa validité ou sa portée sont vivement débattues.' },
  emerging: { label: 'Émergente', description: 'Proposition récente dont les données probantes sont croissantes mais encore limitées.' },
};

/** Masculine status labels, for entries whose kind is masculine in French (modèle, cadre). */
export const STATUSES_FR_M: Record<keyof typeof STATUSES, string> = {
  historical: 'Historique', superseded: 'Supplanté', active: 'Actif', contested: 'Contesté', emerging: 'Émergent',
};

/** Status label agreeing with the entry's kind in French (« théorie active », « modèle actif »). */
export const statusLabel = (lang: Lang, status: keyof typeof STATUSES, kind: string) =>
  lang === 'fr' ? (kind === 'theory' ? STATUSES_FR[status]!.label : STATUSES_FR_M[status]) : STATUSES[status].label;

export const RELATIONS_FR: FR<typeof RELATIONS> = {
  'builds-on': { label: 's’appuie sur', inverse: 'sert d’appui à', description: 'Reprend et développe des idées centrales de la cible.' },
  extends: { label: 'prolonge', inverse: 'prolongée par', description: 'Succède directement à la cible ou la révise, en partie sous la plume des mêmes personnes.' },
  challenges: { label: 'conteste', inverse: 'contestée par', description: 'A été proposée contre la cible, ou fournit des données probantes qui la contredisent.' },
  integrates: { label: 'intègre', inverse: 'intégrée à', description: 'Incorpore la cible comme l’une des composantes d’un cadre plus large.' },
  'related-to': { label: 'en lien avec', inverse: 'en lien avec', description: 'Partage des mécanismes ou des construits sans filiation directe.' },
};

export const EVIDENCE_DIRECTIONS_FR: FR<typeof EVIDENCE_DIRECTIONS> = {
  supports: { label: 'Appuie', description: 'Le résultat concorde avec la théorie, ou a été prédit par elle.' },
  contradicts: { label: 'Contredit', description: 'Le résultat est incompatible avec une affirmation ou une prédiction centrale de la théorie.' },
  mixed: { label: 'Mitigé', description: 'Les résultats divergent d’une étude à l’autre, ou le résultat appuie une affirmation et en remet une autre en question.' },
};

export const EVIDENCE_METHODS_FR: FR<typeof EVIDENCE_METHODS> = {
  animal: { label: 'Étude animale', description: 'Travaux expérimentaux chez des animaux non humains.' },
  'human-experimental': { label: 'Expérimentation humaine', description: 'Études en laboratoire chez l’humain (psychophysique, QST, douleur expérimentale).' },
  neuroimaging: { label: 'Neuroimagerie', description: 'IRMf, TEP, EEG/MEG ou imagerie structurelle.' },
  clinical: { label: 'Observation clinique', description: 'Séries de cas, rapports de cas et études cliniques transversales.' },
  longitudinal: { label: 'Cohorte prospective', description: 'Études longitudinales qui suivent des personnes dans le temps.' },
  intervention: { label: 'Essai d’intervention', description: 'Essais randomisés ou contrôlés portant sur des traitements.' },
  'meta-analysis': { label: 'Méta-analyse', description: 'Synthèse quantitative de plusieurs études.' },
  review: { label: 'Revue', description: 'Revue narrative ou systématique.' },
  computational: { label: 'Modélisation computationnelle', description: 'Modèles formels ajustés aux données ou qui les simulent.' },
  genetic: { label: 'Génétique / moléculaire', description: 'Études génétiques, moléculaires ou cellulaires.' },
};

/** Line breaks for the domain labels in the Constellation band gutter. */
export const DOMAIN_LINES_FR: Record<keyof typeof DOMAINS, string[]> = {
  neurobiological: ['Neurobiologique'],
  cognitive: ['Cognitif et', 'computationnel'],
  psychosocial: ['Comportemental et', 'psychosocial'],
  integrative: ['Intégratif'],
  conceptual: ['Conceptuel, évolutionniste', 'et socioculturel'],
};
