'use client';

import React, { createContext, useContext, ReactNode } from 'react';
import { useSessionTracking } from '@/hooks/useSessionTracking';
import { SessionData } from '@/lib/tracking/types';

interface SessionContextValue {
  sessionData: SessionData | null;
  sessionId: string | null;
  isReturning: boolean;
  deviceType: 'desktop' | 'mobile' | 'tablet' | 'bot';
  isLoading: boolean;
  error: Error | null;
  trackPageVisit: (metadata?: Record<string, any>) => Promise<void>;
  trackEvent: (eventType: string, eventData: any) => Promise<void>;
}

const SessionContext = createContext<SessionContextValue | undefined>(undefined);

interface SessionProviderProps {
  children: ReactNode;
  enabled?: boolean;
  userId?: string;
  metadata?: Record<string, any>;
}

export const SessionProvider: React.FC<SessionProviderProps> = ({
  children,
  enabled = true,
  userId,
  metadata,
}) => {
  const tracking = useSessionTracking({ enabled, userId, metadata });

  return (
    <SessionContext.Provider value={tracking}>
      {children}
    </SessionContext.Provider>
  );
};

export const useSession = () => {
  const context = useContext(SessionContext);
  if (context === undefined) {
    throw new Error('useSession must be used within a SessionProvider');
  }
  return context;
};

export default SessionProvider;