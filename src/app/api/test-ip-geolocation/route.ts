import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'https://root.servly.app/v1';
  
  console.log('🌍 Testing IP geolocation...');
  
  try {
    // First, get session by IP to see what location data the backend provides
    const response = await fetch(`${apiUrl}/tracking/session/by-ip`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        // Include real IP headers
        'X-Forwarded-For': request.headers.get('x-forwarded-for') || '',
        'X-Real-IP': request.headers.get('x-real-ip') || '',
      },
    });
    
    const data = await response.json();
    
    // Also try to get IP info directly if backend has such endpoint
    let ipInfo = null;
    try {
      const ipResponse = await fetch(`${apiUrl}/tracking/ip-info`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      if (ipResponse.ok) {
        ipInfo = await ipResponse.json();
      }
    } catch (e) {
      console.log('No /tracking/ip-info endpoint');
    }
    
    // Get public IP from external service for comparison
    let publicIp = null;
    let externalGeoData = null;
    try {
      // Get IP
      const ipResponse = await fetch('https://api.ipify.org?format=json');
      const ipData = await ipResponse.json();
      publicIp = ipData.ip;
      
      // Get geolocation for that IP
      const geoResponse = await fetch(`http://ip-api.com/json/${publicIp}`);
      if (geoResponse.ok) {
        externalGeoData = await geoResponse.json();
      }
    } catch (e) {
      console.error('Could not get external IP/geo data:', e);
    }
    
    return NextResponse.json({
      backendSessionResponse: data,
      backendIpInfo: ipInfo,
      yourPublicIp: publicIp,
      externalGeolocation: externalGeoData,
      analysis: {
        backendProvidesCity: !!data.city,
        backendProvidesCountry: !!data.country,
        backendProvidesRegion: !!data.region,
        expectedCity: externalGeoData?.city || 'Unknown',
        expectedCountry: externalGeoData?.country || 'Unknown',
        expectedRegion: externalGeoData?.regionName || 'Unknown',
      },
      message: 'Check if backend is providing city/country/region from IP geolocation',
    });
  } catch (error) {
    return NextResponse.json({
      error: error instanceof Error ? error.message : 'Unknown error',
      message: 'Failed to test IP geolocation',
    }, { status: 500 });
  }
}