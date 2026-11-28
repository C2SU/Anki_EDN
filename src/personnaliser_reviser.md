# Réviser au quotidien & Personnaliser

Anki EDN intègre des outils dédiés pour cibler vos séances (matière, ECOS...), décoder les symboles sans effort et suivre votre avancement jusqu'aux EDN.

---

<a id="les-paquets"></a>
## Débloquer des items & Paquets filtrés

**Il n'y a qu'un seul paquet principal (`Anki EDN`).** Une carte peut concerner plusieurs items via ses étiquettes tout en n'appartenant qu'à un seul paquet à la fois[^approximation-rang].

> **Ne déplacez jamais les cartes hors du paquet `Anki EDN`** : AnkiCollab les rapatrierait automatiquement lors d'une mise à jour.

Pour étudier par item, spécialité ou préparer les ECOS, utilisez les deux outils intégrés :

- **Débloquer un item étudié** (<kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>U</kbd>, ou bouton sur l'écran d'accueil) :
  - Recherchez l'item par numéro ou intitulé et choisissez l'un des **3 paliers** : *Essentiel (Sommaires + Rang A)*, *Rang A complet*, ou *Item complet (Rang A + Rang B)* ;
  - Les nouvelles cartes sont ordonnées automatiquement par **tri Scaffolding** (*Sommaire → Définitions & Sémiologie → Examens complémentaires → Thérapeutique & Scores*) avec option de session immédiate (*Learn Now*). Le bouton **Scaffolder sans débloquer** permet aussi de réordonner les cartes déjà débloquées.
- **Générateur de paquets filtrés hiérarchiques** (`Anki EDN > Générateur de paquets filtrés...` ou <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>F</kbd>) :
  - Cochez vos spécialités, items ou l'onglet **ECOS (`EDN::SDD`)**, puis cliquez sur **Générer les paquets filtrés** (ou **Générer le Deck ECOS**) ;
  - Raccourcis : <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>R</kbd> pour **reconstruire**, <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>E</kbd> pour **vider** les paquets filtrés (les cartes retournent dans `Anki EDN` avec leurs nouveaux intervalles FSRS).

---

## Bien réviser ses cartes

- **À revoir** : en cas d'oubli même partiel. Laissez FSRS calculer l'intervalle, ne trichez pas.
- **Difficile** : usage exceptionnel (réponse juste après un long doute).
- **Facile** : uniquement pour les évidences.
- **Enfouir** (<kbd>-</kbd>) : repousse la carte au lendemain (utile si vous vous êtes spoilé ou s'il ne manquait qu'un micro-détail).

<figure>
    <img src="./images/illu_facile__difficile.png" alt="Choix des boutons de réponse Anki"/>
</figure>

- **FSRS** : cliquez sur **FSRS > Optimiser** dans les options du paquet (`⚙`) une fois par mois. <span class="gif-wrapper" data-video="videos/options-revision.mp4" data-video-fallback="videos/options-revision.mp4"></span>
- **Suivi de progression (`EDN Stat`)** : appuyez sur <kbd>Ctrl</kbd>+<kbd>U</kbd> (`Anki EDN > EDN Stat`) pour voir votre avancement par item, matière et situation de départ, ainsi que vos prévisions FSRS.

---

<a id="les-drapeaux"></a>
## Étiquettes, drapeaux & cartes liées

- **Cliquer sur un tag** en bas d'une carte ouvre directement sa recherche dans l'explorateur.
- **Édition rapide des tags en révision** : appuyez sur <kbd>T</kbd> (**Quick Tagger**) pour ajouter ou retirer une étiquette avec autocomplétion et suggestions intelligentes. 
- **Drapeaux** (<kbd>Ctrl</kbd>+<kbd>1</kbd> à <kbd>7</kbd>) ; Par exemple :
  - <span style="color: #F87171;" class="flag-anki-button">Rouge</span> : cartes à corriger ou modifier ;
  - <span style="color: #FDBA74;" class="flag-anki-button">Orange</span> : cartes que vous trouvez difficiles ;
  - <span style="color: #86EFAC;" class="flag-anki-button">Vert</span> : cartes importantes / incontournables.
- **Cartes liées** : survolez un lien `<kbd>` (ou utilisez <kbd>P</kbd>, <kbd>N</kbd>, <kbd>R</kbd>, <kbd>Z</kbd>) pour afficher un aperçu sans quitter votre carte ; faites un clic droit pour **Apprendre maintenant** ou **Noter** directement la carte liée.

---

## Paramètres EDN : personnaliser vos cartes

Le menu **`Anki EDN > Paramètres EDN...`** centralise vos préférences visuelles et comportementales (synchronisées automatiquement avec AnkiMobile / AnkiDroid via vos médias).

<figure>
  <img src="./images/paquet-edn-exemple-annales-rangs.png" alt="Repères visuels sur les cartes : étoiles d'annales, pictogrammes et barre de rang"/>
  <figcaption>Exemple de carte avec barre de rang, pictogrammes de spécialité et étoiles d'annales EDN (★★★).</figcaption>
</figure>

<details>
<summary><b>Voir le détail des 3 onglets de Paramètres EDN</b></summary>

<figure style="width: 500px;">
  <img src="./images/edn_reglages_cartes.png" alt="Fenêtre Paramètres Anki EDN — Réglages Cartes"/>
  <figcaption>Fenêtre de personnalisation des cartes et fonctionnalités Anki EDN.</figcaption>
</figure>

- **Réglages Cartes** :
  - **Infobulles des symboles et abréviations** *(activé par défaut)* : affiche la traduction au survol directement pendant les révisions ;
  - **Barre de couleur selon le rang** (`Rang A`, `Rang B`, `Rang C`, couleurs personnalisables) ;
  - **Pictogrammes de spécialité** *(PC et/ou mobile)* ;
  - **Étoiles « tombé »** *(PC et/ou mobile)* : jusqu'à 3 étoiles `★` en haut à gauche des cartes signalant les notions tombées aux annales (`tombé::*`), avec infobulle des examens ;
  - **Encadrement par drapeau et drapeaux virtuels** : bordure colorée selon les drapeaux Anki, drapeau virtuel sur les nouvelles cartes en 1re révision (sans modifier le vrai drapeau Anki), double drapeau (moitié gauche virtuelle / moitié droite réelle, en révision et dans les aperçus) et drapeau virtuel automatique après *N* échecs (défaut : 7) ;
  - **Formatage visuel automatique** : fusion des sauts de ligne consécutifs, retour à la ligne après chaque carte liée, majuscule automatique et nettoyage des couleurs parasites au copier-coller.
- **Addons et Outils** :
  - **Gestionnaire de greffons** : activation/désactivation et réinstallation en un clic des greffons indispensables et recommandés, raccourci **Importer symboles** (`raccourcis.csv`) et accès direct aux **Raccourcis clavier** ;
  - **Gestion multi-fenêtres** : ouverture simultanée de plusieurs fenêtres `Parcourir` et `Ajouter` ;
  - **Protection automatique des champs (AnkiCollab)** : détaillée dans [Mises à jour](./mises_a_jour_protection.md#protection-automatique-des-champs) ;
  - **Rappel d'optimisation FSRS** : rappel périodique configurable ;
  - **Éditeur** : insertion automatique d'une liste à puces dans les champs `Verso` ou `Description` vides.
- **Lier les cartes** :
  - **Lien miroir automatique (`A ↔ B`)** au collage d'un NID, **description contextuelle intelligente**, **suggestions de liens** et déclencheur (`nid:`) ;
  - **Miniature au survol** : affichage des drapeaux virtuels et masquage à la carte des sections secondaires (`Sources`, `Commentaires`, `Tags`, `Cartes Liées`, `Erreurs faites`, `Mnémotechniques`, `Infos supplémentaires`).

</details>

---

<a id="les-abréviations-et-symboles"></a>
## Les abréviations et symboles

Les symboles allègent visuellement les cartes pour réviser plus vite. **Pendant vos révisions sur ordinateur, survolez simplement un symbole (`☐`, `◊`, `PDCB`, `∀`, `∃`...) pour afficher sa traduction en infobulle** (réglable dans `Anki EDN > Paramètres EDN... > Réglages Cartes`).

<figure>
  <img src="./images/paquet-edn-exemple-symboles.png" alt="Infobulle de traduction d'un symbole au survol"/>
  <figcaption>Aperçu de l'infobulle affichée automatiquement au survol d'un symbole ou d'une abréviation.</figcaption>
</figure>

<details>
<summary><b>Consulter le tableau complet et le mémo PDF des symboles</b></summary>

<figure class="embed-figure">
    <div class="embed-container">
        <iframe src="./images/symboles.pdf" title="Mémo PDF des symboles et abréviations Anki EDN"></iframe>
    </div>
</figure>

- **Symboles de liaison**
  - `~` : environ | `/|` : ou | `∨` : et/ou | `&` : et
  - `%` : par rapport à | `α` : proportionnel à / dépend de | `//` : pareil que | `±` : plus ou moins
  - `{*objet*}` : exclu
- **Autres symboles**
  - `↕` ou `‡` : arrêt | `››` : début | `›` : puis / ensuite / en énième intention
  - `∀` : pour tout / tous les | `∃` : il existe / il est possible
  - `¬` : pas / non / dans le cas contraire | `Ø` : non / absence de
  - `◊` : il est possible / il y a parfois | `☐` : il faut / il doit / il y a toujours
  - `♆` : psychiatrique
- **Abréviations courantes**
  - `svr` : sévère | `ctrl` : contrôle | `R` : rien, aucun
  - `sup.` : superficiel / supérieur | `inf.` : inférieur | `lat.` : latéral | `méd.` : médian / médial
  - `sem.` : semaine | `S`<i>n</i> : semaine *n* | `M`<i>n</i> : mois *n* | `A`<i>n</i> : année *n*
  - `ATCD` : antécédent | `FdR` : facteur de risque | `vx` : vaisseau·x
  - `n parmi k` : combinaison | `panpan` : relation sexuelle
  - `aTDM` : angio-TDM (injecté) | `TMO` : Traitement Médicamenteux Optimal | `PDCB` : Perte De Conscience Brève
  - `ECR` : Essai Contrôlé Randomisé | `ITT` : Intention de Traiter | `Ag` : Antigène | `Ac` : Anticorps
  - `CPAM` : Caisse primaire d'assurance maladie | `SST` : Service de Santé au Travail
- **Marqueurs d'intensité / résultat**
  - `+` répété *n* fois : importance, élément principal d'une liste ou intensité
  - `+` : positif | `-` : négatif

</details>

<details>
<summary><b>Saisie rapide dans l'éditeur (Symbols As You Type)</b></summary>

L'assistant installe automatiquement **Symbols As You Type** (`2040501954`) et importe les abréviations du paquet via `Anki EDN > Paramètres EDN... > Addons et Outils > Importer symboles` (en préservant vos raccourcis personnels). Une fois configuré, tapez `:p` pour ⚠️ ou `=>` pour →.

En cas de besoin manuel :
1. <a href="./assets/raccourcis.csv" download>Téléchargez le fichier raccourcis.csv</a> ;
2. Dans Anki, ouvrez `Outils > Insert Symbol Options...` ;
3. Cliquez sur **Import**, sélectionnez `raccourcis.csv` puis validez.

<figure style="width: 300px;">
  <img src="./images/illu_symbol_options.png" alt="Options d'insertion de symboles dans Anki"/>
</figure>

</details>

> **Besoin d'aide ?** Consultez [3. FAQ & Dépannage](./faq_depannage.md) ou passez à [4. Mises à jour & Protection](./mises_a_jour_protection.md).

[^approximation-rang]: Le paquet, se voulant exhaustif, comprend à la fois des connaissances très rentables et d'autres plus anecdotiques. Vous pouvez suspendre les cartes que vous jugez non rentables.
