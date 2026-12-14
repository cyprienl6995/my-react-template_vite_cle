# Mode application de bureau (Electron)

## À quoi ça sert

Le template se lance comme site web ou comme application de bureau. Le même code React sert dans les deux cas.

## Parcours

1. Le développeur lance `npm run dev` : le serveur web démarre et Electron s'ouvre.
2. Electron ouvre une fenêtre et y charge l'application.
3. Le développeur modifie le code React, la fenêtre se met à jour.

## Différences avec le mode web

- L'application s'exécute dans une fenêtre de bureau, sans barre d'adresse.
- Les routes utilisent un `#` dans l'URL, par exemple `index.html#/`.
- Le renderer peut appeler le process principal via une API exposée (`window.electronAPI`).

## Construire une version distribuable

`npm run build:electron` prépare les fichiers. `npm run start:electron` lance l'application construite.
