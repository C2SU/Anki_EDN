# Guide des Mainteneurs & Scripts Vidéo

Cette section regroupe les protocoles destinés aux **mainteneurs et référents de matière** du paquet **Anki EDN** : validation des suggestions AnkiCollab, contrôle des tags et des liens NID, gestion des types de notes.

---

## 1. Workflow de modération sur AnkiCollab

1. **Contrôler les 4 critères obligatoires** sur chaque suggestion avant approbation :
   - **Justification & source explicite** si modification du contenu
   - **Tags complets** : item, matière, rang (EDN, rang::A/B/C)
   - **Syntaxe propre** : HTML léger, pas de doublon de clozes superflus .
   - **Liens entre cartes (`Cartes liées`)** : vérifier que tout `<kbd>...</kbd>` ou `nid:` pointe vers un `Nid` réellement existant dans la collection.
---

## 2. Tutoriels vidéo Mainteneurs

### Accepter / Refuser une suggestion sur AnkiCollab 
1. Ouvrir `ankicollab.com/ManageDecks` > onglet des suggestions en attente.
2. Inspecter le diff rouge/vert et lire la justification.
3. Vérifier `EDN::item-XXX`, `Rang::A/B`, puis cliquer sur **Approve** (ou saisir un motif clair avant **Deny**).

### Relire et importer avec Diff Hunk 
