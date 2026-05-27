# Build PM-OS-Dashboard.exe on Windows (requires Node + npm install in dashboard/)
# Run from vault root:  powershell -ExecutionPolicy Bypass -File bin\windows\build-exe.ps1

$ErrorActionPreference = "Stop"
$VaultRoot = Split-Path (Split-Path $PSScriptRoot -Parent) -Parent
$Dashboard = Join-Path $VaultRoot "dashboard"
$OutDir = Join-Path $VaultRoot "bin\windows"

Set-Location $Dashboard
if (-not (Test-Path "node_modules")) { npm install }

npm install --save-dev pkg@5.8.1

$Launcher = Join-Path $VaultRoot "bin\windows\launcher.cjs"
npx pkg $Launcher --targets node20-win-x64 --output (Join-Path $OutDir "PM-OS-Dashboard.exe") --compress GZip

Write-Host "Created: $OutDir\PM-OS-Dashboard.exe"
Write-Host "Note: You still need Node.js on PATH for 'npm run dev'. This exe opens the browser and starts the server via the vault scripts."
