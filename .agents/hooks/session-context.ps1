$ErrorActionPreference = 'SilentlyContinue'
# Working directory when invoked by Antigravity is .agents/
$repoRoot = (Resolve-Path (Join-Path $PSScriptRoot '..\..')).Path

$branch = (git -C $repoRoot rev-parse --abbrev-ref HEAD 2>$null)
if (-not $branch) { $branch = 'unknown' }

$dirty = (git -C $repoRoot status --short 2>$null)
$dirtySummary = if ($dirty) { ($dirty -join '; ') } else { 'clean' }

$recentCommits = (git -C $repoRoot log --oneline -n 5 2>$null)
$commitsText = if ($recentCommits) { ($recentCommits -join "`n") } else { 'none' }

$urlCount = 0
$files = @('index.html', 'i18n.js', 'app.js') | ForEach-Object { Join-Path $repoRoot $_ } | Where-Object { Test-Path $_ }
$urls = [System.Collections.Generic.HashSet[string]]::new()
foreach ($f in $files) {
  $raw = Get-Content -Path $f -Raw -Encoding UTF8
  foreach ($m in [regex]::Matches($raw, 'https://www\.behringer\.com/en/products/[^\s"''<>)]+')) {
    [void]$urls.Add($m.Value)
  }
}
$urlCount = $urls.Count

$msg = @(
  "[BEHRINGER LIVE // RIG 26 — Session Context]"
  "Root: $repoRoot | Branch: $branch | Working tree: $dirtySummary"
  "Verified Behringer /en/products/ URLs in codebase: $urlCount"
  "Recent commits:`n$commitsText"
  "Rules: follow AGENTS.md (RU/EN parity across index.html + i18n.js, official /en/products/<code> URLs only, zero-build static site, mobile min-width:0 grid guard)."
  "Skills: verify-behringer-links, manage-rig-content (under .agents/skills/)."
) -join "`n"

$payload = @{
  injectSteps = @(
    @{
      systemMessage = @{
        systemMessage = $msg
      }
    }
  )
} | ConvertTo-Json -Depth 5 -Compress

[Console]::Out.Write($payload)
exit 0
