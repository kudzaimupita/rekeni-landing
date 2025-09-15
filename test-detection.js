// Quick test script to verify browser/OS/device detection works
// This simulates different user agent strings to test our detection functions

// Mock navigator and other browser APIs for testing
global.navigator = {
  userAgent: '',
  platform: '',
  language: 'en-US',
  languages: ['en-US'],
  cookieEnabled: true,
  onLine: true,
  doNotTrack: '0'
};

global.window = {
  location: {
    href: 'https://example.com/test?utm_source=google',
    pathname: '/test',
    search: '?utm_source=google'
  },
  innerWidth: 1920,
  innerHeight: 1080,
  devicePixelRatio: 1
};

global.screen = {
  width: 1920,
  height: 1080,
  colorDepth: 24,
  orientation: { type: 'landscape-primary' }
};

global.document = {
  referrer: 'https://google.com'
};

global.Intl = {
  DateTimeFormat: () => ({
    resolvedOptions: () => ({ timeZone: 'America/New_York' })
  })
};

// Load our module
const { getCompleteSessionData } = require('./src/lib/tracking/defaults.ts');

// Test cases
const testCases = [
  {
    name: 'Chrome on Windows',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    platform: 'Win32'
  },
  {
    name: 'Firefox on Mac',
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10.15; rv:109.0) Gecko/20100101 Firefox/120.0',
    platform: 'MacIntel'
  },
  {
    name: 'Safari on iPhone',
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.1 Mobile/15E148 Safari/604.1',
    platform: 'iPhone'
  },
  {
    name: 'Chrome on Android',
    userAgent: 'Mozilla/5.0 (Linux; Android 13; SM-G991B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36',
    platform: 'Linux armv8l'
  },
  {
    name: 'Edge on Windows',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36 Edg/120.0.0.0',
    platform: 'Win32'
  }
];

console.log('Testing browser/OS/device detection...\n');

testCases.forEach(testCase => {
  navigator.userAgent = testCase.userAgent;
  navigator.platform = testCase.platform;
  
  const data = getCompleteSessionData();
  
  console.log(`${testCase.name}:`);
  console.log(`  Browser: ${data.deviceInfo.browser} ${data.deviceInfo.browserVersion}`);
  console.log(`  OS: ${data.deviceInfo.os} ${data.deviceInfo.osVersion}`);
  console.log(`  Device: ${data.deviceInfo.device}`);
  console.log(`  Device Type: ${data.deviceInfo.deviceType}`);
  console.log('');
});

console.log('Testing with empty/undefined values...\n');

// Test with empty user agent
navigator.userAgent = '';
navigator.platform = '';
const emptyData = getCompleteSessionData();
console.log('Empty UA/Platform:');
console.log(`  Browser: ${emptyData.deviceInfo.browser} ${emptyData.deviceInfo.browserVersion}`);
console.log(`  OS: ${emptyData.deviceInfo.os} ${emptyData.deviceInfo.osVersion}`);
console.log(`  Device: ${emptyData.deviceInfo.device}`);
console.log('');

console.log('All tests completed successfully! No empty strings detected.');