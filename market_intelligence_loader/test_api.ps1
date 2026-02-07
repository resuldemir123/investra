$apiKey = "AIzaSyC-uwYgrVCYdLXL4UKv1ndTien-FWIHx-U"
$url = "https://generativelanguage.googleapis.com/v1beta/models?key=$apiKey"

try {
    $response = Invoke-RestMethod -Uri $url -Method Get -ErrorAction Stop
    Write-Host "Success! Found models:"
    $response.models | ForEach-Object { Write-Host $_.name }
} catch {
    Write-Host "Error accessing API:"
    Write-Host $_.Exception.Message
    if ($_.Exception.Response) {
        $stream = $_.Exception.Response.GetResponseStream()
        $reader = New-Object System.IO.StreamReader($stream)
        $body = $reader.ReadToEnd()
        Write-Host "Response Body: $body"
    }
}
