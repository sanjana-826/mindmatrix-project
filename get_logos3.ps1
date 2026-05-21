$urls = @{
    "google" = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/google/google-original.svg"
    "amazon" = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazon/amazon-original-wordmark.svg"
    "tcs" = "https://upload.wikimedia.org/wikipedia/commons/b/b1/Tata_Consultancy_Services_Logo.svg"
    "infosys" = "https://upload.wikimedia.org/wikipedia/commons/9/95/Infosys_logo.svg"
    "jaro" = "https://media.licdn.com/dms/image/v2/C4D0BAQFn527fRkM0bQ/company-logo_200_200/company-logo_200_200/0/1655964893798/jaro_education_logo?e=2147483647&v=beta&t=Hw9H7O8hW7nU2Gg0mO0YV1rQo_x6hXbU7E7k7QoW0B0"
}

$results = @{}
foreach ($key in $urls.Keys) {
    try {
        $response = Invoke-WebRequest -Uri $urls[$key] -UseBasicParsing -Headers @{"User-Agent"="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"}
        $bytes = $response.Content
        $base64 = [Convert]::ToBase64String($bytes)
        $ext = if ($urls[$key] -match "\.svg") { "svg+xml" } else { "png" }
        $results[$key] = "data:image/$ext;base64,$base64"
    } catch {
        $results[$key] = "ERROR: $_"
    }
}
$results | ConvertTo-Json | Out-File -FilePath "b64_logos3.json" -Encoding utf8
