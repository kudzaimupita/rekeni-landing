'use client';

import { useEffect, useState } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { PageTracker } from '@/lib/tracking/page-tracker';

interface UsePageTrackingOptions {
  enabled?: boolean;
  metadata?: Record<string, any>;
}

export function usePageTracking(options: UsePageTrackingOptions = {}) {
  const { enabled = true, metadata } = options;
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [timeOnPage, setTimeOnPage] = useState(0);
  const [pageViews, setPageViews] = useState(0);

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return;

    const pageTracker = PageTracker.getInstance();
    
    // Track page visit
    pageTracker.trackPageVisit(metadata);
    setPageViews((prev) => prev + 1);

    // Update time on page every second
    const timer = setInterval(() => {
      setTimeOnPage(pageTracker.getTimeOnPage());
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, [pathname, searchParams, enabled, metadata]);

  return {
    currentPage: pathname,
    timeOnPage,
    pageViews,
  };
}