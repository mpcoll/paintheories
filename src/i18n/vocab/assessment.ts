/**
 * French labels for the Pain Assessment vocabularies (src/data/assessment-taxonomy.ts).
 * Keys mirror the English vocabularies; read with vocab(lang, CATEGORIES, CATEGORIES_FR) and so on.
 * Psychometric terms follow French-language usage (fidélité, validité, sensibilité au changement);
 * COSMIN and IMMPACT keep their acronyms.
 */
import type { CATEGORIES, CONSTRUCTS, SETTINGS, POPULATIONS, IMMPACT_DOMAINS, PROPERTY_KINDS, AVAILABILITY, MODEL_MODALITIES, MODEL_TISSUES, MODEL_USES, PARADIGM_FAMILIES } from '../../data/assessment-taxonomy';

type Fr<V> = Partial<Record<keyof V, { label: string; description?: string }>>;

export const CATEGORIES_FR: Fr<typeof CATEGORIES> = {
  'self-report': { label: 'Autoévaluation', description: 'Questionnaires et échelles d’évaluation remplis par la personne qui a de la douleur.' },
  observational: { label: 'Observation', description: 'Échelles remplies par une personne qui observe, pour les personnes incapables de s’autoévaluer.' },
  psychophysical: { label: 'Psychophysique', description: 'Stimulus standardisés et réponses de la personne : seuils, sommation, modulation.' },
  physiological: { label: 'Réflexes et réponses autonomes', description: 'Réponses corporelles à un stimulus douloureux : réflexes nociceptifs, conductance cutanée, fréquence cardiaque, taille de la pupille.' },
  neurophysiological: { label: 'Neurophysiologie', description: 'Enregistrements des réponses des nerfs ou du cerveau.' },
};

export const CONSTRUCTS_FR: Fr<typeof CONSTRUCTS> = {
  intensity: { label: 'Intensité de la douleur', description: 'À quel point ça fait mal.' },
  unpleasantness: { label: 'Désagrément de la douleur', description: 'À quel point la douleur est désagréable ou dérangeante, évalué séparément de son intensité.' },
  quality: { label: 'Qualité de la douleur', description: 'Comment la douleur se ressent (brûlure, élancement, douleur sourde).' },
  interference: { label: 'Fonctionnement et interférence', description: 'Comment la douleur nuit aux activités quotidiennes, au travail et aux rôles.' },
  emotional: { label: 'Fonctionnement émotionnel', description: 'Humeur, détresse et affect lié à la douleur.' },
  cognitive: { label: 'Croyances et adaptation', description: 'Dramatisation, peur du mouvement, sentiment d’efficacité personnelle, acceptation.' },
  symptoms: { label: 'Fardeau des symptômes', description: 'Symptômes somatiques et émotionnels autres que la douleur, comme la fatigue, le mauvais sommeil et les difficultés de concentration.' },
  risk: { label: 'Risque de persistance', description: 'Dépistage pronostique d’une évolution défavorable.' },
  neuropathic: { label: 'Caractéristiques neuropathiques', description: 'Dépistage d’une composante neuropathique.' },
  sensory: { label: 'Profil sensoriel', description: 'Seuils de détection et de douleur, gain ou perte de fonction.' },
  modulation: { label: 'Modulation de la douleur', description: 'Facilitation et inhibition endogènes, comme la sommation temporelle et la modulation conditionnée de la douleur.' },
  nociceptive: { label: 'Réponse physiologique évoquée', description: 'Réponses réflexes, autonomes ou cérébrales évoquées par un stimulus nociceptif.' },
  behaviour: { label: 'Comportement douloureux observé', description: 'Expression faciale, vocalisations, mouvements du corps.' },
  global: { label: 'Amélioration globale', description: 'Évaluation globale du changement par la personne elle-même.' },
};

export const SETTINGS_FR: Fr<typeof SETTINGS> = {
  clinical: { label: 'Clinique', description: 'Évaluation des personnes en soins ou participant à des essais cliniques.' },
  experimental: { label: 'Expérimental', description: 'Mesure des réponses à des stimulus douloureux contrôlés en laboratoire.' },
};

export const POPULATIONS_FR: Fr<typeof POPULATIONS> = {
  healthy: { label: 'Volontaires en bonne santé', description: 'Adultes en bonne santé qui participent à des études en laboratoire.' },
  adults: { label: 'Adultes', description: 'Adultes capables de s’autoévaluer.' },
  children: { label: 'Enfants', description: 'Enfants et adolescents.' },
  'older-adults': { label: 'Personnes âgées', description: 'Personnes âgées, y compris celles qui ont un trouble cognitif léger.' },
  dementia: { label: 'Démence', description: 'Personnes atteintes de démence avancée, incapables de s’autoévaluer.' },
  'critical-care': { label: 'Soins intensifs', description: 'Adultes en état critique, y compris les personnes intubées.' },
  infants: { label: 'Nourrissons', description: 'Nouveau-nés et nourrissons.' },
};

export const IMMPACT_DOMAINS_FR: Fr<typeof IMMPACT_DOMAINS> = {
  pain: { label: 'Douleur', description: 'Intensité de la douleur et autres aspects de la douleur.' },
  physical: { label: 'Fonctionnement physique', description: 'Interférence avec les activités et les rôles.' },
  emotional: { label: 'Fonctionnement émotionnel', description: 'Humeur, dépression et anxiété.' },
  global: { label: 'Évaluation de l’amélioration et de la satisfaction par les personnes participantes', description: 'Évaluation, par les personnes participantes, de leur amélioration et de leur satisfaction à l’égard du traitement.' },
  symptoms: { label: 'Symptômes et effets indésirables', description: 'Effets indésirables et autres symptômes pendant le traitement.' },
  disposition: { label: 'Devenir des personnes participantes', description: 'Par exemple, l’observance du schéma thérapeutique et les motifs d’abandon prématuré.' },
};

export const PROPERTY_KINDS_FR: Fr<typeof PROPERTY_KINDS> = {
  reliability: { label: 'Fidélité', description: 'Constance : cohérence interne, fidélité test-retest, fidélité interjuges.' },
  validity: { label: 'Validité', description: 'Mesure-t-il ce qu’il doit mesurer : validité de contenu, structurelle, de construit et de critère.' },
  responsiveness: { label: 'Sensibilité au changement', description: 'Capacité à détecter un changement au fil du temps.' },
  mic: { label: 'Changement cliniquement important', description: 'Plus petit changement que les personnes jugent important (changement ou différence minimal importants).' },
  cutoff: { label: 'Valeur seuil', description: 'Score servant à classer, avec sa sensibilité et sa spécificité.' },
  norms: { label: 'Valeurs de référence', description: 'Données normatives ou de référence.' },
};

export const AVAILABILITY_FR: Fr<typeof AVAILABILITY> = {
  free: { label: 'Utilisation libre', description: 'Domaine public ou utilisation gratuite en clinique et en recherche.' },
  permission: { label: 'Gratuit avec autorisation', description: 'Gratuit, mais l’équipe qui l’a conçu demande de s’inscrire ou de demander une autorisation.' },
  licensed: { label: 'Sous licence', description: 'Nécessite une licence, qui peut être payante.' },
  method: { label: 'Méthode, sans licence', description: 'Une procédure de test plutôt qu’un instrument propriétaire : aucune licence ne s’applique, mais il faut de l’équipement et du personnel formé.' },
  unclear: { label: 'Conditions à vérifier', description: 'Nous n’avons pas pu confirmer les conditions d’utilisation.' },
};

export const MODEL_MODALITIES_FR: Fr<typeof MODEL_MODALITIES> = {
  heat: { label: 'Chaleur', description: 'Thermode de contact ou chaleur radiante (laser).' },
  cold: { label: 'Froid', description: 'Eau froide ou thermode froide.' },
  mechanical: { label: 'Mécanique', description: 'Pression, piqûre ou étirement.' },
  electrical: { label: 'Électrique', description: 'Courant appliqué à travers la peau ou dans celle-ci.' },
  radiation: { label: 'Ultraviolets', description: 'Irradiation aux ultraviolets B d’une petite surface de peau.' },
  chemical: { label: 'Chimique', description: 'Substances appliquées sur un tissu ou injectées dans celui-ci.' },
  ischemic: { label: 'Ischémique', description: 'Débit sanguin restreint pendant l’exercice.' },
  exercise: { label: 'Exercice', description: 'Exercice inhabituel qui laisse le muscle endolori.' },
  visceral: { label: 'Viscéral', description: 'Distension ou stimulation chimique d’organes creux.' },
};

export const MODEL_TISSUES_FR: Fr<typeof MODEL_TISSUES> = {
  skin: { label: 'Peau', description: 'Douleur cutanée.' },
  muscle: { label: 'Muscle et tissus profonds', description: 'Douleur somatique profonde provenant des muscles, des fascias, des tendons ou des os.' },
  viscera: { label: 'Viscères', description: 'Douleur provenant des organes internes.' },
};

export const MODEL_USES_FR: Fr<typeof MODEL_USES> = {
  phasic: { label: 'Douleur brève (phasique)', description: 'Stimulus courts, d’une durée de quelques secondes ou moins.' },
  tonic: { label: 'Douleur soutenue (tonique)', description: 'Douleur qui dure des minutes, plus proche de la douleur clinique persistante.' },
  sensitization: { label: 'Sensibilisation', description: 'Hyperalgésie et allodynie induites, qui durent de quelques minutes à quelques jours.' },
  modulation: { label: 'Modulation endogène', description: 'Utilisé comme stimulus conditionnant ou pour sonder l’inhibition et la facilitation.' },
};

export const PARADIGM_FAMILIES_FR: Fr<typeof PARADIGM_FAMILIES> = {
  expectation: { label: 'Attentes et suggestion', description: 'La douleur change en raison de ce que l’on dit à la personne ou de ce qu’on l’amène à anticiper.' },
  conditioning: { label: 'Apprentissage associatif', description: 'La douleur ou la peur change après que des indices ou des contextes ont été associés à la douleur ou à son soulagement.' },
  instrumental: { label: 'Apprentissage instrumental et soulagement', description: 'Des actions sont renforcées par le soulagement de la douleur, ou les déclarations de douleur par leurs conséquences.' },
  emotion: { label: 'Émotion et humeur', description: 'La douleur change avec l’état émotionnel induit par des images, de la musique, des odeurs ou une menace.' },
  social: { label: 'Contexte social', description: 'La douleur change après l’observation d’autres personnes ou en présence de proches.' },
  attention: { label: 'Attention', description: 'La douleur change quand l’attention est dirigée vers elle ou détournée d’elle.' },
};
