'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cookie, Settings, Shield, ChartBar, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CookiePreferences {
  essential: boolean;
  marketing: boolean;
  timestamp: string;
}

export function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [preferences, setPreferences] = useState<CookiePreferences>({
    essential: true, // Always true, cannot be disabled
    marketing: false,
    timestamp: '',
  });

  useEffect(() => {
    // Check if user has already set preferences
    const storedPreferences = localStorage.getItem('cookiePreferences');
    if (!storedPreferences) {
      // Show banner after a small delay for better UX
      const timer = setTimeout(() => setIsVisible(true), 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptAll = () => {
    const newPreferences: CookiePreferences = {
      essential: true,
      marketing: true,
      timestamp: new Date().toISOString(),
    };
    
    localStorage.setItem('cookiePreferences', JSON.stringify(newPreferences));
    setPreferences(newPreferences);
    setIsVisible(false);
    setShowSettings(false);
    
    // Trigger analytics initialization if marketing cookies are accepted
    window.dispatchEvent(new CustomEvent('cookiesAccepted', { detail: newPreferences }));
  };

  const handleAcceptEssential = () => {
    const newPreferences: CookiePreferences = {
      essential: true,
      marketing: false,
      timestamp: new Date().toISOString(),
    };
    
    localStorage.setItem('cookiePreferences', JSON.stringify(newPreferences));
    setPreferences(newPreferences);
    setIsVisible(false);
    setShowSettings(false);
    
    // Trigger event for essential-only cookies
    window.dispatchEvent(new CustomEvent('cookiesAccepted', { detail: newPreferences }));
  };

  const handleSavePreferences = () => {
    const newPreferences: CookiePreferences = {
      essential: true,
      marketing: preferences.marketing,
      timestamp: new Date().toISOString(),
    };
    
    localStorage.setItem('cookiePreferences', JSON.stringify(newPreferences));
    setIsVisible(false);
    setShowSettings(false);
    
    // Trigger event with custom preferences
    window.dispatchEvent(new CustomEvent('cookiesAccepted', { detail: newPreferences }));
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <>
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-2 sm:bottom-4 left-2 sm:left-4 right-2 sm:right-4 z-50 max-w-2xl mx-auto"
          >
            <div className="bg-zinc-900/95 backdrop-blur-lg rounded-xl border border-zinc-800 p-3 sm:p-4 shadow-2xl">
              {/* Mobile Layout - Stacked */}
              <div className="flex flex-col sm:hidden gap-3">
                <div className="flex items-start gap-2">
                  <Cookie className="w-4 h-4 text-zinc-300 shrink-0 mt-0.5" />
                  <p className="text-xs text-zinc-300 flex-1">
                    We use cookies to enhance your experience and analyze our traffic.
                  </p>
                  <button
                    onClick={() => setShowSettings(!showSettings)}
                    className="p-1 text-zinc-400 hover:text-zinc-200 transition-colors hover:bg-zinc-800 rounded-lg"
                    aria-label="Cookie Settings"
                  >
                    <Settings className="w-4 h-4" />
                  </button>
                </div>
                
                <div className="flex gap-2">
                  <button
                    onClick={handleAcceptAll}
                    className="flex-1 px-3 py-2 bg-white text-zinc-900 rounded-lg text-xs font-medium hover:bg-zinc-100 transition-colors"
                  >
                    Accept All
                  </button>
                  <button
                    onClick={handleAcceptEssential}
                    className="flex-1 px-3 py-2 bg-zinc-800 text-zinc-200 rounded-lg text-xs font-medium hover:bg-zinc-700 transition-colors border border-zinc-700"
                  >
                    Essential Only
                  </button>
                </div>
              </div>

              {/* Tablet & Desktop Layout - Horizontal */}
              <div className="hidden sm:flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <Cookie className="w-5 h-5 text-zinc-300 shrink-0" />
                  <p className="text-xs lg:text-sm text-zinc-300">
                    We use cookies to enhance your experience and analyze our traffic.
                  </p>
                </div>
                
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleAcceptAll}
                    className="px-3 lg:px-4 py-1.5 bg-white text-zinc-900 rounded-lg text-xs lg:text-sm font-medium hover:bg-zinc-100 transition-colors whitespace-nowrap"
                  >
                    Accept All
                  </button>
                  <button
                    onClick={handleAcceptEssential}
                    className="px-3 lg:px-4 py-1.5 bg-zinc-800 text-zinc-200 rounded-lg text-xs lg:text-sm font-medium hover:bg-zinc-700 transition-colors border border-zinc-700 whitespace-nowrap"
                  >
                    <span className="hidden md:inline">Essential Only</span>
                    <span className="md:hidden">Essential</span>
                  </button>
                  <div className="relative">
                    <button
                      onClick={() => setShowSettings(!showSettings)}
                      className="p-1.5 text-zinc-400 hover:text-zinc-200 transition-colors hover:bg-zinc-800 rounded-lg"
                      aria-label="Cookie Settings"
                    >
                      <Settings className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Settings Popover */}
              {showSettings && (
                <>
                  {/* Backdrop */}
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setShowSettings(false)}
                  />
                  
                  {/* Popover - Mobile Full Screen Modal, Desktop/Tablet Popover */}
                  <div className="fixed sm:absolute inset-x-0 sm:inset-x-auto bottom-0 sm:bottom-full sm:right-2 lg:right-4 sm:mb-2 z-50 w-full sm:w-96 max-w-full sm:max-w-[calc(100vw-2rem)] bg-zinc-900 border border-zinc-800 rounded-t-2xl sm:rounded-lg shadow-2xl p-4 sm:p-5">
                    {/* Arrow pointer - Only on desktop/tablet */}
                    <div className="hidden sm:block absolute top-full right-4 lg:right-8 transform w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-zinc-800"></div>
                    <div className="hidden sm:block absolute top-full right-4 lg:right-8 transform mt-[-1px] w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-zinc-900"></div>
                    
                    {/* Mobile drag handle */}
                    <div className="sm:hidden w-12 h-1 bg-zinc-700 rounded-full mx-auto mb-4"></div>
                    
                    <div className="space-y-4 max-h-[60vh] sm:max-h-none overflow-y-auto sm:overflow-visible">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm sm:text-base font-semibold text-zinc-100">Cookie Settings</h3>
                        <button
                          onClick={() => setShowSettings(false)}
                          className="text-zinc-500 hover:text-zinc-300 transition-colors p-1"
                          aria-label="Close"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>

                      {/* Cookie Categories */}
                      <div className="space-y-4">
                        <div className="flex items-start gap-3">
                          <div className="mt-1">
                            <input
                              type="checkbox"
                              id="essential"
                              checked={true}
                              disabled
                              className="w-4 h-4 rounded border-zinc-700 bg-zinc-800 text-zinc-300"
                            />
                          </div>
                          <div className="flex-1">
                            <label htmlFor="essential" className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-zinc-200 mb-1">
                              <Shield className="w-3 h-3" />
                              <span>Essential Cookies</span>
                              <span className="text-[10px] sm:text-xs text-zinc-500">(Always Active)</span>
                            </label>
                            <p className="text-[11px] sm:text-xs text-zinc-500">
                              Required for the website to function properly.
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <div className="mt-1">
                            <input
                              type="checkbox"
                              id="marketing"
                              checked={preferences.marketing}
                              onChange={(e) => setPreferences({ ...preferences, marketing: e.target.checked })}
                              className="w-4 h-4 rounded border-zinc-700 bg-zinc-800 text-zinc-300 focus:ring-2 focus:ring-zinc-600"
                            />
                          </div>
                          <div className="flex-1">
                            <label htmlFor="marketing" className="flex items-center gap-2 text-xs sm:text-sm font-medium text-zinc-200 mb-1">
                              <ChartBar className="w-3 h-3" />
                              Marketing & Analytics
                            </label>
                            <p className="text-[11px] sm:text-xs text-zinc-500">
                              Help us understand how visitors interact with our website.
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-zinc-800 flex gap-2">
                        <button
                          onClick={handleSavePreferences}
                          className="flex-1 px-3 py-2 sm:py-1.5 bg-white text-zinc-900 rounded-lg text-xs sm:text-sm font-medium hover:bg-zinc-100 transition-colors"
                        >
                          Save Preferences
                        </button>
                        <button
                          onClick={() => setShowSettings(false)}
                          className="flex-1 px-3 py-2 sm:py-1.5 bg-zinc-800 text-zinc-200 rounded-lg text-xs sm:text-sm font-medium hover:bg-zinc-700 transition-colors border border-zinc-700"
                        >
                          Cancel
                        </button>
                      </div>

                      <p className="text-[10px] sm:text-[11px] text-zinc-500 pt-2 text-center sm:text-left">
                        <a href="/privacy" className="text-zinc-400 hover:text-zinc-300 underline">
                          Privacy Policy
                        </a>
                      </p>
                    </div>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}