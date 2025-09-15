// Default values for complete tracking data

export function getDefaultDeviceInfo() {
  // Check if we're in browser environment
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return {
      userAgent: '',
      browser: '',
      browserVersion: '',
      os: '',
      osVersion: '',
      device: '',
      deviceType: 'desktop' as const,
      isMobile: false,
      screenResolution: '1920x1080',
      viewport: { width: 1920, height: 1080 },
      pixelRatio: 1,
      colorDepth: 24,
      orientation: 'landscape-primary'
    };
  }
  
  // Safe access to navigator properties with fallbacks
  const ua = navigator.userAgent || '';
  const isMobile = /Mobile|Android|iPhone/i.test(ua);
  const isTablet = /iPad|Tablet/i.test(ua);
  
  // Cache browser and OS info to avoid multiple calls
  const browserInfo = getBrowserInfo();
  const osInfo = getOSInfo();
  const deviceName = getDeviceName();
  
  
  // Safe access to screen properties
  const screenWidth = typeof screen !== 'undefined' && screen.width ? screen.width : 1920;
  const screenHeight = typeof screen !== 'undefined' && screen.height ? screen.height : 1080;
  const screenColorDepth = typeof screen !== 'undefined' && screen.colorDepth ? screen.colorDepth : 24;
  
  // Safe access to window properties
  const viewportWidth = typeof window !== 'undefined' && window.innerWidth ? window.innerWidth : screenWidth;
  const viewportHeight = typeof window !== 'undefined' && window.innerHeight ? window.innerHeight : screenHeight;
  const pixelRatio = typeof window !== 'undefined' && window.devicePixelRatio ? window.devicePixelRatio : 1;
  
  // Safe access to screen orientation
  let orientation = 'landscape-primary';
  if (typeof screen !== 'undefined' && screen.orientation) {
    orientation = screen.orientation.type || 'landscape-primary';
  } else if (viewportWidth > viewportHeight) {
    orientation = 'landscape-primary';
  } else {
    orientation = 'portrait-primary';
  }
  
  return {
    userAgent: ua || 'Unknown',
    browser: browserInfo.name || 'Unknown',
    browserVersion: browserInfo.version || '',
    os: osInfo.name || 'Unknown',
    osVersion: osInfo.version || '',
    device: deviceName || 'Unknown Device',
    deviceType: isTablet ? 'tablet' : isMobile ? 'mobile' : 'desktop',
    isMobile: isMobile,
    screenResolution: `${screenWidth}x${screenHeight}`,
    viewport: {
      width: viewportWidth,
      height: viewportHeight
    },
    pixelRatio: pixelRatio,
    colorDepth: screenColorDepth,
    orientation: orientation
  };
}

export function getDefaultLocationInfo() {
  // Check if we're in browser environment
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return {
      country: '',
      region: '',
      city: '',
      timezone: 'UTC',
      currency: 'USD',
      language: 'en-US',
      languages: [] as string[],
      locale: 'en-US',
      platform: '',
      cookieEnabled: false,
      onLine: false,
      doNotTrack: false,
    };
  }
  
  // Safe access to navigator properties with fallbacks
  const language = navigator.language || 'en-US';
  const languages = navigator.languages ? [...navigator.languages] : [language];
  
  // Safe access to timezone
  let timezone = 'UTC';
  try {
    if (typeof Intl !== 'undefined' && Intl.DateTimeFormat) {
      timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
    }
  } catch (error) {
  }
  
  // Guess currency from language/timezone
  const currency = guessCurrencyFromLocale(language, timezone);
  
  // Safe access to other navigator properties
  const platform = (typeof navigator !== 'undefined' && navigator.platform) ? navigator.platform : 'Unknown';
  const cookieEnabled = (typeof navigator !== 'undefined' && typeof navigator.cookieEnabled === 'boolean') ? navigator.cookieEnabled : true;
  const onLine = (typeof navigator !== 'undefined' && typeof navigator.onLine === 'boolean') ? navigator.onLine : true;
  const doNotTrack = (typeof navigator !== 'undefined' && navigator.doNotTrack) ? navigator.doNotTrack === '1' : false;
  
  // COMPREHENSIVE DEBUG LOGGING
  
  const result = {
    country: '', // Will be filled by backend via IP
    region: '', // Will be filled by backend via IP
    city: '', // Will be filled by backend via IP
    timezone: timezone,
    currency: currency,
    language: language,
    languages: languages,
    locale: language,
    // Additional browser hints
    platform: platform,
    cookieEnabled: cookieEnabled,
    onLine: onLine,
    doNotTrack: doNotTrack,
  };
  
  
  return result;
}

export function getDefaultEntryData() {
  // Safe access to window and document properties
  let url: URL;
  let referrer = '';
  let fullUrl = '';
  let landingPage = '/';
  
  try {
    if (typeof window !== 'undefined' && window.location) {
      fullUrl = window.location.href;
      url = new URL(fullUrl);
      landingPage = url.pathname + url.search;
    } else {
      // Fallback for SSR or when window is not available
      url = new URL('https://localhost/');
    }
  } catch (error) {
    url = new URL('https://localhost/');
  }
  
  try {
    if (typeof document !== 'undefined' && document.referrer) {
      referrer = document.referrer;
    }
  } catch (error) {
  }
  
  // Safe access to referrer domain
  let referrerDomain = '';
  if (referrer) {
    try {
      referrerDomain = new URL(referrer).hostname;
    } catch (error) {
    }
  }
  
  return {
    landingPage: landingPage,
    fullUrl: fullUrl || 'Unknown',
    referrer: referrer || 'direct',
    referrerDomain: referrerDomain,
    utmSource: url.searchParams.get('utm_source') || '',
    utmMedium: url.searchParams.get('utm_medium') || '',
    utmCampaign: url.searchParams.get('utm_campaign') || '',
    utmTerm: url.searchParams.get('utm_term') || '',
    utmContent: url.searchParams.get('utm_content') || '',
    // Additional tracking params
    gclid: url.searchParams.get('gclid') || '', // Google Ads
    fbclid: url.searchParams.get('fbclid') || '', // Facebook
    msclkid: url.searchParams.get('msclkid') || '', // Microsoft Ads
  };
}

// Helper functions
function getBrowserInfo() {
  // Safe access to navigator.userAgent
  const ua = (typeof navigator !== 'undefined' && navigator.userAgent) ? navigator.userAgent : '';
  let name = 'Unknown';
  let version = '';
  
  
  if (!ua) {
    return { name, version };
  }
  
  try {
    // Check for Edge first (before Chrome since Edge contains Chrome)
    if (ua.includes('Edg/')) {
      name = 'Edge';
      const match = ua.match(/Edg\/(\d+(?:\.\d+)?)/);
      version = match?.[1] || '';
    } else if (ua.includes('Edge/')) {
      name = 'Edge Legacy';
      const match = ua.match(/Edge\/(\d+(?:\.\d+)?)/);
      version = match?.[1] || '';
    }
    // Check for Opera before Chrome (Opera also contains Chrome)
    else if (ua.includes('OPR/')) {
      name = 'Opera';
      const match = ua.match(/OPR\/(\d+(?:\.\d+)?)/);
      version = match?.[1] || '';
    } else if (ua.includes('Opera/')) {
      name = 'Opera';
      const match = ua.match(/Opera\/(\d+(?:\.\d+)?)/);
      version = match?.[1] || '';
    }
    // Check for Firefox
    else if (ua.includes('Firefox/')) {
      name = 'Firefox';
      const match = ua.match(/Firefox\/(\d+(?:\.\d+)?)/);
      version = match?.[1] || '';
    }
    // Check for Safari before Chrome (Chrome-based browsers also contain Safari)
    else if (ua.includes('Safari/') && !ua.includes('Chrome/')) {
      name = 'Safari';
      const match = ua.match(/Version\/(\d+(?:\.\d+)?)/);
      version = match?.[1] || '';
    }
    // Check for Chrome and Chrome-based browsers
    else if (ua.includes('Chrome/')) {
      name = 'Chrome';
      const match = ua.match(/Chrome\/(\d+(?:\.\d+)?)/);
      version = match?.[1] || '';
    }
    // Fallback for other browsers
    else if (ua.includes('Safari/')) {
      name = 'WebKit Browser';
      const match = ua.match(/Version\/(\d+(?:\.\d+)?)/);
      version = match?.[1] || '';
    }
  } catch (error) {
    // If any error occurs during detection, stick with defaults
  }
  
  return { name, version };
}

function getOSInfo() {
  // Safe access to navigator properties
  const ua = (typeof navigator !== 'undefined' && navigator.userAgent) ? navigator.userAgent : '';
  const platform = (typeof navigator !== 'undefined' && navigator.platform) ? navigator.platform : '';
  let name = 'Unknown';
  let version = '';
  
  
  if (!ua && !platform) {
    return { name, version };
  }
  
  try {
    // iOS detection (check first since iOS can have different platform values)
    if (/iPhone|iPad|iPod/.test(ua)) {
      name = 'iOS';
      const match = ua.match(/OS (\d+[._]\d+)/);
      version = match?.[1]?.replace('_', '.') || '';
    }
    // Android detection
    else if (ua.includes('Android')) {
      name = 'Android';
      const match = ua.match(/Android (\d+(?:\.\d+)?)/);
      version = match?.[1] || '';
    }
    // Windows detection
    else if (platform.includes('Win') || ua.includes('Windows')) {
      name = 'Windows';
      if (ua.includes('Windows NT 10.0')) version = '10';
      else if (ua.includes('Windows NT 6.3')) version = '8.1';
      else if (ua.includes('Windows NT 6.2')) version = '8';
      else if (ua.includes('Windows NT 6.1')) version = '7';
      else {
        // Try to extract version from NT number
        const match = ua.match(/Windows NT (\d+\.\d+)/);
        if (match) {
          const ntVersion = parseFloat(match[1]);
          if (ntVersion >= 10.0) version = '10+';
          else if (ntVersion >= 6.3) version = '8.1+';
          else version = 'Legacy';
        }
      }
    }
    // macOS detection
    else if (platform.includes('Mac') || ua.includes('Mac OS')) {
      name = 'macOS';
      const match = ua.match(/Mac OS X (\d+[._]\d+)/);
      version = match?.[1]?.replace('_', '.') || '';
    }
    // Linux detection
    else if (platform.includes('Linux') || ua.includes('Linux')) {
      name = 'Linux';
      // Try to detect specific Linux distributions
      if (ua.includes('Ubuntu')) name = 'Ubuntu';
      else if (ua.includes('CrOS')) name = 'Chrome OS';
    }
    // FreeBSD, OpenBSD, etc.
    else if (platform.includes('BSD')) {
      name = 'BSD';
    }
    // Fallback to platform if available
    else if (platform && platform !== 'unknown') {
      name = platform;
    }
  } catch (error) {
    // If any error occurs during detection, stick with defaults
  }
  
  return { name, version };
}

function getDeviceName() {
  // Safe access to navigator.userAgent
  const ua = (typeof navigator !== 'undefined' && navigator.userAgent) ? navigator.userAgent : '';
  
  
  if (!ua) {
    return 'Unknown Device';
  }
  
  try {
    // iPhone detection
    if (ua.includes('iPhone')) {
      const osMatch = ua.match(/OS (\d+)/);
      const osVersion = osMatch?.[1] ? ` (iOS ${osMatch[1]})` : '';
      
      // Try to detect iPhone model
      if (ua.includes('iPhone15')) return `iPhone 15${osVersion}`;
      if (ua.includes('iPhone14')) return `iPhone 14${osVersion}`;
      if (ua.includes('iPhone13')) return `iPhone 13${osVersion}`;
      if (ua.includes('iPhone12')) return `iPhone 12${osVersion}`;
      if (ua.includes('iPhone11')) return `iPhone 11${osVersion}`;
      if (ua.includes('iPhoneX')) return `iPhone X${osVersion}`;
      
      return `iPhone${osVersion}`;
    }
    
    // iPad detection
    if (ua.includes('iPad')) {
      const osMatch = ua.match(/OS (\d+)/);
      const osVersion = osMatch?.[1] ? ` (iOS ${osMatch[1]})` : '';
      
      // Try to detect iPad model
      if (ua.includes('iPad Pro')) return `iPad Pro${osVersion}`;
      if (ua.includes('iPad Air')) return `iPad Air${osVersion}`;
      if (ua.includes('iPad Mini')) return `iPad Mini${osVersion}`;
      
      return `iPad${osVersion}`;
    }
    
    // Android device detection
    if (ua.includes('Android')) {
      // Try multiple patterns for Android device extraction
      let device = null;
      
      // Pattern 1: Android X.X; (device info)
      const pattern1 = ua.match(/Android[^;]+;\s*([^)]+)\)/);
      if (pattern1?.[1]) {
        device = pattern1[1].trim();
      }
      
      // Pattern 2: Look for common manufacturer patterns
      if (!device) {
        const pattern2 = ua.match(/(Samsung|LG|HTC|Sony|Huawei|Xiaomi|OnePlus|Google|Motorola|Nokia)\s+([^;)]+)/i);
        if (pattern2) {
          device = `${pattern2[1]} ${pattern2[2]}`.trim();
        }
      }
      
      // Clean up common Android device strings
      if (device) {
        device = device
          .replace(/;\s*wv/, '') // Remove webview indicators
          .replace(/Build\/[^;)]*/, '') // Remove build info
          .replace(/\s+/g, ' ') // Normalize spaces
          .trim();
        
        // Return cleaned device name if it's meaningful
        if (device.length > 0 && device !== 'Mobile' && device !== 'Android') {
          return device;
        }
      }
      
      return 'Android Device';
    }
    
    // Windows Phone detection
    if (ua.includes('Windows Phone')) {
      const match = ua.match(/Windows Phone OS (\d+\.\d+)/);
      const version = match?.[1] ? ` ${match[1]}` : '';
      return `Windows Phone${version}`;
    }
    
    // Default to OS-based description
    const os = getOSInfo();
    if (os.name !== 'Unknown') {
      const version = os.version ? ` ${os.version}` : '';
      return `${os.name}${version} Device`;
    }
  } catch (error) {
    // If any error occurs during detection, log it and fall back
  }
  
  // Final fallback
  const result = 'Unknown Device';
  return result;
}

function guessCurrencyFromLocale(language: string, timezone: string) {
  // Map of common language/country codes to currencies
  const currencyMap: Record<string, string> = {
    'en-US': 'USD',
    'en-GB': 'GBP',
    'en-CA': 'CAD',
    'en-AU': 'AUD',
    'en-NZ': 'NZD',
    'en-IN': 'INR',
    'en-ZA': 'ZAR',
    'de': 'EUR',
    'de-DE': 'EUR',
    'fr': 'EUR',
    'fr-FR': 'EUR',
    'es': 'EUR',
    'es-ES': 'EUR',
    'it': 'EUR',
    'it-IT': 'EUR',
    'pt-BR': 'BRL',
    'pt-PT': 'EUR',
    'zh-CN': 'CNY',
    'ja': 'JPY',
    'ja-JP': 'JPY',
    'ko': 'KRW',
    'ko-KR': 'KRW',
    'ru': 'RUB',
    'ru-RU': 'RUB',
    'ar': 'AED',
    'hi': 'INR',
    'tr': 'TRY',
    'pl': 'PLN',
    'nl': 'EUR',
    'sv': 'SEK',
    'no': 'NOK',
    'da': 'DKK',
    'fi': 'EUR',
  };
  
  // Check exact match first
  if (currencyMap[language]) {
    return currencyMap[language];
  }
  
  // Check language code only (first part)
  const langCode = language.split('-')[0];
  if (currencyMap[langCode]) {
    return currencyMap[langCode];
  }
  
  // Timezone-based fallback
  if (timezone.includes('America/New_York') || timezone.includes('America/')) {
    return 'USD';
  }
  if (timezone.includes('Europe/London')) {
    return 'GBP';
  }
  if (timezone.includes('Europe/')) {
    return 'EUR';
  }
  if (timezone.includes('Asia/Tokyo')) {
    return 'JPY';
  }
  if (timezone.includes('Asia/Shanghai') || timezone.includes('Asia/Beijing')) {
    return 'CNY';
  }
  if (timezone.includes('Asia/Kolkata') || timezone.includes('Asia/Calcutta')) {
    return 'INR';
  }
  if (timezone.includes('Australia/')) {
    return 'AUD';
  }
  
  // Default to USD
  return 'USD';
}

// Export complete default session data
export function getCompleteSessionData() {
  const deviceInfo = getDefaultDeviceInfo();
  const locationInfo = getDefaultLocationInfo();
  const entryData = getDefaultEntryData();
  
  return {
    deviceInfo,
    locationInfo,
    entryData,
  };
}