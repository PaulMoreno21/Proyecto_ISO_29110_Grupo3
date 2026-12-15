@echo off
cd /d "%~dp0"
"%~dp0runtime\node.exe" "%~dp0install.mjs"
if errorlevel 1 (
  echo No se completo la instalacion. Revisar el mensaje anterior.
) else (
  echo Instalacion terminada. Usar el acceso Iniciar ISO-Guia 29110.
)
pause
