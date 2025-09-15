'use client';

import React, { useEffect, useRef } from 'react';
import { useDwellTime } from '@/hooks/useDwellTime';

interface EngagementTrackerProps {
  sectionId: string;
  children: React.ReactNode;
  className?: string;
  threshold?: number;
  enabled?: boolean;
  onDwellReached?: () => void;
}

export const EngagementTracker: React.FC<EngagementTrackerProps> = ({
  sectionId,
  children,
  className,
  threshold = 60000,
  enabled = true,
  onDwellReached,
}) => {
  const { ref, dwellTime, isVisible, hasSentEvent, dwellPercentage } = useDwellTime(
    sectionId,
    { threshold, enabled }
  );
  
  const hasCalledCallback = useRef(false);

  useEffect(() => {
    if (hasSentEvent && !hasCalledCallback.current && onDwellReached) {
      hasCalledCallback.current = true;
      onDwellReached();
    }
  }, [hasSentEvent, onDwellReached]);

  return (
    <div
      ref={ref}
      className={className}
      data-track-section={sectionId}
      data-dwell-time={dwellTime}
      data-is-visible={isVisible}
      data-dwell-percentage={dwellPercentage}
    >
      {children}
    </div>
  );
};

export default EngagementTracker;