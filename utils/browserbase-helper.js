import { Browserbase } from '@browserbasehq/sdk';
import { chromium } from 'playwright';

export class BrowserbaseHelper {
  constructor(apiKey, projectId) {
    this.apiKey = apiKey;
    this.projectId = projectId;
    this.bb = new Browserbase({ apiKey });
  }

  /**
   * Crear una sesión básica
   */
  async crearSesionBasica(opciones = {}) {
    const configuracionPorDefecto = {
      projectId: this.projectId,
      browserSettings: {
        recordSession: true,
        logSession: true,
        ...opciones.browserSettings
      },
      ...opciones
    };

    return await this.bb.createSession(configuracionPorDefecto);
  }

  /**
   * Crear una sesión optimizada para scraping
   */
  async crearSesionScraping(opciones = {}) {
    return await this.crearSesionBasica({
      browserSettings: {
        blockAds: true,
        advancedStealth: true,
        recordSession: true,
        viewport: { width: 1920, height: 1080 },
        ...opciones.browserSettings
      },
      ...opciones
    });
  }

  /**
   * Crear una sesión con proxy
   */
  async crearSesionConProxy(pais = 'US', opciones = {}) {
    return await this.crearSesionBasica({
      proxies: [{
        type: 'browserbase',
        geolocation: { country: pais }
      }],
      browserSettings: {
        advancedStealth: true,
        ...opciones.browserSettings
      },
      ...opciones
    });
  }

  /**
   * Conectar a una sesión con Playwright
   */
  async conectarPlaywright(session) {
    const browser = await chromium.connectOverCDP(session.connectUrl);
    const context = browser.contexts()[0];
    const page = context.pages()[0];
    
    return { browser, context, page };
  }

  /**
   * Ejecutar una función con manejo automático de sesión
   */
  async ejecutarConSesion(funcionCallback, tipoSesion = 'basica', opciones = {}) {
    let session;
    let browser;

    try {
      // Crear sesión según el tipo
      switch (tipoSesion) {
        case 'scraping':
          session = await this.crearSesionScraping(opciones);
          break;
        case 'proxy':
          session = await this.crearSesionConProxy(opciones.pais || 'US', opciones);
          break;
        default:
          session = await this.crearSesionBasica(opciones);
      }

      console.log(`✅ Sesión ${tipoSesion} creada: ${session.id}`);

      // Conectar con Playwright
      const { browser: br, context, page } = await this.conectarPlaywright(session);
      browser = br;

      // Ejecutar la función del usuario
      const resultado = await funcionCallback({ session, browser, context, page });

      return resultado;

    } catch (error) {
      console.error('❌ Error en sesión:', error.message);
      throw error;
    } finally {
      // Limpiar recursos
      if (browser) {
        try {
          await browser.close();
        } catch (e) {
          console.warn('⚠️  Error cerrando navegador:', e.message);
        }
      }
    }
  }

  /**
   * Utilidad para tomar screenshots con configuración común
   */
  async tomarScreenshot(page, nombreArchivo, opciones = {}) {
    const configuracionPorDefecto = {
      path: nombreArchivo,
      fullPage: false,
      type: 'png',
      ...opciones
    };

    await page.screenshot(configuracionPorDefecto);
    console.log(`📸 Screenshot guardado: ${nombreArchivo}`);
  }

  /**
   * Utilidad para scraping con reintentos
   */
  async scrapearConReintentos(page, selector, funcionExtraccion, maxReintentos = 3) {
    for (let intento = 1; intento <= maxReintentos; intento++) {
      try {
        await page.waitForSelector(selector, { timeout: 10000 });
        return await funcionExtraccion(page);
      } catch (error) {
        console.warn(`⚠️  Intento ${intento}/${maxReintentos} falló: ${error.message}`);
        if (intento === maxReintentos) throw error;
        await page.waitForTimeout(2000); // Esperar antes del siguiente intento
      }
    }
  }

  /**
   * Navegar con manejo de errores
   */
  async navegarSeguro(page, url, opciones = {}) {
    const configuracionPorDefecto = {
      waitUntil: 'networkidle',
      timeout: 30000,
      ...opciones
    };

    try {
      await page.goto(url, configuracionPorDefecto);
      console.log(`🌐 Navegación exitosa a: ${url}`);
    } catch (error) {
      console.error(`❌ Error navegando a ${url}:`, error.message);
      throw error;
    }
  }

  /**
   * Obtener información del user agent y características del navegador
   */
  async obtenerInfoNavegador(page) {
    return await page.evaluate(() => ({
      userAgent: navigator.userAgent,
      platform: navigator.platform,
      language: navigator.language,
      cookieEnabled: navigator.cookieEnabled,
      onLine: navigator.onLine,
      viewport: {
        width: window.innerWidth,
        height: window.innerHeight
      },
      screen: {
        width: screen.width,
        height: screen.height,
        colorDepth: screen.colorDepth
      }
    }));
  }
}

export default BrowserbaseHelper;