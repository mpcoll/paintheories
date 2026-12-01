/**
 * Vocabularies for the Pain Philosophy module (/philosophy/).
 * Debates are question-led: positions with named defenders, arguments for and against,
 * cases that test them, and what evidence could bear on the question.
 */

type Vocab = Record<string, { label: string; description: string }>;

export const PHIL_AREAS = {
  nature: { label: 'Nature of pain', description: 'What pain is, and how its sensory and affective sides relate.' },
  value: { label: 'Value', description: 'Whether and why pain is bad.' },
  location: { label: 'Body and location', description: 'Where pain is, and how it relates to the body.' },
  knowledge: { label: 'Knowledge and measurement', description: 'How pain can be known by others and measured.' },
  'moral-status': { label: 'Who can feel pain', description: 'Which beings can feel pain, and how we could tell.' },
  ethics: { label: 'Ethics', description: 'What we owe people and animals in pain, and whose pain is believed.' },
  traditions: { label: 'Traditions', description: 'How religious, philosophical and cultural traditions have understood pain and suffering.' },
} as const satisfies Vocab;

export const CASE_KINDS = {
  clinical: { label: 'Clinical', description: 'Observed in patients.' },
  experimental: { label: 'Experimental', description: 'Produced in the laboratory.' },
  thought: { label: 'Thought experiment', description: 'An imagined case used to test a view.' },
  everyday: { label: 'Everyday', description: 'A common experience.' },
} as const satisfies Vocab;

/** How well a position handles a case, as argued in the literature. */
export const FITS = {
  fits: { label: 'Accommodates', description: 'The position explains the case without extra assumptions.' },
  strained: { label: 'Needs extra assumptions', description: 'The position can handle the case, but only with added claims its critics dispute.' },
  counter: { label: 'Counterexample', description: 'The case is offered as a counterexample to the position.' },
} as const satisfies Vocab;
