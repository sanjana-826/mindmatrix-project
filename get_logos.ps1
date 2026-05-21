$urls = @{
    "google" = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/google/google-original.svg"
    "amazon" = "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg"
    "tcs" = "https://www.google.com/s2/favicons?domain=tcs.com&sz=128"
    "infosys" = "https://upload.wikimedia.org/wikipedia/commons/9/95/Infosys_logo.svg"
    "jaro" = "https://www.google.com/s2/favicons?domain=jaroeducation.com&sz=128"
}

$results = @{}
$webclient = New-Object System.Net.WebClient
$webclient.Headers.Add("User-Agent", "Mozilla/5.0")

foreach ($key in $urls.Keys) {
    try {
        $bytes = $webclient.DownloadData($urls[$key])
        $base64 = [Convert]::ToBase64String($bytes)
        $ext = if ($urls[$key] -match "\.svg$") { "svg+xml" } elseif ($urls[$key] -match "\.svg") { "svg+xml" } else { "png" }
        $results[$key] = "data:image/$ext;base64,$base64"
    } catch {
        $results[$key] = "ERROR: $_"
    }
}

$results | ConvertTo-Json | Out-File -FilePath "b64_logos.json" -Encoding utf8
