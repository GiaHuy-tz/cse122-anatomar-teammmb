# PowerShell JSON-Server-compatible Mock REST API for db.json (port 3000)
# Useful on Windows machines where Node.js is not installed yet.
param(
  [int]$Port = 3000
)

$Root = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
$DbPath = Join-Path $Root "db.json"
$Prefix = "http://localhost:$Port/"

if (-not (Test-Path $DbPath)) {
  Write-Error "Cannot find db.json at $DbPath"
  exit 1
}

$Listener = New-Object System.Net.HttpListener
$Listener.Prefixes.Add($Prefix)
$Listener.Start()

Write-Host "AnatomAR Mock REST API running at $Prefix" -ForegroundColor Green
Write-Host "Endpoints: /systems /organs /quizzes /flashcards /users /notes /topicSuggestions /notifications" -ForegroundColor Cyan
Write-Host "Press Ctrl+C to stop." -ForegroundColor Yellow

function Send-Json($Response, [int]$StatusCode, $Object) {
  $Response.StatusCode = $StatusCode
  $Response.ContentType = "application/json; charset=utf-8"
  $Response.Headers.Add("Access-Control-Allow-Origin", "*")
  $Response.Headers.Add("Access-Control-Allow-Methods", "GET, POST, PATCH, PUT, DELETE, OPTIONS")
  $Response.Headers.Add("Access-Control-Allow-Headers", "Content-Type")
  $Json = if ($null -eq $Object) { "{}" } else { $Object | ConvertTo-Json -Depth 10 }
  $Bytes = [System.Text.Encoding]::UTF8.GetBytes($Json)
  $Response.ContentLength64 = $Bytes.Length
  $Response.OutputStream.Write($Bytes, 0, $Bytes.Length)
  $Response.Close()
}

try {
  while ($Listener.IsListening) {
    $Ctx = $Listener.GetContext()
    $Req = $Ctx.Request
    $Res = $Ctx.Response

    if ($Req.HttpMethod -eq "OPTIONS") {
      Send-Json $Res 200 @{}
      continue
    }

    $Db = Get-Content -Raw -Encoding UTF8 $DbPath | ConvertFrom-Json
    $Path = $Req.Url.AbsolutePath.Trim('/')
    $Parts = if ([string]::IsNullOrWhiteSpace($Path)) { @() } else { $Path.Split('/') }

    if ($Parts.Count -eq 0) {
      $Summary = @{}
      foreach ($Prop in $Db.PSObject.Properties) {
        $Summary[$Prop.Name] = @($Prop.Value).Count
      }
      Send-Json $Res 200 @{ service = "AnatomAR Mock API"; entities = $Summary }
      continue
    }

    $Entity = $Parts[0]
    $Id = if ($Parts.Count -ge 2) { [System.Uri]::UnescapeDataString($Parts[1]) } else { $null }
    $PropObj = $Db.PSObject.Properties[$Entity]

    if (-not $PropObj) {
      Send-Json $Res 404 @{ error = "Entity '$Entity' not found" }
      continue
    }

    $Items = [System.Collections.ArrayList]@($PropObj.Value)

    if ($Req.HttpMethod -eq "GET") {
      if ($Id) {
        $Match = $Items | Where-Object { "$($_.id)" -eq $Id } | Select-Object -First 1
        if ($Match) { Send-Json $Res 200 $Match } else { Send-Json $Res 404 @{ error = "Not found" } }
      } else {
        Send-Json $Res 200 @($Items)
      }
      continue
    }

    $Reader = New-Object System.IO.StreamReader($Req.InputStream, [System.Text.Encoding]::UTF8)
    $BodyText = $Reader.ReadToEnd()
    $Reader.Close()
    $Body = if ([string]::IsNullOrWhiteSpace($BodyText)) { $null } else { $BodyText | ConvertFrom-Json }

    if ($Req.HttpMethod -eq "POST" -and -not $Id -and $Body) {
      [void]$Items.Add($Body)
      $Db.$Entity = @($Items)
      $Db | ConvertTo-Json -Depth 10 | Set-Content -Encoding UTF8 $DbPath
      Send-Json $Res 201 $Body
      continue
    }

    if (($Req.HttpMethod -eq "PATCH" -or $Req.HttpMethod -eq "PUT") -and $Id -and $Body) {
      $Target = $Items | Where-Object { "$($_.id)" -eq $Id } | Select-Object -First 1
      if (-not $Target) { Send-Json $Res 404 @{ error = "Not found" }; continue }
      foreach ($p in $Body.PSObject.Properties) {
        $Target | Add-Member -NotePropertyName $p.Name -NotePropertyValue $p.Value -Force
      }
      $Db.$Entity = @($Items)
      $Db | ConvertTo-Json -Depth 10 | Set-Content -Encoding UTF8 $DbPath
      Send-Json $Res 200 $Target
      continue
    }

    if ($Req.HttpMethod -eq "DELETE" -and $Id) {
      $Remaining = @($Items | Where-Object { "$($_.id)" -ne $Id })
      $Db.$Entity = $Remaining
      $Db | ConvertTo-Json -Depth 10 | Set-Content -Encoding UTF8 $DbPath
      Send-Json $Res 200 @{ deleted = $Id }
      continue
    }

    Send-Json $Res 405 @{ error = "Method not allowed" }
  }
} finally {
  $Listener.Stop()
  $Listener.Close()
}
