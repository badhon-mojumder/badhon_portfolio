$ErrorActionPreference = 'Stop'
$file = Join-Path $env:LOCALAPPDATA 'badhon-portfolio/admin.xml'
$credential = Import-Clixml -LiteralPath $file
Set-Clipboard -Value $credential.GetNetworkCredential().Password
Write-Output "Local portfolio admin password copied for $($credential.UserName). Clear the clipboard after signing in."
