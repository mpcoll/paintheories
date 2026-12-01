/**
 * Definitions of pain, quoted exactly from their sources (/philosophy/definition/).
 * IASP texts and the task-force rationale come from Raja et al. 2020 (Pain 161:1976-1982, PMC7680716).
 * Williams & Craig 2016, Cohen et al. 2018 and Aydede 2019 are quoted as they appear in Raja et al. 2020
 * (text and Table 1), with their own references.
 */

export type Definition = { id: string; label: string; year: number; text: string; refs: string[]; note?: string; official?: boolean };

export const DEFINITIONS: Definition[] = [
  { id: 'iasp1979', label: 'IASP 1979', year: 1979, official: true, refs: ['raja2020'], text: 'An unpleasant sensory and emotional experience associated with actual or potential tissue damage, or described in terms of such damage.' },
  { id: 'wc2016', label: 'Williams & Craig 2016', year: 2016, refs: ['williams2016b', 'raja2020'], text: 'A distressing experience associated with actual or potential tissue damage with sensory, emotional, cognitive and social components.' },
  { id: 'cohen2018', label: 'Cohen et al. 2018', year: 2018, refs: ['cohen2018', 'raja2020'], text: "Pain is a mutually recognizable somatic experience that reflects a person's apprehension of threat to their bodily or existential integrity." },
  { id: 'aydede2019', label: 'Aydede 2019', year: 2019, refs: ['aydede2019', 'raja2020'], note: 'As summarised in Raja et al. 2020, Table 1.', text: 'An unpleasant sensory and emotional experience that paradigmatically results from actual or potential tissue damage or is of the same kind or similar to such an experience.' },
  { id: 'iasp2019', label: 'IASP task force proposal 2019', year: 2019, refs: ['raja2020'], note: 'Published for public consultation, August to September 2019.', text: 'An aversive sensory and emotional experience typically caused by, or resembling that caused by, actual or potential tissue injury.' },
  { id: 'iasp2020', label: 'IASP 2020', year: 2020, official: true, refs: ['raja2020'], text: 'An unpleasant sensory and emotional experience associated with, or resembling that associated with, actual or potential tissue damage.' },
];

/** The six notes that accompany the 2020 definition, and the etymology (Raja et al. 2020). */
export const NOTES_2020 = [
  'Pain is always a personal experience that is influenced to varying degrees by biological, psychological, and social factors.',
  'Pain and nociception are different phenomena. Pain cannot be inferred solely from activity in sensory neurons.',
  'Through their life experiences, individuals learn the concept of pain.',
  "A person's report of an experience as pain should be respected.*",
  'Although pain usually serves an adaptive role, it may have adverse effects on function and social and psychological well-being.',
  'Verbal description is only one of several behaviors to express pain; inability to communicate does not negate the possibility that a human or a non-human animal experiences pain.',
];
export const ETYMOLOGY = 'Middle English, from Anglo-French peine (pain, suffering), from Latin poena (penalty, punishment), in turn from Greek poinē (payment, penalty, recompense).';
export const FOOTNOTE = '* The Declaration of Montréal, a document developed during the First International Pain Summit on September 3, 2010, states that "Access to pain management is a fundamental human right."';

/** What changed between 1979 and 2020, and the reasons the task force gave (Raja et al. 2020). */
export const CHANGES = [
  {
    phrase: '"described in terms of such damage" removed',
    why: 'The phrase implies a requirement for verbal communication. Alternatives were debated ("expressed", "perceived", "interpreted", "inferred", "apprehended"); an early preference for "perceived as such damage" was criticised as potentially excluding the very groups the revision meant to include: neonates, people with severe developmental and intellectual disabilities, and most non-human animals.',
  },
  {
    phrase: '"unpleasant" kept after trying "aversive"',
    why: 'The 2019 proposal used "aversive" because it may apply equally to humans and animals. After the public consultation the task force reverted to the simpler "unpleasant", likely to be more easily understood by a broad audience.',
  },
  {
    phrase: '"associated with" kept after trying "typically caused by"',
    why: '"Typically caused by" was considered to clarify the link between tissue damage and pain. Partly because feedback asked for less emphasis on tissue injury, it was reverted to "associated with", which does not imply a direct cause-and-effect relationship.',
  },
  {
    phrase: '"or resembling that associated with" added',
    why: 'Pain can occur without tissue damage, but the definition keeps a reference to tissue injury to distinguish pain from other aversive experiences such as nausea, itch and dizziness.',
  },
  {
    phrase: 'Notes rewritten as six bullets, with etymology',
    why: 'Premises agreed by the task force: the definition should apply to acute and chronic pain and to all conditions regardless of pathophysiology; it should apply to humans and non-human animals; and pain should be defined, whenever possible, from the perspective of the one experiencing it rather than an external observer.',
  },
];
