[CmdletBinding()]
param([ValidateSet('smoke','regression','persona')][string]$Tag='smoke')
$ErrorActionPreference='Stop'
$root=Split-Path (Split-Path $PSScriptRoot -Parent) -Parent
$provider=Join-Path $root 'automation/config/environment.cjs'
$config = & node -e "process.stdout.write(JSON.stringify(require(process.argv[1]).android(process.argv[2])))" $provider $Tag
if($LASTEXITCODE -ne 0){throw 'Cannot load Android login configuration'}
$vars=($config | ConvertFrom-Json).PSObject.Properties
$previousVars=@{}
$devices=@(adb devices | Where-Object {$_ -match '\sdevice$'})
if($devices.Count -ne 1){throw 'Require one authorized Android device'}
if(!((adb shell dumpsys window policy) -match '^\s*showing=false')){throw 'Verify device is unlocked'}
if(!((adb shell pm path $($vars['MAESTRO_APP_ID'].Value)) -match '^package:')){throw 'Missing OmniPizza'}
$analytics=$env:MAESTRO_CLI_NO_ANALYTICS
$nonce=[guid]::NewGuid().ToString('N')
$workspace=Join-Path $PSScriptRoot '.maestro'
$tmp=Join-Path $env:TEMP "OmniPizza-$nonce"
$log=Join-Path $root "evidence/US-001-Maestro-$nonce.txt"
try {
  foreach($item in $vars){
    $previousVars[$item.Name]=[Environment]::GetEnvironmentVariable($item.Name)
    [Environment]::SetEnvironmentVariable($item.Name,$item.Value)
  }
  $env:MAESTRO_CLI_NO_ANALYTICS='1'
  $ErrorActionPreference='Continue'
  $summary=@(maestro test --debug-output $tmp --test-output-dir $tmp "--include-tags=$Tag" $workspace 2>&1 | ForEach-Object {
    $line=([string]$_) -replace "\x1B\[[0-9;]*m",""
    if($line -match '(?i)\[?(Passed|Failed|Skipped)\]?\s+US-001 - (TC-004|Exploratory) - (standard_user|problem_user|performance_glitch_user|error_user)\b'){
      "$($Matches[1]) $($Matches[2]) $($Matches[3])"
    }
  })
  $code=$LASTEXITCODE
  $ErrorActionPreference='Stop'
  $required=@{smoke=1;regression=4;persona=3}[$Tag]
  $passed=@($summary | Where-Object {$_ -match '^Passed '} | Sort-Object -Unique)
  $lines=@("UTC $([DateTime]::UtcNow.ToString('o')) tag=$Tag exit=$code")+$summary
  $lines | Out-File -Encoding utf8 -NoClobber $log
  $lines
  if($code -ne 0 -or $summary.Count -ne $required -or $passed.Count -ne $required){throw 'Run failed or incomplete. Verify filtered evidence before assigning a verdict.'}
} finally {
  foreach($key in $previousVars.Keys){[Environment]::SetEnvironmentVariable($key,$previousVars[$key])}
  $env:MAESTRO_CLI_NO_ANALYTICS=$analytics
}