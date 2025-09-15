'use client';

import { useEffect, useState } from 'react';
import { SessionTracker } from '@/lib/tracking/session-tracker';
import { getCompleteSessionData } from '@/lib/tracking/defaults';

export function TrackingDebugger() {
  const [sessionData, setSessionData] = useState<any>(null);
  const [completeData, setCompleteData] = useState<any>(null);
  const [apiUrl, setApiUrl] = useState<string>('');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const tracker = SessionTracker.getInstance();
    const session = tracker.getSessionData();
    const complete = getCompleteSessionData();
    const url = process.env.NEXT_PUBLIC_API_URL || 'https://root.servly.app/v1';
    
    setSessionData(session);
    setCompleteData(complete);
    setApiUrl(url);
  }, []);

  if (!isVisible) {
    return (
      <button
        onClick={() => setIsVisible(true)}
        className="fixed bottom-4 right-4 z-50 bg-zinc-800 text-zinc-200 px-3 py-1 rounded-lg text-xs hover:bg-zinc-700 transition-colors"
      >
        Show Tracking Debug
      </button>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 bg-zinc-900 border border-zinc-800 rounded-lg p-4 max-w-md max-h-96 overflow-auto text-xs text-zinc-300">
      <div className="flex justify-between items-center mb-3">
        <h3 className="font-semibold text-zinc-100">Tracking Debugger</h3>
        <button
          onClick={() => setIsVisible(false)}
          className="text-zinc-400 hover:text-zinc-200"
        >
          ✕
        </button>
      </div>
      
      <div className="space-y-3">
        <div>
          <h4 className="font-semibold text-zinc-100 mb-1">API URL</h4>
          <div className="bg-zinc-800 p-2 rounded">
            {apiUrl}
          </div>
        </div>

        {sessionData && (
          <div>
            <h4 className="font-semibold text-zinc-100 mb-1">Session</h4>
            <div className="bg-zinc-800 p-2 rounded">
              <div>ID: {sessionData.sessionId}</div>
              <div>IP: {sessionData.ipAddress}</div>
              <div>Device: {sessionData.deviceType}</div>
            </div>
          </div>
        )}

        {completeData && (
          <>
            <div>
              <h4 className="font-semibold text-zinc-100 mb-1">Location Info ({Object.keys(completeData.locationInfo).length} fields)</h4>
              <div className="bg-zinc-800 p-2 rounded max-h-32 overflow-auto">
                {Object.entries(completeData.locationInfo).map(([key, value]) => (
                  <div key={key} className="flex justify-between">
                    <span className="text-zinc-400">{key}:</span>
                    <span className="text-zinc-200">{JSON.stringify(value)}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-zinc-100 mb-1">Device Info ({Object.keys(completeData.deviceInfo).length} fields)</h4>
              <div className="bg-zinc-800 p-2 rounded max-h-32 overflow-auto">
                {Object.entries(completeData.deviceInfo).map(([key, value]) => (
                  <div key={key} className="flex justify-between">
                    <span className="text-zinc-400">{key}:</span>
                    <span className="text-zinc-200 truncate max-w-[200px]" title={JSON.stringify(value)}>
                      {JSON.stringify(value)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-zinc-100 mb-1">Entry Data ({Object.keys(completeData.entryData).length} fields)</h4>
              <div className="bg-zinc-800 p-2 rounded max-h-32 overflow-auto">
                {Object.entries(completeData.entryData).map(([key, value]) => (
                  <div key={key} className="flex justify-between">
                    <span className="text-zinc-400">{key}:</span>
                    <span className="text-zinc-200 truncate max-w-[200px]" title={String(value)}>
                      {value || '(empty)'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        <div className="space-y-2">
          <button
            onClick={async () => {
              const tracker = SessionTracker.getInstance();
              await tracker.trackEvent({
                eventType: 'test_event',
                eventData: { test: true, timestamp: new Date().toISOString() }
              });
              alert('Test event sent! Check console and network tab.');
            }}
            className="w-full bg-zinc-800 hover:bg-zinc-700 text-zinc-200 py-2 px-3 rounded transition-colors"
          >
            Send Test Event
          </button>
          
          <button
            onClick={async () => {
              const response = await fetch('/api/test-tracking', { method: 'GET' });
              const result = await response.json();
              console.log('Tracking Test Result:', result);
              alert(`Test completed! ${result.fieldCounts.locationInfo} location fields, ${result.fieldCounts.deviceInfo} device fields, ${result.fieldCounts.entryData} entry fields sent. Check console for details.`);
            }}
            className="w-full bg-blue-800 hover:bg-blue-700 text-zinc-200 py-2 px-3 rounded transition-colors"
          >
            Test Backend Connection
          </button>
          
          <button
            onClick={async () => {
              const response = await fetch('/api/test-tracking', { method: 'POST' });
              const result = await response.json();
              console.log('Manual Test Result:', result);
              alert('Manual test data sent! Check backend database to verify all fields are stored.');
            }}
            className="w-full bg-green-800 hover:bg-green-700 text-zinc-200 py-2 px-3 rounded transition-colors"
          >
            Send Manual Test Data
          </button>
          
          <button
            onClick={() => {
              // Test detection functions directly
              const testUA = navigator.userAgent;
              const testPlatform = navigator.platform;
              console.log('🔍 Direct Navigator Test:');
              console.log('  User Agent:', testUA);
              console.log('  Platform:', testPlatform);
              console.log('  Language:', navigator.language);
              console.log('  Languages:', navigator.languages);
              console.log('  Screen:', `${screen.width}x${screen.height}`);
              console.log('  Window:', `${window.innerWidth}x${window.innerHeight}`);
              
              // Refresh the data
              const newComplete = getCompleteSessionData();
              setCompleteData(newComplete);
              
              alert(`Navigator check complete! UA: ${testUA.substring(0, 50)}... | Platform: ${testPlatform} | Check console for full details.`);
            }}
            className="w-full bg-purple-800 hover:bg-purple-700 text-zinc-200 py-2 px-3 rounded transition-colors"
          >
            Test Navigator Detection
          </button>
          
          <button
            onClick={async () => {
              console.log('🧪 Testing complete session creation...');
              const response = await fetch('/api/test-session-create', { method: 'POST' });
              const result = await response.json();
              console.log('🧪 Complete Session Test Result:', result);
              
              if (result.success) {
                alert(`✅ Session created with ALL data! Session ID: ${result.sessionId}. Check console and database to verify all ${Object.keys(result.dataSent.deviceInfo).length} device fields, ${Object.keys(result.dataSent.locationInfo).length} location fields, and ${Object.keys(result.dataSent.entryData).length} entry fields were saved.`);
              } else {
                alert(`❌ Session creation failed. Check console for details.`);
              }
            }}
            className="w-full bg-yellow-700 hover:bg-yellow-600 text-zinc-200 py-2 px-3 rounded transition-colors"
          >
            Test Complete Session Creation
          </button>
          
          <button
            onClick={async () => {
              console.log('🔥 Testing DIRECT backend with hardcoded data...');
              const response = await fetch('/api/test-backend-direct', { method: 'POST' });
              const result = await response.json();
              console.log('🔥 Direct Backend Test Result:', result);
              console.log('🔥 Data that was sent:', result.dataSent);
              console.log('🔥 Backend response:', result.backendResponse);
              
              if (result.success) {
                alert(`🔥 DIRECT BACKEND TEST: Sent hardcoded complete data!\n\nSession ID: ${result.testSessionId}\n\nSent: ${result.analysis.sentDeviceFields.length} device fields, ${result.analysis.sentLocationFields.length} location fields, ${result.analysis.sentEntryFields.length} entry fields\n\nCheck your database for session '${result.testSessionId}' to see what was stored.\n\nIf the database still shows empty/default values, the issue is 100% in the backend not storing the received data.`);
              } else {
                alert(`❌ Direct backend test failed. Check console.`);
              }
            }}
            className="w-full bg-red-700 hover:bg-red-600 text-zinc-200 py-2 px-3 rounded transition-colors"
          >
            🔥 Test Backend Direct (Hardcoded Data)
          </button>
          
          <button
            onClick={async () => {
              console.log('🌍 Testing IP Geolocation...');
              const response = await fetch('/api/test-ip-geolocation');
              const result = await response.json();
              console.log('🌍 IP Geolocation Test Result:', result);
              
              const hasCity = result.analysis.backendProvidesCity;
              const hasCountry = result.analysis.backendProvidesCountry;
              
              if (hasCity && hasCountry) {
                alert(`✅ Backend IS providing geolocation!\n\nCity: ${result.backendSessionResponse.city || 'Not provided'}\nCountry: ${result.backendSessionResponse.country || 'Not provided'}\nRegion: ${result.backendSessionResponse.region || 'Not provided'}\n\nYour IP: ${result.yourPublicIp}`);
              } else {
                alert(`❌ Backend NOT providing geolocation!\n\nExpected based on your IP (${result.yourPublicIp}):\nCity: ${result.analysis.expectedCity}\nCountry: ${result.analysis.expectedCountry}\nRegion: ${result.analysis.expectedRegion}\n\nBackend needs to implement IP geolocation!`);
              }
            }}
            className="w-full bg-indigo-700 hover:bg-indigo-600 text-zinc-200 py-2 px-3 rounded transition-colors"
          >
            🌍 Test IP Geolocation
          </button>
        </div>
      </div>
    </div>
  );
}