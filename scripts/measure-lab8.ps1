$files = @()
foreach ($dir in @('tests/e2e','tests/e2e-lab8','tests/pages','tests/components','tests/fixtures','tests/data')) {
    if (Test-Path $dir) { $files += Get-ChildItem -LiteralPath $dir -Recurse -Filter *.ts -File }
}
foreach ($pattern in @("getByPlaceholder('Username')", "getByTestId('inventory-item')")) {
    $hits = @($files | Select-String -SimpleMatch $pattern -AllMatches)
    $count = ($hits | ForEach-Object { $_.Matches.Count } | Measure-Object -Sum).Sum
    Write-Host "$pattern : $([int]$count)"
    $hits | ForEach-Object { Write-Host "  $($_.Path):$($_.LineNumber)" }
}
