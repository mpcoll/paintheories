/**
 * French labels for the Pain Conditions vocabularies (src/data/conditions-taxonomy.ts).
 * Read with `vocab(lang, FAMILIES, FAMILIES_FR)` etc. Keys follow the English vocabularies.
 *
 * ICD-11 titles: official French titles of the WHO ICD-11 MMS (CIM-11 MSM), release 2026-01, copied
 * verbatim from WHO's French simple tabulation
 *   https://icdcdn.who.int/static/releasefiles/2026-01/SimpleTabulation-ICD-11-MMS-fr.zip
 * (column "Title"; browser https://icd.who.int/browse/2026-01/mms/fr). They are quoted exactly as WHO
 * publishes them, including WHO's own spelling (e.g. "neuropahique" in MG30.62, "Autres douleur" in the
 * residual codes): do not correct or translate them. The WHO file itself is not committed.
 * Everything else here (family, region, short and scale labels, descriptions) is our own wording.
 *
 * The IASP descriptor definitions are quotations of IASP terminology, for which IASP publishes no
 * official French version: the French text below is our free translation and pages show it next to
 * the English original, marked « traduction libre, non officielle ».
 */
import type { Lang } from '../index';
import { frTypo } from '../index';
import { ICD_RELEASE } from '../../data/conditions-taxonomy';

export const FAMILIES_FR = {
  headache: { label: 'Céphalées et douleur orofaciale', description: 'Tête, visage, mâchoire et bouche : migraine, céphalée de tension, névralgies faciales, douleur temporomandibulaire et douleur buccale.' },
  spine: { label: 'Dos et cou', description: 'Douleur rachidienne, première cause d’années vécues avec une incapacité dans le monde.' },
  joints: { label: 'Articulations et muscles', description: 'Maladies rhumatismales et musculosquelettiques comme l’arthrose et l’arthrite inflammatoire.' },
  widespread: { label: 'Douleur généralisée', description: 'Douleur dans de nombreuses régions du corps, comme dans la fibromyalgie.' },
  nerve: { label: 'Douleur d’origine nerveuse', description: 'Douleur due à une lésion ou à une maladie des nerfs périphériques, de la moelle épinière ou du cerveau.' },
  visceral: { label: 'Viscères et bassin', description: 'Douleur provenant des organes internes du thorax, de l’abdomen et du bassin, ou projetée à partir de ces organes.' },
  cancer: { label: 'Douleur cancéreuse', description: 'Douleur causée par un cancer ou par son traitement.' },
  injury: { label: 'Après une chirurgie ou une blessure', description: 'Douleur qui persiste après une opération ou après la guérison d’une lésion tissulaire.' },
};

export const REGIONS_FR = {
  head: { label: 'Tête', description: 'Tête et cuir chevelu.' },
  face: { label: 'Visage et bouche', description: 'Visage, mâchoire, dents et bouche.' },
  neck: { label: 'Cou', description: 'Cou et colonne cervicale.' },
  'upper-limb': { label: 'Épaules et bras', description: 'Épaules, bras et mains.' },
  chest: { label: 'Thorax', description: 'Paroi thoracique et organes du thorax.' },
  abdomen: { label: 'Abdomen', description: 'Paroi abdominale et organes de l’abdomen.' },
  pelvis: { label: 'Bassin', description: 'Organes pelviens, périnée et organes génitaux.' },
  back: { label: 'Dos', description: 'Régions thoracique et lombaire du dos.' },
  'lower-limb': { label: 'Hanches et jambes', description: 'Hanches, jambes et pieds.' },
  widespread: { label: 'Généralisée', description: 'Plusieurs régions à la fois.' },
};

/** `label` = official WHO French title (2026-01); `short` and `description` are our wording. */
export const ICD_CATEGORIES_FR = {
  'MG30.0': { label: 'Douleur chronique primaire', short: 'Primaire', description: 'Douleur chronique qui constitue une condition à part entière : douleur dans une ou plusieurs régions, accompagnée d’une détresse émotionnelle ou d’une incapacité fonctionnelle importantes, et que n’explique pas mieux un autre diagnostic.' },
  'MG30.1': { label: 'Douleur chronique due à un cancer', short: 'Cancer', description: 'Douleur causée par un cancer ou ses métastases, ou par le traitement du cancer.' },
  'MG30.2': { label: 'Douleur postchirurgicale ou posttraumatique chronique', short: 'Postchirurgicale / posttraumatique', description: 'Douleur qui apparaît ou s’intensifie après une chirurgie ou une lésion tissulaire et qui persiste au-delà de la guérison, au moins 3 mois après l’événement.' },
  'MG30.3': { label: 'Douleurs musculosquelettiques secondaires chroniques', short: 'Musculosquelettique', description: 'Douleur due à une nociception persistante dans les os, les articulations, les muscles, la colonne vertébrale ou les tendons, liée à une inflammation, à des changements structurels ou à une maladie neurologique.' },
  'MG30.4': { label: 'Douleur viscérale secondaire chronique', short: 'Viscérale', description: 'Douleur provenant des organes internes de la tête et du cou, du thorax, de l’abdomen ou du bassin, due à des facteurs mécaniques, à des mécanismes vasculaires ou à une inflammation persistante.' },
  'MG30.5': { label: 'Douleur neuropathique chronique', short: 'Neuropathique', description: 'Douleur causée par une lésion ou une maladie du système nerveux somatosensoriel périphérique ou central, selon une distribution plausible sur le plan neuroanatomique.' },
  'MG30.6': { label: 'Céphalée ou douleur orofaciale secondaire chronique', short: 'Céphalée / orofaciale', description: 'Céphalée ou douleur orofaciale ayant une cause sous-jacente, présente au moins la moitié des jours pendant au moins 3 mois, au moins 2 heures par jour.' },
};

/** Official WHO French titles (ICD-11 MMS 2026-01, French tabulation), verbatim. */
export const ICD_TITLES_FR: Record<string, string> = {
  MG30: 'Douleur chronique',
  'MG30.0': 'Douleur chronique primaire',
  'MG30.00': 'Douleur viscérale primaire chronique',
  'MG30.01': 'Douleur chronique généralisée',
  'MG30.02': 'Douleur musculosquelettique primaire chronique',
  'MG30.03': 'Céphalée ou douleur orofaciale primaire chronique',
  'MG30.04': 'Syndrome douloureux régional complexe',
  'MG30.0Y': 'Autres douleur chronique primaire',
  'MG30.1': 'Douleur chronique due à un cancer',
  'MG30.10': 'Douleur cancéreuse chronique',
  'MG30.11': 'Douleur chronique posttraitement du cancer',
  'MG30.1Y': 'Autres douleur chronique due à un cancer',
  'MG30.2': 'Douleur postchirurgicale ou posttraumatique chronique',
  'MG30.20': 'Douleur chronique posttraumatique',
  'MG30.21': 'Douleur postchirurgicale chronique',
  'MG30.2Y': 'Autres douleur postchirurgicale ou posttraumatique chronique',
  'MG30.3': 'Douleurs musculosquelettiques secondaires chroniques',
  'MG30.30': 'Douleur musculosquelettique secondaire chronique due à une inflammation persistante',
  'MG30.31': 'Douleur musculosquelettique secondaire chronique associée à des changements structurels',
  'MG30.32': 'Douleur musculosquelettique secondaire chronique due à une maladie du système nerveux',
  'MG30.3Y': 'Autres douleurs musculosquelettiques secondaires chroniques',
  'MG30.4': 'Douleur viscérale secondaire chronique',
  'MG30.40': 'Douleur viscérale chronique liée à des facteurs mécaniques',
  'MG30.41': 'Douleur viscérale chronique due à des mécanismes vasculaires',
  'MG30.42': 'Douleur viscérale chronique due à une inflammation persistante',
  'MG30.4Y': 'Autres douleur viscérale secondaire chronique',
  'MG30.5': 'Douleur neuropathique chronique',
  'MG30.50': 'Douleur neuropathique centrale chronique',
  'MG30.51': 'Douleur neuropathique périphérique chronique',
  'MG30.5Y': 'Autres douleur neuropathique chronique',
  'MG30.6': 'Céphalée ou douleur orofaciale secondaire chronique',
  'MG30.61': 'Douleur dentaire chronique',
  'MG30.62': 'Douleur chronique neuropahique orofaciale',
  'MG30.63': 'Céphalée ou douleur orofaciale associée à des troubles temporomandibulaires secondaires chroniques',
  'MG30.64': "Céphalée ou douleur orofaciale chronique associée à des troubles de l'homéostasie ou à leur traitement non pharmacologique",
  'MG30.65': 'Céphalée chronique ou douleur orofaciale associée à un trouble vasculaire crânien ou cervical',
  'MG30.66': 'Céphalée chronique ou douleur orofaciale associée à un trouble intracrânien non vasculaire',
  'MG30.67': 'Céphalée chronique associée à une substance ou à son sevrage',
  'MG30.6Y': 'Autres céphalée ou douleur orofaciale secondaire chronique',
  // Extension codes (chapter X)
  XS5B: 'Absence de douleur', XS5D: 'Douleur légère', XS9Q: 'Douleur modérée', XS2E: 'Douleur intense',
  XS1J: 'Pas de détresse', XS3R: 'Détresse légère', XS7C: 'Détresse modérée', XS7N: 'Détresse sévère',
  XS71: "Absence d'interférence liée à la douleur", XS5R: 'Interférence légère liée à la douleur',
  XS2L: 'Interférence modérée liée à la douleur', XS2U: 'Interférence sévère liée à la douleur',
  XS7G: 'Présence de facteurs psychosociaux', XS8B: 'Pas de facteurs psychosociaux présents',
};

/** WHO title of a code in the page language; falls back to the English title we hold. Never typographically altered. */
export const icdTitle = (lang: Lang, code: string, en: string) => (lang === 'fr' ? ICD_TITLES_FR[code] ?? en : en);

/** WHO ICD-11 browser in the page language (WHO publishes a French browser). */
export const icdBrowserL = (lang: Lang, code: string) => `https://icd.who.int/browse/${ICD_RELEASE}/mms/${lang}#${encodeURIComponent(code)}`;

/** Short labels for third-level codes (our wording, for compact diagrams). */
export const ICD_SHORT_FR: Record<string, string> = {
  'MG30.00': 'Viscérale', 'MG30.01': 'Généralisée', 'MG30.02': 'Musculosquelettique', 'MG30.03': 'Céphalée / orofaciale', 'MG30.04': 'SDRC',
  'MG30.10': 'Douleur cancéreuse', 'MG30.11': 'Après traitement du cancer',
  'MG30.20': 'Posttraumatique', 'MG30.21': 'Postchirurgicale',
  'MG30.30': 'Inflammation', 'MG30.31': 'Changements structurels', 'MG30.32': 'Maladie du système nerveux',
  'MG30.40': 'Mécanique', 'MG30.41': 'Vasculaire', 'MG30.42': 'Inflammation',
  'MG30.50': 'Centrale', 'MG30.51': 'Périphérique',
  'MG30.61': 'Dentaire', 'MG30.62': 'Orofaciale neuropathique', 'MG30.63': 'Temporomandibulaire', 'MG30.64': 'Homéostasie',
  'MG30.65': 'Vasculaire', 'MG30.66': 'Intracrânienne', 'MG30.67': 'Substance',
};
export const icdShort = (lang: Lang, code: string, en: string) => (lang === 'fr' ? ICD_SHORT_FR[code] ?? en : en);

/** Extension-code scales, keyed by the English scale name in ICD_EXTENSIONS (our wording). */
export const ICD_EXTENSIONS_FR: Record<string, { scale: string; description: string }> = {
  'Pain intensity': { scale: 'Intensité de la douleur', description: 'L’intensité de la douleur, cotée sur une échelle numérique ou verbale.' },
  'Pain-related distress': { scale: 'Détresse liée à la douleur', description: 'Le fardeau émotionnel de la douleur, comme l’inquiétude, la frustration ou une humeur dépressive.' },
  'Pain-related interference': { scale: 'Interférence liée à la douleur', description: 'La mesure dans laquelle la douleur nuit aux activités et aux rôles quotidiens.' },
  'Psychosocial factors': { scale: 'Facteurs psychosociaux', description: 'Indique si des facteurs cognitifs, émotionnels, comportementaux ou sociaux contribuent à la douleur ou à l’incapacité.' },
};

/** Labels in French; `description` is our free translation of the IASP definition (see header). */
export const DESCRIPTORS_FR = {
  nociceptive: { label: 'Nociceptive', description: 'Douleur qui découle d’une atteinte réelle ou potentielle d’un tissu non neural et qui est due à l’activation des nocicepteurs.' },
  neuropathic: { label: 'Neuropathique', description: 'Douleur causée par une lésion ou une maladie du système nerveux somatosensoriel.' },
  nociplastic: { label: 'Nociplastique', description: 'Douleur qui découle d’une nociception altérée, malgré l’absence de preuve claire d’une atteinte tissulaire réelle ou potentielle entraînant l’activation des nocicepteurs périphériques, ou d’une maladie ou d’une lésion du système somatosensoriel causant la douleur.' },
};
/** Marker for our translations of quoted definitions. */
export const FREE_TRANSLATION = frTypo('Traduction libre, non officielle');

export const DESCRIPTOR_ROLES_FR = {
  defining: { label: 'Déterminant', description: 'La condition est définie par ce mécanisme, ou l’implique presque toujours.' },
  common: { label: 'Fréquent', description: 'Ce mécanisme intervient chez de nombreuses personnes atteintes, voire la plupart.' },
  subset: { label: 'Dans un sous-groupe', description: 'Ce mécanisme se retrouve chez certaines personnes atteintes, ou son rôle est débattu.' },
};
