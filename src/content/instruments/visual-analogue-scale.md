---
title: Visual analogue scale for pain intensity
short: VAS
aliases: [Visual analog scale, Pain VAS, 100 mm VAS]
summary: The person marks pain intensity on a line, usually 100 mm long, between two verbal anchors such as "no pain" and "worst pain imaginable"; the score is the distance from the no-pain end. Long used in pain research, with scores that correspond well to the 0 to 10 NRS, but with more missing data and more difficulty for some groups.
category: self-report
constructs: [intensity]
populations: [healthy, adults]
settings: [clinical, experimental]
format:
  items: 1
  time: Under a minute
  scale: A line (usually 100 mm) with verbal anchors at each end; scored 0 to 100 (mm); needs paper or a screen
properties:
  - kind: validity
    value: Systematic review of 54 studies comparing NRS, VRS and VAS. NRS and VAS scores corresponded overall, with a few exceptions of systematically higher VAS scores; NRSs had better compliance than VAS and VRS in 15 of 19 studies that reported it.
    population: Adults; postoperative pain was studied most often, six studies were in cancer
    refs: [hjermstad2011]
  - kind: responsiveness
    value: IMMPACT review. VAS, NRS and VRS are all reliable and valid, and no one scale consistently shows greater responsiveness in detecting improvement with treatment.
    population: Chronic pain clinical trials (literature review for IMMPACT)
    refs: [dworkin2005]
  - kind: mic
    value: Consensus minimal important change of 15 points on the 0 to 100 VAS for pain; when baseline is taken into account, a 30% improvement was considered a useful threshold.
    population: Low back pain (literature review, expert panel and international workshop)
    refs: [ostelo2008]
availability:
  status: free
  note: A generic format with no single developer or licence holder; no licence is needed for a plain line with verbal anchors. Branded or electronic versions may have their own terms.
related: [numeric-rating-scale, faces-pain-scale-revised, mcgill-pain-questionnaire]
references: [hjermstad2011, dworkin2005, ostelo2008]
review: draft
updated: 2026-11-27
---

## Overview

The visual analogue scale asks the person to mark a point on an unmarked line that best shows how much it hurts. Scoring is the measured distance from the "no pain" end. Anchor wording varies between versions: one review counted 24 different descriptors used to anchor the ends of NRS, VRS and VAS scales [@hjermstad2011].

Verbal rating scales (VRS) are the other classic format: the person picks one of a few ordered words, such as none, mild, moderate or severe. IMMPACT recommends such a categorical rating where numerical ratings may be problematic, and notes that people who cannot complete an NRS may still manage a VRS [@dworkin2005]. Each VRS category covers a wide spread of NRS scores [@hjermstad2011], so the categories are coarse.

## Strengths and limits

The VAS gives a fine-grained, near-continuous score, and VAS and NRS scores correspond overall [@hjermstad2011]. Its weaknesses are practical. VAS measures usually have more missing and incomplete data than NRS measures, difficulty completing them increases with age and opioid intake, and patients tend to prefer VRS and NRS formats; the scales also differ in how easily they can be given by telephone or in electronic diaries [@dworkin2005]. For these reasons IMMPACT chose the 0 to 10 NRS as its core intensity measure [@dworkin2005]. In low back pain, a change of 15 points on the 0 to 100 VAS has been proposed as the minimal important change [@ostelo2008].
