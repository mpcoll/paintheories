/**
 * French labels for the Pain Philosophy vocabularies (src/data/philosophy-taxonomy.ts), and the French
 * versions shown next to the English definitions on /fr/philosophy/definition/.
 */
import type { PHIL_AREAS, CASE_KINDS, FITS } from '../../data/philosophy-taxonomy';

type FR<V> = Partial<Record<keyof V, { label: string; description?: string }>>;

export const PHIL_AREAS_FR: FR<typeof PHIL_AREAS> = {
  nature: { label: 'Nature de la douleur', description: 'Ce qu’est la douleur et comment ses dimensions sensorielle et affective sont liées.' },
  value: { label: 'Valeur', description: 'Si la douleur est mauvaise, et pourquoi.' },
  location: { label: 'Corps et localisation', description: 'Où se trouve la douleur et quel est son lien avec le corps.' },
  knowledge: { label: 'Connaissance et mesure', description: 'Comment la douleur peut être connue par autrui et mesurée.' },
  'moral-status': { label: 'Qui peut ressentir la douleur', description: 'Quels êtres peuvent ressentir la douleur, et comment on pourrait le savoir.' },
  ethics: { label: 'Éthique', description: 'Ce que nous devons aux personnes et aux animaux qui ont mal, et quelles personnes sont crues lorsqu’elles disent avoir mal.' },
  traditions: { label: 'Traditions', description: 'Comment les traditions religieuses, philosophiques et culturelles ont compris la douleur et la souffrance.' },
};

export const CASE_KINDS_FR: FR<typeof CASE_KINDS> = {
  clinical: { label: 'Clinique', description: 'Observé en clinique.' },
  experimental: { label: 'Expérimental', description: 'Produit en laboratoire.' },
  thought: { label: 'Expérience de pensée', description: 'Un cas imaginé pour mettre une thèse à l’épreuve.' },
  everyday: { label: 'Quotidien', description: 'Une expérience courante.' },
};

export const FITS_FR: FR<typeof FITS> = {
  fits: { label: 'En rend compte', description: 'La position explique le cas sans hypothèse supplémentaire.' },
  strained: { label: 'Exige des hypothèses supplémentaires', description: 'La position peut rendre compte du cas, mais seulement en ajoutant des thèses que ses critiques contestent.' },
  counter: { label: 'Contre-exemple', description: 'Le cas est présenté comme un contre-exemple à la position.' },
};

/**
 * IASP's official French translation of the 2020 definition of pain, quoted exactly from the IASP flysheet
 * "IASP Revises Its Definition of Pain for the First Time Since 1979", page 2,
 * "Revised Definitions of Pain Translations (2020) – English to French: Définition révisée de Douleur (2020)":
 * https://www.iasp-pain.org/wp-content/uploads/2022/04/revised-definition-flysheet_R2-1-1-1.pdf
 * IASP states there that the translations "were created by a professional translation firm, with additional
 * comments from some IASP Special Interest Groups (SIGs) and Chapters, but may need modifications over time".
 * The flysheet translates the definition only, not the notes.
 */
export const IASP2020_FR = {
  text: 'Une expérience sensorielle et émotionnelle désagréable associée ou ressemblant à celle associée à une lésion tissulaire réelle ou potentielle.',
  heading: 'Définition révisée de Douleur (2020)',
  source: 'https://www.iasp-pain.org/wp-content/uploads/2022/04/revised-definition-flysheet_R2-1-1-1.pdf',
};

/**
 * Our own French translations (« traduction libre, non officielle ») of the other definitions, the 2020 notes,
 * the etymology and the footnote. Never present these as official. Keys follow DEFINITIONS in
 * src/data/pain-definitions.ts.
 */
export const DEFINITIONS_FR_FREE: Record<string, string> = {
  iasp1979: 'Une expérience sensorielle et émotionnelle désagréable, associée à une lésion tissulaire réelle ou potentielle, ou décrite en termes d’une telle lésion.',
  wc2016: 'Une expérience pénible associée à une lésion tissulaire réelle ou potentielle, comportant des composantes sensorielles, émotionnelles, cognitives et sociales.',
  cohen2018: 'La douleur est une expérience somatique mutuellement reconnaissable qui reflète l’appréhension, par une personne, d’une menace pour son intégrité corporelle ou existentielle.',
  aydede2019: 'Une expérience sensorielle et émotionnelle désagréable qui résulte, de façon paradigmatique, d’une lésion tissulaire réelle ou potentielle, ou qui est du même type qu’une telle expérience ou semblable à celle-ci.',
  iasp2019: 'Une expérience sensorielle et émotionnelle aversive, typiquement causée par une lésion tissulaire réelle ou potentielle, ou ressemblant à celle que cause une telle lésion.',
};

/** French labels and editorial notes for the definitions (keys follow DEFINITIONS). */
export const DEFINITION_LABELS_FR: Record<string, string> = {
  iasp1979: 'IASP 1979',
  iasp2019: 'Proposition du groupe de travail de l’IASP, 2019',
  iasp2020: 'IASP 2020',
};
export const DEFINITION_NOTES_FR: Record<string, string> = {
  aydede2019: 'Tel que résumé dans Raja et al. 2020, tableau 1.',
  iasp2019: 'Publiée pour consultation publique, d’août à septembre 2019.',
};

export const NOTES_2020_FR_FREE = [
  'La douleur est toujours une expérience personnelle, influencée à des degrés divers par des facteurs biologiques, psychologiques et sociaux.',
  'La douleur et la nociception sont des phénomènes différents. La douleur ne peut pas être déduite uniquement de l’activité des neurones sensoriels.',
  'Au fil de leurs expériences de vie, les personnes apprennent le concept de douleur.',
  'Lorsqu’une personne rapporte une expérience comme étant de la douleur, ce rapport devrait être respecté.*',
  'Bien que la douleur joue habituellement un rôle adaptatif, elle peut avoir des effets néfastes sur le fonctionnement et sur le bien-être social et psychologique.',
  'La description verbale n’est qu’un des comportements qui permettent d’exprimer la douleur; l’incapacité de communiquer n’exclut pas la possibilité qu’un être humain ou un animal non humain éprouve de la douleur.',
];
export const ETYMOLOGY_FR_FREE = 'Moyen anglais, de l’anglo-français peine (douleur, souffrance), du latin poena (peine, châtiment), lui-même issu du grec poinē (paiement, peine, compensation).';
export const FOOTNOTE_FR_FREE = '* La Déclaration de Montréal, document élaboré lors du premier Sommet international sur la douleur, le 3 septembre 2010, affirme que « l’accès à la prise en charge de la douleur est un droit humain fondamental ».';

/** What changed between 1979 and 2020 (explanatory text; English phrases of the definition are kept as quoted). */
export const CHANGES_FR = [
  {
    phrase: '« described in terms of such damage » (« décrite en termes d’une telle lésion ») retiré',
    why: 'L’expression suppose une communication verbale. D’autres formulations ont été débattues (« expressed », « perceived », « interpreted », « inferred », « apprehended »); une préférence initiale pour « perceived as such damage » a été critiquée parce qu’elle risquait d’exclure les groupes mêmes que la révision voulait inclure : les nouveau-nés, les personnes ayant une déficience développementale et intellectuelle grave, et la plupart des animaux non humains.',
  },
  {
    phrase: '« unpleasant » (« désagréable ») conservé après l’essai de « aversive »',
    why: 'La proposition de 2019 employait « aversive », un terme qui peut s’appliquer également aux êtres humains et aux animaux. Après la consultation publique, le groupe de travail est revenu au terme plus simple « unpleasant », vraisemblablement plus facile à comprendre pour un large public.',
  },
  {
    phrase: '« associated with » (« associée à ») conservé après l’essai de « typically caused by »',
    why: 'On a jugé que « typically caused by » (« typiquement causée par ») clarifiait le lien entre la lésion tissulaire et la douleur. En partie parce que les commentaires demandaient de mettre moins l’accent sur la lésion tissulaire, on est revenu à « associated with », qui n’implique pas de relation directe de cause à effet.',
  },
  {
    phrase: '« or resembling that associated with » (« ou ressemblant à celle associée à ») ajouté',
    why: 'La douleur peut survenir sans lésion tissulaire, mais la définition garde une référence à la lésion tissulaire pour distinguer la douleur d’autres expériences aversives comme la nausée, la démangeaison et les étourdissements.',
  },
  {
    phrase: 'Notes réécrites en six points, avec l’étymologie',
    why: 'Prémisses convenues par le groupe de travail : la définition devrait s’appliquer à la douleur aiguë et chronique et à toutes les conditions, quelle qu’en soit la physiopathologie; elle devrait s’appliquer aux êtres humains et aux animaux non humains; et la douleur devrait être définie, chaque fois que possible, du point de vue de la personne qui la vit plutôt que d’un point de vue extérieur.',
  },
];
