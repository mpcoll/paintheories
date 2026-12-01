---
title: Is social pain really pain?
short: Social pain
order: 4
area: nature
summary: Rejection, exclusion and loss are said to "hurt", and some brain imaging studies find overlap with physical pain. Is social pain a kind of pain that shares its mechanisms, a distinct state that recruits some of the same general-purpose systems, or a family of emotions that we describe in the language of pain?
positions:
  - id: overlap
    name: Shared pain system (social pain overlap)
    claim: Social exclusion is experienced as painful because reactions to rejection are mediated by aspects of the physical pain system, which was co-opted during evolution to protect social bonds.
    proponents: [macdonald2005, eisenberger2003, eisenberger2012]
    theory: social-pain-overlap
    for:
      - text: During exclusion in a virtual ball-tossing game, anterior cingulate activity was higher than during inclusion and correlated with self-reported distress.
        refs: [eisenberger2003]
      - text: Acetaminophen taken daily for 3 weeks reduced daily reports of social pain compared with placebo, and reduced responses to social rejection in dorsal anterior cingulate and anterior insula.
        refs: [dewall2010]
      - text: When people who had recently gone through an unwanted break-up viewed their ex-partner's photograph, secondary somatosensory cortex and dorsal posterior insula were active, regions also active during painful heat in the same individuals.
        refs: [kross2011]
      - text: A large-scale reverse-inference analysis of Neurosynth data concluded that the best psychological description of dorsal anterior cingulate function is related to pain, not to executive, conflict or salience processing.
        refs: [lieberman2015]
    against:
      - text: Multivariate classifiers trained on pain and on rejection each performed at chance on the other, and the two representations were uncorrelated within the dorsal anterior cingulate.
        refs: [woo2014]
      - text: The regions said to show overlap respond to many salient events, so pain cannot be inferred from their activation.
        refs: [iannetti2013]
        replies:
          - text: Eisenberger replies that a key salience study did not ask participants how painful or distressing the stimuli were, so salience may explain no variance beyond self-reported pain, and that a priori predictions of the salience view are not supported; for example, viewing pictures of a significant other during physical pain reduced dorsal anterior cingulate and anterior insula activity compared with viewing pictures of objects.
            refs: [eisenberger2015]
      - text: Wager and colleagues disputed that the reverse-inference analysis could show the dorsal anterior cingulate to be selective for pain.
        refs: [wager2016]
        replies:
          - text: 'Lieberman and colleagues replied that hit rate-adjusted effects and posterior probabilities with fair priors favour pain: across dorsal anterior cingulate voxels the average posterior probability was 0.68 for pain and 0.32 for the other terms, and 86% of voxels had higher posterior probabilities for pain than for each other term, including executive, conflict and salience.'
            refs: [lieberman2016]
  - id: separate
    name: Separate representations in shared regions
    claim: Physical pain and social rejection activate some of the same regions at the gross anatomical level, but they rely on distinct fine-grained neural representations. Rejection involves its own affective representations rather than co-opting pain circuitry.
    proponents: [woo2014]
    for:
      - text: In 60 participants, fMRI pattern classifiers discriminated painful heat from warmth with 92% accuracy and ex-partner from friend photographs with 80% accuracy in new individuals; each classifier performed at chance on the other condition, and the two patterns showed distinct functional connectivity in a separate resting-state data set.
        refs: [woo2014]
    against:
      - text: When rejection is intense, it activates regions that support the sensory components of pain, and activation in these regions was highly diagnostic of physical pain in a database of over 500 studies.
        refs: [kross2011]
  - id: nonspecific
    name: Shared salience systems, not shared pain
    claim: The overlap lies in general-purpose systems that detect and respond to salient and threatening events, not in pain-specific ones. Physical pain can be distinguished from other states of distress, and imaging overlap does not show that social distress is physically painful.
    proponents: [iannetti2013]
    theory: salience-detection-account
    for:
      - text: Brain responses commonly presumed to form a "pain matrix" are largely unspecific to pain.
        refs: [iannetti2013, legrain2011]
      - text: fMRI responses to brief nociceptive stimuli were largely explained by multimodal activity, also elicited by auditory, visual and non-nociceptive touch stimuli and scaling with their salience, plus somatosensory but not nociceptive-specific activity.
        refs: [mouraux2011]
    against:
      - text: Lieberman and Eisenberger's reverse-inference analysis favoured pain over salience processing as the best description of dorsal anterior cingulate function.
        refs: [lieberman2015]
        replies:
          - text: Wager and colleagues, Iannetti among them, replied that the analysis compared Z-scores rather than making a valid reverse inference with Bayes' rule, that only a small minority of dorsal anterior cingulate neurons are pain-related, and that by their estimate a study activating the region is about 12% likely to be about physical pain, on a par with language, emotion, attention and memory.
            refs: [wager2016]
  - id: not-a-pain-type
    name: Social pain is not a type of pain
    claim: Social pain, the emotional reaction to the perceived loss or devaluation of desired relationships, covers grief, jealousy, heartbreak, rejection and hurt feelings. The evidence offered so far does not show that this family of emotions is a type of pain.
    proponents: [corns2014b]
    for:
      - text: Corns identifies four lines of evidence offered for the social pain posit and argues that each provides only inadequate support, taken individually or together.
        refs: [corns2014b]
    against:
      - text: Proponents argue that the overlap is not only verbal, because social and physical pain show two-way links, for example people more sensitive to one are more sensitive to the other.
        refs: [eisenberger2012, eisenberger2006]
tests:
  - text: Do pain and rejection share fine-grained neural patterns, not only regions? Multivariate pattern analysis of both in the same people is a direct test.
    refs: [woo2014, kross2011]
  - text: Is the activity specific to pain? Matched salient but non-painful control conditions, and reverse inference with known selectivity, are needed before activation is read as pain.
    refs: [iannetti2013, lieberman2015, wager2016]
  - text: Do analgesics reduce social pain, and do social factors change physical pain, in larger and preregistered studies? Replication would test the behavioural evidence for overlap.
    refs: [dewall2010, eisenberger2006]
  - text: The IASP defines pain as an experience associated with, or resembling that associated with, actual or potential tissue damage; whether hurt feelings meet that condition is a conceptual question the definition leaves open.
    refs: [raja2020]
theories: [social-pain-overlap, salience-detection-account, three-dimensional-model, evolutionary-account]
mechanisms: [distributed-brain-network]
pages:
  - label: Neuroimaging (what an activation means)
    path: biology/imaging/
  - label: Defining pain
    path: philosophy/definition/
references: [corns2014b, iannetti2013, eisenberger2012, woo2014]
review: draft
updated: 2026-12-01
---

## The question

People say that rejection hurts and that grief is painful. Since 2003, brain imaging studies have reported that social exclusion activates regions also active during physical pain [@eisenberger2003], and the social pain overlap theory proposes that the physical pain system was co-opted to protect social bonds [@macdonald2005]. Critics argue that the overlap is in unspecific systems [@iannetti2013] or only at the level of gross anatomy [@woo2014]. Corns asks the philosophical question directly: whether social pain is pain at all [@corns2014b].

## Why it matters for pain science

The answer decides whether findings about social pain can be counted as findings about pain, and whether pain treatments should be expected to relieve social distress. It is also a test case for reverse inference: reading "pain" from activation in a region is only as good as that region's selectivity [@iannetti2013; @lieberman2015; @wager2016].

## More than a metaphor?

Three things are often run together: the words we use ("hurt feelings"), the experiences themselves, and the neural mechanisms. Overlap in one does not show overlap in the others. Woo and colleagues found shared regions but separate patterns [@woo2014], while Kross and colleagues found overlap even in sensory regions when rejection was intense [@kross2011]. Corns argues that the case for treating these emotions as a type of pain has not been made [@corns2014b].

## Teaching notes

- A clear example of the difference between overlapping activation and a shared representation.
- Ask what evidence would show that rejection is pain rather than another aversive state that uses some of the same circuits.
- Read the 2015 reverse-inference paper and the reply together [@lieberman2015; @wager2016], then try the reverse-inference demonstration on the imaging page.
