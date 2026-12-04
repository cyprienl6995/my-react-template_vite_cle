# Documentation (`docs/`)

Une audience par document : jamais de mélange fonctionnel/technique.

## 📗 `fonctionnel/` — QUOI / POURQUOI

Audience : utilisateurs, PO. Langage clair, sans jargon.

- `electron.md` : le mode application de bureau vu par l'utilisateur.

## 📘 `technique/` — COMMENT

Audience : développeurs.

- `electron.md` : intégration Electron (fichiers, formats de build, routing, TypeScript).
- `tests.md` : tests E2E Playwright (configuration, scripts, type-check, artefacts).
- `README.md` : guide développeur (créer une page, un store, des constantes, un hook, utiliser `lib/`, écrire des tests).

## Règles

- Fonctionnalité ajoutée/modifiée → mettre à jour `fonctionnel/` + `README.md` racine.
- Implémentation modifiée → mettre à jour `technique/`.
- Pour rédiger ou relire, activer le skill `writing-guidelines` (`/writing-guidelines`).

Voir `.clinerules/docs.md`.
