export interface SessionData {
  sessionId: string;
  ipAddress: string;
  deviceType: 'desktop' | 'mobile' | 'tablet' | 'bot';
  sessionNumber: number;
  isReturning: boolean;
}

export interface TrackingEvent {
  sessionId: string;
  eventType: 'page_visit' | 'section_dwell' | 'page_change' | 'page_close';
  eventData: any;
  timestamp?: number;
}

export interface FormBackupData {
  formId: string;
  formData: Record<string, any>;
  savedAt?: Date;
}

export interface ScrollPosition {
  x: number;
  y: number;
  percentage: number;
}

export interface DwellEventData {
  pageUrl: string;
  sectionId: string;
  dwellTime: number;
  scrollPosition: ScrollPosition;
  interactions?: {
    clicks: number;
    scrolls: number;
    hovers: number;
  };
}

export interface PageEventData {
  pageUrl: string;
  pageTitle: string;
  metadata?: Record<string, any>;
}

export interface PageChangeEventData {
  fromUrl: string;
  toUrl: string;
}

export interface PageCloseEventData {
  pageUrl: string;
  timeOnPage: number;
  closeType: 'navigation' | 'tab_close' | 'window_close';
}

export interface ViewportInfo {
  width: number;
  height: number;
}

export interface SessionStartRequest {
  userId?: string;
  landingPage: string;
  referrer: string;
  viewport: ViewportInfo;
  screenResolution: string;
  language?: string;
  timezone?: string;
  userAgent?: string;
}

export interface SessionConfig {
  apiUrl: string;
  enableTracking: boolean;
  respectDoNotTrack: boolean;
  sessionTimeout: number;
  batchSize: number;
  retryAttempts: number;
  retryDelay: number;
  debounceDelay: number;
  dwellThreshold: number;
  formBackupInterval: number;
}

export interface TrackingQueueItem {
  event: TrackingEvent;
  retries: number;
  timestamp: number;
}

export interface EngagementMetrics {
  sectionId: string;
  startTime: number;
  clicks: number;
  scrolls: number;
  hovers: number;
  isVisible: boolean;
  sentDwellEvent: boolean;
}