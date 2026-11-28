# Mises à jour & Protection de ses notes

Anki EDN évolue au fil des nouvelles éditions de collèges et des retours de la communauté. Cette page explique comment arrivent les mises à jour et comment vos annotations personnelles restent protégées.

---

## Fonctionnement des mises à jour AnkiCollab

Au démarrage d'Anki sur ordinateur, **AnkiCollab** (`1957538407`) vérifie si des corrections ou ajouts validés par les modérateurs sont disponibles et vous propose de les appliquer.

### Suivre les items actualisés

Consultez l'état d'avancement des mises à jour par item dans le [Tableau des MAJ des items](https://docs.google.com/spreadsheets/d/1EpIQmvkDmqrqDy4YTaygqLuE0qrh2Q_t8FdQx6AdEhU/edit?usp=sharing) :

<details>
<summary><b>Afficher le tableau intégré des mises à jour par item</b></summary>

<div class="embed-container">
  <iframe 
    src="https://docs.google.com/spreadsheets/d/e/2PACX-1vQWeHJNksMrjEWhF6egJk2SjVVYPER7SZumpfqkrPFS6XGlNvX10TU5MvyaQIiWbH1_BlKLm10f0n66/pubhtml?gid=1009852412&amp;single=true&amp;widget=true&amp;headers=false"
    frameborder="0"
    scrolling="yes"
    title="Tableau des mises à jour des items Anki EDN"
    allowfullscreen>
  </iframe>
</div>

</details>

### Repérer les cartes modifiées

1. Ouvrez l'explorateur (<span class="tab-button active">Parcourir</span> / <kbd>B</kbd>) en mode <span class="cartes-anki-button">Cartes</span>.
2. Filtrez par étiquette mensuelle `tag:MAJ::MM/YY` (ex. `tag:MAJ::11/26`), `tag:NEW::MM/YY` <span class="gif-wrapper" data-video="videos/ajout-desuspendre.mp4" data-video-fallback="videos/ajout-desuspendre.mp4"></span> ou par date via `BetterSearch > Show Date Range Dialog for Edited | Added` (ou `edited:nombre-de-jour`).

> **Astuce — Revoir les changements mot à mot** : avec le greffon optionnel [Diff Hunk](./addons.md#diff-hunk) (`132168060`), vous pouvez inspecter et accepter/rejeter chaque modification bloc par bloc avant qu'elle ne touche vos cartes apprises.

---

<a id="protection-automatique-des-champs"></a>
## Protection automatique de vos notes

Vous pouvez annoter vos cartes sans craindre qu'une mise à jour n'écrase votre travail :

- **Champ `Erreurs faites`** : strictement personnel, il n'est **jamais** synchronisé ni écrasé par AnkiCollab.
- **Protection automatique des champs modifiés** : activable dans `Anki EDN > Paramètres EDN... > Addons et Outils`, elle ajoute automatiquement `AnkiCollab_Protect::<Nom_du_champ>` dès que vous modifiez un champ localement (bouton **Protéger maintenant** pour un scan immédiat).
- **Menus contextuels rapides** : faites un clic droit sur une carte (dans l'explorateur ou en révision) pour choisir *Anki Collab protect fileds of note*
- **Étiquettes manuelles** : `AnkiCollab_Protect::All` (toute la note) ou `AnkiCollab_Protect::Tags` (étiquettes seules).

---

## Synchronisation PC → Mobile

L'add-on AnkiCollab fonctionne uniquement sur **ordinateur**. Pour retrouver vos mises à jour sur téléphone ou tablette :
1. **Ouvrez Anki sur votre ordinateur** pour appliquer la mise à jour AnkiCollab ;
2. **Synchronisez avec AnkiWeb** (<kbd>Y</kbd>) ;
3. **Synchronisez votre application mobile** (**AnkiMobile** / **AnkiDroid**).

> Un problème de synchro ou d'image ? Consultez [FAQ & Dépannage](./faq_depannage.md).  
> **Étape suivante** : [Add-ons](./addons.md) ou [Contribuer au Deck](./contribuer.md).
