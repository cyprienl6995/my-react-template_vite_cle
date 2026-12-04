# Documentation

## Principe : une audience par document
Jamais de mélange fonctionnel/technique dans le même fichier.

## Deux arborescences distinctes

### 📗 Documentation FONCTIONNELLE (QUOI / POURQUOI) — audience : utilisateurs, PO
- `README.md` : présentation, fonctionnalités, parcours utilisateur
- `docs/fonctionnel/` : un fichier par domaine (ex: `authentification.md`, `panier.md`)
- Langage clair, sans jargon technique

### 📘 Documentation TECHNIQUE (COMMENT) — audience : développeurs
- `docs/technique/` : `architecture.md`, `stores.md`, `composants.md`, `api.md`
- `memory-bank/` (optionnel, style Cline) :
  - `productContext.md` → lien vers la doc fonctionnelle
  - `systemPatterns.md` → architecture et décisions techniques
  - `techContext.md` → stack et setup
  - `activeContext.md` → travail en cours (mis à jour à chaque session)
  - `progress.md` → avancement et jalons

## Mise à jour
- Feature ajoutée/modifiée → mettre à jour `docs/fonctionnel/` + README
- Implémentation modifiée → mettre à jour `docs/technique/` (et `memory-bank/` si utilisé)
- Toujours préciser dans quel type de doc l'info a été écrite

<!-- .clinerules/docs.md -->
Pour rédiger ou relire de la documentation (README, `docs/fonctionnel/`,
`docs/technique/`), activer le skill `writing-guidelines` (`/writing-guidelines`)
qui applique le guide de style (voix, ton, format `file:line`).
Ne pas répéter les règles de style ici.