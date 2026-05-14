@echo off
setlocal

cd /d "%~dp0"
title Bloom Self Help App

set "PORT=8092"
set "APP_URL=http://localhost:%PORT%"
set "BROWSER=none"

if not exist "package.json" (
    echo package.json was not found in "%CD%".
    pause
    exit /b 1
)

where node >nul 2>nul
if errorlevel 1 (
    echo Node.js was not found.
    echo Install Node.js LTS, then rerun this launcher.
    pause
    exit /b 1
)

where npm >nul 2>nul
if errorlevel 1 (
    echo npm was not found.
    echo Reinstall Node.js LTS and make sure npm is included.
    pause
    exit /b 1
)

where npx >nul 2>nul
if errorlevel 1 (
    echo npx was not found.
    echo Reinstall Node.js LTS and make sure npx is included.
    pause
    exit /b 1
)

set "NPM_CMD=npm"
if exist "C:\Program Files\nodejs\npm.cmd" set "NPM_CMD=C:\Program Files\nodejs\npm.cmd"

set "NPX_CMD=npx"
if exist "C:\Program Files\nodejs\npx.cmd" set "NPX_CMD=C:\Program Files\nodejs\npx.cmd"

if not exist "node_modules" (
    echo node_modules was not found.
    echo Installing locked app dependencies from package-lock.json...
    if exist "package-lock.json" (
        call "%NPM_CMD%" ci
    ) else (
        call "%NPM_CMD%" install
    )
    if errorlevel 1 (
        echo Dependency install failed.
        pause
        exit /b 1
    )
)

echo.
echo Starting Bloom on %APP_URL%
echo Leave this window open while using the app.
echo Press Ctrl+C in this window to stop the dev server.
echo.
echo To test from a phone on the same Wi-Fi, use the LAN address Expo prints below.
echo It will look like http://192.168.x.x:%PORT%
echo.

powershell -NoProfile -ExecutionPolicy Bypass -Command "try { $response = Invoke-WebRequest -Uri '%APP_URL%' -UseBasicParsing -TimeoutSec 2; if ($response.StatusCode -eq 200) { exit 0 } } catch { }; exit 1"
if not errorlevel 1 (
    echo Bloom is already running on %APP_URL%.
    start "" "%APP_URL%"
    exit /b 0
)

start "Bloom Browser Waiter" /min powershell -NoProfile -ExecutionPolicy Bypass -Command "$url = '%APP_URL%'; for ($i = 0; $i -lt 60; $i++) { try { $response = Invoke-WebRequest -Uri $url -UseBasicParsing -TimeoutSec 2; if ($response.StatusCode -eq 200) { Start-Process $url; exit 0 } } catch { Start-Sleep -Seconds 2 } }; Write-Host 'Bloom did not become ready within two minutes.'; pause"
call "%NPX_CMD%" expo start --web --host lan --port %PORT%

if errorlevel 1 (
    echo.
    echo Bloom failed to start.
    pause
    exit /b 1
)
