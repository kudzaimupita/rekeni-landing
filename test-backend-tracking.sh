#!/bin/bash

# Test script for backend tracking endpoints
# This sends complete data directly to the backend to verify storage

API_URL="${API_URL:-https://root.servly.app/v1}"
SESSION_ID="test_session_$(date +%s)"

echo "Testing backend at: $API_URL"
echo "Session ID: $SESSION_ID"
echo ""

# Test 1: Create session by IP
echo "1. Getting/Creating session by IP..."
curl -X GET "$API_URL/tracking/session/by-ip" \
  -H "Content-Type: application/json" \
  -H "X-Forwarded-For: 192.168.1.100" \
  -s | jq .

echo ""
echo "2. Sending complete session data to /tracking/start..."

# Test 2: Send complete session data
curl -X POST "$API_URL/tracking/start" \
  -H "Content-Type: application/json" \
  -d '{
    "sessionId": "'$SESSION_ID'",
    "deviceInfo": {
      "userAgent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      "browser": "Chrome",
      "browserVersion": "120.0",
      "os": "Windows",
      "osVersion": "10",
      "device": "Desktop PC",
      "deviceType": "desktop",
      "isMobile": false,
      "screenResolution": "1920x1080",
      "viewport": {
        "width": 1920,
        "height": 937
      },
      "pixelRatio": 1,
      "colorDepth": 24,
      "orientation": "landscape-primary"
    },
    "locationInfo": {
      "country": "United States",
      "region": "California",
      "city": "San Francisco",
      "timezone": "America/Los_Angeles",
      "currency": "USD",
      "language": "en-US",
      "languages": ["en-US", "en"],
      "locale": "en-US",
      "platform": "Win32",
      "cookieEnabled": true,
      "onLine": true,
      "doNotTrack": false
    },
    "entryData": {
      "landingPage": "/early-access",
      "fullUrl": "https://servly.app/early-access",
      "referrer": "https://google.com",
      "referrerDomain": "google.com",
      "utmSource": "google",
      "utmMedium": "cpc",
      "utmCampaign": "launch",
      "utmTerm": "ai web development",
      "utmContent": "hero-cta",
      "gclid": "test_gclid_123",
      "fbclid": "",
      "msclkid": ""
    }
  }' \
  -s | jq .

echo ""
echo "3. Sending test event..."

# Test 3: Send an event
curl -X POST "$API_URL/tracking/event" \
  -H "Content-Type: application/json" \
  -d '{
    "sessionId": "'$SESSION_ID'",
    "eventType": "test_event",
    "eventData": {
      "test": true,
      "timestamp": "'$(date -u +"%Y-%m-%dT%H:%M:%SZ")'"
    }
  }' \
  -s | jq .

echo ""
echo "Test complete! Check your backend database for session: $SESSION_ID"
echo "Expected fields in locationInfo: 12 (country, region, city, timezone, currency, language, languages, locale, platform, cookieEnabled, onLine, doNotTrack)"
echo "Expected fields in deviceInfo: 13 (userAgent, browser, browserVersion, os, osVersion, device, deviceType, isMobile, screenResolution, viewport, pixelRatio, colorDepth, orientation)"
echo "Expected fields in entryData: 12 (landingPage, fullUrl, referrer, referrerDomain, utmSource, utmMedium, utmCampaign, utmTerm, utmContent, gclid, fbclid, msclkid)"