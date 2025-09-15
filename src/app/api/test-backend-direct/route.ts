import { NextResponse } from 'next/server';

// Direct backend test - sends hardcoded complete data
export async function POST() {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'https://root.servly.app/v1';
  const testSessionId = `backend_test_${Date.now()}`;
  
  // Hardcoded complete data to eliminate any frontend issues
  const testData = {
    sessionId: testSessionId,
    deviceInfo: {
      userAgent: 'Mozilla/5.0 TEST BACKEND',
      browser: 'Chrome',
      browserVersion: '120.0',
      os: 'Windows',
      osVersion: '10',
      device: 'Test PC',
      deviceType: 'desktop',
      isMobile: false,
      screenResolution: '1920x1080',
      viewport: { width: 1920, height: 1080 },
      pixelRatio: 1,
      colorDepth: 24,
      orientation: 'landscape-primary'
    },
    locationInfo: {
      country: 'US',
      region: 'California',
      city: 'San Francisco',
      timezone: 'America/Los_Angeles',
      currency: 'USD',
      language: 'en-US',
      languages: ['en-US', 'en'],
      locale: 'en-US',
      platform: 'Win32',
      cookieEnabled: true,
      onLine: true,
      doNotTrack: false
    },
    entryData: {
      landingPage: '/test',
      fullUrl: 'https://test.com/test',
      referrer: 'https://google.com',
      referrerDomain: 'google.com',
      utmSource: 'test_source',
      utmMedium: 'test_medium',
      utmCampaign: 'test_campaign',
      utmTerm: 'test_term',
      utmContent: 'test_content',
      gclid: 'test_gclid',
      fbclid: 'test_fbclid',
      msclkid: 'test_msclkid'
    }
  };
  
  console.log('🧪 Backend Direct Test - Sending:', JSON.stringify(testData, null, 2));
  
  try {
    const response = await fetch(`${apiUrl}/tracking/start`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testData),
    });
    
    const result = await response.json();
    
    console.log('🧪 Backend Response:', result);
    
    // Now query the session to see what was actually saved
    const verifyResponse = await fetch(`${apiUrl}/tracking/session/${testSessionId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    }).catch(() => null);
    
    let savedData = null;
    if (verifyResponse) {
      savedData = await verifyResponse.json().catch(() => null);
    }
    
    return NextResponse.json({
      success: response.ok,
      testSessionId,
      dataSent: testData,
      backendResponse: result,
      savedDataVerification: savedData,
      analysis: {
        sentDeviceFields: Object.keys(testData.deviceInfo),
        sentLocationFields: Object.keys(testData.locationInfo),
        sentEntryFields: Object.keys(testData.entryData),
        message: 'Check database for session: ' + testSessionId + ' to see what was actually stored'
      }
    });
    
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
      testSessionId,
      dataSent: testData,
    }, { status: 500 });
  }
}