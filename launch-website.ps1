param(
  [switch]$UseSystemNode
)

$ErrorActionPreference = "Stop"

$ProjectRoot = Split-Path -Parent $PSCommandPath
$HostName = "127.0.0.1"
$PreferredPort = 3000
$MaxPort = 3010
$NodeVersion = "20.18.1"
$ToolsRoot = Join-Path $ProjectRoot ".tools"
$PortableNodeRoot = Join-Path $ToolsRoot "node"
$LegacyPortableNodeRoot = Join-Path $env:LOCALAPPDATA "NeighbourCut\portable-node"
$LogsRoot = Join-Path $ProjectRoot ".logs"
$StdoutLog = Join-Path $LogsRoot "website.out.log"
$StderrLog = Join-Path $LogsRoot "website.err.log"

function Test-NeighbourCutUrl {
  param([string]$Url)

  try {
    $response = Invoke-WebRequest -Uri $Url -UseBasicParsing -TimeoutSec 2
    return (
      $response.StatusCode -ge 200 -and
      $response.StatusCode -lt 500 -and
      $response.Content -match "NeighbourCut"
    )
  } catch {
    return $false
  }
}

function Get-AvailablePort {
  param(
    [int]$StartPort,
    [int]$EndPort
  )

  for ($port = $StartPort; $port -le $EndPort; $port++) {
    $url = "http://${HostName}:$port"
    if (Test-NeighbourCutUrl -Url $url) {
      return [pscustomobject]@{ Port = $port; Url = $url; AlreadyRunning = $true }
    }

    $listener = Get-NetTCPConnection -State Listen -LocalPort $port -ErrorAction SilentlyContinue
    if (-not $listener) {
      return [pscustomobject]@{ Port = $port; Url = $url; AlreadyRunning = $false }
    }
  }

  throw "No available local ports found from $StartPort to $EndPort."
}

function Get-PowerShellLiteral {
  param([string]$Value)

  return "'" + ($Value -replace "'", "''") + "'"
}

function Get-PortableNodeDirectory {
  return Join-Path $PortableNodeRoot "node-v$NodeVersion-win-x64"
}

function Get-PortableNpmPath {
  return Join-Path (Get-PortableNodeDirectory) "npm.cmd"
}

function Get-SystemNpmCommand {
  $npmCmd = Get-Command "npm.cmd" -ErrorAction SilentlyContinue
  if ($npmCmd) {
    return $npmCmd.Source
  }

  $npm = Get-Command "npm" -ErrorAction SilentlyContinue
  if ($npm) {
    return $npm.Source
  }

  return $null
}

function Install-PortableNode {
  New-Item -ItemType Directory -Force -Path $PortableNodeRoot | Out-Null

  $nodeDir = Get-PortableNodeDirectory
  $npmPath = Get-PortableNpmPath
  $legacyNodeDir = Join-Path $LegacyPortableNodeRoot "node-v$NodeVersion-win-x64"
  $legacyNpmPath = Join-Path $legacyNodeDir "npm.cmd"

  if ((-not (Test-Path $npmPath)) -and (Test-Path $legacyNpmPath)) {
    Write-Host "Copying existing portable Node.js into .tools..."
    Copy-Item -LiteralPath $legacyNodeDir -Destination $PortableNodeRoot -Recurse -Force
  }

  if (Test-Path $npmPath) {
    Write-Host "Using repo-local Node.js from .tools."
    return $npmPath
  }

  $zipPath = Join-Path $PortableNodeRoot "node-v$NodeVersion-win-x64.zip"
  if (-not (Test-Path $zipPath)) {
    Write-Host "Downloading portable Node.js $NodeVersion into .tools..."
    Invoke-WebRequest -Uri "https://nodejs.org/dist/v$NodeVersion/node-v$NodeVersion-win-x64.zip" -OutFile $zipPath
  }

  Write-Host "Preparing portable Node.js in .tools..."
  Expand-Archive -Path $zipPath -DestinationPath $PortableNodeRoot -Force

  if (-not (Test-Path $npmPath)) {
    throw "Portable npm was not found after extracting Node.js."
  }

  Write-Host "Using repo-local Node.js from .tools."
  return $npmPath
}

function Get-NpmCommand {
  if (-not $UseSystemNode) {
    $portableNpmPath = Get-PortableNpmPath
    if (Test-Path $portableNpmPath) {
      Write-Host "Using repo-local Node.js from .tools."
      return $portableNpmPath
    }

    return Install-PortableNode
  }

  $systemNpm = Get-SystemNpmCommand
  if ($systemNpm) {
    Write-Host "Using system npm at $systemNpm."
    return $systemNpm
  }

  Write-Host "System npm was not found; falling back to repo-local portable Node.js."
  return Install-PortableNode
}

function Install-DependenciesIfNeeded {
  param([string]$NpmCommand)

  $nextCommand = Join-Path $ProjectRoot "node_modules\.bin\next.cmd"
  if (Test-Path $nextCommand) {
    return
  }

  if (Test-Path (Join-Path $ProjectRoot "package-lock.json")) {
    Write-Host "Installing website dependencies with npm ci..."
    & $NpmCommand ci
  } else {
    Write-Host "Installing website dependencies with npm install..."
    & $NpmCommand install
  }

  if ($LASTEXITCODE -ne 0) {
    throw "Dependency installation failed."
  }
}

Set-Location -LiteralPath $ProjectRoot

if (-not (Test-Path (Join-Path $ProjectRoot "package.json"))) {
  throw "package.json was not found in $ProjectRoot."
}

$target = Get-AvailablePort -StartPort $PreferredPort -EndPort $MaxPort
if ($target.AlreadyRunning) {
  Write-Host "NeighbourCut is already running at $($target.Url)."
  Start-Process $target.Url
  exit 0
}

$npmCommand = Get-NpmCommand
$npmDirectory = Split-Path -Parent $npmCommand

Install-DependenciesIfNeeded -NpmCommand $npmCommand

New-Item -ItemType Directory -Force -Path $LogsRoot | Out-Null
if (Test-Path $StdoutLog) { Clear-Content -Path $StdoutLog }
if (Test-Path $StderrLog) { Clear-Content -Path $StderrLog }

$serverScript = @"
`$env:Path = $(Get-PowerShellLiteral $npmDirectory) + ';' + `$env:Path
Set-Location -LiteralPath $(Get-PowerShellLiteral $ProjectRoot)
& $(Get-PowerShellLiteral $npmCommand) run dev -- --hostname $HostName --port $($target.Port)
"@

$encodedCommand = [Convert]::ToBase64String([Text.Encoding]::Unicode.GetBytes($serverScript))
Start-Process -FilePath "powershell.exe" `
  -ArgumentList @("-NoProfile", "-ExecutionPolicy", "Bypass", "-EncodedCommand", $encodedCommand) `
  -WorkingDirectory $ProjectRoot `
  -WindowStyle Hidden `
  -RedirectStandardOutput $StdoutLog `
  -RedirectStandardError $StderrLog | Out-Null

Write-Host "Starting NeighbourCut at $($target.Url)..."

$isReady = $false
for ($attempt = 0; $attempt -lt 60; $attempt++) {
  if (Test-NeighbourCutUrl -Url $target.Url) {
    $isReady = $true
    break
  }

  Start-Sleep -Seconds 1
}

if (-not $isReady) {
  Write-Host "The website did not respond in time."
  Write-Host "Logs:"
  Write-Host "  $StdoutLog"
  Write-Host "  $StderrLog"
  exit 1
}

Write-Host "Opening $($target.Url)"
Start-Process $target.Url
