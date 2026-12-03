# 📚 Anki EDN - Documentation & Guide de Transmission

> **Paquet Anki collaboratif pour les EDN**, basé sur le travail de [Léo Picat](https://picat.fr).  
> Hébergé par la **Corporation des Carabins de Sorbonne Université (C2SU)**.

---

## 🌐 Liens Importants

| Ressource | Lien |
|-----------|------|
| 📖 **Site de documentation** | [c2su.github.io/Anki_EDN](https://c2su.github.io/Anki_EDN/) |
| 💬 **Discord communautaire** | [discord.gg/2A7zHAEBYt](https://discord.gg/2A7zHAEBYt) |

---

## 🏗️ Structure du Projet

```
Anki_EDN/
├── book.toml          # Configuration mdBook
├── src/               # Contenu Markdown du site
│   ├── SUMMARY.md     # Table des matières / navigation
│   ├── Anki_EDN.md    # 1. Démarrer en 5 minutes
│   ├── personnaliser_reviser.md
│   ├── faq_depannage.md
│   ├── mises_a_jour_protection.md
│   ├── addons.md      # Présentation rapide des add-ons EDN
│   ├── contribuer.md
│   ├── temoignages.md
│   ├── Bonus.md
│   ├── mainteneurs.md
│   ├── missions.md
│   ├── assets/        # Fichiers téléchargeables (tags, raccourcis.csv)
│   ├── images/        # Captures et PDF symboles
│   └── videos/        # Démonstrations vidéo MP4
├── theme/             # CSS/JS personnalisé, démo interactive de cartes et favicon
├── tools/             # Scripts utilitaires (export_demo_cards.py pour générer theme/card-demo-data.js)
├── book/              # Build de production (mdbook build)
└── serve/             # Build de développement
```

---

## 🔧 Développement Local

### Prérequis
- [mdBook](https://rust-lang.github.io/mdBook/) (générateur de documentation Rust)
- T'es vraiment obligé de passer par mdbook pour modifier le site. Tu va voir c'est simple + l'IA connait bien.

### Installation de mdBook
- Installe Cargo (je te conseille de bosser avec Antigravity et de tout faire par son terminal)
```bash
# Via Cargo (Rust)
cargo install mdbook

# Ou via binaire pré-compilé (voir releases GitHub mdBook)
```

### Commandes

| Action | Commande |
|--------|----------|
| 🔄 **Build** | `mdbook build` |
| 👁️ **Serveur local** | `mdbook serve` (puis ouvrir `http://localhost:3000`) |
| 🧹 **Nettoyer** | `mdbook clean` |

---

## 🚀 Déploiement

Le site est déployé sur le FTP.
Tu colle simplement ton dosser Anki EDN dans le tools.

---

## 📋 Pour le Successeur

### Ce qu'il faut savoir

1. **Le deck Anki** utilise **AnkiCollab** pour la synchronisation collaborative
2. **La documentation** (ce repo) utilise **mdBook** + GitHub Pages
3. **La communauté** se coordonne principalement sur **Discord**

### Contacts clés

- **Léo Picat** : Créateur original du deck ([picat.fr](https://picat.fr))
- **AnkiCollab** : Plugin de synchronisation ([GitHub](https://github.com/CravingCrates/AnkiCollab-Plugin))
- **Angelo** : Créateur du projet ([Discord](https://discord.gg/2A7zHAEBYt)

### Fichiers importants à maintenir

| Fichier | Rôle |
|---------|------|
| `src/symboles.md` | Liste des abréviations |
| `src/mises_a_jour.md` | Changelog des items |

---

## 📜 Licence

Les licences sont séparées entre le corpus collaboratif et les outils/tutoriels :
- **Tutoriel, documentation, thèmes et scripts de ce dépôt (`Anki_EDN`), add-ons et outils associés** : **Copyright © 2024–2026 Angelo Marciszewer — Tous droits réservés** (usage personnel et pédagogique gratuit pour les étudiants ; voir [LICENSE](LICENSE)).
- **Corpus collaboratif du deck Anki EDN** (distribué séparément via AnkiCollab) : **Creative Commons Attribution - Pas d'Utilisation Commerciale - Partage dans les Mêmes Conditions 4.0 International (`CC BY-NC-SA 4.0`)**.

---

*Dernière mise à jour : Novembre 2026*  
*Créé par Angelo Marciszewer (Ficello)*
