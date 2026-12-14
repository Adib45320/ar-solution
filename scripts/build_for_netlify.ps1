$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
Set-Location -LiteralPath $root
if (-not (Get-Command node -ErrorAction SilentlyContinue)) { throw "Node.js is not installed. Install Node.js 22 LTS or later from https://nodejs.org/ first." }
if (-not (Get-Command npm.cmd -ErrorAction SilentlyContinue)) { throw "npm is not installed. Install Node.js from https://nodejs.org/ first." }
if (-not (Test-Path "node_modules/vite/package.json")) {
    Write-Host "Installing full React, React Bits and Vite dependencies..." -ForegroundColor Cyan
    & npm.cmd ci
    if ($LASTEXITCODE -ne 0) { throw "npm ci failed; cannot build the React application." }
}
Write-Host "Checking TypeScript, building Vite, and generating all five pages..." -ForegroundColor Cyan
& npm.cmd run build
if ($LASTEXITCODE -ne 0) { throw "Production build failed. Please copy the error and share it for a fix." }
if (-not (Test-Path "dist/index.html")) { throw "Build returned without dist/index.html. Deployment cancelled." }
$zip = Join-Path $root "AR_Solution_ReactBits_Netlify_Drop.zip"
if (Test-Path $zip) { Remove-Item -LiteralPath $zip -Force }
Compress-Archive -Path (Join-Path $root "dist/*") -DestinationPath $zip -Force
Write-Host "SUCCESS. Upload this pre-built ZIP at https://app.netlify.com/drop" -ForegroundColor Green
Write-Host $zip -ForegroundColor Yellow
