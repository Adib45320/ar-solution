$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
Set-Location -LiteralPath $root
if (-not (Get-Command node -ErrorAction SilentlyContinue)) { throw "Node.js is not installed. Install Node.js 22 LTS or later from https://nodejs.org/ first." }
if (-not (Get-Command npm.cmd -ErrorAction SilentlyContinue)) { throw "npm is not installed. Install Node.js from https://nodejs.org/ first." }
if (-not (Test-Path "node_modules/vite/package.json")) {
    Write-Host "Installing dependencies for the REAL React Bits version..." -ForegroundColor Cyan
    & npm.cmd ci
    if ($LASTEXITCODE -ne 0) { throw "npm ci failed. Check your internet connection, then run this script again." }
}
Write-Host "Starting the website at http://localhost:5173/ (browser opens automatically)." -ForegroundColor Green
& npm.cmd run dev -- --open
if ($LASTEXITCODE -ne 0) { throw "Vite failed to start." }
