@echo off
setlocal

cd /d "%~dp0..\.."
title Bloom Hosted Web Preview

if not exist "dist\index.html" (
    echo dist\index.html was not found.
    echo Run use-cases\04-hosted-web-build\build-hosted-web.bat first.
    pause
    exit /b 1
)

set "NODE_CMD=node"
if exist "C:\Program Files\nodejs\node.exe" set "NODE_CMD=C:\Program Files\nodejs\node.exe"

call "%NODE_CMD%" "use-cases\04-hosted-web-build\preview-dist.mjs"
