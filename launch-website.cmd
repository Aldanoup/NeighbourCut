@echo off
setlocal

set "SCRIPT=%~dp0launch-website.ps1"

powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%SCRIPT%"
if errorlevel 1 (
  echo.
  echo Launch failed. Press any key to close this window.
  pause >nul
)
