@echo off
chcp 65001 > nul
title Smart Env Auditor - Christian Herencia

echo ======================================================================
echo             SMART ENV AUDITOR - APLICACION DE ESCRITORIO
echo             Desarrollado por Christian Herencia
echo             https://christian-freelance.us/
echo ======================================================================
echo.

:: 1. Verificación de Prerrequisito Node.js
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ ERROR: Node.js no está instalado en este equipo.
    echo.
    echo Para ejecutar esta aplicación, por favor descarga e instala Node.js gratis desde:
    echo 🌐 https://nodejs.org/ (Versión LTS recomendada)
    echo.
    echo Una vez instalado Node.js, vuelve a hacer doble clic en este archivo.
    echo.
    pause
    exit /b 1
)

:: 2. Auto-instalación de Librerías y Dependencias en primer uso
if not exist node_modules (
    echo 📦 Detectado primer uso descompreso. Instalando librerías necesarias...
    call npm install
    echo.
)

:: 3. Auto-compilación si dist no existe
if not exist dist (
    echo 🔨 Compilando aplicación TypeScript...
    call npm run build
    echo.
)

echo 🚀 Abriendo la aplicación de escritorio Electron...
echo.

npx electron . --disable-gpu 2>nul
