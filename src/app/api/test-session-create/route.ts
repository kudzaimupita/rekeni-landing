import { NextResponse } from 'next/server';
import { getCompleteSessionData } from '@/lib/tracking/defaults';

// This endpoint tests creating a session with ALL data in a single request
export async function POST() {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'https://root.servly.app/v1';
  const completeData = getCompleteSessionData();
  const testSessionId = `test_complete_${Date.now()}`;
  
  console.log('🧪 TEST: Creating session with complete data');
  console.log('Session ID:', testSessionId);
  console.log('Device fields:', Object.keys(completeData.deviceInfo).length);
  console.log('Location fields:', Object.keys(completeData.locationInfo).length);
  console.log('Entry fields:', Object.keys(completeData.entryData).length);
  
  try {
    // Method 1: Try to create via /tracking/session/by-ip with data
    console.log('Method 1: POST to /tracking/session/by-ip with complete data');
    const method1Response = await fetch(`${apiUrl}/tracking/session/by-ip`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        deviceInfo: completeData.deviceInfo,
        locationInfo: completeData.locationInfo,
        entryData: completeData.entryData,
      }),
    });
    
    const method1Result = await method1Response.json();
    console.log('Method 1 Result:', method1Result);
    
    if (method1Result.success && method1Result.sessionId) {
      // Now verify the data was saved by fetching it back
      console.log('Verifying saved data for session:', method1Result.sessionId);
      
      // Send a test event to verify session exists with data
      const eventResponse = await fetch(`${apiUrl}/tracking/event`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          sessionId: method1Result.sessionId,
          eventType: 'test_verification',
          eventData: { test: true },
        }),
      });
      
      const eventResult = await eventResponse.json();
      
      return NextResponse.json({
        success: true,
        method: 'session/by-ip POST',
        sessionId: method1Result.sessionId,
        sessionResponse: method1Result,
        eventTestResult: eventResult,
        dataSent: {
          deviceInfo: completeData.deviceInfo,
          locationInfo: completeData.locationInfo,
          entryData: completeData.entryData,
        },
        message: 'Check your database to verify all fields are stored',
      });
    }
    
    // Method 2: Fallback to /tracking/start with createNewSession flag
    console.log('Method 2: POST to /tracking/start with createNewSession flag');
    const method2Response = await fetch(`${apiUrl}/tracking/start`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        sessionId: testSessionId,
        createNewSession: true,
        deviceInfo: completeData.deviceInfo,
        locationInfo: completeData.locationInfo,
        entryData: completeData.entryData,
      }),
    });
    
    const method2Result = await method2Response.json();
    
    return NextResponse.json({
      success: method2Response.ok,
      method: 'tracking/start with createNewSession',
      sessionId: testSessionId,
      sessionResponse: method2Result,
      dataSent: {
        deviceInfo: completeData.deviceInfo,
        locationInfo: completeData.locationInfo,
        entryData: completeData.entryData,
      },
      message: 'Check your database to verify all fields are stored',
    });
    
  } catch (error) {
    console.error('Test session creation error:', error);
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
      dataSent: {
        deviceInfo: completeData.deviceInfo,
        locationInfo: completeData.locationInfo,
        entryData: completeData.entryData,
      },
    }, { status: 500 });
  }
}