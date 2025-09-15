import { NextResponse } from 'next/server';
import { getCompleteSessionData } from '@/lib/tracking/defaults';

export async function GET() {
  // Get the complete default data that should be sent
  const completeData = getCompleteSessionData();
  
  console.log('🔍 Test endpoint - Complete data generated:', {
    deviceInfoFields: Object.keys(completeData.deviceInfo),
    locationInfoFields: Object.keys(completeData.locationInfo),
    entryDataFields: Object.keys(completeData.entryData),
    deviceInfo: completeData.deviceInfo,
    locationInfo: completeData.locationInfo,
  });
  
  // Test the backend endpoint
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'https://root.servly.app/v1';
  
  const testResults = {
    timestamp: new Date().toISOString(),
    apiUrl,
    dataBeingSent: completeData,
    fieldCounts: {
      deviceInfo: Object.keys(completeData.deviceInfo).length,
      locationInfo: Object.keys(completeData.locationInfo).length,
      entryData: Object.keys(completeData.entryData).length,
    },
    locationInfoFields: Object.keys(completeData.locationInfo),
    deviceInfoFields: Object.keys(completeData.deviceInfo),
    entryDataFields: Object.keys(completeData.entryData),
  };
  
  // Try to create a test session
  try {
    const response = await fetch(`${apiUrl}/tracking/session/by-ip`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    
    if (response.ok) {
      const sessionData = await response.json();
      
      // Now send the complete data to /tracking/start
      const startResponse = await fetch(`${apiUrl}/tracking/start`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          sessionId: sessionData.sessionId,
          deviceInfo: completeData.deviceInfo,
          locationInfo: completeData.locationInfo,
          entryData: completeData.entryData,
        }),
      });
      
      const startResult = await startResponse.json();
      
      return NextResponse.json({
        ...testResults,
        sessionCreated: true,
        sessionId: sessionData.sessionId,
        startEndpointResponse: startResult,
        message: 'Test completed successfully. Check the response to see what fields were sent.',
      });
    }
  } catch (error) {
    return NextResponse.json({
      ...testResults,
      error: error instanceof Error ? error.message : 'Unknown error',
      message: 'Test failed - check error details',
    }, { status: 500 });
  }
  
  return NextResponse.json(testResults);
}

export async function POST() {
  // Manual test endpoint to verify backend is receiving data correctly
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'https://root.servly.app/v1';
  const completeData = getCompleteSessionData();
  
  // Create a test session with explicit data
  const testData = {
    sessionId: `test_${Date.now()}`,
    deviceInfo: {
      userAgent: 'Test User Agent',
      browser: 'TestBrowser',
      browserVersion: '1.0',
      os: 'TestOS',
      osVersion: '1.0',
      device: 'Test Device',
      deviceType: 'desktop',
      isMobile: false,
      screenResolution: '1920x1080',
      viewport: { width: 1920, height: 1080 },
      pixelRatio: 1,
      colorDepth: 24,
      orientation: 'landscape-primary',
    },
    locationInfo: {
      country: 'US',
      region: 'CA',
      city: 'San Francisco',
      timezone: 'America/Los_Angeles',
      currency: 'USD',
      language: 'en-US',
      languages: ['en-US', 'en'],
      locale: 'en-US',
      platform: 'TestPlatform',
      cookieEnabled: true,
      onLine: true,
      doNotTrack: false,
    },
    entryData: {
      landingPage: '/test',
      fullUrl: 'https://example.com/test',
      referrer: 'https://google.com',
      referrerDomain: 'google.com',
      utmSource: 'test',
      utmMedium: 'test',
      utmCampaign: 'test',
      utmTerm: 'test',
      utmContent: 'test',
      gclid: 'test123',
      fbclid: 'test456',
      msclkid: 'test789',
    },
  };
  
  try {
    const response = await fetch(`${apiUrl}/tracking/start`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testData),
    });
    
    const result = await response.json();
    
    return NextResponse.json({
      success: response.ok,
      testDataSent: testData,
      backendResponse: result,
      message: 'Manual test data sent. Check backend to verify all fields are stored.',
    });
  } catch (error) {
    return NextResponse.json({
      error: error instanceof Error ? error.message : 'Unknown error',
      testDataAttempted: testData,
    }, { status: 500 });
  }
}