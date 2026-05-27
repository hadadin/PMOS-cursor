@echo off
setlocal EnableDelayedExpansion

REM Vault root = two levels up from bin\windows
set "SCRIPT_DIR=%~dp0"
set "VAULT_ROOT=%SCRIPT_DIR%..\.."
cd /d "%VAULT_ROOT%\dashboard"

where npm >nul 2>&1
if errorlevel 1 (
  msg * "PM OS: Node.js/npm not found. Install Node 20+ from https://nodejs.org then run bin\setup.sh"
  exit /b 1
)

REM Already listening on 3000
curl -sf http://localhost:3000 >nul 2>&1
if not errorlevel 1 (
  start "" http://localhost:3000
  exit /b 0
)

if not exist "node_modules\" (
  call npm install
)

start /B cmd /c "npm run dev > %TEMP%\pm-os-dashboard.log 2>&1"

timeout /t 3 /nobreak >nul
start "" http://localhost:3000
exit /b 0
