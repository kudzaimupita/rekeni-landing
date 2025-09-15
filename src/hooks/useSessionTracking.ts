'use client';

import { useEffect, useState, useRef } from 'react';
import { SessionTracker } from '@/lib/tracking/session-tracker';
import { PageTracker } from '@/lib/tracking/page-tracker';
import { SessionData } from '@/lib/tracking/types';

interface UseSessionTrackingOptions {
  enabled?: boolean;
  userId?: string;
  metadata?: Record<string, any>;
}

export function useSessionTracking(options: UseSessionTrackingOptions = {}) {
  const { enabled = true, userId, metadata } = options;
  const [sessionData, setSessionData] = useState<SessionData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const sessionTrackerRef = useRef<SessionTracker | null>(null);
  const pageTrackerRef = useRef<PageTracker | null>(null);
  const initStartedRef = useRef(false);
  const initCompleteRef = useRef(false);

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') {
      setIsLoading(false);
      return;
    }

    // Prevent multiple initializations
    if (initStartedRef.current) {
      return;
    }

    // WAIT for page to be fully loaded and browser APIs to be ready
    const waitForPageReady = () => {
      if (document.readyState === 'complete') {
        // Page is fully loaded, start tracking
        initializeTracking();
      } else {
        // Wait for page to load
        window.addEventListener('load', () => {
          // Add small delay to ensure all APIs are ready
          setTimeout(initializeTracking, 100);
        });
      }
    };

    const initializeTracking = async () => {
      // Check again inside async function
      if (initCompleteRef.current) {
        const existingTracker = SessionTracker.getInstance();
        const existingSession = existingTracker.getSessionData();
        if (existingSession) {
          setSessionData(existingSession);
          setIsLoading(false);
        }
        return;
      }

      initStartedRef.current = true;
      
      try {
        // Initialize session tracker
        sessionTrackerRef.current = SessionTracker.getInstance();
        
        // Check if already has session
        let session = sessionTrackerRef.current.getSessionData();
        
        // ALWAYS update the session with fresh data, even if it exists
        session = await sessionTrackerRef.current.startSession({ userId });
        
        if (!session) {
          throw new Error('Session initialization failed');
        }
        
        setSessionData(session);

        // Initialize page tracker ONLY if not already initialized
        if (!pageTrackerRef.current) {
          pageTrackerRef.current = PageTracker.getInstance();
        }

        setIsLoading(false);
        initCompleteRef.current = true;
      } catch (err) {
        setError(err as Error);
        setIsLoading(false);
        initStartedRef.current = false; // Reset on error
      }
    };

    // Start the initialization process
    waitForPageReady();
    
    // Cleanup on unmount
    return () => {
      if (sessionTrackerRef.current) {
        sessionTrackerRef.current.cleanup();
      }
    };
  }, [enabled, userId, metadata]);

  const trackPageVisit = async (pageMetadata?: Record<string, any>) => {
    if (pageTrackerRef.current) {
      await pageTrackerRef.current.trackPageVisit(pageMetadata);
    }
  };

  const trackEvent = async (eventType: string, eventData: any) => {
    if (sessionTrackerRef.current) {
      await sessionTrackerRef.current.trackEvent({
        eventType: eventType as any,
        eventData,
      });
    }
  };

  return {
    sessionData,
    isLoading,
    error,
    sessionId: sessionData?.sessionId || null,
    isReturning: sessionData?.isReturning || false,
    deviceType: sessionData?.deviceType || 'desktop',
    trackPageVisit,
    trackEvent,
  };
}