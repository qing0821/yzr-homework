$filePath = "d:\tope\tope-app\src\index.css"
$content = Get-Content -Path $filePath
$depth = 0
$openBraces = @()

for ($i = 0; $i -lt $content.Length; $i++) {
    $line = $content[$i]
    $lineNumber = $i + 1
    
    # Count open braces
    $openCount = ($line.ToCharArray() | Where-Object { $_ -eq '{' }).Count
    
    # Count close braces
    $closeCount = ($line.ToCharArray() | Where-Object { $_ -eq '}' }).Count
    
    # Update depth and track open braces
    for ($j = 0; $j -lt $openCount; $j++) {
        $depth++
        $openBraces += @{ Line = $lineNumber; Depth = $depth }
    }
    
    for ($j = 0; $j -lt $closeCount; $j++) {
        if ($depth -gt 0) {
            $depth--
            $openBraces = $openBraces[0..($openBraces.Length - 2)]
        } else {
            Write-Host "Warning: Extra closing brace at line $lineNumber"
        }
    }
    
    # Check for media queries
    if ($line -match '@media') {
        Write-Host "Media query at line $lineNumber (current depth: $depth)"
    }
}

Write-Host ""
Write-Host "Final depth: $depth"
if ($depth -gt 0) {
    Write-Host "Missing $depth closing brace(s)"
    Write-Host "Open blocks at lines: $($openBraces | ForEach-Object { $_.Line } | Join-String -Separator ', ')"
} else {
    Write-Host "All braces are properly closed!"
}
