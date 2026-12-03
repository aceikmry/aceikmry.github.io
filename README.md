# Portfolio Technique — Aymerick Alguacil (BUT GEII · Parcours ESE)

Site portfolio en **Dark Mode** conçu pour accompagner mon CV et mon LinkedIn dans le cadre de ma recherche de **stage technicien électronique & systèmes embarqués de 8 à 10 semaines dès avril 2027 (Toulouse, Montpellier, Béziers)** et de l'évaluation du référentiel **BUT GEII**.

## Aperçu local immédiat
Extrayez l'archive ZIP puis double-cliquez sur `index.html`.

## Déploiement sur GitHub Pages (`aceikmry`)
Comme le dossier contient la vidéo de démonstration HD du robot suiveur de ligne (~29 Mo, alors que l'import web GitHub limite un fichier seul à 25 Mo), passez par **PowerShell** (`git push` accepte jusqu'à 100 Mo) :
```powershell
git init
git add .
git commit -m "Deploiement portfolio V4"
git branch -M main
git remote add origin https://github.com/aceikmry/portfolio.git
git push -u origin main
```
Allez ensuite dans **Settings → Pages**, sélectionnez la branche **`main`** et **`/ (root)`**, puis cliquez sur **Save**.

## Activation du formulaire de contact direct (1 seule fois)
1. Une fois votre site en ligne sur GitHub Pages (`https://aceikmry.github.io/portfolio/`), envoyez-vous un premier message test depuis le formulaire Contact.
2. Cliquez sur le lien de confirmation reçu dans votre boîte `alguacilaymerick@gmail.com`.
3. Tous les messages suivants arriveront directement dans votre boîte de réception sans ouvrir Outlook.
