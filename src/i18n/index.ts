/**
 * Interface languages. English is served at /, French (Quebec usage, OQLF conventions) at /fr/.
 * Pages without a French version render the English page at the French URL (Astro i18n fallback),
 * so every page must take its interface strings from `t(lang, key)` and its language from `getLang`.
 */
export type Lang = 'en' | 'fr';
export const LANGS: Lang[] = ['en', 'fr'];

export const getLang = (astro: { currentLocale?: string | undefined }): Lang => (astro.currentLocale === 'fr' ? 'fr' : 'en');

/** Path without the /fr prefix, e.g. "/fr/theories/" -> "/theories/". */
export const stripLang = (path: string) => path.replace(/^\/fr(\/|$)/, '/');
/** The same page in the other language. */
export const switchPath = (path: string, to: Lang) => (to === 'fr' ? `/fr${stripLang(path)}` : stripLang(path));

const UI = {
  en: {
    'nav.theories': 'Theories', 'nav.biology': 'Biology', 'nav.conditions': 'Conditions', 'nav.treatments': 'Treatments',
    'nav.assessment': 'Assessment', 'nav.philosophy': 'Philosophy', 'nav.history': 'History', 'nav.references': 'References',
    'nav.search': 'Search', 'nav.about': 'About', 'nav.main': 'Main',
    'mod.theories': 'Pain Theories', 'mod.biology': 'Pain Biology', 'mod.conditions': 'Pain Conditions', 'mod.treatments': 'Pain Treatments',
    'mod.assessment': 'Pain Assessment', 'mod.philosophy': 'Pain Philosophy', 'mod.history': 'Pain History',
    'sub.overview': 'Overview', 'sub.allTheories': 'All theories', 'sub.map': 'Map', 'sub.timeline': 'Timeline', 'sub.compare': 'Compare',
    'sub.evidence': 'Evidence', 'sub.gaps': 'Gaps', 'sub.evidenceMap': 'Evidence map', 'sub.guidelines': 'Guidelines',
    'sub.readingEvidence': 'Reading the evidence', 'sub.coreOutcomes': 'Core outcomes', 'sub.meaningfulChange': 'Meaningful change',
    'sub.painModels': 'Pain models', 'sub.paradigms': 'Paradigms', 'sub.psychophysics': 'Psychophysics', 'sub.eeg': 'EEG',
    'sub.questions': 'Questions', 'sub.definingPain': 'Defining pain', 'sub.cases': 'Cases and positions', 'sub.glossary': 'Glossary',
    'sub.reading': 'Reading paths', 'sub.prevalence': 'Prevalence', 'sub.icd': 'ICD-11', 'sub.mechanisms': 'Mechanisms',
    'sub.crosswalk': 'Crosswalk', 'sub.circuits': 'Pain circuits', 'sub.periphery': 'Nociceptors & gate', 'sub.sensitization': 'Sensitization',
    'sub.imaging': 'Neuroimaging', 'sub.brainImaging': 'Brain imaging', 'sub.eras': 'Eras', 'sub.people': 'People',
    'theme.toggle': 'Toggle colour theme', 'theme.title': 'Toggle light/dark',
    'lang.switch': 'Français', 'lang.switchShort': 'FR', 'lang.switchLabel': 'Lire cette page en français',
    'footer.about': 'An open, structured portal on pain science: theories, mechanisms and the evidence behind them. Content <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, code MIT.',
    'footer.links': 'Footer', 'footer.data': 'Download the data', 'footer.cite': 'How to cite', 'footer.report': 'Report an error', 'footer.source': 'Source on GitHub',
    'footer.credit': 'An initiative of the <a href="https://painlearninglab.ca">Pain and Learning Lab</a> at Université Laval (<a href="https://painlearninglab.ca">painlearninglab.ca</a>)',
    'tr.untranslated': 'This page has not been translated into French yet; the content is shown in English.',
    'review.stub': 'Stub: only the basic facts are filled in.', 'review.draft': 'Draft: not yet reviewed by a domain expert.',
    'review.report': 'Spotted an error?', 'review.reportLink': 'Report it on GitHub',
    'tr.draft': 'Translation: draft, not yet reviewed.',
    'tr.stale': 'The English page has been updated since this translation was made.',
  },
  fr: {
    'nav.theories': 'Théories', 'nav.biology': 'Biologie', 'nav.conditions': 'Conditions', 'nav.treatments': 'Traitements',
    'nav.assessment': 'Évaluation', 'nav.philosophy': 'Philosophie', 'nav.history': 'Histoire', 'nav.references': 'Références',
    'nav.search': 'Recherche', 'nav.about': 'À propos', 'nav.main': 'Navigation principale',
    'mod.theories': 'Théories de la douleur', 'mod.biology': 'Biologie de la douleur', 'mod.conditions': 'Conditions douloureuses',
    'mod.treatments': 'Traitements de la douleur', 'mod.assessment': 'Évaluation de la douleur', 'mod.philosophy': 'Philosophie de la douleur',
    'mod.history': 'Histoire de la douleur',
    'sub.overview': 'Survol', 'sub.allTheories': 'Toutes les théories', 'sub.map': 'Carte', 'sub.timeline': 'Chronologie', 'sub.compare': 'Comparer',
    'sub.evidence': 'Données probantes', 'sub.gaps': 'Lacunes', 'sub.evidenceMap': 'Carte des données probantes', 'sub.guidelines': 'Lignes directrices',
    'sub.readingEvidence': 'Lire les données probantes', 'sub.coreOutcomes': 'Critères de jugement essentiels', 'sub.meaningfulChange': 'Changement cliniquement important',
    'sub.painModels': 'Modèles de douleur', 'sub.paradigms': 'Paradigmes', 'sub.psychophysics': 'Psychophysique', 'sub.eeg': 'EEG',
    'sub.questions': 'Questions', 'sub.definingPain': 'Définir la douleur', 'sub.cases': 'Cas et positions', 'sub.glossary': 'Glossaire',
    'sub.reading': 'Parcours de lecture', 'sub.prevalence': 'Prévalence', 'sub.icd': 'CIM-11', 'sub.mechanisms': 'Mécanismes',
    'sub.crosswalk': 'Correspondances', 'sub.circuits': 'Circuits de la douleur', 'sub.periphery': 'Nocicepteurs et portillon',
    'sub.sensitization': 'Sensibilisation', 'sub.imaging': 'Neuroimagerie', 'sub.brainImaging': 'Imagerie cérébrale', 'sub.eras': 'Époques', 'sub.people': 'Personnes',
    'theme.toggle': 'Changer le thème de couleur', 'theme.title': 'Mode clair ou sombre',
    'lang.switch': 'English', 'lang.switchShort': 'EN', 'lang.switchLabel': 'Read this page in English',
    'footer.about': 'Un portail ouvert et structuré sur la science de la douleur : théories, mécanismes et données probantes. Contenu sous licence <a href="https://creativecommons.org/licenses/by/4.0/deed.fr">CC BY 4.0</a>, code sous licence MIT.',
    'footer.links': 'Pied de page', 'footer.data': 'Télécharger les données', 'footer.cite': 'Comment citer', 'footer.report': 'Signaler une erreur', 'footer.source': 'Code source sur GitHub',
    'footer.credit': 'Une initiative du <a href="https://painlearninglab.ca">Pain and Learning Lab</a> de l’Université Laval (<a href="https://painlearninglab.ca">painlearninglab.ca</a>)',
    'tr.untranslated': 'Cette page n’est pas encore traduite en français; le contenu est présenté en anglais.',
    'review.stub': 'Ébauche : seuls les faits de base sont présentés.', 'review.draft': 'Version préliminaire : pas encore révisée par une ou un spécialiste.',
    'review.report': 'Vous avez repéré une erreur?', 'review.reportLink': 'Signalez-la sur GitHub',
    'tr.draft': 'Traduction : version préliminaire, pas encore révisée.',
    'tr.stale': 'La page anglaise a été mise à jour depuis cette traduction; consultez-la pour la version la plus récente.',
  },
} as const;

export type UIKey = keyof (typeof UI)['en'];
export const t = (lang: Lang, key: UIKey): string => (lang === 'fr' ? frTypo(UI.fr[key] ?? UI.en[key]) : UI.en[key]);

/** Pick a value from an inline { en, fr } pair, falling back to English. */
export const pick = <T>(lang: Lang, v: { en: T; fr?: T }): T => (lang === 'fr' && v.fr !== undefined ? v.fr : v.en);

/** Inline bilingual string for pages: tr(lang)('English', 'Français'). */
export const tr = (lang: Lang) => (en: string, fr: string) => (lang === 'fr' ? frTypo(fr) : en);

/** OQLF typography: non-breaking space before a colon and inside guillemets (none before ; ! ?). */
export const frTypo = (s: string) => s.replace(/ :/g, '\u00a0:').replace(/« /g, '«\u00a0').replace(/ »/g, '\u00a0»');

/** French number formatting (space as thousands separator, comma decimal). */
export const fmtNum = (lang: Lang, n: number) => n.toLocaleString(lang === 'fr' ? 'fr-CA' : 'en-CA');

type VEntry = { label: string; description?: string; [k: string]: unknown };
/**
 * Localised lookup for a controlled vocabulary. The English vocabularies in src/data/*taxonomy*.ts stay
 * the single source of keys; French labels live in src/i18n/vocab/<module>.ts as partial maps.
 *   const D = vocab(lang, DOMAINS, DOMAINS_FR);  D('cognitive').label
 */
export const vocab =
  <V extends Record<string, VEntry>>(lang: Lang, en: V, fr?: Partial<Record<keyof V, { label: string; description?: string; [k: string]: unknown }>>) =>
  (k: keyof V): V[keyof V] => {
    const f = lang === 'fr' ? fr?.[k] : undefined;
    if (!f) return en[k];
    const out: Record<string, unknown> = { ...en[k] };
    for (const [key, v] of Object.entries(f)) out[key] = typeof v === 'string' ? frTypo(v) : v;
    return out as V[keyof V];
  };
