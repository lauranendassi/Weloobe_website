@echo off
chcp 65001 >nul
taskkill /im cloudflared.exe /f >nul 2>&1
if errorlevel 1 (
  echo Aucun partage en cours.
) else (
  echo Partage arrêté : l'adresse publique ne fonctionne plus.
)
if exist "%~dp0weloobeai-adresse.txt" del "%~dp0weloobeai-adresse.txt"
if /i not "%~1"=="/sans-pause" pause
