# PowerShell test script for backend tracking endpoints
# This sends complete data directly to the backend to verify storage

$API_URL = if ($env:API_URL) { $env:API_URL } else { "https://root.servly.app/v1" }
$SESSION_ID = "test_session_$(Get-Date -Format 'yyyyMMddHHmmss')"

Write-Host "Testing backend at: $API_URL" -ForegroundColor Cyan
Write-Host "Session ID: $SESSION_ID" -ForegroundColor Yellow
Write-Host ""

# Test 1: Create session by IP
Write-Host "1. Getting/Creating session by IP..." -ForegroundColor Green
$headers = @{
    "Content-Type" = "application/json"
    "X-Forwarded-For" = "192.168.1.100"
}

try {
    $response = Invoke-RestMethod -Uri "$API_URL/tracking/session/by-ip" -Method Get -Headers $headers
    $response | ConvertTo-Json -Depth 10
} catch {
    Write-Host "Error: $_" -ForegroundColor Red
}

Write-Host ""
Write-Host "2. Sending complete session data to /tracking/start..." -ForegroundColor Green

# Test 2: Send complete session data
$sessionData = @{
    sessionId = $SESSION_ID
    deviceInfo = @{
        userAgent = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
        browser = "Chrome"
        browserVersion = "120.0"
        os = "Windows"
        osVersion = "10"
        device = "Desktop PC"
        deviceType = "desktop"
        isMobile = $false
        screenResolution = "1920x1080"
        viewport = @{
            width = 1920
            height = 937
        }
        pixelRatio = 1
        colorDepth = 24
        orientation = "landscape-primary"
    }
    locationInfo = @{
        country = "United States"
        region = "California"
        city = "San Francisco"
        timezone = "America/Los_Angeles"
        currency = "USD"
        language = "en-US"
        languages = @("en-US", "en")
        locale = "en-US"
        platform = "Win32"
        cookieEnabled = $true
        onLine = $true
        doNotTrack = $false
    }
    entryData = @{
        landingPage = "/early-access"
        fullUrl = "https://servly.app/early-access"
        referrer = "https://google.com"
        referrerDomain = "google.com"
        utmSource = "google"
        utmMedium = "cpc"
        utmCampaign = "launch"
        utmTerm = "ai web development"
        utmContent = "hero-cta"
        gclid = "test_gclid_123"
        fbclid = ""
        msclkid = ""
    }
}

$jsonBody = $sessionData | ConvertTo-Json -Depth 10

try {
    $response = Invoke-RestMethod -Uri "$API_URL/tracking/start" -Method Post -Headers @{"Content-Type"="application/json"} -Body $jsonBody
    $response | ConvertTo-Json -Depth 10
} catch {
    Write-Host "Error: $_" -ForegroundColor Red
}

Write-Host ""
Write-Host "3. Sending test event..." -ForegroundColor Green

# Test 3: Send an event
$eventData = @{
    sessionId = $SESSION_ID
    eventType = "test_event"
    eventData = @{
        test = $true
        timestamp = (Get-Date -Format "yyyy-MM-ddTHH:mm:ssZ")
    }
}

$eventJson = $eventData | ConvertTo-Json -Depth 10

try {
    $response = Invoke-RestMethod -Uri "$API_URL/tracking/event" -Method Post -Headers @{"Content-Type"="application/json"} -Body $eventJson
    $response | ConvertTo-Json -Depth 10
} catch {
    Write-Host "Error: $_" -ForegroundColor Red
}

Write-Host ""
Write-Host "Test complete! Check your backend database for session: $SESSION_ID" -ForegroundColor Cyan
Write-Host "Expected fields in locationInfo: 12 (country, region, city, timezone, currency, language, languages, locale, platform, cookieEnabled, onLine, doNotTrack)" -ForegroundColor Yellow
Write-Host "Expected fields in deviceInfo: 13 (userAgent, browser, browserVersion, os, osVersion, device, deviceType, isMobile, screenResolution, viewport, pixelRatio, colorDepth, orientation)" -ForegroundColor Yellow
Write-Host "Expected fields in entryData: 12 (landingPage, fullUrl, referrer, referrerDomain, utmSource, utmMedium, utmCampaign, utmTerm, utmContent, gclid, fbclid, msclkid)" -ForegroundColor Yellow