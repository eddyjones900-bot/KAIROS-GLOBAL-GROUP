# Script PowerShell pour démarrer l'application KAIROS
Write-Host "Démarrage de l'application KAIROS GLOBAL GROUP..." -ForegroundColor Green
Write-Host ""

# Vérifier que nous sommes dans le bon répertoire
if (-not (Test-Path "package.json")) {
    Write-Host "ERREUR: Le fichier package.json n'a pas été trouvé !" -ForegroundColor Red
    Write-Host "Assurez-vous d'être dans le répertoire 'kairos-app'" -ForegroundColor Yellow
    exit 1
}

# Vérifier les dépendances
Write-Host "Vérification des dépendances..." -ForegroundColor Cyan
npm list --depth=0

# Démarrer le serveur de développement
Write-Host ""
Write-Host "Démarrage du serveur de développement..." -ForegroundColor Cyan
Write-Host "L'application sera disponible à l'adresse : http://localhost:5173" -ForegroundColor Yellow
Write-Host "Appuyez sur Ctrl+C pour arrêter le serveur" -ForegroundColor Gray
Write-Host ""

npm run dev