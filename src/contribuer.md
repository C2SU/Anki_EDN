# Contribuer au Deck

Anki EDN est un projet collaboratif maintenu par et pour les étudiants en médecine. Vous pouvez soumettre des corrections d'orthographe, des actualisations selon les nouveaux collèges, des illustrations ou de nouvelles cartes : vos propositions sont relues par les modérateurs avant d'être diffusées à tous les utilisateurs.

> Que vos propositions soient acceptées ou refusées, **vous conservez vos propres cartes et modifications** sur votre profil local.

---

<a id="les-normes-du-paquet"></a>
## Normes rédactionnelles du paquet

Pour garantir la cohérence du paquet, toute proposition doit respecter les [abréviations et symboles](./personnaliser_reviser.md#les-abréviations-et-symboles) ainsi que les règles ci-dessous.

### 1. Concision : `1 carte = 1 info`

Les cartes sont des flashcards rapides (moins de 10 secondes par réponse), pas des fiches de cours :
- Si une prise en charge comprend traitement pharmacologique, règles hygiéno-diététiques et suivi, privilégiez une carte **Sommaire** (listant les grands axes) reliée à une carte par axe via `Cartes Liées`.

<figure>
    <img src="./images/paquet-edn-exemple-sommaire.png" alt="Exemple de carte sommaire"/>
    <figcaption>Les cartes sommaires permettent de ne pas déstructurer l'apprentissage.</figcaption>
</figure>

<figure>
    <img src="./images/paquet-edn-exemple-cartes-liees.png" alt="Exemple de cartes liées"/>
    <figcaption>Exemple sur la granulomatose avec polyangéite : les signes cliniques sont découpés en séries de 6 à 8 items maximum reliées à une carte sommaire.</figcaption>
</figure>

### 2. Standardisation et données chiffrées

Utilisez les formulations récurrentes du deck pour faciliter la recherche :
- *« Examens complémentaires devant X »* ;
- *« Aspect de X à l'imagerie »* ;
- *« Prévalence de X »* ;
- *« Antibiothérapie de X »*, etc.

**Les données épidémiologiques sont exprimées pour 100 000 habitant·e·s** afin d'être comparables (sauf cancers ou ratios usuels *1 pour n* ; pour convertir une valeur absolue en France, multipliez approximativement par 660).

<a id="types-de-notes"></a>
### 3. Types de notes et champs

Quatre types de notes principaux (`-EDN-Picat-*`) sont utilisés :
- **Basique** : `Recto` et `Verso` ;
- **Texte à trous** : champ `Texte` avec occultations `{{c1::...}}` (certaines fautes d'accord sont volontaires pour ne pas donner d'indice grammatical sur la réponse) ;
- **Sémiologie** : `Image`, `Nom` et `Description` (3 cartes générées : Image → Nom, Nom → Description, Description → Nom) ;
- **Syndrome** : `Nom` et `Description` (2 cartes générées : Nom → Description, Description → Nom).

<figure>
    <img src="./images/paquet-edn-exemple-syndrome.png" alt="Type de note Syndrome"/>
    <figcaption>Avec le type de note Syndrome, on s'entraîne à réciter et à reconnaître un tableau clinique.</figcaption>
</figure>

<figure>
    <img src="./images/paquet-edn-exemple-semiologie.png" alt="Type de note Sémiologie"/>
    <figcaption>Type de note Sémiologie : associe une illustration clinique ou d'imagerie à son nom et sa description.</figcaption>
</figure>

<figure>
    <img src="./images/paquet-edn-exemple-indice.png" alt="Accord volontairement neutre en texte à trous"/>
    <figcaption>Éviter les indices d'accord dans les textes à trous.</figcaption>
</figure>

Chaque note inclut également :
- **Mnemonics** : moyens mnémotechniques partagés ;
- **Erreurs faites** : notes personnelles (jamais synchronisées ni écrasées) ;
- **Infos supplémentaires** : schémas, tableaux comparatifs, précisions ;
- **Cartes Liées** : liens cliquables vers la carte sommaire ou les cartes associées ;
- **Sources** : collège, année et crédits médias ;
- **Comments / Mots clés** : synonymes et acronymes pour la recherche (ex. `SAPL`).

<figure>
    <img src="./images/paquet-edn-exemple-difficile.png" alt="Affichage des cartes difficiles"/>
    <figcaption>Un liseré rouge signale automatiquement les cartes difficiles.</figcaption>
</figure>

### 4. Mise en forme et étiquettes obligatoires

- **Listes à puces** : appuyez sur <kbd>Ctrl</kbd>+<kbd>Maj</kbd>+<kbd>.</kbd> / <kbd>Cmd</kbd>+<kbd>Maj</kbd>+<kbd>.</kbd> dans l'éditeur (Anki EDN insère automatiquement une puce dans les champs `Verso` et `Description` vides) :
<ul style="list-style-type: disc "><li><ul style="list-style-type: circle;"><li><ul style="list-style-type: square;"><li></li></ul></li></ul></li></ul>
- ** Avant d'ajouter une care**, vérifiez dans l'explorateur qu'elle n'existe pas déjà sous un autre tag ;
- **Tags à renseigner** :
  - Item(s) : `EDN::item-*numéro*-*intitulé*` ;
  - Situation(s) de départ : `EDN::ssd-*numéro*-*intitulé*` (ou `EDN::SDD::*`) ;
  - Matière(s) et rang (`Rang::A` ou `Rang::B`, en évitant de mélanger A et B ; utilisez `Infos supplémentaires` si besoin) ;
  - Référentiel source : `source::AAAA::Collège` (ex. `source::2024::ORL`) ;
  - Tags thématiques éventuels : `Antibiothérapie`, `Score`, `Formule`, `Norme`, `Seuil`, `Nom-propre`.

---

<a id="pour-créer-des-liens-entre-les-cartes"></a>
## Lier les cartes entre elles

L'add-on **Lier les Cartes (Anki EDN)** (`445658251`) permet de relier les cartes et de naviguer entre elles sans perdre le fil. <span class="gif-wrapper" data-video="images/clickable-note-links-demo.webm" data-video-fallback="images/clickable-note-links-demo.mp4" data-caption="Vidéo de Léo Picat"></span>

### Créer un lien dans l'éditeur

- **Par recherche directe** : placez le curseur dans le champ souhaité (notamment `Cartes Liées`), cliquez sur <span class="tab-button active">Lier</span>, appuyez sur <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>L</kbd> (<kbd>Option</kbd>+<kbd>Cmd</kbd>+<kbd>L</kbd>) ou tapez `nid:`, puis recherchez la note cible.
- **Par copie d'identifiant (NID)** : dans l'explorateur, copiez le NID d'une note via <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>C</kbd> (ou <kbd>Ctrl</kbd>+<kbd>Maj</kbd>+<kbd>C</kbd> / `Clic droit > Copy Note ID`), collez-le dans la note de destination et appuyez sur <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>L</kbd>.
- **Lien miroir et assistant latéral** : le collage d'un NID peut créer automatiquement le lien réciproque (`A ↔ B`) avec description contextuelle pré-remplie. Le volet latéral **Assistant de Liens** affiche en direct les liens entrants, sortants, réciproques et des suggestions proches.

### Naviguer pendant les révisions

- Survolez un lien pour afficher sa **miniature d'aperçu**, ou faites **clic droit > Learn Now** pour réviser immédiatement la carte liée ;
- Raccourcis : <kbd>P</kbd> (aperçu), <kbd>N</kbd> (lien suivant), <kbd>R</kbd> (ouvrir dans l'explorateur), <kbd>Z</kbd> (revenir à la carte source), <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>B</kbd> (ouvrir l'assistant de liens).
- Si des liens renvoient vers une recherche vide, exécutez `Anki EDN > Réparer les NID` ; si la carte cible n'existe pas encore, ajoutez l'étiquette `empty-nid`.

---

## Soumettre une carte ou une correction

> **Pourquoi faut-il systématiquement justifier chaque proposition ?**  
> Toute suggestion publiée est relue par les mainteneurs avant d'être poussée sur le paquet de plus de 1 300 étudiants. Sans **source précise** (collège , recommandation) ni **explication du pourquoi** (chiffre modifié, contresens , doublon, mise à jour de référentiel), les modérateurs sont contraints de refuser la modification.  


### 1. Proposer de nouvelles cartes

1. Cliquez sur <span class="tab-button active">Ajouter</span> (<kbd>A</kbd>) ;
2. Choisissez le type de note `-EDN-Picat-*` adapté et le paquet `Anki EDN` ;
3. Renseignez les champs, les liens et les étiquettes.

- **Pour une seule carte** : cochez **Suggest on AnkiCollab** (à gauche du bouton Ajouter), validez puis saisissez un bref justificatif avec le numéro d'item.
- **Pour plusieurs cartes** <span class="gif-wrapper" data-video="videos/ankicollab-soumettre-groupe.mp4" data-video-fallback="videos/ankicollab-soumettre-groupe.mp4"></span> : sélectionnez-les dans l'explorateur (<kbd>B</kbd>), faites un clic droit > **AnkiCollab: Bulk suggest notes** et précisez les items concernés.

<figure style="width: 450px;">
    <img src="./images/illu_suggestion_multiple.png" alt="AnkiCollab: Bulk suggest notes"/>
</figure>

### 2. Proposer une modification

- **Une seule carte** <span class="gif-wrapper" data-video="videos/ankicollab-soumettre-seule.mp4" data-video-fallback="videos/ankicollab-soumettre-seule.mp4"></span> : modifiez le contenu ou les tags dans l'éditeur, puis cliquez en bas à droite sur **AC: Suggest changes** en motivant votre correction (source, collège).
- **Plusieurs cartes** <span class="gif-wrapper" data-video="videos/ankicollab-soumettre-groupe.mp4" data-video-fallback="videos/ankicollab-soumettre-groupe.mp4"></span> : sélectionnez-les dans l'explorateur > clic droit > **AnkiCollab: Bulk suggest notes**.

### 3. Demander la suppression d'une carte <span class="gif-wrapper" data-video="videos/ankicollab-supprimer.mp4" data-video-fallback="videos/ankicollab-supprimer.mp4"></span>

Pour signaler une carte obsolète, en doublon ou hors programme : sélectionnez-la dans l'explorateur > clic droit > **AnkiCollab: Request note removal** et indiquez le motif (avec le nid du doublon si opposable).

<figure style="width: 450px;">
    <img src="./images/illu_supprimer.png" alt="AnkiCollab: Request note removal"/>
</figure>

---

## Mettre à jour un item avec l'IA (Prompt officiel)

<details>
<summary><b>Workflow et prompt IA pour actualiser un item à partir d'un collège PDF</b></summary>

1. Nous vous conseillons d'utiliser [Claude](https://claude.ai).
2. Ouvrez <span class="tab-button active">Parcourir</span> (<kbd>B</kbd>), cherchez l'item via `tag:`, sélectionnez tout (<kbd>Ctrl</kbd>+<kbd>A</kbd> / <kbd>Cmd</kbd>+<kbd>A</kbd>) et exportez en texte (<kbd>Ctrl</kbd>+<kbd>Maj</kbd>+<kbd>E</kbd> / <kbd>Cmd</kbd>+<kbd>Maj</kbd>+<kbd>E</kbd> > `Exporter les notes...`) selon ces réglages (exportez aussi les items transverses liés si nécessaire) :

<figure style="width: 350px;">
<img src="./images/illu_export_notes.png" alt="Réglages d'export des notes pour l'IA"/>
</figure>

3. Isolez le chapitre officiel de l'item en PDF et téléchargez <a href="./assets/Liste_de_Tags_Anki_EDN.txt" download>Liste_de_Tags_Anki_EDN.txt</a>.
4. Joignez les fichiers et envoyez exactement ce prompt :

<span class="copy-block collapse-copy" onclick="copyText(this)">
  <code>Voici mes fiches Anki, le référentiel officiel pour l'item à travailler et une liste des tags et d'abréviations utilisé dans le deck.
Si c'est un item transversal, j'ai ajouté les cartes en rapport avec celui-ci dans le cas où elles n'aurait pas été biens taggés.
Si je t'ai donnés plusieurs pdf référentiel, c'est la dernière édition qui prime (je peux te l'indiquer).
Tu utiliseras comme source uniquement le(s) PDF. S'ils t'apparaissent vide, passe-les par le skill pdf ou OCR.
Objectif :
Vérifie chaque carte Anki et indique si elle est exacte, à modifier, non sourcée, redondante ou à supprimer.
La forme des cartes est aussi un point d'attention.
Prend garde aux tags et aux rangs des informations. Les rangs C rédigés en couleur verte sur les référentiels sont à ignorer. 
Prépare des liens entre les cartes quand nécessaires.
Si des notions du référentiel ne sont pas fichées, crée de nouvelles cartes dans mon style habituel.
Analyse en détail les cartes modifiées, supprimées ou ajoutées.	
Utilise le format HTML de mes cartes, la concision et la densité EDN.
Format attendu :
1 Tableau de synthèse
2 Analyse détaillée des cartes modifiées
3 Proposition des nouvelles cartes au format Anki (HTML lisible) avec leurs tags appropriés
4 Signalement des cartes redondantes, sans correspondance ou hors référentiel</code>
  <span class="copy-feedback">Copié</span>
</span>

5. Collez le HTML généré via l'éditeur HTML `<>` (<kbd>Ctrl</kbd>+<kbd>Tab</kbd>+<kbd>X</kbd> / <kbd>Cmd</kbd>+<kbd>Tab</kbd>+<kbd>X</kbd>) :

<figure style="width: 350px;">
    <img src="./images/illu_htlm_modifier.png" alt="Éditeur HTML Anki"/>
</figure>

6. Ajoutez le tag source correspondant (ex. `source::2026::ORL`) avant de soumettre sur AnkiCollab.

</details>

---

## Sources, limites connues et licence

- **Référentiels de référence** : dernières éditions des collèges d'enseignants (en cas de divergence entre deux collèges, l'information est précisée dans `Source` et par le tag `source::[Année]::[Spé]`).
- **Points à améliorer avec votre aide** : certains liens non créés (`empty-nid`), cartes manquant d'illustrations (`Sémiologie`), balisage des situations de départ ECOS (`EDN::SDD::*`).
- **Licence Creative Commons** : tout le contenu est sous licence [Creative Commons](https://creativecommons.org/) — partage et modification autorisés à condition de citer **Léo Picat**, **Anki EDN** et **Angelo Marcis**, sans usage commercial et sous la même licence.

---

## Remerciements

Ce projet est à l'initiative d'Angelo Marciszewer et est hébergé par la Corporation des Carabins de Sorbonne Université *via* le pôle informatique.

- [Léo Picat](https://picat.fr/2024/06/02/paquet-anki-edn.html) pour son deck, son add-on, sa documentation et sa gentillesse ;
- L'équipe d'[AnkiCollab](https://github.com/CravingCrates/AnkiCollab-Plugin/tree/main) et sa communauté ;
- [La communauté des externes utilisant Anki](https://www.facebook.com/groups/anki.ecni) ;
- Les icônes sur les cartes proviennent de Flaticon et Freepik ;
- Le Pôle info (Alexandre, Ragy, Adib, Théo et Rostan)
- Matteo, Vladimir, Cédric Sandella, Tim, Marion Cohen, Jessica, Mathis Alix, Antoine, Camille, ainsi que tous les contributeurs, relecteurs et étudiants pour leurs retours.
