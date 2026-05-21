# PowerShell script to convert frontend JS data files to backend JSON seed files

$debugJsPath = "..\frontend\js\debug-data.js"
$dsaJsPath = "..\frontend\js\dsa-data.js"

# ---- CONVERT DEBUG DATA ----
$debugJs = Get-Content $debugJsPath -Raw

# Extract individual question objects using regex
$debugResult = @()
$languages = @("java", "python", "c")

# Parse each language section
foreach ($lang in $languages) {
    # Find the language section
    $pattern = "(?s)$lang\s*:\s*\[(.*?)\n\s*\]"
    if ($debugJs -match $pattern) {
        $section = $Matches[1]
        
        # Extract individual objects
        $qPattern = "(?s)\{\s*id:\s*'[^']+',\s*title:\s*'([^']+)',\s*difficulty:\s*'([^']+)',\s*buggyCode:\s*``([^``]*?)``,\s*correctCode:\s*``([^``]*?)``,\s*hint:\s*'([^']*)',\s*explanation:\s*'([^']*)'"
        
        $matches2 = [regex]::Matches($section, $qPattern)
        foreach ($m in $matches2) {
            $obj = @{
                title = $m.Groups[1].Value
                language = $lang
                difficulty = $m.Groups[2].Value
                buggyCode = $m.Groups[3].Value
                correctCode = $m.Groups[4].Value
                hint = $m.Groups[5].Value
                explanation = $m.Groups[6].Value
            }
            $debugResult += $obj
        }
    }
}

Write-Host "Parsed $($debugResult.Count) debug problems"

if ($debugResult.Count -gt 0) {
    $debugResult | ConvertTo-Json -Depth 5 | Set-Content "src\main\resources\seed-debug.json" -Encoding UTF8
    Write-Host "Written seed-debug.json"
} else {
    Write-Host "WARNING: No debug problems parsed!"
}

# ---- CONVERT DSA DATA ----
$dsaJs = Get-Content $dsaJsPath -Raw

# For DSA, we'll parse the JSON-like structure
# The DSA data is already very close to JSON format
# Remove the "const DSA_PROBLEMS = " prefix and trailing ";"
$dsaJson = $dsaJs -replace '(?s)^.*?const\s+DSA_PROBLEMS\s*=\s*', '' 
$dsaJson = $dsaJson -replace ';\s*$', ''

# Parse it
try {
    $dsaData = $dsaJson | ConvertFrom-Json
    
    $dsaResult = @()
    foreach ($p in $dsaData) {
        $obj = @{
            title = $p.title
            description = $p.description
            difficulty = $p.difficulty
            topic = $p.topic
            constraints = if ($p.constraints) { $p.constraints } else { "" }
            examples = if ($p.examples) { $p.examples } else { "" }
            expectedOutput = if ($p.expectedOutput) { $p.expectedOutput } else { "" }
            javaStarter = if ($p.javaStarter) { $p.javaStarter } else { "" }
            javaSolution = if ($p.javaSolution) { $p.javaSolution } else { "" }
            pythonStarter = if ($p.pythonStarter) { $p.pythonStarter } else { "" }
            pythonSolution = if ($p.pythonSolution) { $p.pythonSolution } else { "" }
            cStarter = if ($p.cStarter) { $p.cStarter } else { "" }
            cSolution = if ($p.cSolution) { $p.cSolution } else { "" }
            testCases = ($p.testCases | ConvertTo-Json -Compress)
        }
        $dsaResult += $obj
    }
    
    Write-Host "Parsed $($dsaResult.Count) DSA problems"
    $dsaResult | ConvertTo-Json -Depth 5 | Set-Content "src\main\resources\seed-dsa.json" -Encoding UTF8
    Write-Host "Written seed-dsa.json"
} catch {
    Write-Host "ERROR parsing DSA data: $_"
}
