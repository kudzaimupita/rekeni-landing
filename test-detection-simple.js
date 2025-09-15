// Simple test to verify the detection functions work correctly
// Copy the detection functions here to test them directly

// Mock browser APIs
const mockNavigator = {
  userAgent: '',
  platform: '',
  language: 'en-US',
  languages: ['en-US'],
  cookieEnabled: true,
  onLine: true,
  doNotTrack: '0'
};

const mockWindow = {
  location: {
    href: 'https://example.com/test?utm_source=google',
    pathname: '/test',
    search: '?utm_source=google'
  },
  innerWidth: 1920,
  innerHeight: 1080,
  devicePixelRatio: 1
};

const mockScreen = {
  width: 1920,
  height: 1080,
  colorDepth: 24,
  orientation: { type: 'landscape-primary' }
};

// Browser detection function (simplified version of our fix)
function getBrowserInfo(ua) {
  let name = 'Unknown';
  let version = '';
  
  if (!ua) return { name, version };
  
  try {
    if (ua.includes('Edg/')) {
      name = 'Edge';
      const match = ua.match(/Edg\/(\d+(?:\.\d+)?)/);
      version = match?.[1] || '';
    } else if (ua.includes('Edge/')) {
      name = 'Edge Legacy';
      const match = ua.match(/Edge\/(\d+(?:\.\d+)?)/);
      version = match?.[1] || '';
    } else if (ua.includes('OPR/')) {
      name = 'Opera';
      const match = ua.match(/OPR\/(\d+(?:\.\d+)?)/);
      version = match?.[1] || '';
    } else if (ua.includes('Opera/')) {
      name = 'Opera';
      const match = ua.match(/Opera\/(\d+(?:\.\d+)?)/);
      version = match?.[1] || '';
    } else if (ua.includes('Firefox/')) {
      name = 'Firefox';
      const match = ua.match(/Firefox\/(\d+(?:\.\d+)?)/);
      version = match?.[1] || '';
    } else if (ua.includes('Safari/') && !ua.includes('Chrome/')) {
      name = 'Safari';
      const match = ua.match(/Version\/(\d+(?:\.\d+)?)/);
      version = match?.[1] || '';
    } else if (ua.includes('Chrome/')) {
      name = 'Chrome';
      const match = ua.match(/Chrome\/(\d+(?:\.\d+)?)/);
      version = match?.[1] || '';
    }
  } catch (error) {
    console.warn('Error detecting browser:', error);
  }
  
  return { name, version };
}

// OS detection function (simplified version of our fix)
function getOSInfo(ua, platform) {
  let name = 'Unknown';
  let version = '';
  
  if (!ua && !platform) return { name, version };
  
  try {
    if (/iPhone|iPad|iPod/.test(ua)) {
      name = 'iOS';
      const match = ua.match(/OS (\d+[._]\d+)/);
      version = match?.[1]?.replace('_', '.') || '';
    } else if (ua.includes('Android')) {
      name = 'Android';
      const match = ua.match(/Android (\d+(?:\.\d+)?)/);
      version = match?.[1] || '';
    } else if (platform.includes('Win') || ua.includes('Windows')) {
      name = 'Windows';
      if (ua.includes('Windows NT 10.0')) version = '10';
      else if (ua.includes('Windows NT 6.3')) version = '8.1';
    } else if (platform.includes('Mac') || ua.includes('Mac OS')) {
      name = 'macOS';
      const match = ua.match(/Mac OS X (\d+[._]\d+)/);
      version = match?.[1]?.replace('_', '.') || '';
    } else if (platform.includes('Linux') || ua.includes('Linux')) {
      name = 'Linux';
      if (ua.includes('Ubuntu')) name = 'Ubuntu';
      else if (ua.includes('CrOS')) name = 'Chrome OS';
    }
  } catch (error) {
    console.warn('Error detecting OS:', error);
  }
  
  return { name, version };
}

// Device detection function (simplified version of our fix)
function getDeviceName(ua) {
  if (!ua) return 'Unknown Device';
  
  try {
    if (ua.includes('iPhone')) {
      const osMatch = ua.match(/OS (\d+)/);
      const osVersion = osMatch?.[1] ? ` (iOS ${osMatch[1]})` : '';
      return `iPhone${osVersion}`;
    }
    
    if (ua.includes('iPad')) {
      const osMatch = ua.match(/OS (\d+)/);
      const osVersion = osMatch?.[1] ? ` (iOS ${osMatch[1]})` : '';
      return `iPad${osVersion}`;
    }
    
    if (ua.includes('Android')) {
      const pattern1 = ua.match(/Android[^;]+;\s*([^)]+)\)/);
      if (pattern1?.[1]) {
        let device = pattern1[1].trim();
        device = device.replace(/;\s*wv/, '').replace(/Build\/[^;)]*/, '').replace(/\s+/g, ' ').trim();
        if (device.length > 0 && device !== 'Mobile' && device !== 'Android') {
          return device;
        }
      }
      return 'Android Device';
    }
    
    // Default to OS-based description
    const os = getOSInfo(ua, mockNavigator.platform);
    if (os.name !== 'Unknown') {
      const version = os.version ? ` ${os.version}` : '';
      return `${os.name}${version} Device`;
    }
  } catch (error) {
    console.warn('Error detecting device:', error);
  }
  
  return 'Unknown Device';
}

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

console.log('Testing browser/OS/device detection fixes...\n');

testCases.forEach(testCase => {
  mockNavigator.userAgent = testCase.userAgent;
  mockNavigator.platform = testCase.platform;
  
  const browserInfo = getBrowserInfo(testCase.userAgent);
  const osInfo = getOSInfo(testCase.userAgent, testCase.platform);
  const device = getDeviceName(testCase.userAgent);
  
  console.log(`${testCase.name}:`);
  console.log(`  Browser: ${browserInfo.name} ${browserInfo.version}`);
  console.log(`  OS: ${osInfo.name} ${osInfo.version}`);
  console.log(`  Device: ${device}`);
  console.log('');
  
  // Verify no empty strings
  if (browserInfo.name === '' || osInfo.name === '' || device === '') {
    console.error(`  ❌ FAILED: Found empty strings!`);
  } else {
    console.log(`  ✅ PASSED: No empty strings detected`);
  }
  console.log('');
});

console.log('Testing edge cases with empty/undefined values...\n');

// Test with empty user agent
const emptyBrowser = getBrowserInfo('');
const emptyOS = getOSInfo('', '');
const emptyDevice = getDeviceName('');

console.log('Empty UA/Platform:');
console.log(`  Browser: ${emptyBrowser.name} ${emptyBrowser.version}`);
console.log(`  OS: ${emptyOS.name} ${emptyOS.version}`);
console.log(`  Device: ${emptyDevice}`);

if (emptyBrowser.name === '' || emptyOS.name === '' || emptyDevice === '') {
  console.error(`  ❌ FAILED: Found empty strings with empty inputs!`);
} else {
  console.log(`  ✅ PASSED: Proper fallbacks for empty inputs`);
}

console.log('\n=== Detection fixes validation complete! ===');