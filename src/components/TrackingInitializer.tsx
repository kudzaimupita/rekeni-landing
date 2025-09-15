'use client';

import { useEffect, useState } from 'react';
import { useSession } from '@/components/SessionProvider';
import { usePageTracking } from '@/hooks/usePageTracking';

export function TrackingInitializer() {
  const { sessionId, sessionData, isLoading, error } = useSession();
  const { currentPage } = usePageTracking();
  const [hasTrackedInitialVisit, setHasTrackedInitialVisit] = useState(false);

  useEffect(() => {
    if (sessionId && !hasTrackedInitialVisit && !isLoading) {
      setHasTrackedInitialVisit(true);
    }
  }, [sessionId, sessionData, currentPage, isLoading, error, hasTrackedInitialVisit]);

  // This component doesn't render anything
  return null;
}

export default TrackingInitializer;