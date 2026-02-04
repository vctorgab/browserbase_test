# Guía Completa de Browserbase

## ¿Qué es Browserbase?

Browserbase es una plataforma que proporciona navegadores Chrome/Chromium ejecutándose en la nube. Te permite automatizar tareas web sin tener que gestionar la infraestructura del navegador.

### Ventajas principales:
- **Escalabilidad**: Ejecuta múltiples navegadores simultáneamente
- **Stealth**: Evita detección anti-bot con configuraciones avanzadas
- **Proxies**: Acceso a proxies geográficos integrados
- **Grabación**: Graba sesiones para debugging
- **Sin mantenimiento**: No necesitas instalar ni mantener navegadores

## Casos de Uso Comunes

### 1. Web Scraping
```javascript
// Configuración optimizada para scraping
const session = await bb.createSession({
  projectId: PROJECT_ID,
  browserSettings: {
    blockAds: true,
    recordSession: true
  }
});
```

### 2. Testing Automatizado
```javascript
// Configuración para testing
const session = await bb.sessions.create({
  projectId: PROJECT_ID,
  keepAlive: true,
  browserSettings: {
    recordSession: true,
    logSession: true
  }
});
```

### 3. Capturas de Pantalla
```javascript
// Configuración para screenshots
const session = await bb.sessions.create({
  projectId: PROJECT_ID,
  browserSettings: {
    viewport: { width: 1920, height: 1080 },
    blockAds: true
  }
});
```

## Configuraciones Importantes

### Browser Settings

| Opción | Descripción | Cuándo usar |
|--------|-------------|-------------|
| `blockAds` | Bloquea anuncios | Scraping, screenshots |
| `advancedStealth` | Modo stealth avanzado | Evitar detección |
| `solveCaptchas` | Resuelve captchas automáticamente | Sitios con captchas |
| `recordSession` | Graba la sesión | Debugging, auditoría |
| `logSession` | Registra logs detallados | Debugging |

### Proxies

```javascript
// Proxy por país
proxies: [{
  type: 'browserbase',
  geolocation: { country: 'US' }
}]

// Proxy externo
proxies: [{
  type: 'external',
  server: 'http://proxy.example.com:8080',
  username: 'user',
  password: 'pass'
}]
```

### Viewports Comunes

```javascript
// Desktop
viewport: { width: 1920, height: 1080 }

// Móvil
viewport: { width: 375, height: 667 }

// Tablet
viewport: { width: 768, height: 1024 }
```

## Mejores Prácticas

### 1. Manejo de Errores
```javascript
try {
  const session = await bb.sessions.create(config);
  // ... código
} catch (error) {
  console.error('Error creando sesión:', error.message);
  // Implementar retry logic si es necesario
}
```

### 2. Limpieza de Recursos
```javascript
try {
  // ... usar navegador
} finally {
  if (browser) {
    await browser.close();
  }
}
```

### 3. Timeouts Apropiados
```javascript
// Para páginas lentas
await page.goto(url, { 
  waitUntil: 'networkidle',
  timeout: 60000 
});

// Para elementos dinámicos
await page.waitForSelector(selector, { 
  timeout: 30000 
});
```

### 4. Reintentos en Scraping
```javascript
async function scrapearConReintentos(page, selector, maxReintentos = 3) {
  for (let i = 0; i < maxReintentos; i++) {
    try {
      await page.waitForSelector(selector);
      return await page.$$eval(selector, /* función */);
    } catch (error) {
      if (i === maxReintentos - 1) throw error;
      await page.waitForTimeout(2000);
    }
  }
}
```

## Limitaciones y Consideraciones

### Límites del Plan Gratuito
- Número limitado de sesiones por mes
- Tiempo máximo por sesión
- Verificar límites actuales en el dashboard

### Rendimiento
- Las sesiones en la nube pueden ser más lentas que locales
- Usar `keepAlive` para sesiones largas
- Optimizar selectores y esperas

### Costos
- Monitorear uso en el dashboard
- Cerrar sesiones cuando no se necesiten
- Usar configuraciones eficientes

## Debugging

### 1. Session Inspector
- Accede desde el dashboard de Browserbase
- Ve la sesión en tiempo real
- Revisa logs y errores

### 2. Grabaciones
```javascript
browserSettings: {
  recordSession: true,
  logSession: true
}
```

### 3. Screenshots para Debug
```javascript
// Tomar screenshot en puntos clave
await page.screenshot({ 
  path: `debug-${Date.now()}.png` 
});
```

## Integración con Frameworks

### Playwright (Recomendado)
```javascript
import { chromium } from 'playwright';
const browser = await chromium.connectOverCDP(session.connectUrl);
```

### Puppeteer
```javascript
import puppeteer from 'puppeteer';
const browser = await puppeteer.connect({
  browserWSEndpoint: session.connectUrl
});
```

### Selenium
```javascript
// Usar ChromeOptions con remote WebDriver
const options = new chrome.Options();
options.debuggerAddress = session.connectUrl;
```

## Monitoreo y Alertas

### Métricas Importantes
- Tasa de éxito de sesiones
- Tiempo promedio de ejecución
- Errores comunes
- Uso de recursos

### Logging
```javascript
console.log(`Sesión iniciada: ${session.id}`);
console.log(`Connect URL: ${session.connectUrl}`);
console.log(`Tiempo de ejecución: ${endTime - startTime}ms`);
```

## Recursos Adicionales

- [Documentación oficial](https://docs.browserbase.com)
- [Dashboard](https://www.browserbase.com/dashboard)
- [Status page](https://status.browserbase.com)
- [Comunidad Discord](https://discord.gg/browserbase)

## Solución de Problemas Comunes

### Error de Conexión
- Verificar API key y Project ID
- Comprobar conectividad de red
- Revisar límites de plan

### Timeouts
- Aumentar timeouts en configuración
- Usar `waitUntil: 'networkidle'`
- Implementar reintentos

### Detección Anti-Bot
- Activar `advancedStealth`
- Usar proxies
- Variar patrones de navegación
- Añadir delays aleatorios

### Rendimiento Lento
- Usar `blockAds: true`
- Optimizar selectores
- Reducir viewport si es posible
- Usar `keepAlive` para sesiones largas