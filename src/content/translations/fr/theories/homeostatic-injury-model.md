---
review: draft
sourceUpdated: 2026-11-26
sourceHash: "ecddbbe3ba59"
data:
  title: Modèle de contrôle homéostatique de la douleur après une lésion
  shortTitle: Contrôle homéostatique post-lésionnel
  summary: Après une lésion, la douleur tonique est la sortie d’un système de contrôle interne qui infère l’état incertain de la lésion et coordonne le comportement avec la récupération physiologique. Une douleur tonique normale peut se transformer en douleur chronique pathologique lorsque cette inférence et ce contrôle se dérèglent.
  coreClaims:
    - Une lésion crée un besoin homéostatique de récupération; le comportement doit donc être coordonné avec la réparation physiologique et immunitaire pour protéger la partie lésée.
    - Le cerveau maintient une estimation interne et incertaine de la nature et de l’état de la lésion, formalisée comme un processus de décision markovien partiellement observable.
    - La douleur tonique est un état comportemental qui donne la priorité à la récupération en retenant des actions et en protégeant le corps, tout en permettant l’apprentissage du soulagement.
    - Des comportements en apparence contre-intuitifs, comme palper ou examiner une lésion, découlent du besoin de réduire l’incertitude quant à son état.
    - Une inférence ou un contrôle défaillants peuvent entraîner le passage d’une douleur tonique normative à une douleur chronique pathologique.
  predictions:
    - La douleur tonique devrait remodeler les prédictions apprises concernant la douleur phasique, surtout lorsqu’elle est liée à la partie du corps lésée.
    - Les comportements d’examen de la lésion devraient augmenter lorsque l’incertitude quant à l’état de la lésion est élevée.
    - Des croyances persistantes et mal calibrées sur l’état de la lésion devraient prédire le passage à la douleur chronique.
  relations:
    - note: Applique l’architecture d’inférence et de contrôle à la récupération après une lésion.
    - note: Les deux traitent la douleur comme homéostatique, mais ce modèle la formalise comme un contrôle en situation d’incertitude.
  evidence:
    - finding: Des simulations d’un modèle de processus de décision markovien partiellement observable ont reproduit des comportements d’examen de la lésion et des passages d’états de douleur tonique à des états de douleur chronique.
    - finding: Pendant une douleur expérimentale tonique, la recherche active de soulagement a mobilisé un circuit d’apprentissage par renforcement dont le signal d’incertitude dans le cortex cingulaire antérieur prégénual réduisait la douleur en cours, ce qui concorde avec l’idée que la douleur tonique est un état de récupération qui permet encore l’apprentissage du soulagement.
    - finding: Dans un paradigme de réévaluation pavlovienne en réalité virtuelle avec EEG, une douleur tonique latéralisée a modifié les corrélats neuronaux des réponses conditionnées phasiques pendant l’extinction (diminution du thêta médiofrontal) lorsque son côté correspondait à celui de la douleur phasique prédite, comme le prédit le modèle homéostatique.
  diagram:
    caption: "Le cerveau ne peut observer directement la lésion et maintient une estimation interne et incertaine de son état. Cette estimation contrôle la douleur tonique, qui protège la lésion et retient des actions; l’examen de la lésion réduit l’incertitude, et une inférence défaillante peut mener à la douleur chronique."
---

## Survol

Mahajan, Dayan et Seymour proposent que la douleur après une lésion sert l’homéostasie. La récupération exige que la réparation physiologique et immunitaire soit coordonnée avec le comportement, ce qui exige un contrôleur interne qui représente la lésion et décide des actions à entreprendre ou à retenir [@mahajan2026]. Comme l’état d’une lésion n’est jamais directement observable, le contrôleur doit agir en situation d’incertitude, ce que les auteurs formalisent comme un processus de décision markovien partiellement observable. La douleur tonique est l’état comportemental qui en résulte : elle protège la partie lésée et donne la priorité à la récupération, tout en permettant à la personne d’apprendre comment obtenir un soulagement [@zhang2018].

## Contexte historique

Le modèle s’appuie sur le modèle de la douleur fondé sur l’apprentissage par renforcement [@seymour2019] et sur son extension hiérarchique combinant inférence et contrôle [@seymour2020]. Il prolonge la longue tradition qui considère la douleur comme homéostatique, mais rend cette idée précise sur le plan computationnel.

## Critiques

- L’article fondateur est un traitement computationnel; la plupart des prédictions n’ont pas encore été mises à l’épreuve, en particulier dans des populations cliniques.
- La correspondance entre les grandeurs du modèle (croyances sur l’état de la lésion, valeur de la récupération) et des mesures physiologiques et comportementales reste à préciser.

## Héritage

Une proposition récente qui offre une feuille de route quantitative pour l’étude de la douleur tonique, des comportements liés à la lésion et du passage à la douleur chronique.

## Notes pédagogiques

- Comparer avec le modèle de l’émotion homéostatique de Craig : les deux voient la douleur comme homéostatique, mais ici l’accent est mis sur la prise de décision en situation d’incertitude.
- Discuter des raisons pour lesquelles « vérifier » une lésion, ce qui peut augmenter la douleur, peut tout de même être rationnel.
