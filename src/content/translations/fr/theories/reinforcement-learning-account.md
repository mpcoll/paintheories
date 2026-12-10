---
review: draft
sourceUpdated: 2026-11-26
sourceHash: "d566185ec8c6"
data:
  title: Modèle de la douleur fondé sur l’apprentissage par renforcement
  shortTitle: Apprentissage par renforcement
  summary: La douleur est un signal de contrôle précis dont la fonction essentielle est motivationnelle. Sa variabilité reflète une architecture d’apprentissage par renforcement qui combine des contrôleurs pavlovien, habituel et orienté vers un but pour apprendre, prédire et éviter les dommages et pour rechercher le soulagement.
  coreClaims:
    - La fonction essentielle de la douleur est motivationnelle, soit d’orienter le comportement à court et à long terme loin des dommages, et la douleur se comprend le mieux comme un signal de contrôle plutôt que comme une lecture sensorielle bruitée.
    - Le cerveau apprend des prédictions de la douleur et du soulagement au moyen d’algorithmes d’apprentissage par renforcement (p. ex., l’apprentissage par différence temporelle), alimentés par des erreurs de prédiction aversives et de soulagement.
    - Plusieurs contrôleurs (inné ou pavlovien, habituel sans modèle et orienté vers un but avec modèle) fonctionnent en parallèle, ce qui explique pourquoi la douleur est réglée par de nombreux facteurs cognitifs et motivationnels et soutenue par un réseau distribué.
    - L’incertitude (associabilité) contrôle les taux d’apprentissage et module aussi la douleur elle-même; la douleur est donc ajustée pour soutenir l’apprentissage.
    - L’inférence perceptive et le contrôle de l’action sont imbriqués dans une architecture hiérarchique qui combine inférence, recherche d’information et contrôle fondé sur la valeur.
  predictions:
    - Les signaux neuronaux des régions striatales, insulaires et cingulaires devraient suivre les erreurs de prédiction aversives et de soulagement dérivées des modèles.
    - L’incertitude quant à une douleur à venir devrait accroître la douleur et les taux d’apprentissage, par l’intermédiaire de circuits modulateurs du tronc cérébral.
    - Une recherche de soulagement active et informative devrait réduire la douleur en cours davantage qu’un soulagement passif.
  relations:
    - note: Formalise la modulation de la douleur comme une prise de décision fondée sur la valeur.
    - note: Prolonge les modèles d’apprentissage associatif au moyen d’algorithmes formels d’apprentissage par renforcement.
    - note: Partage la prédiction et l’incertitude, mais met l’accent sur le contrôle et l’action plutôt que sur l’inférence perceptive.
  evidence:
    - finding: Dans une étude en IRMf du conditionnement aversif d’ordre supérieur chez des volontaires en bonne santé, l’activité du striatum ventral et de l’insula antérieure correspondait aux signaux d’apprentissage séquentiels prédits par les modèles de différence temporelle de la prédiction de la douleur.
    - finding: Des personnes soumises à une douleur expérimentale prolongée ont appris à prédire le soulagement de la douleur d’une manière compatible avec un apprentissage par renforcement fondé sur la récompense ou la perte moyennes, avec des signaux de type récompense dans l’amygdale et le mésencéphale, en miroir de signaux opposés de type aversion dans le cortex orbitofrontal latéral et le cortex cingulaire antérieur.
    - finding: Lorsque des personnes apprenaient à échapper à une douleur tonique, l’apprentissage du soulagement suivait un processus d’apprentissage par renforcement avec des erreurs de prédiction dans le putamen dorsal, et un signal d’incertitude (associabilité) dans le cortex cingulaire antérieur prégénual fixait le taux d’apprentissage tout en réduisant le niveau de la douleur en cours.
    - finding: L’incertitude des cotes de douleur observées avait un effet hyperalgésique spécifique sur la douleur thermique subséquente, corrélé à l’activité de la substance grise périaqueducale.
    - finding: Des personnes en bonne santé ont appris les statistiques changeantes de séquences de douleur et prédisaient l’intensité de la douleur à venir d’une manière compatible avec une inférence bayésienne optimale, la fréquence inférée étant codée dans le cortex sensorimoteur et le striatum dorsal, et l’incertitude dans le cortex pariétal supérieur.
    - finding: Dans une tâche probabiliste de recherche de soulagement, le soulagement était accru par les décisions actives et l’imprévisibilité, et ces effets liés à l’information étaient accrus par la lévodopa, mais non modifiés par la naltrexone, ce qui suggère un contrôle dopaminergique plutôt qu’opioïdergique du soulagement.
  diagram:
    caption: "La douleur agit comme un signal de contrôle pour des contrôleurs parallèles, pavlovien, habituel (sans modèle) et orienté vers un but (avec modèle), qui guident l’action. Les erreurs de prédiction aversives et de soulagement les mettent à jour, et l’incertitude (associabilité) fixe les taux d’apprentissage et module la douleur elle-même."
---

## Survol

Seymour soutient que la variabilité de la douleur et sa sensibilité au contexte ne la rendent pas imprécise. Elles reflètent son rôle de signal de contrôle dans un système d’apprentissage par renforcement dont la tâche est de protéger le corps [@seymour2019]. Selon ce modèle, le cerveau apprend des prédictions sur la douleur et le soulagement au moyen d’algorithmes comme l’apprentissage par différence temporelle et utilise plusieurs contrôleurs en parallèle : des réponses innées, pavloviennes; des habitudes sans modèle; et une planification orientée vers un but, avec modèle. La douleur est réglée pour servir l’apprentissage et l’action, ce qui explique pourquoi les attentes, l’incertitude, l’attention et la motivation la modulent toutes, et pourquoi elle dépend d’un réseau distribué plutôt que d’une seule région.

Une version hiérarchique ultérieure réunit l’inférence perceptive (souvent modélisée en termes bayésiens) et le contrôle de l’action (modélisé comme un apprentissage par renforcement) dans une architecture unique qui recherche aussi de l’information [@seymour2020].

## Contexte historique

Le modèle est issu des neurosciences computationnelles de l’apprentissage par la récompense et la punition. Les premiers travaux en IRMf ont montré que les modèles de différence temporelle décrivent la façon dont les personnes apprennent à prédire la douleur [@seymour2004] et le soulagement de la douleur [@seymour2005]. Il formalise des idées du modèle motivation-décision, qui traite aussi la modulation de la douleur comme une décision sur ce qui importe le plus.

## Critiques

- La plupart des études à l’appui utilisent une douleur expérimentale chez des volontaires en bonne santé; la mesure dans laquelle l’architecture explique la douleur chronique clinique n’a en grande partie pas été mise à l’épreuve.
- Avec plusieurs contrôleurs, taux d’apprentissage et termes d’incertitude, le cadre est souple. Des mises à l’épreuve rigoureuses exigent des modèles précisés et ajustés à l’avance, et comparés à des solutions de rechange plus simples.
- La frontière avec les modèles du traitement prédictif n’est pas nette, puisque les deux reposent sur la prédiction et l’incertitude. La version hiérarchique les combine explicitement [@seymour2020].

## Héritage

Un programme de recherche actif qui relie la douleur à la psychiatrie computationnelle et à l’ingénierie (apprentissage par renforcement « sûr »). Il offre un langage formel pour le soulagement, l’évitement et le passage d’une douleur adaptative à une douleur inadaptée.

## Notes pédagogiques

- Opposer « la douleur comme percept » (inférence) à « la douleur comme signal de contrôle » (apprentissage par renforcement), et se demander quelles prédictions diffèrent.
- Utiliser l’apprentissage du soulagement pour montrer pourquoi la douleur peut être modulée *afin de* soutenir l’apprentissage, et pas seulement par l’apprentissage.
