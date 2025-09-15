import { SessionTracker } from './session-tracker';
import { PageEventData, PageChangeEventData } from './types';

export class PageTracker {
  private static instance: PageTracker | null = null;
  private sessionTracker: SessionTracker;
  private currentPage: string = '';
  private pageStartTime: number = Date.now();
  private previousPage: string = '';
  private hasTrackedInitialVisit: boolean = false;
  private isInitialized: boolean = false;

  private constructor() {
    this.sessionTracker = SessionTracker.getInstance();
    this.initialize();
  }

  public static getInstance(): PageTracker {
    if (!PageTracker.instance) {
      PageTracker.instance = new PageTracker();
    }
    return PageTracker.instance;
  }

  private initialize(): void {
    if (typeof window === 'undefined' || this.isInitialized) return;
    
    this.isInitialized = true;
    // Page tracker initializing

    // Setup history tracking for SPAs
    this.setupHistoryTracking();

    // Track page visibility changes
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) {
        this.pageStartTime = Date.now();
      }
    });
  }

  private setupHistoryTracking(): void {
    // Store original pushState and replaceState
    const originalPushState = history.pushState;
    const originalReplaceState = history.replaceState;

    // Override pushState
    history.pushState = (...args) => {
      originalPushState.apply(history, args);
      this.handleRouteChange();
    };

    // Override replaceState
    history.replaceState = (...args) => {
      originalReplaceState.apply(history, args);
      this.handleRouteChange();
    };

    // Listen to popstate (browser back/forward)
    window.addEventListener('popstate', () => {
      this.handleRouteChange();
    });
  }

  private handleRouteChange(): void {
    const newPage = window.location.pathname + window.location.search;
    
    if (newPage !== this.currentPage) {
      // Track page change event
      if (this.currentPage) {
        this.trackPageChange(this.currentPage, newPage);
      }

      // Update current page
      this.previousPage = this.currentPage;
      this.currentPage = newPage;
      this.pageStartTime = Date.now();

      // Track new page visit
      this.trackPageVisit();
    }
  }

  public async trackPageVisit(metadata?: Record<string, any>): Promise<void> {
    const pageUrl = window.location.pathname + window.location.search;
    
    // Prevent duplicate initial page tracking
    if (!this.hasTrackedInitialVisit && this.currentPage === pageUrl) {
      // Preventing duplicate initial page visit
      this.hasTrackedInitialVisit = true;
      return;
    }
    
    // Ensure session exists before tracking
    const sessionId = this.sessionTracker.getSessionId();
    if (!sessionId) {
      // Page visit: No session, attempting to start one
      const session = await this.sessionTracker.startSession();
      if (!session) {
        // Page visit: Could not start session, skipping tracking
        return;
      }
    }

    const pageData: PageEventData = {
      pageUrl,
      pageTitle: document.title,
      metadata: {
        ...metadata,
        timestamp: new Date().toISOString(),
        fullUrl: window.location.href
      },
    };

    this.currentPage = pageData.pageUrl;
    this.hasTrackedInitialVisit = true;

    // Tracking page visit
    
    await this.sessionTracker.trackEvent({
      eventType: 'page_visit',
      eventData: pageData,
    });
  }

  public async trackPageChange(fromUrl: string, toUrl: string): Promise<void> {
    const changeData: PageChangeEventData = {
      fromUrl,
      toUrl,
    };

    await this.sessionTracker.trackEvent({
      eventType: 'page_change',
      eventData: changeData,
    });
  }

  public async trackPageClose(closeType: 'navigation' | 'tab_close' | 'window_close' = 'navigation'): Promise<void> {
    const timeOnPage = Date.now() - this.pageStartTime;

    await this.sessionTracker.trackEvent({
      eventType: 'page_close',
      eventData: {
        pageUrl: this.currentPage || window.location.pathname,
        timeOnPage,
        closeType,
      },
    });
  }

  public getCurrentPage(): string {
    return this.currentPage;
  }

  public getTimeOnPage(): number {
    return Date.now() - this.pageStartTime;
  }

  public getPreviousPage(): string {
    return this.previousPage;
  }
}