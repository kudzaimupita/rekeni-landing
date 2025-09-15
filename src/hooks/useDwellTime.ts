'use client';

import { useEffect, useRef, useState } from 'react';
import { EngagementTracker } from '@/lib/tracking/engagement-tracker';

interface UseDwellTimeOptions {
  threshold?: number; // Minimum dwell time in milliseconds
  enabled?: boolean;
}

export function useDwellTime(sectionId: string, options: UseDwellTimeOptions = {}) {
  const { threshold = 60000, enabled = true } = options; // Default 60 seconds
  const [dwellTime, setDwellTime] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [hasSentEvent, setHasSentEvent] = useState(false);
  const elementRef = useRef<HTMLElement | null>(null);
  const engagementTrackerRef = useRef<EngagementTracker | null>(null);
  const startTimeRef = useRef<number>(0);
  const dwellTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return;

    engagementTrackerRef.current = EngagementTracker.getInstance();

    return () => {
      if (dwellTimerRef.current) {
        clearInterval(dwellTimerRef.current);
      }
    };
  }, [enabled]);

  useEffect(() => {
    if (!elementRef.current || !engagementTrackerRef.current || !enabled) return;

    // Track the section
    engagementTrackerRef.current.trackSection(elementRef.current, sectionId);

    // Setup intersection observer for visibility tracking
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            startTimeRef.current = Date.now();
            
            // Start dwell timer
            dwellTimerRef.current = setInterval(() => {
              const currentDwell = Date.now() - startTimeRef.current;
              setDwellTime(currentDwell);

              // Check if threshold reached and event not sent
              if (currentDwell >= threshold && !hasSentEvent) {
                setHasSentEvent(true);
                engagementTrackerRef.current?.forceTrackDwell(sectionId);
              }
            }, 1000); // Update every second
          } else {
            setIsVisible(false);
            
            // Stop dwell timer
            if (dwellTimerRef.current) {
              clearInterval(dwellTimerRef.current);
              dwellTimerRef.current = null;
            }
          }
        });
      },
      { threshold: 0.5 } // 50% visible
    );

    observer.observe(elementRef.current);

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
        engagementTrackerRef.current?.untrackSection(elementRef.current);
      }
      
      if (dwellTimerRef.current) {
        clearInterval(dwellTimerRef.current);
      }
    };
  }, [sectionId, threshold, enabled, hasSentEvent]);

  const trackElement = (element: HTMLElement | null) => {
    elementRef.current = element;
  };

  return {
    ref: trackElement,
    dwellTime,
    isVisible,
    hasSentEvent,
    dwellPercentage: Math.min(100, Math.round((dwellTime / threshold) * 100)),
  };
}