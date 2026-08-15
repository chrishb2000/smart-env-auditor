@echo off
title Smart Env Auditor - Christian Herencia

echo ======================================================================
echo             SMART ENV AUDITOR - APLICACION DE ESCRITORIO
echo             Desarrollado por Christian Herencia
echo             https://christian-freelance.us/
echo ======================================================================
echo.

where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ERROR: Node.js no esta instalado en este equipo.
    echo.
    echo Para ejecutar esta aplicacion, descarga e instala Node.js desde:
    echo https://nodejs.org/
    echo.
    echo Una vez instalado Node.js, vuelve a hacer doble clic en este archivo.
    echo.
    pause
    exit /b 1
)

if not exist node_modules (
    echo Instalando librerias necesarias en primer uso...
    call npm install
    echo.
)

if not exist dist (
    echo Compilando aplicacion...
    call npm run build
    echo.
)

echo Abriendo aplicacion de escritorio Electron...
echo.

npx electron . --disable-gpu 2>nul
