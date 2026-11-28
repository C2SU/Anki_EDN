# Add-ons Anki EDN

Voici l'essentiel pour savoir à quoi sert chaque add-on de l'écosystème Anki EDN et comment les utiliser en 30 secondes.  
Pour le **mode d'emploi complet** (toutes les options avancées, menus contextuels et raccourcis détaillés), cliquez sur la **fiche AnkiWeb** de chaque greffon.

---

## Add-ons installés automatiquement

### Anki EDN Installer & Assistant (`1167004460`)
- **En une phrase** : configure tout l'environnement Anki EDN en 5 minutes et centralise vos outils quotidiens (déblocage d'items, paquets filtrés).
- **Prise en main (30 s)** :
  - Appuyez sur <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>U</kbd> pour **débloquer un item étudié** selon 3 paliers avec tri pédagogique *Scaffolding*.
  - Appuyez sur <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>F</kbd> pour ouvrir le **générateur de paquets filtrés** (matières, items, ECOS).
  - Ouvrez `Anki EDN > Paramètres EDN...` pour régler l'affichage des cartes (rangs, étoiles `tombé`, infobulles symboles, drapeaux virtuels).
- [**Manuel complet**](https://ankiweb.net/shared/info/1167004460)

### Lier les Cartes & Quick Tagger (`445658251`)
- **En une phrase** : crée des liens bidirectionnels entre vos cartes, affiche des aperçus flottants au survol et permet d'ajouter des étiquettes à la volée pendant vos révisions.
- **Prise en main (30 s)** :
  - **Éditeur** : tapez `nid:` ou appuyez sur <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>L</kbd> pour lier une carte ; appuyez sur <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>B</kbd> pour ouvrir le volet latéral *Assistant de Liens*.
  - **Révision** : survolez un lien `<kbd>` pour le prévisualiser (<kbd>P</kbd> carte mère, <kbd>N</kbd>/<kbd>R</kbd>/<kbd>Z</kbd> dans l'aperçu), clic droit pour *Apprendre maintenant* ou *Noter* la carte liée, et appuyez sur <kbd>T</kbd> pour éditer les étiquettes à la volée.
- [**Manuel complet**](https://ankiweb.net/shared/info/445658251)

### EDN Stat (`1674438508`)
- **En une phrase** : tableau de bord de progression dédié aux items EDN, spécialités et Situations de Départ (SDD), avec simulateur de charge FSRS.
- **Prise en main (30 s)** :
  - Appuyez sur <kbd>Ctrl</kbd>+<kbd>U</kbd> (`Anki EDN > EDN Stat`) pour visualiser votre avancement par item, matière ou SDD et filtrer par rang.
  - Cliquez sur n'importe quel item ou étiquette dans les graphiques pour l'ouvrir directement dans l'explorateur Anki.
- [**Manuel complet**](https://ankiweb.net/shared/info/1674438508)

### Anki EDN NID (`2135076010`)
- **En une phrase** : réaligne les identifiants uniques (NID) de vos notes sur la référence officielle pour réparer les liens entre cartes.
- **Prise en main (30 s)** :
  - **Note** : cette fonction est déjà intégrée dans *Anki EDN Installer* (`1167004460`). N'installez ce module que si vous n'utilisez pas l'Installer.
  - En cas de lien renvoyant vers une recherche vide, cliquez sur `Anki EDN > Réparer les NID`.
- [**Manuel complet**](https://ankiweb.net/shared/info/2135076010)

---

## Add-ons recommandés de l'équipe

<a id="diff-hunk"></a>
### Diff Hunk — Revue des mises à jour (`132168060`)
- **En une phrase** : inspecte mot à mot les mises à jour AnkiCollab et les imports `.apkg`/`.csv` dans un bac à sable non destructif avant de modifier vos cartes apprises.
- **Prise en main (30 s)** :
  - Lors d'une mise à jour, acceptez ou rejetez chaque changement bloc par bloc (<kbd>Y</kbd>/<kbd>N</kbd>, <kbd>F2</kbd> tout accepter, <kbd>F3</kbd> tout rejeter, <kbd>F4</kbd> tags seuls).
  - Dans l'explorateur (<kbd>B</kbd>), utilisez <kbd>Alt</kbd>+<kbd>H</kbd> pour consulter l'historique et rétablir d'anciennes versions d'une carte.
- [**Manuel complet**](https://ankiweb.net/shared/info/132168060)

<a id="alerte-fatigue"></a>
### Alerte Fatigue & Speed Focus (`1071808091`)
- **En une phrase** : détecte en temps réel la baisse de concentration par rapport à votre rythme habituel sur 30 jours et intègre un cadenceur *Speed Focus* (minuteur, alertes, auto-avance).
- **Prise en main (30 s)** :
  - En révision, laissez l'outil analyser votre cadence ; lorsqu'une alerte apparaît, indiquez si vous faites une pause ou si vous continuez pour calibrer l'algorithme.
  - Réglez la sensibilité et le cadenceur *Speed Focus* dans `Outils > Alerte Fatigue > Paramètres...`.
- [**Manuel complet**](https://ankiweb.net/shared/info/1071808091)

### Image Editor Enhanced (`1177622942`)
- **En une phrase** : recadrez, redressez, caviardez, annotez et passez en négatif radiographique vos images médicales directement dans l'éditeur Anki.
- **Prise en main (30 s)** :
  - Sélectionnez une image dans l'éditeur (ou clic droit > *Image Editor*) ou appuyez sur <kbd>Ctrl</kbd>+<kbd>Maj</kbd>+<kbd>I</kbd>.
  - Utilisez <kbd>C</kbd> (recadrer), <kbd>B</kbd> (caviardage noir), <kbd>A</kbd> (flèche), <kbd>I</kbd> (négatif radio) puis <kbd>Entrée</kbd> pour appliquer.
- [**Manuel complet**](https://ankiweb.net/shared/info/1177622942)

### Customize Keyboard Shortcuts Enhanced (`353547840`)
- **En une phrase** : clavier virtuel interactif (AZERTY/QWERTY...) centralisant tous les raccourcis d'Anki et des add-ons avec détection automatique des conflits.
- **Prise en main (30 s)** :
  - Appuyez sur <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>S</kbd> (`Outils > Customize Keyboard Shortcuts...`) pour visualiser les touches occupées et réassigner n'importe quel raccourci sans conflit.
- [**Manuel complet**](https://ankiweb.net/shared/info/353547840)

### Quick Image Search (`183246496`)
- **En une phrase** : ajoute un bouton et un raccourci dans l'éditeur de cartes pour lancer instantanément une recherche Google Images sur le texte de la carte.
- **Prise en main (30 s)** :
  - Dans l'éditeur, appuyez sur <kbd>Ctrl</kbd>+<kbd>Maj</kbd>+<kbd>1</kbd> (ou cliquez sur le bouton de la barre d'outils) pour ouvrir la recherche d'images correspondante dans votre navigateur.
- [**Manuel complet**](https://ankiweb.net/shared/info/183246496)

### Connecteur EDN (UNESS, prépas privés)
- **En une phrase** : ouvre directement les cartes Anki EDN correspondantes depuis les fiches **LiSA** et les corrections des **QCM**. Il faut installer [ça](https://ficello.github.io/qcm-k7x2/) 
- **Prise en main (30 s)** :
  - Cliquez sur le bouton **Anki EDN** depuis LiSA ou une correction QCM pour ouvrir l'explorateur Anki sur les cartes ciblées.
  - Vérifiez l'enregistrement du protocole à tout moment via `Anki EDN > Vérifier le connecteur UNESS (LiSA / BNE)`.
