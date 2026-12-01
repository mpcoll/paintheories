---
title: Can pain be known from outside?
short: Knowing pain from outside
order: 5
area: knowledge
summary: Pain is a personal experience, yet clinicians, researchers and courts must judge whether and how much someone hurts. Is the person's report the reference standard, can observed behaviour or brain measures complement it, are brain-based "pain detectors" ready for clinical or legal use, and is the other person's pain hidden at all? The answers decide what a pain measure can be validated against.
positions:
  - id: self-report
    name: Self-report as the reference standard
    claim: Pain is a personal experience, so the person's own report is the primary evidence about it; other measures are validated against reports and do not replace them.
    proponents: [raja2020, davis2017]
    for:
      - text: The notes to the IASP definition state that "A person's report of an experience as pain should be respected."
        refs: [raja2020]
      - text: The IASP definition task force cites a consensus that brain imaging, while it may advance understanding of pain mechanisms and treatment, is not a replacement for the verbal report of pain in humans.
        refs: [raja2020, davis2017]
    against:
      - text: Self-report is not available from infants, young children, people with intellectual disabilities or brain damage, or seniors with dementia; it is also under voluntary control and so more open to purposeful distortion than automatic expressive behaviour.
        refs: [hadjistavropoulos2002]
      - text: The same IASP notes add that verbal description is only one of several behaviours that express pain, and that inability to communicate does not negate the possibility of pain, so a report cannot be a necessary condition.
        refs: [raja2020]
  - id: observation
    name: Observed expression complements report
    claim: Pain is encoded in expressive behaviour as well as in words; observational measures, especially of the face, index pain when self-report is unavailable and add information even when it is available.
    proponents: [hadjistavropoulos2002, craig2009]
    theory: social-communication-model
    for:
      - text: Observational measures capture automatic expressive behaviour that is less subject to purposeful distortion than self-report; the authors conclude that both kinds of measure are essential because each contributes unique information.
        refs: [hadjistavropoulos2002]
      - text: In 42 people with dementia and 54 controls, facial responses to pressure pain were increased in the patients, were closely related to stimulus intensity and remained typical of pain, while the capacity to give self-report ratings was diminished.
        refs: [kunz2007]
    against:
      - text: Automatic expressive behaviour may be harder for observers to decode.
        refs: [hadjistavropoulos2002]
      - text: Across 29 studies, self-reported pain intensity and directly observed pain behaviour were only moderately associated (z = 0.26), more strongly in acute pain (z = 0.35), so the two cannot simply stand in for each other.
        refs: [labus2003]
  - id: neural-markers
    name: Neural markers can complement report
    claim: Brain measures validated against reports, in new people and against carefully matched control conditions, can complement self-report and may inform judgements when it is unavailable.
    proponents: [wager2013, woo2017, hu2019, huang2013]
    for:
      - text: An fMRI signature separated painful heat from non-painful warmth, pain anticipation and pain recall with 94% sensitivity and specificity or more, and its response was strongly reduced by remifentanil.
        refs: [wager2013]
      - text: Laser-evoked gamma oscillations tracked pain within people and also across 96 people, whereas evoked potentials tracked it only within people; gamma did not track intensity ratings of equally salient non-nociceptive stimuli in 107 others.
        refs: [hu2019]
      - text: Single-trial EEG decoding was motivated as a complement to self-report for people who cannot give it, such as patients with disorders of consciousness.
        refs: [huang2013]
    against:
      - text: Inferring pain from activity in a region (reverse inference) is only as strong as that region's selectivity for pain.
        refs: [poldrack2006]
        replies:
          - text: Woo and colleagues argue that predictive models reverse the direction of inference of conventional brain mapping, using patterns across many regions to predict a mental state or clinical outcome, and that testing them in new, out-of-sample individuals gives valid estimates of their diagnostic value.
            refs: [woo2017b]
      - text: Two people with congenital insensitivity to pain showed fMRI responses to noxious stimuli that did not differ from those of controls, although they felt no pain.
        refs: [salomons2016]
      - text: Prediction across people is harder than within a person; in one laser study, low versus high pain was classified with 86.3% accuracy within individuals and 80.3% across individuals, and between-person correlations for the gamma marker were about 0.2 to 0.3.
        refs: [huang2013, hu2019]
  - id: not-ready
    name: Brain-based pain detectors are not ready for use
    claim: Brain imaging tests for pain are in a discovery phase; using them to support or dispute an individual's claim of pain, in effect as a pain lie detector, is not warranted.
    proponents: [davis2017, mouraux2018]
    for:
      - text: An IASP presidential task force proposed standards of evidence that any brain imaging measure must meet before clinical or legal use, noted that admissibility depends on laws that vary between jurisdictions, and concluded that using imaging findings to support or dispute a claim of chronic pain is not warranted.
        refs: [davis2017]
      - text: Most brain responses observed when pain is present can also be observed when it is absent, including responses to salient non-painful stimuli and in patients with congenital analgesia; the clinical utility of current pain biomarkers from functional neuroimaging appears to be overstated.
        refs: [mouraux2018]
    against:
      - text: Multivariate signatures can be tested for specificity directly; the fMRI pain signature separated physical pain from social rejection with 85% sensitivity and 73% specificity, and with 95% accuracy in a forced choice.
        refs: [wager2013]
        replies:
          - text: Mouraux and Iannetti reply that the signature's control conditions differed from the painful ones in more than pain, being less salient, less behaviourally relevant or not somatic, so it might be selective for salient somatic stimuli whether or not they are painful; they add that it did not predict changes in pain produced by cognitive self-regulation.
            refs: [mouraux2018]
  - id: criterial
    name: Pain is expressed, not hidden
    claim: Knowledge of another person's pain is not an inference from outward signs to a hidden inner object; the concept of pain is tied to its expression in behaviour, and others often know when someone is in pain.
    proponents: [wittgenstein2009]
    for:
      - text: Wittgenstein's private language argument targets the idea of words referring to what only the speaker can know; natural sensation language is not private, because sensations are expressed.
        refs: [candlish2019]
      - text: On Wright's reading, satisfied behavioural criteria make the claim that another is in pain reasonable, though defeasible by further evidence; on perceptual readings, McDowell holds that one can literally perceive pain in another's face or behaviour rather than infer it.
        refs: [avramides2023]
    against:
      - text: Cavell, himself a reader of Wittgenstein, holds that knowing that the criteria for pain are satisfied does not touch the question of whether the other really feels anything, so criteria alone do not answer the sceptic.
        refs: [avramides2023]
      - text: Some commentators have claimed that the argument commits Wittgenstein to behaviourism or verificationism.
        refs: [candlish2019]
tests:
  - text: Validate any marker against reports in people it was not trained on, and against salient but non-painful control conditions, before reading it as a measure of pain.
    refs: [davis2017, mouraux2018, hu2019]
  - text: Separate within-person from between-person prediction. Tracking changes in one person's pain does not show that a model can rank or classify a new person; see the decoding section of the EEG page.
    refs: [huang2013, hu2019]
  - text: Look for cases where report, behaviour and brain measures diverge, such as congenital insensitivity to pain or disorders of consciousness, and ask which measure each view treats as decisive.
    refs: [salomons2016, boly2008]
  - text: Test reverse inferences by asking how selective a region or pattern is for pain across many tasks, not only whether it responds to pain.
    refs: [poldrack2006, lieberman2015, wager2016]
theories: [social-communication-model, salience-detection-account]
mechanisms: [pain-communication, distributed-brain-network]
instruments: [numeric-rating-scale, facial-expression-of-pain, painad, laser-evoked-potentials]
pages:
  - label: Decoding pain from EEG
    path: assessment/eeg/#decoding
  - label: Reverse inference and brain signatures (Neuroimaging)
    path: biology/imaging/#meaning
  - label: Pain Assessment
    path: assessment/
  - label: Defining pain
    path: philosophy/definition/
references: [davis2017, mouraux2018, hadjistavropoulos2002, avramides2023, candlish2019]
review: draft
updated: 2026-12-01
---

## The question

Only the person in pain feels it, yet others must judge it: a nurse choosing analgesia, a researcher scoring a trial, a court weighing a claim. The IASP notes say that a person's report of pain should be respected, and also that inability to communicate does not negate the possibility of pain [@raja2020]. Between those two notes lies the question of this page. What, besides the report, can tell us about another's pain, and can anything outrank the report?

## Why it matters for pain science

Every pain measure is validated against something. PAINAD scores, for people with advanced dementia who cannot report their pain, were validated against another observational scale and against change after as-needed pain medication [@warden2003]; brain signatures are trained and tested against ratings [@wager2013]. If the report is the reference standard, a brain marker can at best agree with it; if expression or brain activity can carry independent evidence, a marker might sometimes inform judgements the report cannot.

Two methodological points recur. First, reverse inference: activity in a "pain region" indicates pain only to the extent that the region is selective for pain [@poldrack2006], and typical pain-evoked responses occur in people who feel no pain [@salomons2016]. Second, the level of prediction: a measure can follow changes in one person's pain while failing to rank different people, so within-person and between-person validation answer different questions [@huang2013; @hu2019].

## Teaching notes

- Ask students what each position would count as a decisive test of a new pain marker, and against what reference.
- The IASP task force statement on brain imaging is the clearest current guidance on clinical and legal use [@davis2017]; compare it with the specificity results of the fMRI signature [@wager2013].
- The decoding section of the EEG page shows with simulated data why decoding works within people but much less well across them.
- For the philosophical background on other minds, read the encyclopedia entries rather than isolated quotations [@avramides2023; @candlish2019].
