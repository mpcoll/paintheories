---
title: Nociceptive flexion reflex
short: NFR
aliases: [RIII reflex, Lower limb flexion reflex, Nociceptive withdrawal reflex]
summary: A spinal withdrawal reflex evoked by electrical stimulation of the sural nerve and recorded with EMG from the biceps femoris. Its late RIII component is carried by nociceptive Aδ fibres; its threshold corresponds to the pain threshold, so it is used to study spinal nociception and its modulation.
category: physiological
constructs: [nociceptive]
populations: [healthy, adults]
settings: [experimental]
format:
  time: Several minutes for a threshold (one ascending series or repeated staircases), longer for modulation protocols
  scale: Reflex threshold in mA, or reflex size (EMG activity in the RIII window, often as a standardised z score), at the biceps femoris after sural nerve stimulation
properties:
  - kind: validity
    value: "The threshold of the RIII reflex has been shown to correspond to the pain threshold and the size of the reflex to be related to the level of pain perception. As stated in EFNS guidelines, it is the most widely used nociceptive reflex and appears to be the most reliable in the assessment of treatment efficacy (narrative review)."
    population: Review of human studies
    refs: [sandrini2005]
  - kind: validity
    value: Of 13 scoring criteria for detecting the reflex, standardised peak (NFR interval peak z score) and mean (NFR interval z score) biceps femoris EMG activity were accurate and reliable criteria for defining NFR threshold, replicated in an independent sample. Graphs of sensitivity and specificity across cut-points are provided because cut-points may need adjusting for different designs.
    population: Two studies in independent samples of human participants
    refs: [rhudy2007]
  - kind: reliability
    value: "Staircase NFR threshold: test-retest r averaged 0.81 within day and 0.56 across days. Single ascending series (Peak 1 NFR): r = 0.65 within day and 0.47 across days; the differences between methods were not statistically significant."
    population: Healthy young adults (Study 1, 40 undergraduates retested after 24 h; Study 2, a larger sample retested after about 1 month)
    refs: [rhudy2011]
  - kind: validity
    value: Threshold from a single ascending series correlated highly with the staircase threshold, independent of sex or chronic pain status. Larger stimulus increments (4 mA) gave higher, smaller increments (2 mA) lower threshold estimates than the staircase method. Neither threshold correlated with anxiety, pain catastrophizing or anxiety sensitivity.
    population: Studies 1 to 3 in healthy young adults (Study 3, 136 participants) and Study 4 in a chronic pain sample; sural nerve stimulation, biceps femoris EMG
    refs: [rhudy2011]
availability:
  status: method
  note: A neurophysiological test rather than a proprietary instrument, so no licence applies. It needs a constant-current electrical stimulator, surface EMG recording and software to score the reflex window. Thresholds are comparable only with the same stimulation train, step size and scoring criterion.
mechanisms: [dorsal-horn-gating, descending-modulation, specialized-nociceptors]
related: [pain-threshold-and-tolerance, conditioned-pain-modulation, temporal-summation, autonomic-responses]
references: [sandrini2005, rhudy2007, rhudy2011]
review: draft
updated: 2026-11-27
---

## Overview

Stimulating the sural or tibial nerve evokes a withdrawal reflex in the leg, recorded usually from the biceps femoris [@sandrini2005]. It has an early, inconsistent RII component carried by large, low-threshold Aβ fibres and a later, larger and stable RIII component carried by small, high-threshold nociceptive Aδ fibres [@sandrini2005]. Because the reflex is polysynaptic and spinal, but modulated from supraspinal levels, it is used as a window onto spinal nociceptive processing and descending control, including drug effects [@sandrini2005].

## Strengths and limits

The reflex gives an objective response alongside the rating, and its threshold corresponds to the pain threshold [@sandrini2005]. Its excitability is influenced by many physiological states, including the menstrual cycle, stress, attention and sleep, so testing conditions need to be controlled [@sandrini2005]. Afferents other than nociceptive Aδ fibres, from skin and muscle, also contribute [@sandrini2005]. Scoring varies between laboratories; standardised z-score criteria are accurate and reliable [@rhudy2007], and a brief single-ascending-series threshold is reliable, but the step size changes the estimate, so thresholds from studies with different increments are not directly comparable [@rhudy2011]. Across-day reliability is lower than within-day reliability [@rhudy2011].
