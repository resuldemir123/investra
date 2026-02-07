$url = "http://localhost:3001/analyze"
$body = @{
    pitch = "2024'te büyümesi beklenen evcil hayvan pazarı için bir uygulama: Köpek sahiplerini güvenilir gezdiricilerle buluşturan, GPS takipli ve sigortalı bir platform. Adı: DogGo."
} | ConvertTo-Json -Depth 5

try {
    Write-Host "Sending request to $url..."
    $response = Invoke-RestMethod -Uri $url -Method Post -Body $body -ContentType "application/json" -ErrorAction Stop
    Write-Host "Response received!"
    
    # Check simplified structure
    if ($response.scores) {
        Write-Host "Scores found: " ($response.scores | ConvertTo-Json -Depth 1)
    }
    else {
        Write-Host "WARNING: 'scores' not found in response"
    }
    
    if ($response.summary) {
        Write-Host "Summary: " $response.summary
    }

}
catch {
    Write-Host "Error:"
    Write-Host $_.Exception.Message
    if ($_.Exception.Response) {
        $reader = New-Object System.IO.StreamReader($_.Exception.Response.GetResponseStream())
        Write-Host "Body: " $reader.ReadToEnd()
    }
}
