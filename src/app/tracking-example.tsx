'use client';

import React from 'react';
import { SessionProvider } from '@/components/SessionProvider';
import { EngagementTracker } from '@/components/EngagementTracker';
import { AnalyticsDashboard } from '@/components/AnalyticsDashboard';
import { useFormBackup } from '@/hooks/useFormBackup';
import { usePageTracking } from '@/hooks/usePageTracking';

// Example of integrating session tracking in your app layout
export function AppWithTracking({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider 
      enabled={true}
      metadata={{
        appVersion: '1.0.0',
        environment: process.env.NEXT_PUBLIC_ENV || 'production'
      }}
    >
      {children}
    </SessionProvider>
  );
}

// Example of tracking engagement on a specific section
export function TrackedHeroSection() {
  return (
    <EngagementTracker 
      sectionId="hero-section"
      threshold={60000} // Track after 60 seconds
      onDwellReached={() => {
        console.log('User engaged with hero section for 60+ seconds');
      }}
    >
      <section className="hero">
        <h1>Welcome to Our Site</h1>
        <p>This section is being tracked for engagement metrics.</p>
      </section>
    </EngagementTracker>
  );
}

// Example of form with automatic backup
export function ContactFormWithBackup() {
  const { formRef, isSaving, lastSaved, hasBackup, clearBackup } = useFormBackup(
    'contact-form',
    {
      autoSaveInterval: 30000, // Save every 30 seconds
      debounceDelay: 1000, // Wait 1 second after typing stops
      excludeFields: ['password'], // Don't backup sensitive fields
    }
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Your form submission logic here
    
    // Clear backup after successful submission
    await clearBackup();
  };

  return (
    <form ref={formRef} onSubmit={handleSubmit} id="contact-form">
      <div className="form-status">
        {isSaving() && <span>Saving...</span>}
        {lastSaved() && <span>Last saved: {lastSaved()?.toLocaleTimeString()}</span>}
        {hasBackup() && <span>Form data backed up</span>}
      </div>
      
      <input name="name" placeholder="Your Name" required />
      <input name="email" type="email" placeholder="Your Email" required />
      <textarea name="message" placeholder="Your Message" required />
      
      <button type="submit">Submit</button>
    </form>
  );
}

// Example of using page tracking hook
export function PageWithTracking() {
  const { currentPage, timeOnPage, pageViews } = usePageTracking({
    metadata: {
      pageType: 'product',
      category: 'electronics'
    }
  });

  return (
    <div>
      <p>Current page: {currentPage}</p>
      <p>Time on page: {Math.round(timeOnPage / 1000)}s</p>
      <p>Total page views: {pageViews}</p>
    </div>
  );
}

// Example of showing analytics dashboard (admin/debug view)
export function AdminAnalyticsView() {
  return (
    <div className="analytics-container">
      <h2>Session Analytics</h2>
      <AnalyticsDashboard />
      
      {/* Compact version for header/footer */}
      <AnalyticsDashboard compact />
    </div>
  );
}

// Example implementation in early-access form with backup
export function EarlyAccessFormWithBackup() {
  const { formRef, isSaving, hasBackup, clearBackup } = useFormBackup(
    'early-access-form',
    {
      autoSaveInterval: 30000,
      excludeFields: [],
    }
  );

  return (
    <EngagementTracker sectionId="early-access-form-section">
      <form ref={formRef} className="early-access-form">
        {hasBackup() && (
          <div className="text-sm text-green-600 mb-2">
            Your form data has been saved and will be restored if you return.
          </div>
        )}
        {isSaving() && (
          <div className="text-sm text-gray-500">Saving your progress...</div>
        )}
        
        {/* Form fields */}
        <input name="firstName" placeholder="First Name" required />
        <input name="lastName" placeholder="Last Name" required />
        <input name="email" type="email" placeholder="Email" required />
        <input name="company" placeholder="Company" required />
        
        <button type="submit">Join Waitlist</button>
      </form>
    </EngagementTracker>
  );
}