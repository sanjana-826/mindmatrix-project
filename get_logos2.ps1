$urls = @{
    "google" = "https://icons.duckduckgo.com/ip3/google.com.ico"
    "amazon" = "https://icons.duckduckgo.com/ip3/amazon.com.ico"
    "tcs" = "https://icons.duckduckgo.com/ip3/tcs.com.ico"
    "infosys" = "https://icons.duckduckgo.com/ip3/infosys.com.ico"
    "jaro" = "https://icons.duckduckgo.com/ip3/jaroeducation.com.ico"
}

$results = @{}
$webclient = New-Object System.Net.WebClient
$webclient.Headers.Add("User-Agent", "Mozilla/5.0 (Windows NT 10.0; Win64; x64)")

foreach ($key in $urls.Keys) {
    try {
        $bytes = $webclient.DownloadData($urls[$key])
        $base64 = [Convert]::ToBase64String($bytes)
        $results[$key] = "data:image/x-icon;base64,$base64"
    } catch {
        $results[$key] = "ERROR: $_"
    }
}

$results | ConvertTo-Json | Out-File -FilePath "b64_logos2.json" -Encoding utf8
