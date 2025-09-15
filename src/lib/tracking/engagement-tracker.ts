import { SessionTracker } from './session-tracker';
import { DwellEventData, ScrollPosition, EngagementMetrics } from './types';

export class EngagementTracker {
  private static instance: EngagementTracker | null = null;
  private sessionTracker: SessionTracker;
  private sectionMetrics: Map<string, EngagementMetrics> = new Map();
  private intersectionObserver: IntersectionObserver | null = null;
  private idleTimer: NodeJS.Timeout | null = null;
  private isIdle: boolean = false;
  private lastActivity: number = Date.now();
  private scrollTimer: NodeJS.Timeout | null = null;
  private scrollCount: number = 0;

  private constructor() {
    this.sessionTracker = SessionTracker.getInstance();
    this.initialize();
  }

  public static getInstance(): EngagementTracker {
    if (!EngagementTracker.instance) {
      EngagementTracker.instance = new EngagementTracker();
    }
    return EngagementTracker.instance;
  }

  private initialize(): void {
    if (typeof window === 'undefined') return;

    // Setup Intersection Observer for section visibility
    this.setupIntersectionObserver();

    // Setup activity tracking
    this.setupActivityTracking();

    // Setup scroll tracking
    this.setupScrollTracking();

    // Setup idle detection
    this.setupIdleDetection();
  }

  private setupIntersectionObserver(): void {
    const options = {
      root: null,
      rootMargin: '0px',
      threshold: [0, 0.25, 0.5, 0.75, 1.0],
    };

    this.intersectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const sectionId = entry.target.getAttribute('data-track-section');
        if (!sectionId) return;

        const metrics = this.getSectionMetrics(sectionId);
        const wasVisible = metrics.isVisible;
        metrics.isVisible = entry.isIntersecting;

        if (entry.isIntersecting && !wasVisible) {
          // Section became visible
          metrics.startTime = Date.now();
          this.startDwellTimer(sectionId);
        } else if (!entry.isIntersecting && wasVisible) {
          // Section became hidden
          this.stopDwellTimer(sectionId);
        }
      });
    }, options);
  }

  private setupActivityTracking(): void {
    // Track clicks
    document.addEventListener('click', (event) => {
      this.handleActivity();
      const section = this.findTrackedSection(event.target as HTMLElement);
      if (section) {
        const metrics = this.getSectionMetrics(section);
        metrics.clicks++;
      }
    });

    // Track mouse movement (throttled)
    let moveTimer: NodeJS.Timeout | null = null;
    document.addEventListener('mousemove', () => {
      this.handleActivity();
      if (!moveTimer) {
        moveTimer = setTimeout(() => {
          moveTimer = null;
        }, 1000);

        // Find hovered section
        const hoveredElement = document.elementFromPoint(
          window.innerWidth / 2,
          window.innerHeight / 2
        );
        if (hoveredElement) {
          const section = this.findTrackedSection(hoveredElement as HTMLElement);
          if (section) {
            const metrics = this.getSectionMetrics(section);
            metrics.hovers++;
          }
        }
      }
    });

    // Track keyboard activity
    document.addEventListener('keydown', () => {
      this.handleActivity();
    });
  }

  private setupScrollTracking(): void {
    window.addEventListener('scroll', () => {
      this.handleActivity();
      this.scrollCount++;

      // Debounce scroll tracking
      if (this.scrollTimer) {
        clearTimeout(this.scrollTimer);
      }

      this.scrollTimer = setTimeout(() => {
        // Update scroll count for visible sections
        this.sectionMetrics.forEach((metrics, sectionId) => {
          if (metrics.isVisible) {
            metrics.scrolls = this.scrollCount;
          }
        });
        this.scrollCount = 0;
      }, 200);
    });
  }

  private setupIdleDetection(): void {
    const idleThreshold = 5 * 60 * 1000; // 5 minutes

    this.idleTimer = setInterval(() => {
      const timeSinceActivity = Date.now() - this.lastActivity;
      
      if (timeSinceActivity > idleThreshold && !this.isIdle) {
        this.isIdle = true;
        this.pauseAllTracking();
      } else if (timeSinceActivity <= idleThreshold && this.isIdle) {
        this.isIdle = false;
        this.resumeAllTracking();
      }
    }, 10000); // Check every 10 seconds
  }

  private handleActivity(): void {
    this.lastActivity = Date.now();
    if (this.isIdle) {
      this.isIdle = false;
      this.resumeAllTracking();
    }
  }

  private pauseAllTracking(): void {
    this.sectionMetrics.forEach((metrics, sectionId) => {
      if (metrics.isVisible) {
        this.stopDwellTimer(sectionId);
      }
    });
  }

  private resumeAllTracking(): void {
    this.sectionMetrics.forEach((metrics, sectionId) => {
      if (metrics.isVisible) {
        metrics.startTime = Date.now();
        this.startDwellTimer(sectionId);
      }
    });
  }

  private findTrackedSection(element: HTMLElement): string | null {
    let current: HTMLElement | null = element;
    
    while (current) {
      const sectionId = current.getAttribute('data-track-section');
      if (sectionId) return sectionId;
      current = current.parentElement;
    }
    
    return null;
  }

  private getSectionMetrics(sectionId: string): EngagementMetrics {
    if (!this.sectionMetrics.has(sectionId)) {
      this.sectionMetrics.set(sectionId, {
        sectionId,
        startTime: Date.now(),
        clicks: 0,
        scrolls: 0,
        hovers: 0,
        isVisible: false,
        sentDwellEvent: false,
      });
    }
    
    return this.sectionMetrics.get(sectionId)!;
  }

  private startDwellTimer(sectionId: string): void {
    const metrics = this.getSectionMetrics(sectionId);
    
    // Send dwell event after 60 seconds
    setTimeout(() => {
      if (metrics.isVisible && !metrics.sentDwellEvent && !this.isIdle) {
        this.sendDwellEvent(sectionId);
      }
    }, 60000);
  }

  private stopDwellTimer(sectionId: string): void {
    const metrics = this.getSectionMetrics(sectionId);
    
    // Check if we should send a dwell event
    const dwellTime = Date.now() - metrics.startTime;
    if (dwellTime >= 60000 && !metrics.sentDwellEvent && !this.isIdle) {
      this.sendDwellEvent(sectionId);
    }
  }

  private async sendDwellEvent(sectionId: string): Promise<void> {
    const metrics = this.getSectionMetrics(sectionId);
    if (metrics.sentDwellEvent) return;

    const dwellTime = Date.now() - metrics.startTime;
    const scrollPosition = this.getScrollPosition();

    const dwellData: DwellEventData = {
      pageUrl: window.location.pathname + window.location.search,
      sectionId,
      dwellTime,
      scrollPosition,
      interactions: {
        clicks: metrics.clicks,
        scrolls: metrics.scrolls,
        hovers: metrics.hovers,
      },
    };

    console.log(`📊 Sending dwell event for section: ${sectionId}, time: ${dwellTime}ms`);

    await this.sessionTracker.trackEvent({
      eventType: 'section_dwell',
      eventData: dwellData,
    });

    metrics.sentDwellEvent = true;
  }

  private getScrollPosition(): ScrollPosition {
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercentage = scrollHeight > 0 
      ? (window.scrollY / scrollHeight) * 100 
      : 0;

    return {
      x: window.scrollX,
      y: window.scrollY,
      percentage: Math.round(scrollPercentage),
    };
  }

  public trackSection(element: HTMLElement, sectionId: string): void {
    if (!element.hasAttribute('data-track-section')) {
      element.setAttribute('data-track-section', sectionId);
      this.intersectionObserver?.observe(element);
    }
  }

  public untrackSection(element: HTMLElement): void {
    const sectionId = element.getAttribute('data-track-section');
    if (sectionId) {
      this.intersectionObserver?.unobserve(element);
      element.removeAttribute('data-track-section');
      this.sectionMetrics.delete(sectionId);
    }
  }

  public async forceTrackDwell(sectionId: string): Promise<void> {
    const metrics = this.getSectionMetrics(sectionId);
    if (!metrics.sentDwellEvent) {
      await this.sendDwellEvent(sectionId);
    }
  }

  public getScrollDepth(): number {
    return this.getScrollPosition().percentage;
  }

  public cleanup(): void {
    if (this.intersectionObserver) {
      this.intersectionObserver.disconnect();
    }
    
    if (this.idleTimer) {
      clearInterval(this.idleTimer);
    }
    
    if (this.scrollTimer) {
      clearTimeout(this.scrollTimer);
    }

    // Send any pending dwell events
    this.sectionMetrics.forEach(async (metrics, sectionId) => {
      if (metrics.isVisible && !metrics.sentDwellEvent) {
        const dwellTime = Date.now() - metrics.startTime;
        if (dwellTime >= 60000) {
          await this.sendDwellEvent(sectionId);
        }
      }
    });
  }
}