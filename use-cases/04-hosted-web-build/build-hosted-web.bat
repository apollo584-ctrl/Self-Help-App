@echo off
setlocal

cd /d "%~dp0..\.."
title Bloom Hosted Web Build

echo.
echo Bloom hosted web build
echo ======================
echo.

if not exist "package.json" (
    echo package.json was not found. This script must stay inside use-cases\04-hosted-web-build.
    pause
    exit /b 1
)

where node >nul 2>nul
if errorlevel 1 (
    echo Node.js was not found. Install Node.js LTS, then rerun this script.
    pause
    exit /b 1
)

set "NODE_CMD=node"
if exist "C:\Program Files\nodejs\node.exe" set "NODE_CMD=C:\Program Files\nodejs\node.exe"

where npm >nul 2>nul
if errorlevel 1 (
    echo npm was not found. Reinstall Node.js LTS and include npm.
    pause
    exit /b 1
)

set "NPM_CMD=npm"
if exist "C:\Program Files\nodejs\npm.cmd" set "NPM_CMD=C:\Program Files\nodejs\npm.cmd"

where npx >nul 2>nul
if errorlevel 1 (
    echo npx was not found. Reinstall Node.js LTS and include npx.
    pause
    exit /b 1
)

set "NPX_CMD=npx"
if exist "C:\Program Files\nodejs\npx.cmd" set "NPX_CMD=C:\Program Files\nodejs\npx.cmd"

if not exist "node_modules" (
    echo Installing locked dependencies with npm ci...
    call "%NPM_CMD%" ci
    if errorlevel 1 (
        echo Dependency install failed.
        pause
        exit /b 1
    )
)

echo.
echo Running TypeScript...
call "%NODE_CMD%" ".\node_modules\typescript\bin\tsc" --noEmit
if errorlevel 1 (
    echo TypeScript failed. Fix those errors before hosting.
    pause
    exit /b 1
)

echo.
echo Running tests...
call "%NODE_CMD%" ".\node_modules\jest\bin\jest.js" --runInBand
if errorlevel 1 (
    echo Tests failed. Fix those errors before hosting.
    pause
    exit /b 1
)

echo.
echo Exporting Bloom to dist...
call "%NPX_CMD%" expo export -p web
if errorlevel 1 (
    echo Web export failed.
    pause
    exit /b 1
)

if not exist "dist\index.html" (
    echo Export finished, but dist\index.html was not found.
    pause
    exit /b 1
)

echo.
echo Build complete.
echo Upload the contents of the dist folder to Netlify.
echo.
pause
