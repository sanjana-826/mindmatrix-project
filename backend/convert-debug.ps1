# Robust debug-data.js parser using char code for backtick
$raw = [System.IO.File]::ReadAllText("$PWD\..\frontend\js\debug-data.js")
$btChar = [char]96

# Step 1: Replace backtick-delimited strings with indexed placeholders
$codeStrings = @()
$sb = New-Object System.Text.StringBuilder
$inBT = $false
$codeBuf = $null
$codeIdx = 0

for ($i = 0; $i -lt $raw.Length; $i++) {
    $ch = $raw[$i]
    if ($ch -eq $btChar) {
        if (-not $inBT) {
            $inBT = $true
            $codeBuf = New-Object System.Text.StringBuilder
            [void]$sb.Append('"__CODE_')
            [void]$sb.Append($codeIdx)
            [void]$sb.Append('__"')
        } else {
            $inBT = $false
            $codeStrings += $codeBuf.ToString()
            $codeIdx++
        }
    } elseif ($inBT) {
        [void]$codeBuf.Append($ch)
    } else {
        [void]$sb.Append($ch)
    }
}

$processed = $sb.ToString()
Write-Host "Extracted $($codeStrings.Count) code strings"

# Step 2: Parse each question entry from the processed text
$debugProblems = @()
foreach ($lang in @('java', 'python', 'c')) {
    $langPattern = "(?s)$lang\s*:\s*\[(.*?)\n\s{2}\]"
    if ($processed -match $langPattern) {
        $section = $Matches[1]
        
        # Match entries - handle both single-quoted hints that may contain escaped apostrophes
        $entryPattern = "(?s)id:\s*'[^']+',\s*title:\s*'([^']+)',\s*difficulty:\s*'([^']+)',\s*\n?\s*buggyCode:\s*""__CODE_(\d+)__"",\s*\n?\s*correctCode:\s*""__CODE_(\d+)__"",\s*\n?\s*hint:\s*'((?:[^'\\]|\\.)*)',\s*\n?\s*explanation:\s*'((?:[^'\\]|\\.)*)'"
        
        $entries = [regex]::Matches($section, $entryPattern)
        
        foreach ($e in $entries) {
            $buggyIdx = [int]$e.Groups[3].Value
            $correctIdx = [int]$e.Groups[4].Value
            
            $obj = [ordered]@{
                title = $e.Groups[1].Value
                language = $lang
                difficulty = $e.Groups[2].Value
                buggyCode = $codeStrings[$buggyIdx]
                correctCode = $codeStrings[$correctIdx]
                hint = $e.Groups[5].Value
                explanation = $e.Groups[6].Value
            }
            $debugProblems += $obj
        }
        Write-Host "  $lang : $($entries.Count) entries"
    }
}

Write-Host "Total parsed: $($debugProblems.Count) debug problems"

if ($debugProblems.Count -gt 0) {
    $json = $debugProblems | ConvertTo-Json -Depth 5
    [System.IO.File]::WriteAllText("$PWD\src\main\resources\seed-debug.json", $json, [System.Text.Encoding]::UTF8)
    Write-Host "Written seed-debug.json"
} else {
    Write-Host "WARNING: 0 problems parsed"
}
