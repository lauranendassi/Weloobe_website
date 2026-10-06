@echo off
chcp 65001 >nul
setlocal
title Partage du site WELOOBEAI
cd /d "%~dp0"

set "CF=C:\Program Files (x86)\cloudflared\cloudflared.exe"
if not exist "%CF%" set "CF=C:\Program Files\cloudflared\cloudflared.exe"
if not exist "%CF%" (
  echo cloudflared est introuvable. Installez-le avec : winget install --id Cloudflare.cloudflared
  pause
  exit /b 1
)

tasklist /fi "imagename eq cloudflared.exe" | find /i "cloudflared.exe" >nul
if not errorlevel 1 (
  echo Un partage est déjà en cours. Lancez d'abord arreter-partage.bat.
  if exist "%~dp0weloobeai-adresse.txt" type "%~dp0weloobeai-adresse.txt"
  pause
  exit /b 1
)

tasklist /fi "imagename eq httpd.exe" | find /i "httpd.exe" >nul
if errorlevel 1 (
  echo Apache n'est pas démarré : lancez-le depuis le panneau XAMPP, puis relancez ce script.
  pause
  exit /b 1
)

set "LOG=%~dp0weloobeai-tunnel.log"
if exist "%LOG%" del "%LOG%"
if exist "%~dp0weloobeai-adresse.txt" del "%~dp0weloobeai-adresse.txt"

echo Démarrage du tunnel Cloudflare (cloudflared tunnel --url http://localhost:80)...
start "" /b "%CF%" tunnel --no-autoupdate --url http://localhost:80 --logfile "%LOG%" >nul 2>&1

powershell -NoProfile -ExecutionPolicy Bypass -Command "$log = '%LOG%'; for ($i = 0; $i -lt 60; $i++) { if (Test-Path $log) { $m = Select-String -Path $log -Pattern 'https://[a-z0-9-]+\.trycloudflare\.com' | Select-Object -First 1; if ($m) { $u = $m.Matches[0].Value + '/wordpress/'; Set-Content -Path '%~dp0weloobeai-adresse.txt' -Value $u -Encoding ASCII; try { Set-Clipboard -Value $u } catch {}; Write-Host ''; Write-Host '==============================================================' -ForegroundColor Yellow; Write-Host '  ADRESSE PUBLIQUE A ENVOYER (copiée dans le presse-papiers) :' -ForegroundColor Yellow; Write-Host ''; Write-Host ('  ' + $u) -ForegroundColor Green; Write-Host ''; Write-Host '==============================================================' -ForegroundColor Yellow; exit 0 } }; Start-Sleep -Seconds 1 }; Write-Host 'Adresse publique introuvable après 60 s. Consultez weloobeai-tunnel.log.' -ForegroundColor Red; exit 1"
if errorlevel 1 (
  taskkill /im cloudflared.exe /f >nul 2>&1
  pause
  exit /b 1
)

echo.
echo  Laissez cette fenêtre ouverte pendant tout le partage.
echo  L'adresse change à chaque lancement : renvoyez-la si vous relancez le script.
echo  Le site demande l'identifiant et le mot de passe d'accès (voir C:\xampp\weloobeai-docs).
echo.
if /i "%~1"=="/sans-pause" exit /b 0
echo  Appuyez sur une touche pour ARRÊTER le partage.
pause >nul
call "%~dp0arreter-partage.bat" /sans-pause
