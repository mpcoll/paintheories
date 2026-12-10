/**
 * French labels for the Pain Treatments vocabularies (src/data/treatments-taxonomy.ts).
 * Keys mirror the English vocabularies; read with vocab(lang, X, X_FR).
 * Guideline names stay as the issuing bodies write them; only our own scope summaries are translated.
 * NICE's verbs ("offer", "consider", "do not offer") stay in English in quotes, explained in French.
 */
import type { MODALITIES, TARGETS, GROUPS, EFFECT_SIZES, CERTAINTY, RECOMMENDATIONS, GUIDELINES } from '../../data/treatments-taxonomy';

type FR<V> = Partial<Record<keyof V, { label: string; description?: string; [k: string]: unknown }>>;

export const MODALITIES_FR: FR<typeof MODALITIES> = {
  drug: { label: 'Médicaments', description: 'Médicaments administrés par voie orale, topique ou injectable.' },
  psychological: { label: 'Thérapies psychologiques', description: 'Thérapies qui modifient la façon dont les personnes pensent à la douleur, y portent attention et y réagissent.' },
  physical: { label: 'Thérapies physiques', description: 'Exercice, thérapie manuelle et modalités physiques.' },
  interventional: { label: 'Techniques interventionnelles', description: 'Injections, ablation nerveuse et dispositifs implantés.' },
  neuromodulation: { label: 'Stimulation cérébrale non invasive', description: 'Stimulation du cerveau à travers le cuir chevelu au moyen de champs magnétiques ou de faibles courants.' },
  complementary: { label: 'Approches complémentaires', description: 'Approches comme l’acupuncture et le placebo administré ouvertement.' },
  multidisciplinary: { label: 'Programmes interdisciplinaires', description: 'Programmes coordonnés qui combinent des volets physiques, psychologiques et éducatifs.' },
};

export const TARGETS_FR: FR<typeof TARGETS> = {
  periphery: { label: 'Périphérie', description: 'Nocicepteurs, nerfs périphériques et tissus enflammés.' },
  spinal: { label: 'Moelle épinière', description: 'Transmission et mécanisme de portillon dans la corne dorsale.' },
  descending: { label: 'Modulation descendante', description: 'Voies du tronc cérébral qui inhibent ou facilitent la transmission spinale.' },
  brain: { label: 'Traitement cérébral', description: 'Traitement cortical et sous-cortical, sensibilisation centrale et activité des réseaux.' },
  mind: { label: 'Pensées et émotions', description: 'Croyances, attention, attentes, peur et humeur.' },
  behaviour: { label: 'Comportement', description: 'Activité, évitement et fonctionnement au quotidien.' },
};

export const GROUPS_FR: FR<typeof GROUPS> = {
  neuropathic: { label: 'Douleur neuropathique', description: 'Douleur neuropathique périphérique et centrale.' },
  'low-back-pain': { label: 'Lombalgie chronique', description: 'Surtout la lombalgie chronique non spécifique.' },
  fibromyalgia: { label: 'Fibromyalgie', description: 'Fibromyalgie et douleur chronique généralisée.' },
  osteoarthritis: { label: 'Arthrose', description: 'Douleur liée à l’arthrose du genou et de la hanche.' },
  'chronic-primary': { label: 'Douleur chronique primaire', description: 'Populations mixtes atteintes de douleur chronique primaire, comme dans la ligne directrice NICE NG193.' },
  'chronic-pain': { label: 'Douleur chronique (mixte)', description: 'Essais ou revues qui regroupent plusieurs conditions douloureuses chroniques.' },
  migraine: { label: 'Migraine', description: 'Migraine épisodique et chronique.' },
  cancer: { label: 'Douleur cancéreuse', description: 'Douleur causée par le cancer ou par son traitement.' },
};

export const EFFECT_SIZES_FR: FR<typeof EFFECT_SIZES> = {
  large: { label: 'Grand', description: 'Grand bénéfice par rapport au comparateur, tel que la source le rapporte.' },
  moderate: { label: 'Modéré', description: 'Bénéfice modéré.' },
  small: { label: 'Petit', description: 'Petit bénéfice, souvent inférieur à ce que les personnes traitées jugent important.' },
  none: { label: 'Aucun bénéfice', description: 'Aucun bénéfice par rapport au comparateur.' },
  unclear: { label: 'Incertain', description: 'Données probantes trop rares ou trop incohérentes pour se prononcer.' },
};

/** GRADE levels as used in French: élevée, modérée, faible, très faible. */
export const CERTAINTY_FR: FR<typeof CERTAINTY> = {
  high: { label: 'Élevée', description: 'Il est très peu probable que d’autres recherches changent la confiance dans l’estimation (GRADE).' },
  moderate: { label: 'Modérée', description: 'D’autres recherches auront probablement une incidence importante sur la confiance (GRADE).' },
  low: { label: 'Faible', description: 'D’autres recherches changeront très probablement l’estimation (GRADE).' },
  'very-low': { label: 'Très faible', description: 'Toute estimation de l’effet est très incertaine (GRADE).' },
  'not-graded': { label: 'Non évaluée', description: 'La source n’a pas évalué la certitude avec GRADE.' },
};

export const RECOMMENDATIONS_FR: FR<typeof RECOMMENDATIONS> = {
  'strong-for': { label: 'Recommandé', description: 'Recommandation forte en faveur de l’utilisation (p. ex. « offer », c’est-à-dire proposer, ou une recommandation forte selon GRADE).' },
  'weak-for': { label: 'À envisager', description: 'Recommandation conditionnelle ou faible (p. ex. « consider », c’est-à-dire envisager).' },
  against: { label: 'Non recommandé', description: 'Recommandation contre l’utilisation (p. ex. « do not offer », c’est-à-dire ne pas proposer).' },
  insufficient: { label: 'Aucune recommandation', description: 'La ligne directrice a jugé les données probantes insuffisantes pour recommander pour ou contre.' },
};

/** Guideline names are kept; "updated" in a label and our scope summaries are translated. */
export const GUIDELINES_FR: FR<typeof GUIDELINES> = {
  'nice-ng193': { label: 'NICE NG193 (2021)', scope: 'Douleur chronique primaire chez les personnes de 16 ans et plus (Angleterre).' },
  'nice-ng59': { label: 'NICE NG59 (2016, mise à jour en 2026)', scope: 'Lombalgie et sciatique chez les personnes de 16 ans et plus (Angleterre).' },
  'nice-ng226': { label: 'NICE NG226 (2022)', scope: 'Arthrose chez les personnes de 16 ans et plus (Angleterre).' },
  'neupsig-2025': { label: 'NeuPSIG (2025)', scope: 'Pharmacothérapie et neuromodulation non invasive de la douleur neuropathique chez l’adulte.' },
  'neupsig-2015': { label: 'NeuPSIG (2015)', scope: 'Pharmacothérapie de la douleur neuropathique chez l’adulte.' },
  'cdc-2022': { label: 'CDC (2022)', scope: 'Prescription d’opioïdes contre la douleur aiguë, subaiguë et chronique en soins ambulatoires (États-Unis).' },
  'eular-2017': { label: 'EULAR (2017)', scope: 'Prise en charge de la fibromyalgie.' },
  'acp-2017': { label: 'ACP (2017)', scope: 'Traitements non invasifs de la lombalgie aiguë, subaiguë et chronique.' },
};
