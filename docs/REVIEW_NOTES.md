# Review notes (2026-11-26)

Points flagged while drafting the 53 entries, for expert review. All entries are
`review: draft`. Every DOI was checked against Crossref; most findings were
checked against their abstracts. The items below are the exceptions and
judgement calls. Tick them off or delete them as you review.

## Claims written from general knowledge (no abstract or full text checked)

- [ ] **central-sensitization**: Woolf 2011's list of conditions (fibromyalgia, OA, TMD, headache) in Legacy.
- [ ] **specificity / intensive / pattern / cartesian**: Mendell 1966 (wind-up), Bessou & Perl 1969 (polymodal C nociceptors), Sherrington 1910, Beecher 1946 ("most did not want analgesics").
- [ ] **intensive / pattern**: Ochoa & Torebjörk 1983 is worded cautiously; check that high-frequency stimulation of non-nociceptive units never evoked pain.
- [ ] **endogenous-modulation / population-coding / corticolimbic**: Ross 2010, Coull 2005, Baliki 2012 ("high accuracy", no figure), Le Bars 1979, Levine 1978, Willis 2002.
- [ ] **fast-slow-fibre / reverberatory-circuit**: Noordenbos 1959 (large-fibre loss in postherpetic neuralgia), Livingston 1943 ("vicious circle").
- [ ] **maladaptive-cortical-plasticity**: Lotze 1999 (prosthesis use), Flor 2006.
- [ ] **cortical-body-matrix**: Moseley, Parsons & Spence 2008: sample description.
- [ ] **sensorimotor-incongruence**: Harris 1999 target conditions, via McCabe 2005.
- [ ] **diathesis-stress**: Banks & Kerns 1996 diatheses and stressors.
- [ ] **mutual-maintenance**: Sharp & Harvey 2001, the seven maintaining pathways.
- [ ] **shared-vulnerability**: Asmundson 2002 details.
- [ ] **cognitive-behavioural**: Turk, Meichenbaum & Genest 1983 (stress inoculation, treatment phases).
- [ ] **onion-model**: Loeser 1982 chapter details (manual reference).
- [ ] **mature-organism**: Gifford 1998 content via secondary sources.
- [ ] **nociplastic-pain**: summary of the Kosek 2021 clinical criteria (possible / probable grading).
- [ ] **imperativism**: Klein 2007 ankle example; Sherrington's "psychical adjunct" quote.
- [ ] **misdirected-problem-solving / imprecision / neurocognitive-attention / motivation-decision**: Eccleston & Crombez 2007 framing; Moseley & Vlaeyen 2015 "restoring precision"; Legrain 2009 components; Fields 2018.

## Judgement calls on evidence direction

- [ ] Population coding: Emery 2016 = contradicts; Sun 2009, Cavanaugh 2009 = mixed.
- [ ] Nociplastic pain: small-fibre pathology (Üçeyler, Oaklander, Grayston) = contradicts; Goebel 2021 = mixed.
- [ ] Central sensitization: Gracely 1992, Staud 2009 (peripheral blocks) = mixed.
- [ ] Neuromatrix: Wager 2013 = supports; Mouraux 2011, Iannetti 2010 = mixed.
- [ ] Salience detection: Wager 2013 = mixed (not contradicts).
- [ ] Biopsychosocial: Kamper 2015 = supports despite small effects.
- [ ] Operant model: Cochrane 2020 null for "behavioural therapy" used as contradicting (category ≠ operant treatment).
- [ ] Communal coping: Vervoort 2008, Vlaeyen 2009 = contradicts.
- [ ] Protective output: Traeger 2019 = contradicts (education in acute LBP was not strictly PNE).
- [ ] Philosophical entries: most asymbolia, hypnosis and phantom findings coded mixed.

## Classification choices to confirm

- [ ] Status: gate control = active; neuromatrix, homeostatic emotion, neuroimmune = contested; nociplastic pain and corticolimbic learning = active; misdirected problem solving and imprecision hypothesis = emerging; protective output = active.
- [ ] Domain: salience detection and imprecision hypothesis = cognitive (could be neurobiological / psychosocial); enactive approach = integrative; allostatic load = integrative.
- [ ] Founding years: neuromatrix 1990 (Melzack 1989 lecture?); avoidance-endurance 2000; psychological flexibility 2014; evaluativism 2011; evolutionary account and sociocultural model years.

## Added 2026-11-26 (Seymour)

- [ ] **reinforcement-learning-account** and **homeostatic-injury-model**: all findings were written from abstracts (Europe PMC). Neither entry has contradicting findings yet: I couldn't find a verified study that contradicts them. Suggestions welcome (e.g. failures of RL models in clinical samples).
- [ ] Should the homeostatic injury model be its own entry or folded into the reinforcement learning account? It's separate for now, linked as "extends".
- [ ] Founding years: RL account 2019 (Seymour, Neuron), with Seymour 2004/2005 as precursors; homeostatic model 2026 (Mahajan, Dayan & Seymour, PLOS Comput Biol).

## Conflict of interest

- [ ] **social-communication-model** cites Grégoire, Coll et al. 2016 (Eur J Pain) as a supporting finding. Decide whether to keep it.

## Housekeeping

- [ ] Delete the leftover `wip/theory-batches` branch on GitHub (this session isn't allowed to delete branches).

# Pain Conditions review notes (2026-11-27)

All 32 condition entries are `review: draft`. ICD-11 codes and titles are checked against the WHO
2026-01 release (`npm run icd:check`); every DOI against Crossref; most claims against abstracts.
These are the judgement calls and unverified details to review.

## ICD-11 mappings that are our reading (WHO does not state them)

- [ ] **medication-overuse-headache**: MG30.03 for the underlying headache; MG30.6Y for MOH itself (MG30.67 excludes MOH; condition code 8A84.Y).
- [ ] **post-traumatic-headache**: MG30.6Y (no MG30.6 subcode names trauma) or MG30.03 when the link is vague; condition 8A84.1.
- [ ] **phantom-limb-pain**: MG30.21 (surgical amputation), MG30.20 (traumatic), MG30.51 (neuropathic after nerve injury). ICD-11 does not say which takes priority; choose.
- [ ] **trigeminal-neuralgia**: MG30.62 and MG30.51; MS-related (central) trigeminal neuralgia not addressed.
- [ ] **temporomandibular-disorders**: primary TMD pain under MG30.03 (from memory of Nicholas 2019; full text not checked).
- [ ] **endometriosis**: MG30.42 (no MG30.4x subcode names it); MG30.00 for pain the lesions do not explain.
- [ ] **bladder-pain-syndrome**: Hunner-lesion cases as MG30.42 + GC00.3 is our inference.
- [ ] **sickle-cell-disease-pain**: no clean mapping; MG30.31 (avascular necrosis) and MG30.01 (widespread pain without tissue source). Family set to "widespread".
- [ ] **rheumatoid-arthritis / inflammatory-bowel-disease / chronic-pancreatitis / axial-spondyloarthritis**: secondary subcodes (MG30.30/31/40/42, MG30.01 for coexisting fibromyalgia) are our readings.
- [ ] **central-post-stroke-pain**: condition codes 8B25.0/8B25.1 (late effects of stroke) are examples, not prescribed.
- [ ] **chronic-neck-pain**: ME84.0 listed as condition code although it excludes chronic primary cervical pain (as for ME84.2 and low back pain).
- [ ] Per-code `descriptors` (which mechanisms apply under each code, used by the crosswalk) were set by the lead editor for 11 multi-code conditions.

## Criteria written from knowledge, not checked against the source text

- [ ] ICHD-3 summaries: chronic TTH (2.3), BMS (13.10), MOH (8.2), persistent PTH (5.2), trigeminal neuralgia (13.1.1); ICHD-3 classical/secondary/idiopathic split for TN.
- [ ] Budapest criteria (Harden 2010), Toronto consensus (Tesfaye 2010), ISCIP classification (Bryce 2011), Bogduk 2009 definitions, AAPT sickle cell criteria details (Dampier 2017).
- [ ] Marinus 2011 for the CRPS type I/II distinction; Nicholas 2019 for CRPS under chronic primary pain (placement confirmed by ICD-11 itself).
- [ ] Nociplastic grading flowchart on /conditions/descriptors/ is a simplification of Kosek 2021 (order of steps from Yoo & Kim 2024 and Schmidt 2024); full text of Kosek 2021 not checked.

## Descriptor roles that are editorial judgement

- [ ] medication-overuse-headache nociplastic "common" and post-traumatic-headache nociplastic "subset" are inferred from proposed mechanisms; no source calls them nociplastic.
- [ ] Tension-type headache nociceptive "common"; CRPS (nociplastic common, nociceptive common, neuropathic subset); radiculopathy; SCI and MS; vulvodynia (nociplastic only, "common"); chronic pancreatitis nociplastic "subset" (Olesen 2017 says "neuropathic-like").

## Prevalence figures with caveats

- [ ] TMD 29.5% counts any diagnosis including painless joint sounds; radiculopathy is a 1.2–43% range; CRPS and CIPN figures are incidence/neuropathy (not pain); whiplash is persistence at 1 year; sickle cell figures are pain frequency, not prevalence; chronic pancreatitis from one US county.

# Neuroimaging review notes (2026-11-27)

The /biology/imaging/ findings and signatures are drafts. Judgement calls to check:

- [ ] Evidence grades (robust / debated / single-study) are editorial. wager2004 and the zubieta2001/2005 pair are "robust" from general knowledge, without a replication check.
- [ ] duerden2011 (print 2013, Hum Brain Mapp 34:109-149) pools PET and fMRI but is tagged fmri.
- [ ] lieberman2015 + wager2016 are one "debated" entry; Wager 2016's argument is summarised from the letter.
- [ ] salomons2016 (2 people with congenital insensitivity to pain, 4 controls) is tagged experimental; text based on the accepted manuscript.
- [ ] Signature availability: NPS on request (CANlab README), SIIPS1 open (CANlab Neuroimaging_Pattern_Masks, GPL-3.0), ToPS on request under a mutual confidentiality agreement (cocoanlab/tops); gamma ERS has no weights ("not shared" means nothing to share).
- [ ] LEP figure: peak latencies from Hu et al. 2014 (one study); N1 shown only as the 120-200 ms window of Hu & Iannetti 2019; shapes and amplitudes are schematic, and repetition scales all components equally.
- [ ] Methods chart: resolution boxes are approximate orders of magnitude (editorial), with qualitative comparisons from Morton et al. 2016.
- [ ] Map explorer: Neurosynth uniformity (consistency) maps, not association (reverse-inference) maps; study counts from Planum's published term table (pain 516 from the viewer).

# Pain Treatments review notes (2026-11-27)

29 treatment entries, all `review: draft`. Effect labels follow the fixed rules on /treatments/reading-evidence/;
guideline records quote the guideline wording (NICE text fetched 27 November 2026; NG59 last updated 29 July 2026).
Judgement calls to check:

- [ ] CDC 2022 for opioids recorded as "Consider" (weak-for): CDC prefers non-opioid therapies and says to "only consider initiating" opioids when benefits outweigh risks (category A).
- [ ] NICE NG226 "do not routinely offer" paracetamol and weak opioids mapped to "Not recommended".
- [ ] NeuPSIG 2025 outcomes are "responders" (≥50% or ≥30% reduction, or moderate relief); the NNT size rule is applied to them. Botulinum toxin NNT CI differs between the abstract (1.8 to 9.61) and the tables (1.8 to 5.1); both quoted.
- [ ] Carbamazepine for trigeminal neuralgia: NNT 1.7 to 1.8 from small old trials, labelled large, not graded; NeuPSIG lists carbamazepine as inconclusive outside trigeminal neuralgia.
- [ ] Migraine-day reductions (CGRP antibodies, botulinum toxin) labelled small by judgement; no listed guideline covers migraine.
- [ ] TENS: Johnson 2022 (SMD -0.96, moderate certainty) pools acute and chronic pain during or right after stimulation, so it appears as "large" on the evidence map; the Cochrane overview is unclear, very low certainty.
- [ ] Spinal cord stimulation add-on (open-label) downgraded from large to moderate by the lead editor.
- [ ] Interdisciplinary programmes vs physical treatment (Kamper 2015, SMD 0.51, CI -0.01 to 1.04) labelled "no benefit" by the CI rule, although the review concluded programmes reduced pain.
- [ ] Exercise: Fransen 2015 SMD -0.49 labelled small (authors: moderate); Hayden 2021 MD -15.2/100 labelled moderate (authors: clinically important); Bidonde 2017 labelled small.
- [ ] Graded exposure, open-label placebo, acupuncture (targets, sham comparisons) and pain reprocessing therapy (one trial with 5-year follow-up) need expert reading.
- [ ] EULAR 2017 full text was not accessible: only exercise (strong for) and multimodal rehabilitation (weak for, from the abstract) carry EULAR records.

## Pain Assessment (2026-11-27)

Pages:
- /assessment/psychophysics/: QST profile z-scores are invented for teaching; shapes follow the three clusters in baron2017. The fibre attributions of detection thresholds (cold and pinprick mainly Aδ, warmth C, touch and vibration Aβ) are textbook statements without a citation on the page.
- /assessment/core-outcomes/: Dworkin 2005 full text and abstract were not available; the measures listed per core domain come from the Dworkin 2008 abstract. Domains from turk2003.

Observational, psychophysical and neurophysiological entries (batch c):
- Item content not in the abstracts (from general knowledge): PAINAD five items 0 to 2; CPOT four items 0 to 2, total 0 to 8; wind-up ratio definition. FLACC scoring confirmed on the University of Michigan licence page.
- format.time without a source: PAINAD, pressure pain threshold, LEPs.
- PAINAD and FLACC (merkel1997) reliability quoted as worded in the abstracts ("adequate", "high"); no coefficients.
- obrien2018: CPM g = 0.57 with the CI printed in the abstract as -0.88 to -0.26 (sign inconsistency in the source).
- arendtnielsen2017 cited for local versus widespread pressure thresholds and temporal summation as a sign of central facilitation; only the abstract was read.
- Availability: FLACC licensed (Michigan: free academic/research licence, paid licence for clinical operations); CPOT and PAINAD unclear (no terms page found); QST unclear (dfns.de unreachable); CPM, temporal summation, pressure pain threshold, LEPs and skin biopsy marked "method" (no licence applies; our reading, not a quoted source).
- Links by judgement: observational scales → pain-communication, social-communication-model; LEPs → salience-detection-account; QST and PPT → synaptic-plasticity; PPT → central-sensitization.

Self-report entries for pain and function (batch a):
- Format fields without a citation: VAS "usually 100 mm"; FPS-R scoring 0, 2, 4, 6, 8, 10 (abstract: six faces, 0-10 metric); ODI 10 sections scored 0 to 5, percentage; PROMIS T-score mean 50, SD 10; completion times for VAS, FPS-R, ODI, RMDQ and PGIC.
- roland1983 property is the developers' own wording ("short, simple, sensitive, and reliable"); full text closed.
- Availability: VAS free (generic format, no licence holder; confirm); FPS-R unclear (IASP page blocked automated access: please check it); BPI licensed (MD Anderson: permission required, fees may apply); MPQ family licensed (immpact.org: contact Mapi Research Trust for SF-MPQ-2; terms for the original MPQ and SF-MPQ not confirmed); ODI and PGIC unclear (Mapi ePROVIDE under maintenance on 2026-11-27); RMDQ free (rmdq.org: public domain); PROMIS free for paper use (HealthMeasures: digital or translated use may need permission or fees).
- MPQ immpact field records the SF-MPQ as a secondary measure (dworkin2005); ODI and RMDQ have no immpact field because IMMPACT names them only as examples of disease-specific measures.
- MPQ → three-dimensional-model link and BPI → osteoarthritis and painful-diabetic-neuropathy links are judgement (MD Anderson's version list, Keller's arthritis sample), not validation papers per condition.

Psychological, screening and neuropathic entries (batch b):
- kori1990 (TSK origin) is a manual entry from memory (Pain Management 3:35-43); please check.
- DN4 83%/90%, LANSS 85%/80% and later ranges are taken from bennett2007's summary (original abstracts give no numbers); painDETECT ≤12 / ≥19 bands cited to sachau2023; S-LANSS maximum 24 and ≥12 cut-off cited to torrance2014. Both are secondary sources for these values.
- Scoring details without a source read: TSK (1 to 4, totals 17 to 68 and 11 to 44, reverse-scored items), FABQ subscales, CPAQ subscales and CPAQ-8 range, PSEQ anchors, CSI anchors, painDETECT item weighting.
- CSI now uses a new construct "Symptom burden" plus emotional functioning; the entry presents adams2022 (CSI tracks psychological constructs, weak link to QST) and neblett2024 (developers' meta-analysis: significant QST correlations).
- Key years follow Crossref online dates: mayer2011 (print 2012), adams2022 (print 2023), chen2017 (print 2018), arendtnielsen2017 (print 2018).
- Örebro cut-off: linton2011 says "a cutoff of 50", the developers' guide ">50"; both reported as written.
- Availability: Örebro free (developer FAQ: free copies for research or clinical use); painDETECT licensed (IQVIA: licence agreement required for all use, fee waiver possible for academic use); TSK, FABQ, PSEQ, CPAQ, CSI, STarT Back, DN4 and LANSS unclear (no terms page found; Mapi ePROVIDE was under maintenance). Re-check ePROVIDE when it is back.
- Theory links are judgement: fear-avoidance-model (TSK, FABQ, Örebro), psychological-flexibility-model (CPAQ), cognitive-behavioural-model (PSEQ), central-sensitization and nociplastic-pain (CSI), biopsychosocial-model (STarT Back, Örebro).

## Experimental pain assessment (2026-11-30)

Experimental measures (batch d):
- Key years follow Crossref: kunz2018 (print Pain 160, 2019), koenig2013 (print Pain Practice 14, 2014).
- yarnitsky1990: abstract only (full text closed); no ramp rates or magnitudes. The threshold demo on /assessment/psychophysics/ uses illustrative numbers (onset fixed at 44 °C, overshoot = rate × reaction time) and says so.
- Method of levels described as "stimuli of preset intensity, yes/no": our wording; sources call it reaction-time-free (yarnitsky1994, defrin2006).
- defrin2006 sample given as "20 patients" (condition not named in the abstract).
- rhudy2011 reliability values come from the PMC author manuscript; Study 2 sample size not confirmed. rhudy2007, koenig2013 and yarnitsky1995 quoted as worded (no coefficients in the abstracts).
- Facial expression: dementia population rests on kunz2007 and the kunz2018 review; FACS terms unclear (paulekman.com blocked automated access).
- Offset analgesia includes children because niesters2011 tested ages 6 to 80; linked to fibromyalgia only.
- CHEP sentence "shows whether the heat-activated Aδ pathways conduct, not how much it hurts" is inferred by analogy with LEPs.
- Units in format.scale (µS, bpm, mm or % of baseline) are standard units, not from the abstracts.
- Mechanism and theory links on these entries are judgement.

Experimental pain models (src/data/pain-models.yaml):
- The research agent was stopped partway; contact heat, laser heat, cold pressor, electrical stimulation and pressure pain are its entries, the rest were written from the abstracts listed in each item's refs.
- Durations placed by order of magnitude where the sources give none: laser heat, cold pressor, pressure pain, the lower end of ischaemic pain, visceral distension.
- "Laser heat involves no contact" and "electrical stimulation bypasses transduction" follow from how the methods work; no abstract states them.
- UVB uses a new modality "Ultraviolet" (radiation).
- Muscle fibre statements for DOMS and NGF in mizumura2024 rest on rat data; that key is cited for pressure pain only.
- Simone 1989 abstract reports odd hyperalgesia durations; capsaicin time course taken from lamotte1991.
- Newham 1983 (DOMS) was not used (no abstract available); DOMS rests on bajaj2001 and gravennielsen2003.

Experimental paradigms (src/data/pain-paradigms.yaml):
- Findings are taken from abstracts (all keys except colloca2008, colloca2009 and petersen2014 were already in the bibliography from the Theories module). Full texts not read.
- "Pain models used" is filled only where the abstract names the stimulus (ischaemic arm pain, iontophoretic or electrocutaneous stimulation, heat). Hot-water immersion (Rainville) has no matching model entry.
- Cautions without a citation are methodological statements written by us; review the wording.
- Theory and mechanism links are judgement.
- Expected-results graphs (`expected` in pain-paradigms.yaml) use invented values that show only the direction and pattern of the cited findings; each is labelled "Schematic: expected pattern, not data". Check that each pattern matches how you would teach it (for example the placebo conditioning curve keeps part of the effect at test; the fear conditioning graph has no extinction phase because meulders2011 reports acquisition).
- Emotion and social paradigms added 2026-11-30 from abstracts: rhudy2005, roy2009 (pictures), roy2008 (music), villemure2003 (odours), rhudy2000 (fear vs anxiety), younger2010 (partner pictures; Master et al. 2009 has no abstract available, so it is not cited). Pain models are linked only where the abstract names the stimulus.

EEG page (/assessment/eeg/, 2026-11-30):
- The time-frequency figure is schematic: positions, widths and the sustained-mode stimulus and rating curves are invented to show the pattern; component descriptions follow the abstracts cited in each.
- Alpha/beta ERD to brief stimuli is described from peng2014 (alpha suppression, stated in its introduction) and iannetti2008 (ERD analysed); no latency or band limits are claimed.
- Peak alpha frequency rests on furman2018 and furman2020 (same group; prolonged pain models in healthy volunteers). No independent replication is cited yet.
- Ploner & May 2018 (Pain, EEG/MEG review) was not added: no abstract available to check.
- Decoding section (2026-11-30): results quoted from abstracts (schulz2011, huang2013, bai2016, tu2015, vijayakumar2017, hu2019, mari2022). Bai 2016 gives no numbers in its abstract, so none are shown. The within- versus between-person scatter is simulated (fixed seed) to illustrate the point; its r values are not from any study. The leakage and chance-level points are methodological statements written by us.

## Pain Philosophy (2026-12-01)

Ethics and traditions (batch c: what-we-owe, whose-pain-is-believed, traditions):
- Declaration of Montréal: the IASP page was not reachable; the footnote quote is from raja2020 (checked in PMC), and the Article 1 wording comes from two secondary quotations (guzikevits2024, cps2015), cited to iasp2011.
- Cited only for the view in their title (no text read): cousins2004, ballantyne2015, sullivan2016, hoffmann2001, fricker2007, morris1991, vandijkhuizen2009. leder1990 is described through secondary papers.
- Scarry quotations checked via tosas2021 and bourke2013, not in the book itself.
- meditation-and-pain case: the verdict (fits the multidimensional view) is our reading; no source makes that argument.
- Traditions: no verdicts are given on any tradition, by design. Merleau-Ponty only via bullington2009; no primary theological works.
- Left out for lack of text: Charlton 1995 (IASP ethical guidelines), Knapp 2005, Brennan 2016.

Knowledge and moral status (batch b: knowing-pain, who-can-feel-pain):
- anand1987 has no abstract online; cited only for reviewing the evidence on neonatal and fetal pain. sneddon2014's two criteria come from repository summaries, not the paper.
- Wittgenstein: no direct quotations; arguments paraphrased from the SEP entries (avramides2023, candlish2019); the book is cited only as the work defending the view.
- Verdicts that are our reading (no source makes the argument): congenital insensitivity vs self-report (fits); preterm infant vs criteria (fits); fetus vs precaution (fits, reading Derbyshire & Bockmann as precautionary). Fish vs cortical (strained) and fetus vs cortical (fits) present both sides in the note.
- The fetus case is included with every statement attributed (RCOG 2010 and 2022, Lee 2005, Derbyshire 2006, 2020); decide whether to keep it.
- AI is mentioned only through Birch 2024's abstract; Butlin et al. 2023 left out (no DOI found). Elwood's hermit crab papers left out (no abstracts).
- Legislation and RCOG quotes were checked against legislation.gov.uk and the RCOG PDFs.

Mind and body (batch a: is-pain-bad, where-is-pain, is-social-pain-pain):
- Cited only for the view in their title or as reported by a source we read: hall1989, tye2002 and noordhof2001 (as described in reuter2018), barber1959, armstrong1968 (the "peremptory desire" wording is from the SEP entry aydede2019b).
- "Pain without minding" (lobotomy, morphine) rests on the SEP account citing Barber 1959; Foltz & White 1962 not cited (no text).
- Verdicts that are our reading of the case: pleasant-pain (attitude fits, axiological strained), pain-without-minding (attitude fits, phenomenal strained), congenital insensitivity (valuable fits), referred-pain (bodily strained), pain-asymbolia (attitude fits).
- No separate imperativist position on pain's badness; no philosopher defending "pain is in the brain" (the central position uses Melzack only).
- Reference metadata corrected after merging: bourke2013 and lee2005 titles, birch2024 and sullivan2023 publisher (and sullivan2023 type: book). Web sources carry their url.

Glossary and new cases (batch g, 2026-12-01):
- 31 glossary terms drawn from SEP entries, abstracts or the LSE report; SEP entries added as manual references with URLs (tye2025, levin2023, smart2007, bickle2020, ramsey2024, lycan2023, smith2013, coseru2012, grasswick2026, weatherson2026).
- Verdicts that are our reading: thermal grill vs homeostatic (fits; links Craig & Bushnell's temperature-pain integration to craig2003); nociplastic case vs epistemic injustice (second sentence inferred from tosas2021) and vs multidimensional (rests on raja2020's rationale for "or resembling").
- Mad pain and Martian pain follows Weatherson's SEP summary; Lewis's text not read; no verdicts given.
- Hall's itch command quoted via the SEP Pain entry, not Hall directly. Dys-appearance rests on zeiler2010 and papers citing Leder.
- Argument maps are derived automatically from the arguments and their sources; an arrow means a cited work makes that objection, not that the authors engaged each other directly.

Replies to objections (batch r, 2026-12-01):
- 15 replies on 14 objections in 7 debates; none in whose-pain-is-believed or traditions (no verifiable replies found).
- Abstract-only bases: kahane2009 (is-pain-bad / phenomenal; lobotomy cases not confirmed in the paper), sneddon2016 (who-can-feel-pain / criteria).
- klein2015b's reply to the asymbolia objection is attached under the perceptual position although Klein defends imperativism; it answers the objection in general.
- bain2017b answers a charge he attributes to Aydede, Fulkerson, Brady and Jacobson, citing an Aydede & Fulkerson paper then in review rather than aydede2013 itself.
- The PNAS letters (lieberman2016, wager2016) were read via the PMC web pages, not the PDF.
- wells2012 concerns clinical prescribing; the reply says so.
- Removed the is-pain-bad / evaluative item that only summarised the Cutter & Tye and Bain replies, which now sit under Jacobson's objection.

## Pain History (2026-12-02)

1965 to today (batch c):
- Joint Commission pain standards dated 2001 (Tompkins: "by 2001"); Mularski's reference list gives 2002. Baker 2017 (JAMA) not read.
- APS "fifth vital sign" dates (1995, 1996, VHA 1999) read via a summarising tool from Mularski 2006.
- iasp2023 (IASP history page): no publication date visible; 2023 assumed (50th anniversary).
- Title-only bases: Hoffmann & Tarzian 2001, Shealy 1967. Anand 2020 is a history co-authored by Anand; its claims are attributed, not stated as fact.
- Pert 1973 "first demonstration" attributed to her obituarists; Simon 1973 and Terenius 1973 cited alongside.
- WHO ladder steps not listed (the source read does not name them). "Total pain" dated 1958 to 1967 after Clark.
- Left out for lack of a readable source: the Jeffrey Lawson case details (candidates: J. R. Lawson 1986 letter in Birth, AAP 1987 "Neonatal anesthesia"), Purdue 2020 plea, IOM 2011 report, Huskisson 1974 VAS, Zimmermann 1983 guidelines.
- Images: CC BY-SA and CC BY images (Saunders, St Christopher's, Wall, Melzack, Nobel diagram) keep their licences, credited and linked on each page; the site's CC BY licence covers text only.

Antiquity to 1799 (batch a):
- Approximate years where sources give only a century or period: Aristotle (-350), Herophilus and Erasistratus (-300), Roman remedies (50), Galen (150), Avicenna's pain types (1020), late-medieval devotion (1300), House of Wisdom (800), Salerno (1000 to 1299), judicial torture (1250 to 1750).
- Contested, attributed in the text: opium in Sumerian and Ebers papyrus readings; Paracelsus "is thought to have invented" laudanum; Sushruta's date (about 600 BCE) from one surgical-history review; check against Indology sources.
- Sources disagree on Galen's death (about 200 vs 216; 216 used, approx) and Paré's birth (1509 vs 1510; 1509 used, approx).
- vincenot2025 contains errors (e.g. Galen's pain types, a Descartes quotation in the wrong work); used only where other sources agree. Wood 2015's "around 1656" for Stone's willow bark not used.
- Left out: Sydenham and laudanum, Louis XIV's fistula (1686), dwale, Paré's phantom-limb date, Bentham as a person (no readable sources).
- Haller has no portrait (Commons rate-limited the download).

1800 to 1964 (batch b):
- Beecher 1946 has no separate event (it founds the meaning-context-account theory, which the timeline shows automatically); it appears in Beecher's person entry and the era essay.
- Wells's Boston demonstration: Haridas 2013 (end of January 1845) followed; Firth 2022 says January 1846.
- J. Marion Sims: historians disagree; both views attributed (Ojanuga, Cronin critical; Wall 2006 says the charges are largely without merit).
- Religious opposition to anaesthesia (1847) marked as contested; Tee 1984 read by title only.
- Leriche's 1917 periarterial sympathectomy date from a short "Medicine in Stamps" note (Tan & Kwok 2015) only.
- Bonica's 1960 multidisciplinary clinic dated from weaker sources (Paladini 2023, Karassava 2024).
- Aspirin from the Sneader 2000 abstract only (the event notes his reappraisal without naming Eichengrün).
- Left out: Keele's 1948 pain chart, Rovenstine's 1936 nerve-block clinic, Esdaile and mesmerism, the Brown Dog affair, a primary citation for the Harrison Act.
