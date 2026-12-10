---
review: draft
sourceUpdated: 2026-11-26
sourceHash: "b68b050e3bce"
data:
  title: Modèles du traitement prédictif de la douleur
  shortTitle: Traitement prédictif
  aliases: [Codage prédictif de la douleur, Cerveau bayésien et douleur]
  summary: La douleur est une inférence dans laquelle le cerveau combine des attentes préalables et les données nociceptives entrantes, chacune pondérée par sa précision, et minimise l’erreur de prédiction.
  coreClaims:
    - Le cerveau prédit continuellement ses influx sensoriels, y compris les influx nociceptifs.
    - La douleur perçue reflète l’intégration des attentes préalables et des données sensorielles, pondérées par leur précision relative.
    - Les écarts entre les influx prédits et les influx reçus (erreurs de prédiction) mettent à jour les croyances et entraînent l’apprentissage.
    - Les effets placebo et nocebo découlent d’a priori précis qui attirent la perception vers les résultats attendus.
    - La douleur chronique pourrait refléter des a priori trop précis ou mal mis à jour concernant la menace corporelle.
  predictions:
    - Les effets des attentes sur la douleur devraient être plus forts lorsque les données sensorielles sont moins précises.
    - Les signaux neuronaux qui codent les attentes et les erreurs de prédiction devraient être séparables des signaux qui codent l’intensité du stimulus.
  relations:
    - note: Partage la conception de la douleur comme une sortie du cerveau qui n’est pas déterminée par les influx.
    - note: Un apprentissage imprécis de la menace relie les deux.
  evidence:
    - finding: Pendant une douleur thermique annoncée par un indice chez des volontaires en bonne santé, les réponses de l’insula antérieure (ainsi que la conductance cutanée et la dilatation pupillaire) suivaient le patron prédit par un modèle de codage prédictif combinant attente et erreur de prédiction, alors que l’insula postérieure codait l’intensité du stimulus; une étude de suivi n’a trouvé de signaux d’erreur de prédiction dans l’insula antérieure ventrale que lorsqu’une douleur, et non une image aversive, était attendue.
    - finding: Chez 62 volontaires en bonne santé, l’hypoalgésie placebo était plus forte chez les personnes dont les attentes envers le traitement étaient plus précises et était corrélée à la précision relative de l’a priori, avec des corrélats neuronaux de la précision dans la substance grise périaqueducale et la bulbe rostral ventromédian.
    - finding: Dans une tâche de douleur fondée sur des indices, un modèle bayésien de l’a priori à l’a posteriori prédisait les cotes de douleur mieux que des modèles plus simples; les attentes déplaçaient la perception, et les attentes plus incertaines avaient moins d’influence.
    - finding: Des indices prédisant une douleur forte plutôt que faible ont modifié la douleur rapportée et les réponses évoquées par la chaleur pour des stimuli identiques, des effets médiés par le cortex cingulaire antérieur, l’insula antérieure et le thalamus, ainsi que par une activité anticipatoire dans le cortex orbitofrontal médian et le striatum ventral.
    - finding: La modélisation par diffusion avec dérive (drift-diffusion) des décisions relatives à la douleur a indiqué que l’information préalable modifiait la perception de la douleur principalement en biaisant la prise de décision perceptive plutôt qu’en modifiant le traitement des données sensorielles.
    - finding: Lorsque des personnes observaient les cotes données par d’autres avant de recevoir le même stimulus thermique, la cote moyenne observée attirait la douleur vers elle, mais une plus grande incertitude (dispersion) des cotes observées augmentait la douleur, un effet lié à l’activité de la substance grise périaqueducale.
    - finding: Les rapports de douleur et les réponses cérébrales s’assimilaient aux attentes fondées sur les indices, mais la mise à jour des attentes montrait un biais de confirmation (une douleur plus forte que prévu entraînait davantage de mise à jour après des indices de douleur forte, une douleur plus faible que prévu après des indices de douleur faible), ce qui rendait les attentes autorenforçantes.
  diagram:
    caption: "La douleur perçue (a posteriori) combine la douleur attendue (a priori) et l’influx nociceptif (vraisemblance), chacun pondéré par sa précision. Ici, une attente précise attire la perception vers elle."
---

## Survol

Les modèles du traitement prédictif appliquent à la douleur des théories générales de la perception comme inférence. Büchel et ses collègues ont présenté l’analgésie placebo comme le résultat de la combinaison des attentes (a priori) avec l’influx nociceptif selon leur précision [@buchel2014]. Tabor et ses collègues ont décrit la douleur comme une décision statistique concernant la menace corporelle [@tabor2017], et des modèles bayésiens semblables ont été proposés pour la perception des symptômes de façon plus large [@ongaro2018]. Des modèles bayésiens formels ont servi à rendre compte de la façon dont les attentes, l’attention et les croyances façonnent la douleur [@anchisi2015; @wiech2016].

## Critiques

- Comme les a priori et la précision peuvent être ajustés librement, le cadre est très souple et peut être difficile à réfuter, à moins que ses grandeurs ne soient précisées à l’avance.
- Bon nombre des résultats cités à l’appui (effets des attentes) sont aussi prédits par des modèles plus simples; distinguer le codage prédictif d’autres modèles des attentes exige des devis ciblés.
- Les modèles divergent quant à savoir si la douleur est une inférence sur le corps, sur la menace ou sur l’action, et les versions incarnées accordent plus de poids à l’action [@kiverstein2022].

## Héritage

Un domaine actif et en croissance rapide, qui offre un langage formel commun pour le placebo, le nocebo, l’attention et la douleur chronique, et qui relie la recherche sur la douleur à la psychiatrie computationnelle.

## Notes pédagogiques

- Introduire le sujet avec un exemple simple d’a priori gaussien × vraisemblance : le même stimulus produit une douleur a posteriori différente selon la précision de l’attente.
- Demander quel résultat irait à l’encontre de ce modèle.
