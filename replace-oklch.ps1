
# Replace oklch colors with hex in all .tsx files
Get-ChildItem -Path . -Filter "*.tsx" -Recurse | ForEach-Object {
    $content = Get-Content $_.FullName -Raw
    $originalContent = $content
    
    # Replace specific oklch colors
    $content = $content -replace 'oklch\(0\.72 0\.13 235\)', '#3b82f6'
    $content = $content -replace 'oklch\(0\.78 0\.16 55\)', '#f59e0b'
    $content = $content -replace 'oklch\(0\.65 0\.17 280\)', '#8b5cf6'
    $content = $content -replace 'oklch\(0\.68 0\.18 140\)', '#10b981'
    
    # Also replace with opacity variations
    $content = $content -replace 'oklch\(0\.72 0\.13 235 / 0\.20\)', 'rgba(59, 130, 246, 0.20)'
    $content = $content -replace 'oklch\(0\.78 0\.16 55 / 0\.20\)', 'rgba(245, 158, 11, 0.20)'
    $content = $content -replace 'oklch\(0\.65 0\.17 280 / 0\.10\)', 'rgba(139, 92, 246, 0.10)'
    $content = $content -replace 'oklch\(0\.78 0\.16 55 / 0\.45\)', 'rgba(245, 158, 11, 0.45)'
    $content = $content -replace 'oklch\(0\.72 0\.13 235 / 0\.30\)', 'rgba(59, 130, 246, 0.30)'
    $content = $content -replace 'oklch\(0\.78 0\.16 55 / 0\.4\)', 'rgba(245, 158, 11, 0.4)'
    $content = $content -replace 'oklch\(0\.72 0\.13 235 / 0\.25\)', 'rgba(59, 130, 246, 0.25)'
    $content = $content -replace 'oklch\(0\.78 0\.16 55 / 0\.6\)', 'rgba(245, 158, 11, 0.6)'
    
    if ($content -ne $originalContent) {
        Write-Host "Updated: $($_.FullName)"
        Set-Content -Path $_.FullName -Value $content -NoNewline
    }
}

Write-Host "Done!"
