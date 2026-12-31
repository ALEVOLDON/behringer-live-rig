$ErrorActionPreference = 'SilentlyContinue'
$inputRaw = [Console]::In.ReadToEnd()

if (-not $inputRaw) {
  [Console]::Out.Write('{}')
  exit 0
}

try {
  $data = $inputRaw | ConvertFrom-Json
} catch {
  [Console]::Out.Write('{}')
  exit 0
}

$targetPath = $data.toolCall.args.Path
if (-not $targetPath -or ($targetPath -notmatch '\.js$')) {
  [Console]::Out.Write('{}')
  exit 0
}

if (-not (Test-Path $targetPath)) {
  [Console]::Out.Write('{}')
  exit 0
}

$nodeCmd = Get-Command node -ErrorAction SilentlyContinue
if (-not $nodeCmd) {
  [Console]::Out.Write('{}')
  exit 0
}

$ErrorActionPreference = 'Continue'
$err = & node --check $targetPath 2>&1
$exitCode = $LASTEXITCODE
$ErrorActionPreference = 'SilentlyContinue'
if ($exitCode -ne 0) {
  $errText = ($err | ForEach-Object { $_.ToString() }) -join "`n"
  $errText = $errText.Trim()
  $payload = @{
    overwriteResult = "[JS Syntax Guard Hook] node --check failed for $targetPath`n$errText"
  } | ConvertTo-Json -Depth 3 -Compress
  [Console]::Out.Write($payload)
  exit 0
}

[Console]::Out.Write('{}')
exit 0
