# Session Tracking Implementation Guide

## Overview

This comprehensive session tracking system provides real-time user behavior analytics, form persistence, and engagement tracking for your Next.js application.

## Features

✅ **Session Management**
- Automatic session initialization and resumption
- 24-hour session expiry
- IP-based user identification
- Device type detection

✅ **Page Tracking**
- Automatic route change detection
- Page visit logging
- Time-on-page metrics
- Navigation tracking

✅ **Engagement Tracking**
- Section visibility monitoring with Intersection Observer
- Dwell time tracking (60+ seconds)
- Scroll depth measurement
- User interaction metrics (clicks, scrolls, hovers)
- Idle detection

✅ **Form Backup System**
- Auto-save every 30 seconds
- Debounced saves while typing
- Form restoration on page reload
- Complex form structure support

✅ **Privacy & Performance**
- Respects Do Not Track settings
- Request batching and queuing
- Offline support with sync
- Exponential backoff for retries
- Uses `navigator.sendBeacon` for reliability

## Environment Setup

### 1. Environment Variables

Create `.env.local` for development:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/v1
NEXT_PUBLIC_ENV=development
```

Create `.env.production` for production:
```env
NEXT_PUBLIC_API_URL=https://root.servly.app/v1
NEXT_PUBLIC_ENV=production
```

## Quick Start

### 1. Wrap Your App with SessionProvider

In your root layout or `_app.tsx`:

```tsx
import { SessionProvider } from '@/components/SessionProvider';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <SessionProvider enabled={true}>
          {children}
        </SessionProvider>
      </body>
    </html>
  );
}
```

### 2. Track Page Visits

Pages are automatically tracked when using `SessionProvider`. For custom metadata:

```tsx
import { usePageTracking } from '@/hooks/usePageTracking';

export function ProductPage() {
  const { timeOnPage } = usePageTracking({
    metadata: {
      productId: '123',
      category: 'electronics'
    }
  });

  return <div>Product details...</div>;
}
```

### 3. Track Section Engagement

```tsx
import { EngagementTracker } from '@/components/EngagementTracker';

export function HeroSection() {
  return (
    <EngagementTracker 
      sectionId="hero-section"
      threshold={60000}
      onDwellReached={() => console.log('User engaged!')}
    >
      <section>Your content here</section>
    </EngagementTracker>
  );
}
```

### 4. Add Form Backup

```tsx
import { useFormBackup } from '@/hooks/useFormBackup';

export function ContactForm() {
  const { formRef, isSaving, hasBackup, clearBackup } = useFormBackup('contact-form');

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Submit logic
    await clearBackup(); // Clear after success
  };

  return (
    <form ref={formRef} onSubmit={handleSubmit}>
      {hasBackup && <p>Your data is saved</p>}
      <input name="email" type="email" />
      <button type="submit">Submit</button>
    </form>
  );
}
```

## Advanced Usage

### Custom Session Configuration

```tsx
import { SessionTracker } from '@/lib/tracking/session-tracker';

const tracker = SessionTracker.getInstance({
  apiUrl: 'https://custom-api.com/v1',
  respectDoNotTrack: true,
  sessionTimeout: 24 * 60 * 60 * 1000,
  batchSize: 10,
  retryAttempts: 3,
  dwellThreshold: 60000,
});
```

### Manual Event Tracking

```tsx
import { useSession } from '@/components/SessionProvider';

export function CustomComponent() {
  const { trackEvent } = useSession();

  const handleCustomAction = async () => {
    await trackEvent('custom_event', {
      action: 'button_click',
      value: 'subscribe'
    });
  };

  return <button onClick={handleCustomAction}>Subscribe</button>;
}
```

### Analytics Dashboard

```tsx
import { AnalyticsDashboard } from '@/components/AnalyticsDashboard';

// Full dashboard
<AnalyticsDashboard />

// Compact version
<AnalyticsDashboard compact />
```

## TypeScript Support

All components and hooks are fully typed. Key interfaces:

```typescript
interface SessionData {
  sessionId: string;
  ipAddress: string;
  deviceType: 'desktop' | 'mobile' | 'tablet' | 'bot';
  sessionNumber: number;
  isReturning: boolean;
}

interface TrackingEvent {
  sessionId: string;
  eventType: 'page_visit' | 'section_dwell' | 'page_change' | 'page_close';
  eventData: any;
  timestamp?: number;
}
```

## Privacy Compliance

The system includes built-in privacy features:

- **Do Not Track**: Automatically respects browser DNT settings
- **Data Minimization**: Only essential data is collected
- **User Control**: Easy opt-out mechanism
- **Secure Storage**: Uses localStorage with encryption support

To disable tracking for specific users:

```tsx
<SessionProvider enabled={userConsent}>
  {children}
</SessionProvider>
```

## Performance Optimization

- **Lazy Loading**: Components load on-demand
- **Request Batching**: Events are batched to reduce API calls
- **Debouncing**: Form saves are debounced
- **Idle Detection**: Tracking pauses during inactivity
- **RequestIdleCallback**: Non-critical tasks run during idle time

## Testing

```typescript
// Example test for session tracking
import { render } from '@testing-library/react';
import { SessionProvider } from '@/components/SessionProvider';

test('initializes session', async () => {
  const { getByText } = render(
    <SessionProvider>
      <div>Test Content</div>
    </SessionProvider>
  );
  
  // Session should initialize
  await waitFor(() => {
    expect(localStorage.getItem('servly_session')).toBeTruthy();
  });
});
```

## Troubleshooting

### Session Not Initializing
- Check API URL in environment variables
- Verify network connectivity
- Check browser console for errors

### Form Backup Not Working
- Ensure form has unique ID
- Check localStorage quota
- Verify session is active

### Events Not Sending
- Check Do Not Track settings
- Verify API endpoint is accessible
- Check network tab for failed requests

## API Endpoints

The system uses these endpoints:

- `POST /v1/tracking/start` - Initialize session
- `POST /v1/tracking/event` - Send tracking events
- `POST /v1/tracking/backup` - Save form data
- `GET /v1/tracking/backup/{sessionId}` - Retrieve form data
- `DELETE /v1/tracking/backup/{sessionId}` - Clear form data

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Migration from Existing Analytics

To integrate with existing analytics (GA, Segment, etc.):

```tsx
const { sessionId } = useSession();

// Send session ID to Google Analytics
gtag('event', 'session_start', {
  custom_session_id: sessionId
});
```

## License

This implementation follows your project's license.