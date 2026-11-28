# Anki EDN

<div class="stats-grid">
  <div class="stat-card">
    <span class="stat-number">~18 000</span>
    <span class="stat-label">cartes</span>
  </div>
  <div class="stat-card">
    <span class="stat-number">367</span>
    <span class="stat-label">items EDN couverts</span>
  </div>
  <div class="stat-card">
    <span class="stat-number">+1 300</span>
    <span class="stat-label">utilisateurs</span>
  </div>
  <div class="stat-card">
    <span class="stat-number">+100</span>
    <span class="stat-label">contributeurs</span>
  </div>
</div>

**Anki EDN** est un paquet collaboratif basé sur le travail et la méthodologie de [Léo Picat](https://picat.fr) (interne en MAR à Paris), maintenu collectivement pour suivre les référentiels des collèges d'enseignants.

Ce deck réunit **types de notes multiples** (Basique, Texte à trous, Syndrome, Sémiologie), **cartes liées entre-elles**, **tags par matières, item, rang et SDD**, et une suite de **greffons dédiés**. Comptez **5 à 10 minutes** pour tout installer et lancer vos premières révisions.

<div class="carousel-container">
<button class="carousel-btn carousel-prev">❮</button>
<figure class="carousel-slide active">
<img src="./images/tags_ilu.png" alt="Organisation des étiquettes par item et par rang"/>
<figcaption>Important : il faut lire et comprendre les items avant de débloquer les cartes</figcaption>
</figure>
<figure class="carousel-slide">
<img src="./images/paquet-edn-exemple-cartes-liees.png" alt="Exemple de carte sommaire et cartes liées"/>
<figcaption>Granulomatose avec polyangéite : une carte sommaire et des cartes liées.</figcaption>
</figure>
<figure class="carousel-slide">
<img src="./images/paquet-edn-exemple-syndrome.png" alt="Exemple de type de note Syndrome"/>
<figcaption>Type de note Syndrome pour s'entraîner à la reconnaissance de tableau clinique.</figcaption>
</figure>
<figure class="carousel-slide">
<img src="./images/paquet-edn-exemple-semiologie.png" alt="Exemple de type de note Sémiologie"/>
<figcaption>Type de note Sémiologie : reconnaissance visuelle d'images cliniques et d'examens.</figcaption>
</figure>
<figure class="carousel-slide">
<img src="./images/paquet-edn-exemple-mnemonics.png" alt="Exemple de champ Mnemonics"/>
<figcaption>Des mnémoniques pour aider à la rétention.</figcaption>
</figure>
<figure class="carousel-slide">
<img src="./images/paquet-edn-exemple-annales-rangs.png" alt="Étoiles d'annales EDN, pictogrammes de spécialité et barre de rang"/>
<figcaption>Repères visuels intégrés : étoiles d'annales EDN (★★★), pictogrammes de spécialité et barre de rang.</figcaption>
</figure>
<figure class="carousel-slide">
<img src="./images/paquet-edn-exemple-difficile.png" alt="Mise en évidence des cartes difficiles"/>
<figcaption>Les cartes difficiles sont mises en évidence.</figcaption>
</figure>
<button class="carousel-btn carousel-next">❯</button>
</div>

> **Utilisez d'abord un ordinateur** (Windows, macOS ou Linux) pour l'installation et les mises à jour collaboratives. Une fois synchronisé avec AnkiWeb, vous pouvez réviser librement sur **AnkiDroid**, **AnkiMobile** ou **AnkiWeb**.

Rejoignez [notre Discord](https://discord.gg/2A7zHAEBYt) pour poser vos questions ou consultez les [témoignages d'étudiants](./temoignages.md).

## Je n'ai jamais utilisé Anki

- Jetez un œil à [ce document d'introduction](https://drive.google.com/file/d/1UWSg3gj3PyIJq0oXetesZVlbJuRGxLrA/view?usp=drive_link).
- Ensuite, [ce Drive vous sera utile](https://drive.google.com/drive/u/0/folders/1M9hg4EMRoFRQ4wh_E2xIOu_bKmg7ze59).

---

<a id="première-installation--anki-ankicollab-téléchargement-du-deck-et-add-ons"></a>
<a id="installation-en-5-etapes"></a>
## Installation d'Anki EDN en 5 étapes

Installez Anki sur votre ordinateur, puis **l'assistant Anki EDN** télécharge automatiquement les 5 greffons indispensables[^1], prépare l'abonnement AnkiCollab, applique les préréglages FSRS recommandés, suspend le paquet pour les nouveaux utilisateurs et répare les liens entre les cartes.

<details>
<summary><b>Vous utilisiez déjà le paquet de Léo Picat ? (conserver votre progression)</b></summary>

Vous conservez l'intégralité de votre historique et de votre avancement :
1. Si vous avez personnalisé des cartes, ajoutez-leur l'étiquette `AnkiCollab_Protect::All` (ou activez la protection automatique dans `Anki EDN > Paramètres EDN...`).
2. Suivez les étapes 1 à 5 ci-dessous : à l'étape 5, répondez **Non** à la question « Est-ce votre première utilisation ? ».

</details>

### 1. Installer Anki sur ordinateur <span class="gif-wrapper" data-video="videos/installation-anki.mp4" data-video-fallback="videos/installation-anki.mp4"></span>

1. [Créez un compte AnkiWeb](https://ankiweb.net/account/signup) et validez l'e-mail de confirmation (ce compte à synchroniser vos révisions).
2. [Téléchargez et installez le logiciel Anki sur votre ordinateur](https://apps.ankiweb.net/#downloads).
3. Ouvrez **l'application Anki sur ordinateur**, cliquez sur <span class="tab-button active">Synchroniser</span> (<kbd>Y</kbd>) et connectez-vous avec votre compte AnkiWeb.

### 2. Installer l'assistant Anki EDN

1. Ouvrez `Outils > Greffons > Acquérir des greffons...` (<kbd>Ctrl</kbd>+<kbd>Maj</kbd>+<kbd>A</kbd>).
2. Collez le code de l'assistant :
   <span class="copy-block"><code>1167004460</code><span class="copy-feedback">Copié</span></span>
3. Validez avec **OK**, puis **fermez Anki et rouvrez-le**.

### 3. Lancer l'installation guidée

Au redémarrage, l'assistant ouvre la fenêtre **Bienvenue dans Anki EDN**.

1. Cliquez sur **Oui** : l'assistant installe automatiquement les 5 greffons essentiels (*AnkiCollab*, *Lier les Cartes*, *EDN Stat*, *BetterSearch*, *Symbols As You Type*).
2. Quand le message **« Les greffons nécessaires ont été installés »** apparaît, **fermez Anki puis rouvrez-le**.

> **Vous avez fermé la fenêtre par mégarde ?** Relancez l'assistant depuis `Anki EDN > Paramètres EDN...` ou via la boîte de dialogue d'installation au démarrage.

<a id="2-ankicollab-et-téléchargement-du-deck"></a>
### 4. Télécharger le paquet avec AnkiCollab <span class="gif-wrapper" data-video="videos/ankicollab-telechargement.mp4" data-video-fallback="videos/ankicollab-telechargement.mp4"></span>

1. Créez un compte AnkiCollab depuis Anki ou ce [site web](https://www.ankicollab.com/signup).
2. Dans Anki, connectez-vous via `AnkiCollab > Login`.
3. L'assistant copie automatiquement le code de partage ; collez-le dans **Share code** (<kbd>Ctrl</kbd>+<kbd>V</kbd> / <kbd>Cmd</kbd>+<kbd>V</kbd>) puis cliquez sur **Submit** :
   <span class="copy-block"><code>mango-may-georgia-eleven-moon-orange</code><span class="copy-feedback">Copié</span></span>
   
4. Cliquez sur **Save Settings** : le téléchargement du deck démarre.

<details>
<summary><b>Voir les captures AnkiCollab (Manage Subscriptions & Global Settings)</b></summary>

<figure style="width: 500px;">
  <img src="./images/ankicollab_manage_subscriptions.png" alt="AnkiCollab - Fenêtre Manage Subscriptions"/>
  <figcaption>Fenêtre Manage Subscriptions d'AnkiCollab avec le bouton Global Settings en bas.</figcaption>
</figure>

<figure style="width: 500px;">
  <img src="./images/ankicollab_global_settings.png" alt="AnkiCollab - Réglages globaux recommandés"/>
  <figcaption>Réglages généraux recommandés pour AnkiCollab.</figcaption>
</figure>

</details>

<a id="3-faire-fonctionner-lien-entre-les-cartes-réparation-des-nid"></a>
### 5. Finalisation automatique <span class="gif-wrapper" data-video="videos/reparation-nid.mp4" data-video-fallback="videos/reparation-nid.mp4"></span>

1. Au redémarrage suivant, l'assistant vous demande si c'est votre **première utilisation** :
   - **Oui** : toutes les cartes sont suspendues afin que vous les débloquiez progressivement, item par item.
   - **Non** (ancien utilisateur Léo Picat) : vos cartes, statistiques et intervalles existants sont conservés.
2. L'assistant applique automatiquement le préréglage **Anki EDN** (FSRS activé, rétention à 88 %) et **répare les identifiants (NID)** pour activer immédiatement les liens entre cartes.

<details>
<summary><b>Détail de ce que l'assistant configure automatiquement (greffons & options FSRS)</b> <span class="gif-wrapper" data-video="videos/options-revision.mp4" data-video-fallback="videos/options-revision.mp4"></span></summary>

**5 greffons essentiels installés :**

| Code AnkiWeb | Greffon | Rôle |
| :--- | :--- | :--- |
| `1957538407` | [AnkiCollab](https://ankiweb.net/shared/info/1957538407) | Téléchargement et synchronisation collaborative du paquet |
| `445658251` | [Lier les Cartes (Anki EDN)](https://ankiweb.net/shared/info/445658251) | Navigation interactive entre cartes liées, aperçu au survol et Quick Tagger (`T`) |
| `1674438508` | [EDN Stat](https://ankiweb.net/shared/info/1674438508) | Tableau de bord de progression par item, matière et SDD (`Ctrl+U`) |
| `1052724801` | [BetterSearch](https://ankiweb.net/shared/info/1052724801) | Recherche rapide dans les étiquettes et filtrage temporel |
| `2040501954` | [Symbols As You Type](https://ankiweb.net/shared/info/2040501954) | Saisie rapide des symboles et abréviations médicales |

**Préréglage d'options « Anki EDN » :**

| Réglage | Valeur appliquée | Justification |
| :--- | :--- | :--- |
| Nouvelles cartes / jour | **50** | Plafond de sécurité (viser 25 à 40 nouvelles cartes/jour[^30-40]) |
| Révisions / jour | **9999** | Ne jamais masquer de dette de révision |
| Algorithme FSRS | **Activé** | Planification adaptative long terme |
| Rétention souhaitée | **0,88 (88 %)** | Équilibre optimal entre volume quotidien et mémorisation sur 2–3 ans |
| Enfouir les cartes sœurs | **Activé** | Évite de revoir deux variantes d'une notion le même jour |
| Seuil Leech | **12** (Suspendre) | Met de côté les cartes échouées 12 fois |

<figure>
  <img src="./images/options.png" alt="Options recommandées du paquet Anki EDN" class="img-sm"/>
  <figcaption>Paramètres recommandés pour Anki EDN</figcaption>
</figure>

</details>

<details>
<summary><b>Installation manuelle de secours (si l'assistant est bloqué)</b></summary>

1. Ouvrez `Outils > Greffons > Acquérir des greffons...` (<kbd>Ctrl</kbd>+<kbd>Maj</kbd>+<kbd>A</kbd>) et collez l'ensemble des codes suivants :
   <span class="copy-block"><code>1167004460 1957538407 1052724801 445658251 1674438508 2040501954</code><span class="copy-feedback">Copié</span></span>
2. Redémarrez Anki, connectez-vous dans `AnkiCollab > Login`, puis ouvrez `AnkiCollab > Manage Subscriptions`.
3. Cliquez sur **Global Settings**, cochez **Update Decks on startup** et **Automatically suspend new Cards**, puis enregistrez.
4. Collez le code de partage `mango-may-georgia-eleven-moon-orange` et cliquez sur **Submit**.
5. Une fois téléchargé, exécutez `Anki EDN > Réparer les NID` et `Anki EDN > Rétablir les réglages du tuto...`.

</details>

---

## Débloquer votre premier item

> Lisez et comprenez l'item avant de débloquer ses cartes.

Appuyez sur <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>U</kbd> (ou cliquez sur **Débloquer un item étudié** sur l'écran d'accueil) :
- Recherchez l'item par numéro ou intitulé (ex. `145` ou `Endocardite`) ;
- Choisissez votre palier (*Essentiel : Sommaires + Rang A*, *Rang A complet* ou *Item complet*) : l'assistant débloque les cartes dans un ordre pédagogique logique (**Scaffolding**) et propose de les lancer immédiatement (*Learn Now*).

<details>
<summary><b>Méthode manuelle dans l'explorateur (recommandée)</b> <span class="gif-wrapper" data-video="videos/premier-pas-apercu.mp4" data-video-fallback="videos/premier-pas-apercu.mp4"></span></summary>

1. Ouvrez <span class="tab-button active">Parcourir</span> (<kbd>B</kbd>) et vérifiez en haut que vous êtes bien en mode <span class="cartes-anki-button">Cartes</span> (et non <span class="notes-anki-button">Notes</span>).
2. Pour tout suspendre au besoin <span class="gif-wrapper" data-video="videos/premier-pas-suspendre.mp4" data-video-fallback="videos/premier-pas-suspendre.mp4"></span> : déroulez `Étiquettes > EDN`, sélectionnez tout (<kbd>Ctrl</kbd>+<kbd>A</kbd>) puis suspendez (<kbd>Ctrl</kbd>+<kbd>J</kbd>).
3. Pour débloquer un item précis <span class="gif-wrapper" data-video="videos/premier-pas-desuspendre.mp4" data-video-fallback="videos/premier-pas-desuspendre.mp4"></span> : cliquez sur `EDN::item-XXX`, sélectionnez les cartes souhaitées et appuyez sur <kbd>Ctrl</kbd>+<kbd>J</kbd> / <kbd>Cmd</kbd>+<kbd>J</kbd>.

</details>

> **Habitude essentielle** : après votre premier mois de révisions, ouvrez les options du paquet (`⚙`) et cliquez sur **FSRS > Optimiser** (répétez une fois par mois).

---

**Pour aller plus loin :**
- [2. Réviser au quotidien & Personnaliser](./personnaliser_reviser.md)
- [3. FAQ & Dépannage](./faq_depannage.md)
- [5. Présentation rapide des Add-ons](./addons.md)

[^1]: Les 5 greffons installés automatiquement sont *AnkiCollab* (`1957538407`), *Lier les Cartes* (`445658251`), *EDN Stat* (`1674438508`), *BetterSearch* (`1052724801`) et *Symbols As You Type* (`2040501954`), pilotés par *Anki EDN Installer* (`1167004460`).
[^30-40]: Comme la plupart des items comptent environ 50 cartes, viser 25 à 40 nouvelles cartes/jour permet de tenir le rythme sur la durée sans accumuler une charge ingérable.
