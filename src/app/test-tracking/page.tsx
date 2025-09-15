'use client';

import { useEffect, useState } from 'react';
import { useSession } from '@/components/SessionProvider';
import { AnalyticsDashboard } from '@/components/AnalyticsDashboard';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function TestTracking() {
  const { sessionId, sessionData, trackEvent, isLoading, error } = useSession();
  const [apiStatus, setApiStatus] = useState<'checking' | 'online' | 'offline'>('checking');
  const [eventsSent, setEventsSent] = useState(0);

  useEffect(() => {
    // Check API connectivity
    const checkAPI = async () => {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'https://root.servly.app/v1';
      console.log('🔍 Testing API connectivity to:', apiUrl);
      
      try {
        const response = await fetch(`${apiUrl}/health`, {
          method: 'GET',
        }).catch(() => null);
        
        if (response && response.ok) {
          setApiStatus('online');
          console.log('✅ API is online');
        } else {
          // Try a simple fetch to the base URL
          const baseResponse = await fetch(apiUrl, {
            method: 'GET',
          }).catch(() => null);
          
          if (baseResponse) {
            setApiStatus('online');
            console.log('✅ API base URL is reachable');
          } else {
            setApiStatus('offline');
            console.log('❌ API is offline or unreachable');
          }
        }
      } catch (error) {
        setApiStatus('offline');
        console.error('❌ API check failed:', error);
      }
    };

    checkAPI();
  }, []);

  const sendTestEvent = async () => {
    console.log('📤 Sending test event...');
    await trackEvent('test_event', {
      timestamp: new Date().toISOString(),
      test: true,
      action: 'button_click'
    });
    setEventsSent(prev => prev + 1);
    console.log('✅ Test event sent');
  };

  const checkLocalStorage = () => {
    const session = localStorage.getItem('servly_session');
    const queue = localStorage.getItem('servly_event_queue');
    const formBackup = Object.keys(localStorage)
      .filter(key => key.startsWith('servly_form_backup'))
      .map(key => ({ key, value: localStorage.getItem(key) }));
    
    console.log('📦 LocalStorage Contents:');
    console.log('Session:', session ? JSON.parse(session) : 'None');
    console.log('Event Queue:', queue ? JSON.parse(queue) : 'None');
    console.log('Form Backups:', formBackup);
    
    return { session, queue, formBackup };
  };

  const clearTracking = () => {
    localStorage.removeItem('servly_session');
    localStorage.removeItem('servly_event_queue');
    Object.keys(localStorage)
      .filter(key => key.startsWith('servly_form_backup'))
      .forEach(key => localStorage.removeItem(key));
    console.log('🗑️ Cleared all tracking data');
    window.location.reload();
  };

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-3xl font-bold mb-8">Session Tracking Test Page</h1>
      
      {/* Status Card */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Tracking Status</CardTitle>
          <CardDescription>Current tracking system status</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span>Session Status:</span>
              <span className={isLoading ? 'text-yellow-500' : sessionId ? 'text-green-500' : 'text-red-500'}>
                {isLoading ? 'Loading...' : sessionId ? 'Active' : 'Inactive'}
              </span>
            </div>
            <div className="flex justify-between">
              <span>API Status:</span>
              <span className={apiStatus === 'online' ? 'text-green-500' : apiStatus === 'offline' ? 'text-red-500' : 'text-yellow-500'}>
                {apiStatus === 'checking' ? 'Checking...' : apiStatus}
              </span>
            </div>
            <div className="flex justify-between">
              <span>API URL:</span>
              <span className="text-xs font-mono">{process.env.NEXT_PUBLIC_API_URL || 'Not set'}</span>
            </div>
            <div className="flex justify-between">
              <span>Environment:</span>
              <span>{process.env.NEXT_PUBLIC_ENV || 'Not set'}</span>
            </div>
            {error && (
              <div className="text-red-500 text-sm mt-2">
                Error: {error.message}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Session Details Card */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Session Details</CardTitle>
          <CardDescription>Current session information</CardDescription>
        </CardHeader>
        <CardContent>
          {sessionData ? (
            <pre className="text-xs bg-zinc-900 p-4 rounded overflow-auto">
              {JSON.stringify(sessionData, null, 2)}
            </pre>
          ) : (
            <p className="text-zinc-500">No session data available</p>
          )}
        </CardContent>
      </Card>

      {/* Actions Card */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Test Actions</CardTitle>
          <CardDescription>Test tracking functionality</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <Button onClick={sendTestEvent} disabled={!sessionId}>
              Send Test Event
            </Button>
            <Button onClick={() => {
              const storage = checkLocalStorage();
              alert(JSON.stringify(storage, null, 2));
            }} variant="outline">
              Check LocalStorage
            </Button>
            <Button onClick={clearTracking} variant="destructive">
              Clear All Tracking
            </Button>
          </div>
          {eventsSent > 0 && (
            <p className="mt-4 text-sm text-green-500">
              {eventsSent} test event(s) sent
            </p>
          )}
        </CardContent>
      </Card>

      {/* Analytics Dashboard */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-4">Analytics Dashboard</h2>
        <AnalyticsDashboard />
      </div>

      {/* Console Instructions */}
      <Card>
        <CardHeader>
          <CardTitle>Debug Information</CardTitle>
          <CardDescription>Check browser console for detailed logs</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-zinc-500">
            Open your browser&apos;s Developer Tools (F12) and check the Console tab for detailed tracking logs.
            All tracking events are prefixed with emojis for easy identification:
          </p>
          <ul className="mt-2 text-sm space-y-1">
            <li>🚀 Session initialization</li>
            <li>📤 Outgoing requests</li>
            <li>📥 Incoming responses</li>
            <li>✅ Success messages</li>
            <li>❌ Error messages</li>
            <li>🔍 Debug information</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}