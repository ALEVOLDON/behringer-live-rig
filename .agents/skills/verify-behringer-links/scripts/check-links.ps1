param(
  [string]$Root = (Resolve-Path (Join-Path $PSScriptRoot '..\..\..\..')).Path
)

$ErrorActionPreference = 'Stop'
$files = @('index.html', 'i18n.js', 'app.js') | ForEach-Object { Join-Path $Root $_ } | Where-Object { Test-Path $_ }

$legacyHits = @()
$urls = [System.Collections.Generic.HashSet[string]]::new()

foreach ($file in $files) {
  $raw = Get-Content -Path $file -Raw -Encoding UTF8
  $legacy = [regex]::Matches($raw, 'https://www\.behringer\.com/(?:product\.html\?modelCode=|product\?modelCode=|brand/behringer/p/)[^\s"''<>)]+')
  foreach ($m in $legacy) {
    $legacyHits += "$(Split-Path $file -Leaf): $($m.Value)"
  }
  $all = [regex]::Matches($raw, 'https://www\.behringer\.com/en/products/[^\s"''<>)]+')
  foreach ($m in $all) {
    [void]$urls.Add($m.Value)
  }
}

$bad = 0
foreach ($url in ($urls | Sort-Object)) {
  try {
    $resp = Invoke-WebRequest -Uri $url -Method Get -MaximumRedirection 5 -TimeoutSec 12 -UseBasicParsing -UserAgent 'Mozilla/5.0'
    $title = if ($resp.Content -match '<title[^>]*>(.*?)</title>') { $matches[1].Trim() } else { 'NO TITLE' }
    Write-Output "$($resp.StatusCode) | $url | $title"
    if ($resp.StatusCode -ne 200) { $bad++ }
  } catch {
    $bad++
    $code = if ($_.Exception.Response) { [int]$_.Exception.Response.StatusCode } else { 'ERR' }
    Write-Output "$code | $url | FAIL"
  }
}

if ($legacyHits.Count -gt 0) {
  Write-Output '--- LEGACY URLS DETECTED ---'
  $legacyHits | ForEach-Object { Write-Output $_ }
}

Write-Output "TOTAL=$($urls.Count) BAD=$bad LEGACY_FORMAT=$($legacyHits.Count)"
if ($bad -gt 0 -or $legacyHits.Count -gt 0) { exit 1 }
