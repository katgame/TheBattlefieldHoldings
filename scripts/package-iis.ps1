# Build Next.js standalone bundle and copy into iis-publish/ for xcopy to the server.
# Run from web/:  npm run build:iis
$ErrorActionPreference = "Stop"
$root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
Set-Location $root

$standalone = Join-Path $root ".next\standalone"
$staticSrc = Join-Path $root ".next\static"
$publicSrc = Join-Path $root "public"
$out = Join-Path $root "iis-publish"

if (-not (Test-Path $standalone)) {
  Write-Error "Missing .next\standalone - ensure next.config has output: 'standalone'"
}

if (Test-Path $out) { Remove-Item $out -Recurse -Force }
New-Item -ItemType Directory -Path $out | Out-Null

Write-Host "Copying standalone app to iis-publish..."
Copy-Item -Path (Join-Path $standalone "*") -Destination $out -Recurse -Force

$destNext = Join-Path $out ".next"
if (-not (Test-Path $destNext)) { New-Item -ItemType Directory -Path $destNext | Out-Null }

if (Test-Path $staticSrc) {
  Write-Host "Copying .next/static -> iis-publish/.next/static"
  Copy-Item -Path $staticSrc -Destination (Join-Path $destNext "static") -Recurse -Force
}

if (Test-Path $publicSrc) {
  Write-Host "Copying public -> iis-publish/public"
  Copy-Item -Path $publicSrc -Destination (Join-Path $out "public") -Recurse -Force
}

$wc = Join-Path $root "web.config"
if (Test-Path $wc) {
  Copy-Item $wc (Join-Path $out "web.config") -Force
  Write-Host "Copied web.config"
}

Write-Host "Done. Deploy the contents of: $out"
Write-Host 'On the server: run Node on port 3000; see DEPLOY-IIS.md. Point IIS physical path at iis-publish.'
