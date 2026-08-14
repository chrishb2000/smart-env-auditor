@echo off
chcp 65001 > nul
title Smart Env Auditor - Christian Herencia

:MENU
cls
echo ======================================================================
echo                🛡️ SMART ENV AUDITOR - MENÚ INTERACTIVO
echo                Desarrollado por Christian Herencia
echo                https://christian-freelance.us/
echo ======================================================================
echo.
echo  [1] 🔍 Escanear archivo .env en busca de fugas de API Keys
echo  [2] 📝 Auto-generar plantilla .env.example segura
echo  [3] 🔄 Validar sincronización entre .env y .env.example
echo  [4] 🧪 Ejecutar pruebas unitarias de laboratorio
echo  [5] ❌ Salir
echo.
echo ======================================================================
set /p OPCION="Elige una opción (1-5) y presiona Enter: "

if "%OPCION%"=="1" goto ESCANEAR
if "%OPCION%"=="2" goto GENERAR
if "%OPCION%"=="3" goto VALIDAR
if "%OPCION%"=="4" goto TEST
if "%OPCION%"=="5" goto SALIR

echo.
echo Option invalida. Intenta de nuevo.
pause
goto MENU

:ESCANEAR
cls
echo ======================================================================
echo                     🔍 ESCANEO DE SEGURIDAD
echo ======================================================================
echo.
set /p ARCHIVO="Ingresa el nombre/ruta del archivo .env (Enter para default '.env'): "
if "%ARCHIVO%"=="" set ARCHIVO=.env

echo.
echo Analizando %ARCHIVO%...
echo.
node dist/index.js scan "%ARCHIVO%"
echo.
pause
goto MENU

:GENERAR
cls
echo ======================================================================
echo               📝 GENERACIÓN DE PLANTILLA .ENV.EXAMPLE
echo ======================================================================
echo.
set /p FUENTE="Archivo .env fuente (Enter para default '.env'): "
if "%FUENTE%"=="" set FUENTE=.env

set /p SALIDA="Archivo de salida (Enter para default '.env.example'): "
if "%SALIDA%"=="" set SALIDA=.env.example

echo.
echo Generando %SALIDA%...
echo.
node dist/index.js generate "%FUENTE%" "%SALIDA%"
echo.
pause
goto MENU

:VALIDAR
cls
echo ======================================================================
echo            🔄 VALIDACIÓN DE SINCRONIZACIÓN DE VARIABLES
echo ======================================================================
echo.
set /p ENV_FILE="Archivo .env (Enter para '.env'): "
if "%ENV_FILE%"=="" set ENV_FILE=.env

set /p EXAMPLE_FILE="Archivo .env.example (Enter para '.env.example'): "
if "%EXAMPLE_FILE%"=="" set EXAMPLE_FILE=.env.example

echo.
echo Validando sincronizacion...
echo.
node dist/index.js validate "%ENV_FILE%" "%EXAMPLE_FILE%"
echo.
pause
goto MENU

:TEST
cls
echo ======================================================================
echo                 🧪 EJECUCIÓN DE PRUEBAS UNITARIAS
echo ======================================================================
echo.
npm test
echo.
pause
goto MENU

:SALIR
cls
echo ¡Gracias por usar Smart Env Auditor!
echo Desarrollado por Christian Herencia - https://christian-freelance.us/
echo.
timeout /t 3 > nul
exit /b 0
