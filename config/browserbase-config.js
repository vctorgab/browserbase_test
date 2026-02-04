// Configuraciones predefinidas para diferentes casos de uso

export const CONFIGURACIONES = {
  // Configuración básica para navegación simple
  BASICA: {
    browserSettings: {
      recordSession: true,
      logSession: true,
      viewport: { width: 1920, height: 1080 }
    }
  },

  // Configuración optimizada para web scraping
  SCRAPING: {
    browserSettings: {
      blockAds: true,
      advancedStealth: true,
      recordSession: true,
      viewport: { width: 1920, height: 1080 }
    },
    timeout: 3600 // 1 hora
  },

  // Configuración para capturas de pantalla
  SCREENSHOT: {
    browserSettings: {
      recordSession: false,
      blockAds: true,
      viewport: { width: 1920, height: 1080 }
    }
  },

  // Configuración móvil
  MOVIL: {
    browserSettings: {
      recordSession: true,
      viewport: { width: 375, height: 667 }, // iPhone SE
      advancedStealth: true
    }
  },

  // Configuración con proxy
  PROXY_US: {
    proxies: [{
      type: 'browserbase',
      geolocation: { country: 'US' }
    }],
    browserSettings: {
      advancedStealth: true,
      recordSession: true
    }
  },

  // Configuración para testing
  TESTING: {
    browserSettings: {
      recordSession: true,
      logSession: true,
      viewport: { width: 1440, height: 900 }
    },
    keepAlive: true
  },

  // Configuración de alta seguridad
  STEALTH_MAXIMO: {
    proxies: true,
    browserSettings: {
      blockAds: true,
      solveCaptchas: true,
      advancedStealth: true,
      os: 'windows',
      recordSession: false,
      logSession: false
    }
  }
};

// Configuraciones de viewport comunes
export const VIEWPORTS = {
  DESKTOP_HD: { width: 1920, height: 1080 },
  DESKTOP: { width: 1440, height: 900 },
  LAPTOP: { width: 1366, height: 768 },
  TABLET: { width: 768, height: 1024 },
  MOBILE_LARGE: { width: 414, height: 896 }, // iPhone 11 Pro Max
  MOBILE: { width: 375, height: 667 }, // iPhone SE
  MOBILE_SMALL: { width: 320, height: 568 } // iPhone 5
};

// Configuraciones de proxy por región
export const PROXIES = {
  US: { type: 'browserbase', geolocation: { country: 'US' } },
  UK: { type: 'browserbase', geolocation: { country: 'GB' } },
  DE: { type: 'browserbase', geolocation: { country: 'DE' } },
  JP: { type: 'browserbase', geolocation: { country: 'JP' } },
  AU: { type: 'browserbase', geolocation: { country: 'AU' } }
};

// User agents comunes
export const USER_AGENTS = {
  CHROME_WINDOWS: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  CHROME_MAC: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  FIREFOX_WINDOWS: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:120.0) Gecko/20100101 Firefox/120.0',
  SAFARI_MAC: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.1 Safari/605.1.15',
  MOBILE_CHROME: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/120.0.0.0 Mobile/15E148 Safari/604.1'
};

// Timeouts recomendados
export const TIMEOUTS = {
  CORTO: 10000,    // 10 segundos
  MEDIO: 30000,    // 30 segundos
  LARGO: 60000,    // 1 minuto
  MUY_LARGO: 300000 // 5 minutos
};

export default {
  CONFIGURACIONES,
  VIEWPORTS,
  PROXIES,
  USER_AGENTS,
  TIMEOUTS
};