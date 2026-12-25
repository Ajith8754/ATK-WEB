$ErrorActionPreference = 'Stop'

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$assertDir = Join-Path $root 'assert'
$breeds = @(
  'Sonali Chicken',
  'Giriraja Chicken',
  'Country Chicken',
  'White Duck',
  'Country Duck',
  'Kadaknath Chicken'
)
$extensions = @('.jpg', '.jpeg', '.png', '.webp', '.gif', '.avif')

$manifest = [ordered]@{}
foreach ($breed in $breeds) {
  $folder = Join-Path $assertDir $breed
  $files = @()
  if (Test-Path $folder) {
    $files = Get-ChildItem -Path $folder -File |
      Where-Object { $extensions -contains $_.Extension.ToLowerInvariant() } |
      Sort-Object Name |
      ForEach-Object { $_.Name }
  }
  $manifest[$breed] = @($files)
}

$json = $manifest | ConvertTo-Json -Depth 4
$jsonPath = Join-Path $assertDir 'breeds-manifest.json'
$jsPath = Join-Path $assertDir 'breeds-manifest.js'

[System.IO.File]::WriteAllText($jsonPath, $json + [Environment]::NewLine, [System.Text.UTF8Encoding]::new($false))
$jsContent = "// Auto-generated manifest of breed images in assert/`n// Run update-breed-images.bat if opening index.html directly via file:// after adding images.`nwindow.ATK_BREEDS_MANIFEST = $json;`n"
[System.IO.File]::WriteAllText($jsPath, $jsContent, [System.Text.UTF8Encoding]::new($false))

Write-Host "Updated breed manifests successfully:"
foreach ($breed in $breeds) {
  Write-Host (" - {0}: {1} image(s)" -f $breed, $manifest[$breed].Count)
}
