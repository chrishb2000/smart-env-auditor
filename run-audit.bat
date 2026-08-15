@echo off
chcp 65001 > nul
title Smart Env Auditor - Christian Herencia

echo ======================================================================
echo             SMART ENV AUDITOR - APLICACION DE ESCRITORIO
echo             Desarrollado por Christian Herencia
echo             https://christian-freelance.us/
echo ======================================================================
echo.
echo Abriendo la aplicacion de escritorio Electron...
echo.

npx electron . --disable-gpu --disable-software-rasterizer
