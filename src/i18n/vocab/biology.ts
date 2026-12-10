/**
 * French labels for the small vocabularies defined inside the Pain Biology pages and components
 * (scenario names, map and view labels, figure bands, evidence tags). Keys match the English
 * definitions in the components; read with `vocab(lang, ENGLISH, FRENCH)` from src/i18n.
 * Entry content from src/data/*.yaml is translated separately.
 */
type Fr = { label: string; [k: string]: string };

/** Imaging findings: evidence tag (imaging page timeline, KeyStudies). */
export const FINDING_EVIDENCE_FR: Record<'robust' | 'debated' | 'single-study', Fr> = {
  robust: { label: 'Reproduit' },
  debated: { label: 'Débattu' },
  'single-study': { label: 'Étude unique' },
};

/** Imaging findings: kind (shown as a tag; English shows the key itself). */
export const FINDING_KINDS_FR: Record<string, Fr> = {
  mapping: { label: 'cartographie' },
  specificity: { label: 'spécificité' },
  decoding: { label: 'décodage' },
  modulation: { label: 'modulation' },
  timing: { label: 'décours temporel' },
  molecular: { label: 'moléculaire' },
  connectivity: { label: 'connectivité' },
  structure: { label: 'structure' },
  prognosis: { label: 'pronostic' }, rhythm: { label: 'rythme' },
};

/** Pain signatures: availability as the developers state it. */
export const SIGNATURE_AVAILABILITY_FR: Record<'open' | 'on-request' | 'not-shared', Fr> = {
  open: { label: 'En libre accès' },
  'on-request': { label: 'Disponible sur demande' },
  'not-shared': { label: 'Non partagée' },
};

/** Pain circuits figure: anatomical bands. */
export const CIRCUIT_BANDS_FR: Record<string, Fr> = {
  cortex: { label: 'Cortex' },
  thalamus: { label: 'Thalamus' },
  limbic: { label: 'Limbique' },
  midbrain: { label: 'Mésencéphale' },
  pons: { label: 'Pont' },
  medulla: { label: 'Bulbe rachidien' },
  spinal: { label: 'Moelle épinière' },
};

/** Pain circuits: pathway kind (schema enum) and legend entries. */
export const PATHWAY_KINDS_FR: Record<string, Fr> = {
  ascending: { label: 'ascendante' },
  descending: { label: 'descendante' },
  cortical: { label: 'corticale' },
};
export const PATHWAY_LEGEND_FR: Record<string, Fr> = {
  lateral: { label: 'Latérale' },
  medial: { label: 'Médiane' },
  spinoparabrachial: { label: 'Spinoparabrachiale' },
  cortical: { label: 'Intégration corticale' },
  descending: { label: 'Descendante' },
};

/** Resolution chart: method families. */
export const IMAGING_FAMILIES_FR: Record<'electro' | 'haemo' | 'struct', Fr> = {
  electro: { label: 'Activité électrique' },
  haemo: { label: 'Débit sanguin, métabolisme, chimie' },
  struct: { label: 'Structure' },
};

/** Meta-analytic map explorer: maps (Neurosynth terms stay in English inside the notes) and views. */
export const PAIN_MAPS_FR: Record<string, Fr> = {
  pain: { label: 'Douleur', note: 'Régions où les études dont le résumé emploie le terme « pain » rapportent de façon constante une activation.' },
  painful: { label: 'Douloureux', note: 'Études qui emploient le mot « painful », surtout de stimulation nociceptive expérimentale.' },
  noxious: { label: 'Nocif', note: 'Études de stimulation nociceptive (« noxious »); la littérature est plus restreinte, donc la carte est plus bruitée.' },
  touch: { label: 'Toucher', note: 'Une comparaison non douloureuse : le toucher sollicite lui aussi le cortex somatosensoriel et operculo-insulaire.' },
  salience: { label: 'Saillance', note: 'Une comparaison sans douleur : études d’événements saillants, qui captent l’attention. Comparez son chevauchement avec la carte de la douleur.' },
  'pain-touch': { label: 'Douleur vs toucher', note: 'Zones atteintes par la carte de la douleur, par celle du toucher (somesthésie) ou par les deux. Le chevauchement montre où les deux littératures rapportent une activation; il n’indique pas si une zone est sélective pour l’une ou l’autre.' },
  'pain-salience': { label: 'Douleur vs saillance', note: 'Zones atteintes par la carte de la douleur, par celle de la saillance ou par les deux. Chaque littérature est cartographiée séparément : on compare donc où les études rapportent une activation, et non ce que fait une région.' },
  placebo: { label: 'Placebo', note: 'Études qui emploient le mot « placebo », dont beaucoup portent sur l’analgésie placebo.' },
};
export const MAP_VIEWS_FR: Record<string, Fr> = {
  lateral: { label: 'Gauche, face externe' },
  medial: { label: 'Gauche, face interne' },
  top: { label: 'Vue du dessus' },
};

/** Periphery page: transduction modalities. */
export const MODALITIES_FR: Record<string, Fr> = {
  mechanical: { label: 'Mécanique', intro: 'Pression, étirement et toucher.' },
  thermal: { label: 'Thermique', intro: 'Chaleur et froid.' },
  chemical: { label: 'Chimique', intro: 'Irritants et signaux chimiques des lésions et de l’inflammation.' },
  encoding: { label: 'Codage et conduction', intro: 'Les canaux sodiques dépendants du voltage convertissent le courant des transducteurs en potentiels d’action et les conduisent jusqu’à la moelle épinière.' },
};

/** Nociceptor figure: dorsal horn laminae. */
export const LAMINAE_FR: Record<string, Fr> = {
  IIo: { label: 'II externe' },
  IIi: { label: 'II interne' },
};

/** Gate simulator scenarios (qualitative teaching model). */
export const GATE_SCENARIOS_FR: Record<string, Fr> = {
  touch: {
    label: 'Toucher léger', outcome: 'Pas de douleur',
    text: 'Le toucher léger active les fibres Aβ. Celles-ci excitent aussi des interneurones inhibiteurs, qui maintiennent fermée la voie polysynaptique menant des afférences à bas seuil aux neurones de projection de la lame I; le toucher n’est donc pas ressenti comme une douleur.',
  },
  noxious: {
    label: 'Stimulus nocif', outcome: 'Douleur',
    text: 'Les nocicepteurs (fibres C et Aδ) excitent les neurones de projection de la lame I, et le signal atteint le cerveau sous forme de douleur.',
  },
  rubbing: {
    label: 'Nocif + frottement', outcome: 'Moins de douleur',
    text: 'L’ajout d’une entrée Aβ (frottement, vibration, stimulation électrique) recrute des interneurones inhibiteurs qui atténuent l’activité des neurones de projection : le portillon se ferme en partie et la douleur diminue. C’est la prédiction centrale de la théorie du portillon et le fondement de la TENS.',
  },
  allodynia: {
    label: 'Toucher, inhibition perdue', outcome: 'Toucher ressenti comme douloureux',
    text: 'Quand l’inhibition spinale est perdue, comme lorsqu’on supprime les interneurones inhibiteurs chez la souris ou après une lésion nerveuse, l’entrée Aβ atteint les neurones de projection par l’intermédiaire d’interneurones excitateurs, et le toucher léger devient douloureux (allodynie mécanique).',
  },
  hyperalgesia: {
    label: 'Nocif, inhibition perdue', outcome: 'Plus de douleur',
    text: 'Sans les interneurones inhibiteurs qui la limitent normalement, la même entrée nociceptive produit une sortie plus forte (hyperalgésie).',
  },
};

/** Hyperalgesia zones: test stimuli. */
export const HZ_PROBES_FR: Record<string, Fr> = {
  brush: {
    label: 'Pinceau léger',
    text: 'Un effleurement doux, normalement indolore, devient douloureux dans une zone autour de la lésion : c’est l’allodynie mécanique dynamique. La zone s’étend bien au-delà de la peau lésée, ce qui indique une sensibilisation centrale plutôt que des nocicepteurs sensibilisés au site de la lésion.',
  },
  pinprick: {
    label: 'Piqûre',
    text: 'Une piqûre fait plus mal dans la plus grande zone : c’est l’hyperalgésie à la piqûre (ponctuée). Dans la peau environnante non lésée, l’hyperalgésie ne touche que les stimuli mécaniques (hyperalgésie secondaire), un signe de sensibilisation centrale; elle dure plus longtemps que les autres changements, jusqu’à une journée dans ce modèle.',
  },
  heat: {
    label: 'Chaleur',
    text: 'La chaleur fait plus mal seulement au site de la lésion et tout autour (hyperalgésie primaire), là où les nocicepteurs eux-mêmes sont sensibilisés à la chaleur. L’hyperalgésie secondaire de la peau environnante ne s’étend pas à la chaleur.',
  },
};

/** Inflammation figure: source cells and receptor labels. */
export const INFLAMMATION_SOURCES_FR: Record<string, Fr> = {
  tissue: { label: 'Cellules lésées' },
  mast: { label: 'Mastocytes, plaquettes' },
  immune: { label: 'Macrophages' },
  plasma: { label: 'Plasma' },
};
export const RECEPTOR_LABELS_FR: Record<string, Fr> = {
  cytokines: { label: 'R. des cytokines' },
};
