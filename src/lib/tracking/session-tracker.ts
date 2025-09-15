import {
  SessionData,
  SessionConfig,
  SessionStartRequest,
  TrackingEvent,
  TrackingQueueItem,
} from './types';
import { getCompleteSessionData } from './defaults';

const DEFAULT_CONFIG: SessionConfig = {
  apiUrl: process.env.NEXT_PUBLIC_API_URL || 'https://root.servly.app/v1',
  enableTracking: true,
  respectDoNotTrack: true,
  sessionTimeout: 24 * 60 * 60 * 1000, // 24 hours
  batchSize: 10,
  retryAttempts: 3,
  retryDelay: 1000,
  debounceDelay: 300,
  dwellThreshold: 60000, // 1 minute
  formBackupInterval: 30000, // 30 seconds
};

export class SessionTracker {
  private static instance: SessionTracker | null = null;
  private config: SessionConfig;
  private sessionData: SessionData | null = null;
  private eventQueue: TrackingQueueItem[] = [];
  private isOnline: boolean = true;
  private flushTimer: NodeJS.Timeout | null = null;
  private pageLoadTime: number = Date.now();
  private sessionInitPromise: Promise<SessionData | null> | null = null;
  private isInitializing: boolean = false;

  private constructor(config: Partial<SessionConfig> = {}) {
    this.config = { ...DEFAULT_CONFIG, ...config };
    this.initialize();
  }

  public static getInstance(config?: Partial<SessionConfig>): SessionTracker {
    if (!SessionTracker.instance) {
      SessionTracker.instance = new SessionTracker(config);
    }
    return SessionTracker.instance;
  }

  private initialize(): void {
    if (typeof window === 'undefined') return;

    // Check Do Not Track
    if (this.config.respectDoNotTrack && this.isDoNotTrackEnabled()) {
      this.config.enableTracking = false;
      // Tracking disabled: Do Not Track is enabled
      return;
    }

    // Setup online/offline detection
    window.addEventListener('online', () => {
      this.isOnline = true;
      this.flushEventQueue();
    });

    window.addEventListener('offline', () => {
      this.isOnline = false;
    });

    // Setup page visibility tracking
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.flushEventQueue();
      }
    });

    // Setup unload tracking
    window.addEventListener('beforeunload', () => {
      this.handlePageUnload();
    });

    // Load existing session from storage
    this.loadSession();

    // Start periodic queue flush
    this.startQueueFlush();
  }

  private isDoNotTrackEnabled(): boolean {
    if (typeof window === 'undefined') return false;
    
    const doNotTrack = navigator.doNotTrack || (window as any).doNotTrack;
    return doNotTrack === '1' || doNotTrack === 'yes';
  }

  private loadSession(): void {
    if (typeof window === 'undefined') return;

    const storedSession = localStorage.getItem('servly_session');
    if (storedSession) {
      try {
        const session = JSON.parse(storedSession);
        const sessionAge = Date.now() - (session.lastActivity || 0);
        
        if (sessionAge < this.config.sessionTimeout) {
          this.sessionData = session.data;
          // Session resumed
        } else {
          localStorage.removeItem('servly_session');
        }
      } catch (error) {
        // Failed to load session
        localStorage.removeItem('servly_session');
      }
    }

    // Load queued events
    const queuedEvents = localStorage.getItem('servly_event_queue');
    if (queuedEvents) {
      try {
        this.eventQueue = JSON.parse(queuedEvents);
        localStorage.removeItem('servly_event_queue');
      } catch (error) {
        // Failed to load event queue
      }
    }
  }

  private saveSession(): void {
    if (typeof window === 'undefined' || !this.sessionData) return;

    const sessionInfo = {
      data: this.sessionData,
      lastActivity: Date.now(),
    };

    localStorage.setItem('servly_session', JSON.stringify(sessionInfo));
  }

  public async startSession(data?: Partial<SessionStartRequest>): Promise<SessionData | null> {
    if (!this.config.enableTracking) {
      return null;
    }

    // Even if session exists, update it with fresh data
    if (this.sessionData) {
      // Continue to update the session with fresh browser data
    }
    
    // If already initializing, wait for it
    if (this.isInitializing && this.sessionInitPromise) {
      return this.sessionInitPromise;
    }
    
    // Start initialization
    this.isInitializing = true;
    
    // Create and store the promise
    this.sessionInitPromise = this.initializeSession(data);
    
    try {
      const session = await this.sessionInitPromise;
      this.isInitializing = false;
      return session;
    } catch (error) {
      this.isInitializing = false;
      this.sessionInitPromise = null;
      throw error;
    }
  }
  
  private async initializeSession(data?: Partial<SessionStartRequest>): Promise<SessionData | null> {
    try {
      // ENSURE we're in browser environment
      if (typeof window === 'undefined') {
        return null;
      }
      
      // Wait for browser APIs to be ready
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Get complete default data
      const completeData = getCompleteSessionData();
      
      // Get complete data from browser APIs
      
      // Use existing session ID if available, or create new one
      let sessionId: string;
      if (this.sessionData?.sessionId) {
        sessionId = this.sessionData.sessionId;
        // Using existing session ID
      } else {
        // FIRST: Try to get session via IP endpoint
        try {
          const ipResponse = await this.makeRequest('/tracking/session/by-ip', 'GET');
          
          if (ipResponse.success && ipResponse.sessionId) {
            sessionId = ipResponse.sessionId;
            
            // Store basic session data
            this.sessionData = {
              sessionId: sessionId,
              ipAddress: ipResponse.ipAddress || 'unknown',
              deviceType: completeData.deviceInfo.deviceType,
              sessionNumber: ipResponse.sessionNumber || 1,
              isReturning: ipResponse.isReturning || false,
            };
            this.saveSession();
          } else {
            sessionId = `session_${process.env.NODE_ENV === 'development' ? 'dev' : 'prod'}_${Date.now().toString(36)}_${Math.random().toString(36).substr(2, 9)}`;
          }
        } catch (error) {
          sessionId = `session_${process.env.NODE_ENV === 'development' ? 'dev' : 'prod'}_${Date.now().toString(36)}_${Math.random().toString(36).substr(2, 9)}`;
        }
      }
      
      // SECOND: Send complete data to /tracking/start
      const updateRequest = {
        sessionId: sessionId,
        deviceInfo: completeData.deviceInfo,
        locationInfo: completeData.locationInfo,
        entryData: completeData.entryData,
        ...data,
      };
      
      try {
        const response = await this.makeRequest('/tracking/start', 'POST', updateRequest);
        
        if (response.success || response.sessionId) {
          this.sessionData = {
            sessionId: response.sessionId || sessionId,
            ipAddress: response.ipAddress || 'unknown',
            deviceType: response.deviceType || completeData.deviceInfo.deviceType,
            sessionNumber: response.sessionNumber || 1,
            isReturning: response.isReturning || false,
          };
          
          // Session created with complete data
          this.saveSession();
          
          return this.sessionData;
        } else {
          // Session creation response indicates failure, but continuing with local session
          
          // Even if backend fails, create local session
          this.sessionData = {
            sessionId: sessionId,
            ipAddress: 'unknown',
            deviceType: completeData.deviceInfo.deviceType,
            sessionNumber: 1,
            isReturning: false,
          };
          
          this.saveSession();
          return this.sessionData;
        }
      } catch (error) {
        // Failed to create session, using local session
        
        // Create local session as fallback
        this.sessionData = {
          sessionId: sessionId,
          ipAddress: 'unknown',
          deviceType: completeData.deviceInfo.deviceType,
          sessionNumber: 1,
          isReturning: false,
        };
        
        this.saveSession();
        return this.sessionData;
      }
    } catch (error) {
      // Failed to get session by IP
      
      // Fallback: Try to create session directly with /tracking/start
      
      // Get complete default data for fallback
      const completeData = getCompleteSessionData();
      
      // Generate a temporary session ID
      const tempSessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      
      const requestData = {
        sessionId: tempSessionId,
        deviceInfo: completeData.deviceInfo,
        locationInfo: completeData.locationInfo,
        entryData: completeData.entryData,
        createNewSession: true, // Flag to indicate this should create a new session
        ...data,
      };

      try {
        const response = await this.makeRequest('/tracking/start', 'POST', requestData);
      
      if (response.success) {
        this.sessionData = {
          sessionId: response.sessionId || tempSessionId,
          ipAddress: response.ipAddress || 'unknown',
          deviceType: response.deviceType || completeData.deviceInfo.deviceType || 'desktop',
          sessionNumber: response.sessionNumber || 1,
          isReturning: response.isReturning || false,
        };
        
        // Session created successfully with complete data
        this.saveSession();
        return this.sessionData;
        } else {
          // Session creation failed
        }
      } catch (fallbackError) {
        // Fallback session start also failed
      }
    }
    
    // If all methods fail, generate local session
    if (!this.sessionData) {
      // All session methods failed, using local session
      
      // Generate local session as fallback
      this.sessionData = {
        sessionId: `local_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        ipAddress: 'unknown',
        deviceType: this.detectDeviceType(),
        sessionNumber: 1,
        isReturning: false,
      };
      
      this.saveSession();
      return this.sessionData;
    }

    return null;
  }

  private detectDeviceType(): 'desktop' | 'mobile' | 'tablet' | 'bot' {
    const userAgent = navigator.userAgent.toLowerCase();
    
    if (/bot|crawler|spider|crawling/i.test(userAgent)) return 'bot';
    if (/mobile/i.test(userAgent)) return 'mobile';
    if (/tablet|ipad/i.test(userAgent)) return 'tablet';
    
    return 'desktop';
  }

  public async trackEvent(event: Omit<TrackingEvent, 'timestamp'>): Promise<void> {
    if (!this.config.enableTracking) return;
    
    // Ensure session exists before tracking
    if (!this.sessionData) {
      // No session for event, attempting to create one
      
      // If session is being initialized, wait for it
      if (this.sessionInitPromise) {
        // Waiting for session initialization before tracking event
        const session = await this.sessionInitPromise;
        if (!session) {
          // Could not create session for event tracking
          return;
        }
      } else {
        // Start a new session
        const session = await this.startSession();
        if (!session) {
          // Could not create session for event tracking
          return;
        }
      }
    }

    // Format event to match backend structure
    const formattedEvent = {
      sessionId: this.sessionData.sessionId,
      eventType: event.eventType,
      timestamp: new Date().toISOString(),
      data: event.eventData
    };

    const trackingEvent: TrackingEvent = {
      ...event,
      sessionId: this.sessionData.sessionId,
      timestamp: Date.now(),
    };

    // Add to queue
    this.eventQueue.push({
      event: trackingEvent,
      retries: 0,
      timestamp: Date.now(),
    });

    // Save queue to localStorage for persistence
    this.saveEventQueue();

    // Attempt to send immediately if online
    if (this.isOnline) {
      this.flushEventQueue();
    }
  }

  private saveEventQueue(): void {
    if (typeof window === 'undefined') return;

    // Limit queue size to prevent excessive storage
    const maxQueueSize = 100;
    if (this.eventQueue.length > maxQueueSize) {
      this.eventQueue = this.eventQueue.slice(-maxQueueSize);
    }

    localStorage.setItem('servly_event_queue', JSON.stringify(this.eventQueue));
  }

  private async flushEventQueue(): Promise<void> {
    if (!this.isOnline || this.eventQueue.length === 0) return;

    const batch = this.eventQueue.splice(0, this.config.batchSize);
    const failedEvents: TrackingQueueItem[] = [];

    for (const item of batch) {
      try {
        await this.sendEvent(item.event);
      } catch (error) {
        item.retries++;
        
        if (item.retries < this.config.retryAttempts) {
          failedEvents.push(item);
        } else {
          // Event dropped after max retries
        }
      }
    }

    // Re-add failed events with exponential backoff
    if (failedEvents.length > 0) {
      setTimeout(() => {
        this.eventQueue.unshift(...failedEvents);
        this.saveEventQueue();
      }, this.config.retryDelay * Math.pow(2, failedEvents[0].retries));
    }

    // Continue flushing if more events remain
    if (this.eventQueue.length > 0) {
      setTimeout(() => this.flushEventQueue(), 100);
    }

    this.saveEventQueue();
  }

  private async sendEvent(event: TrackingEvent): Promise<void> {
    // Ensure sessionId is included
    const sessionId = event.sessionId || this.sessionData?.sessionId;
    
    if (!sessionId) {
      // Cannot send event without session ID
      throw new Error('No session ID available for event');
    }
    
    const eventWithSession = {
      ...event,
      sessionId,
      eventData: event.eventData || {}
    };
    
    // Sending event
    
    try {
      await this.makeRequest('/tracking/event', 'POST', eventWithSession);
      // Event sent successfully
    } catch (error) {
      // Failed to send event
      throw error;
    }
  }

  private startQueueFlush(): void {
    // Flush queue periodically
    this.flushTimer = setInterval(() => {
      this.flushEventQueue();
    }, 5000); // Every 5 seconds
  }

  private handlePageUnload(): void {
    if (!this.sessionData) return;

    const timeOnPage = Date.now() - this.pageLoadTime;
    
    // Use sendBeacon for reliability
    const event: TrackingEvent = {
      sessionId: this.sessionData.sessionId,
      eventType: 'page_close',
      eventData: {
        pageUrl: window.location.pathname,
        timeOnPage,
        closeType: 'tab_close',
      },
      timestamp: Date.now(),
    };

    if (navigator.sendBeacon) {
      const blob = new Blob([JSON.stringify(event)], { type: 'application/json' });
      navigator.sendBeacon(`${this.config.apiUrl}/tracking/event`, blob);
    } else {
      // Fallback to synchronous XHR
      const xhr = new XMLHttpRequest();
      xhr.open('POST', `${this.config.apiUrl}/tracking/event`, false);
      xhr.setRequestHeader('Content-Type', 'application/json');
      xhr.send(JSON.stringify(event));
    }
  }

  private async makeRequest(endpoint: string, method: string, data?: any): Promise<any> {
    const url = `${this.config.apiUrl}${endpoint}`;
    
    // ONLY LOG THE SESSION OBJECT BEING SENT TO /tracking/start
    if (endpoint === '/tracking/start' && data) {
      // Session data being sent to /tracking/start
    }
    
    const options: RequestInit = {
      method,
      headers: {
        'Content-Type': 'application/json',
      },
    };

    if (data) {
      options.body = JSON.stringify(data);
    }

    try {
      const response = await fetch(url, options);
      
      // Response received
      
      if (!response.ok) {
        const errorBody = await response.text();
        // API Error Response
        throw new Error(`HTTP error! status: ${response.status}, body: ${errorBody}`);
      }

      const responseData = await response.json();
      // API Response received
      return responseData;
    } catch (error) {
      // Request failed
      throw error;
    }
  }

  public getSessionId(): string | null {
    return this.sessionData?.sessionId || null;
  }

  public getSessionData(): SessionData | null {
    return this.sessionData;
  }

  public isTrackingEnabled(): boolean {
    return this.config.enableTracking;
  }

  public cleanup(): void {
    if (this.flushTimer) {
      clearInterval(this.flushTimer);
      this.flushTimer = null;
    }
    
    this.flushEventQueue();
  }
}