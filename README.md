# Mes dépenses

Application de suivi des dépenses au style iOS : tableau de bord mensuel, budgets par catégorie, objectifs d'épargne, analyse sur une période et sauvegarde complète.

Cette version fonctionne seule, sans compte Claude : il suffit d'un navigateur.

## Où sont mes données ?

- **Sur l'appareil uniquement.** Rien n'est envoyé sur Internet, et ce dépôt ne contient que le code de l'appli, jamais vos données.
- Elles ne se synchronisent pas entre appareils. Pour passer d'un appareil à un autre : **Réglages → Sauvegarde complète**, puis **Réglages → Restaurer une sauvegarde** sur l'autre appareil.
- Faites une sauvegarde régulièrement (l'appli vous le rappelle après 30 jours) et rangez le fichier dans un endroit à vous, par exemple iCloud Drive.

## Code de verrouillage

Dans **Réglages → Code de verrouillage**, choisissez un code de 4 ou 6 chiffres. Les données sont alors chiffrées sur l'appareil (AES-256, clé dérivée du code) et l'appli demande le code à l'ouverture. Face ID ou Touch ID peut le remplacer si l'appareil le permet.

Si le code est oublié, les données ne peuvent pas être récupérées : gardez une sauvegarde récente. Les sauvegardes faites avec le code actif sont chiffrées avec ce code.

## Mettre l'appli en ligne (GitHub Pages)

1. Sur GitHub, ouvrez ce dépôt puis **Settings → Pages**.
2. Dans **Build and deployment**, choisissez **Source : Deploy from a branch**, **Branch : main** et le dossier **/ (root)**, puis **Save**.
3. Après une minute, l'appli est disponible à l'adresse `https://<votre-pseudo>.github.io/budget/` (le nom du dépôt).

## L'installer sur l'iPhone

1. Ouvrez l'adresse ci-dessus dans **Safari**.
2. Touchez **Partager**, puis **Sur l'écran d'accueil**, puis **Ajouter**.
3. Ouvrez l'appli **depuis l'icône** et faites-y la restauration de votre sauvegarde : une appli ajoutée à l'écran d'accueil a son propre stockage, séparé de Safari.

Sur Android : ouvrez l'adresse dans Chrome, menu **⋮**, puis **Ajouter à l'écran d'accueil**.

## Fichiers

- `index.html` : toute l'appli (interface, calculs, stockage).
- `manifest.webmanifest` et `icons/` : nom, icône et ouverture en plein écran une fois installée.
- `sw.js` : garde une copie de l'appli pour qu'elle s'ouvre même sans connexion.
