# Deploy TITEL company site to Cloudflare Pages (project: titel-company).
# Publishes files from this folder. Run only when ready.
param([string]$Branch = "main")
$ErrorActionPreference = "Stop"
Set-Location -LiteralPath $PSScriptRoot
Write-Host "Deploying TitelCompanySite -> Cloudflare Pages / titel-company ($Branch)"
cmd /c "npx --yes wrangler pages deploy . --project-name=titel-company --branch=$Branch"
exit $LASTEXITCODE
