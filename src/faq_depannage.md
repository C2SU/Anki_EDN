# FAQ & Dépannage

Retrouvez ici la solution aux problèmes courants ainsi que toutes les réponses sur l'organisation, les mises à jour et la protection de vos notes.

---

## Dépannage rapide

| Problème rencontré | Solution immédiate |
| :--- | :--- |
| Conflit AnkiWeb lors de la synchronisation | Choisissez **Télécharger depuis AnkiWeb** si votre compte contient déjà vos révisions, ou **Envoyer vers AnkiWeb** s'il est neuf/vide. |
| La fenêtre de bienvenue de l'assistant ne s'affiche pas | Ouvrez `Anki EDN > Paramètres EDN...` puis cliquez sur **Rétablir les réglages du tuto** ou relancez Anki après connexion à AnkiWeb. |
| La fenêtre AnkiCollab ne s'est pas ouverte | Ouvrez `AnkiCollab > Manage Subscriptions`, collez le code `mango-may-georgia-eleven-moon-orange` et cliquez sur **Submit**. |
| Le paquet affiche 0 carte à réviser après l'installation | C'est normal : toutes les cartes sont suspendues au départ pour ne pas vous noyer. Débloquez votre premier item avec <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>U</kbd>. |
| Les liens entre cartes renvoient vers une recherche vide | Cliquez sur `Anki EDN > Réparer les NID`. |
| Images cassées sur les cartes | Cliquez sur `AnkiCollab > Check Media` puis synchronisez avec AnkiWeb (<kbd>Y</kbd>). |
| Aucune mise à jour proposée au démarrage | Vérifiez votre connexion (`AnkiCollab > Login`) et cochez **Update Decks on startup** dans `AnkiCollab > Manage Subscriptions > Global Settings`. |

---

## Lenteurs ou gels d'écran (Freezes)

Si Anki ralentit fortement ou se fige en révision/édition, installez l'outil de diagnostic **EDN Debug Profiler** :
<span class="copy-block"><code>1353971655</code><span class="copy-feedback">Copié</span></span> — [Fiche AnkiWeb](https://ankiweb.net/shared/info/1353971655)

1. Redémarrez Anki et reproduisez le ralentissement.
2. Ouvrez `Outils > Journal de Debug Profiler (EDN)...`.
3. Cliquez sur **Copier rapport de diagnostic** et transmettez-le sur [le Discord Anki EDN](https://discord.gg/2A7zHAEBYt) : l'équipe identifiera immédiatement le greffon ou le hook responsable.

---

## Questions fréquentes

### Installation & Transition

<details>
<summary><b>J'utilisais déjà le paquet de Léo Picat : comment passer sur Anki EDN sans perdre ma progression ?</b></summary>

1. Créez une sauvegarde préalable (`Fichier > Créer une sauvegarde`).
2. Si vous avez personnalisé certaines cartes, ajoutez-leur l'étiquette `AnkiCollab_Protect::All` (ou activez la protection automatique dans `Anki EDN > Paramètres EDN...`).
3. Suivez l'[installation en 5 étapes](./Anki_EDN.md#installation-en-5-etapes) et répondez **Non** à « Est-ce votre première utilisation ? ». Vos statistiques et intervalles FSRS sont conservés.

</details>

### Organisation & Révisions

<details>
<summary><b>Pourquoi les nouvelles cartes d'un item apparaissent-elles dans le désordre ?</b></summary>

Dans le paquet principal, Anki présente les nouvelles cartes selon l'ordre général. Pour découvrir un item dans un ordre pédagogique logique :
- **Méthode rapide (recommandée)** : appuyez sur <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>U</kbd> (**Débloquer un item étudié**), choisissez votre item et votre palier (*Essentiel*, *Rang A complet* ou *Item complet*) : le tri **Scaffolding** ordonne automatiquement *Sommaire → Définitions & Sémiologie → Examens complémentaires → Thérapeutique & Scores*.
- **Par paquet filtré** : ouvrez `Anki EDN > Générateur de paquets filtrés...` (<kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>F</kbd>), cochez l'item puis videz le paquet (<kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>E</kbd>) une fois terminé.

</details>

<details>
<summary><b>Puis-je déplacer les cartes dans des sous-paquets permanents par matière ?</b></summary>

Non : AnkiCollab gère toutes les cartes dans le paquet unique `Anki EDN` et rapatrierait les cartes déplacées lors de la mise à jour suivante. Pour travailler par matière ou par item, utilisez le **Générateur de paquets filtrés** (<kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>F</kbd>).

</details>

<details>
<summary><b>Comment réviser les items transversaux (parasitologie, pharmacologie...) ?</b></summary>

Utilisez les étiquettes dans l'explorateur (<kbd>B</kbd>) ou le générateur de paquets filtrés (<kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>F</kbd>), par exemple `tag:Infectiologie::Parasites`.

</details>

<details>
<summary><b>Que signifient les cartes marquées d'une étoile jaune ?</b></summary>

L'étoile correspond au marqueur natif d'Anki (`tag:marked`, touche <kbd>*</kbd> ou <kbd>Ctrl</kbd>+<kbd>K</kbd>). Elle n'indique pas les annales du concours (signalées en haut à gauche par les étoiles `tombé::*`). Préférez les [drapeaux](./personnaliser_reviser.md#les-drapeaux) pour hiérarchiser vos cartes.

</details>

<details>
<summary><b>Comment prendre une pause (week-end ou vacances) sans accumuler de retard ?</b></summary>

Avec le greffon optionnel [FSRS Helper](./Bonus.md) (`759844606`) :
- **À l'avance** : `Options > FSRS Helper > Jours faciles avec moins de révisions > Appliquer les jours faciles à des dates spécifiques`.
- **La veille du départ** : `Options > FSRS Helper > Schedule a Break` et indiquez la durée de votre pause.

</details>

<details>
<summary><b>Les ECOS alors ?</b></summary>

Le paquet intègre un balisage par Situations de Départ (`EDN::SDD::*`), un suivi dédié dans **EDN Stat** (<kbd>Ctrl</kbd>+<kbd>U</kbd>) et un bouton **Générer le Deck ECOS** dans le générateur de paquets filtrés (<kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>F</kbd>). Cet entraînement complète la mémorisation des connaissances sans remplacer la pratique orale (voir [Bonus — Préparation aux ECOS](./Bonus.md)).

</details>

### Mises à jour, Mobile & Sauvegardes

<details>
<summary><b>Puis-je recevoir les mises à jour sur téléphone ou tablette (iOS / Android) ?</b></summary>

L'add-on AnkiCollab fonctionne uniquement sur ordinateur. Ouvrez d'abord Anki sur votre PC/Mac pour récupérer la mise à jour, synchronisez avec AnkiWeb (<kbd>Y</kbd>), puis synchronisez votre application mobile. En cas de conflit de structure de modèle, choisissez **Envoyer vers AnkiWeb** depuis l'ordinateur puis **Télécharger depuis AnkiWeb** sur mobile.

</details>

<details>
<summary><b>Comment vérifier si une mise à jour récente a bien été appliquée ?</b></summary>

Dans l'explorateur (<kbd>B</kbd>), filtrez par `tag:MAJ::MM/YY` (ex. `tag:MAJ::11/26`), `tag:NEW::MM/YY` ou `edited:2` (notes modifiées ces 2 derniers jours).

</details>

<details>
<summary><b>Vais-je perdre mes modifications personnelles lors des mises à jour ?</b></summary>

Non si vous utilisez l'une de ces protections :
- **Champ `Erreurs faites`** : jamais synchronisé ni écrasé par AnkiCollab.
- **Protection automatique des champs** (`Anki EDN > Paramètres EDN...`) : appose `AnkiCollab_Protect::<Champ>` dès que vous modifiez un champ.
- **Protection manuelle** : `AnkiCollab_Protect::All` (toute la note) ou `AnkiCollab_Protect::Tags` (étiquettes seules).
- **Inspection bloc par bloc** : via le greffon [Diff Hunk](./addons.md#diff-hunk) (`132168060`).

</details>

<details>
<summary><b>Que signifie le message indiquant que des cartes ont été supprimées après une synchronisation ?</b></summary>

Ces cartes ont été retirées du deck officiel (obsolescence, doublon ou hors programme). AnkiCollab vous laisse le choix de les supprimer localement ou de les conserver.

</details>

<details>
<summary><b>Comment restaurer mes modifications personnelles après un incident sans perdre ma planification FSRS ?</b></summary>

1. Créez un profil temporaire (`Fichier > Changer de profil > Ajouter`).
2. Restaurez une sauvegarde automatique locale depuis `%appdata%/Anki2/[Profil]/backup/`.
3. Dans ce profil temporaire, sélectionnez les cartes concernées (`deck:"Anki EDN" -is:suspended`) et exportez-les en `.apkg` en **décochant** *Inclure les données de planification*.
4. Revenez sur votre profil principal et importez ce `.apkg` en choisissant *Fusionner les types de notes*.

</details>

### Contenu & Liens

<details>
<summary><b>Quelles sont les sources de référence utilisées pour les actualisations ?</b></summary>

Les dernières éditions des collèges d'enseignants de spécialités qui font foi pour le concours, complétées par les fiches LiSA (précisées via `source::[Année]::[Collège]` et le champ `Infos supplémentaires`).

</details>

<details>
<summary><b>Que faire si un item a très peu de cartes ou si un lien est marqué empty-nid ?</b></summary>

Certaines notions transversales sont classées sous d'autres items ou en cours d'enrichissement collaboratif. Vérifiez dans l'explorateur avec des mots-clés généraux, ou proposez vos cartes en suivant [Contribuer au Deck](./contribuer.md).

</details>
