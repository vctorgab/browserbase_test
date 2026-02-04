# Browserbase Demo

![Browserbase](https://img.shields.io/badge/Browserbase-Cloud%20Browsers-blue)
![Node.js](https://img.shields.io/badge/Node.js-18%2B-green)
![Playwright](https://img.shields.io/badge/Playwright-Automation-orange)

Este proyecto te ayuda a explorar y entender cómo funciona **Browserbase**, una plataforma de navegadores en la nube para automatización web.

## 🌟 ¿Qué es Browserbase?

Browserbase proporciona navegadores Chrome/Chromium ejecutándose en la nube que puedes controlar remotamente usando herramientas como Playwright, Puppeteer, o Selenium. Es ideal para:

- 🕷️ **Web scraping** a gran escala
- 🧪 **Testing automatizado** 
- 🤖 **Automatización de tareas** web
- 📸 **Capturas de pantalla** y PDFs
- 🛡️ **Evitar detección** anti-bot

## 🚀 Inicio Rápido

### 1. Instalación
```bash
git clone https://github.com/vctorgab/browserbase_test.git
cd browserbase_test
npm install
```

### 2. Configuración
```bash
# Copia el archivo de ejemplo
cp .env.example .env

# Edita .env con tus credenciales de Browserbase
# BROWSERBASE_API_KEY=tu_api_key_aqui
# BROWSERBASE_PROJECT_ID=tu_project_id_aqui
```

### 3. Ejecutar Demos
```bash
npm run demo-basic      # Demo básico de navegación
npm run demo-scraping   # Demo de web scraping
npm run demo-screenshot # Demo de capturas de pantalla
npm run cleanup         # Limpiar sesiones activas
```

2. **Configura tus credenciales:**
   - Las credenciales ya están configuradas en `.env`
   - Si necesitas cambiarlas, ve a tu dashboard de Browserbase y obtén:
     - API Key (en Settings > API Keys)
     - Project ID (en la URL o dashboard)

3. **Ejecuta los demos:**
   ```bash
   npm run demo-basic      # Demo básico de navegación
   npm run demo-scraping   # Demo de web scraping
   npm run demo-screenshot # Demo de capturas de pantalla
   npm run cleanup         # Limpiar sesiones activas
   ```

## ⚠️ Importante - Plan Gratuito

Este proyecto está configurado para el **plan gratuito** de Browserbase:
- **Límite**: 1 sesión concurrente
- **Disponible**: Grabación, bloqueo de anuncios, viewports personalizados
- **No disponible**: Stealth avanzado, resolución de captchas, proxies

Si obtienes error "Too Many Requests", ejecuta: `npm run cleanup`

## 📁 Estructura del Proyecto

```
browserbase_test/
├── 📂 demos/                    # Ejemplos específicos
│   ├── demo-basico.js          # Navegación y búsqueda básica
│   ├── demo-scraping.js        # Web scraping real
│   └── demo-screenshot.js      # Capturas de pantalla
├── 📂 utils/                    # Utilidades y helpers
│   ├── browserbase-helper.js   # Clase helper simplificada
│   └── cleanup-sessions.js     # Limpieza de sesiones
├── 📂 config/                   # Configuraciones predefinidas
│   └── browserbase-config.js   # Configuraciones comunes
├── 📂 ejemplos/                 # Ejemplos avanzados
│   └── ejemplo-con-helper.js   # Uso de la clase helper
├── 📄 index.js                  # Programa principal interactivo
├── 📄 GUIA-BROWSERBASE.md      # Documentación completa
└── 📄 RESUMEN-FUNCIONAMIENTO.md # Resumen de funcionalidades
```

## 🎯 Funcionalidades Demostradas

### 1. 🚀 **Demo Básico** (`npm run demo-basic`)
- Creación de sesión en Browserbase
- Navegación automatizada a Google
- Búsqueda y extracción de resultados
- Manejo básico de elementos DOM

### 2. 🔍 **Demo de Scraping** (`npm run demo-scraping`)
- Scraping de **Hacker News** (noticias trending)
- Scraping de **GitHub Trending** (repositorios populares)
- Guardado automático de datos en JSON
- Manejo robusto de selectores CSS

### 3. 📸 **Demo de Screenshots** (`npm run demo-screenshot`)
- Capturas de página completa y viewport
- Screenshots de elementos específicos
- Simulación de dispositivos móviles
- Múltiples formatos (PNG, JPEG)
- Capturas con scroll y elementos ocultos

## ⚙️ Configuraciones Avanzadas

El proyecto incluye configuraciones optimizadas para diferentes casos de uso:

```javascript
// Scraping básico (plan gratuito)
const session = await bb.createSession({
  projectId: PROJECT_ID,
  browserSettings: {
    blockAds: true,
    recordSession: true,
    viewport: { width: 1920, height: 1080 }
  }
});

// Testing automatizado
const session = await bb.createSession({
  projectId: PROJECT_ID,
  keepAlive: true,
  browserSettings: {
    recordSession: true,
    logSession: true
  }
});
```

## 🛠️ Herramientas Incluidas

### Clase Helper Simplificada
```javascript
import BrowserbaseHelper from './utils/browserbase-helper.js';

const helper = new BrowserbaseHelper(API_KEY, PROJECT_ID);

// Ejecutar con manejo automático de sesión
await helper.ejecutarConSesion(async ({ page }) => {
  await page.goto('https://example.com');
  await helper.tomarScreenshot(page, 'captura.png');
}, 'scraping');
```

### Script de Limpieza
```bash
npm run cleanup  # Cierra todas las sesiones activas
```

## ⚠️ Limitaciones del Plan Gratuito

Este proyecto está optimizado para el **plan gratuito** de Browserbase:

| Característica | Plan Gratuito | Plan Pagado |
|---|---|---|
| Sesiones concurrentes | 1 | Múltiples |
| Grabación de sesiones | ✅ | ✅ |
| Bloqueo de anuncios | ✅ | ✅ |
| Stealth avanzado | ❌ | ✅ |
| Proxies geográficos | ❌ | ✅ |
| Resolución de captchas | ❌ | ✅ |

## 📊 Resultados de Ejemplo

### Datos Extraídos
- **10 noticias** de Hacker News con títulos, autores y puntuaciones
- **5 repositorios** trending de GitHub con descripciones y estadísticas
- Datos guardados automáticamente en formato JSON

### Capturas Generadas
- Screenshots de Wikipedia (completa y viewport)
- Capturas de GitHub y Hacker News
- Simulación de dispositivos móviles
- Múltiples formatos y configuraciones

## 🔧 Troubleshooting

### Error "Too Many Requests"
```bash
npm run cleanup  # Cierra sesiones activas
```

### Error de Timeout
- Aumenta los timeouts en la configuración
- Usa `waitUntil: 'networkidle'` para páginas lentas

### Selectores CSS no encontrados
- Los sitios web cambian frecuentemente
- Actualiza los selectores en los demos según sea necesario

## 📚 Recursos Adicionales

- 📖 [Documentación Oficial de Browserbase](https://docs.browserbase.com)
- 🎭 [Documentación de Playwright](https://playwright.dev)
- 🔗 [Dashboard de Browserbase](https://www.browserbase.com/dashboard)
- 📋 [Guía Completa](./GUIA-BROWSERBASE.md) - Documentación detallada del proyecto

## 🤝 Contribuciones

¡Las contribuciones son bienvenidas! Si encuentras bugs o tienes ideas para mejoras:

1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -am 'Agrega nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 🙏 Agradecimientos

- [Browserbase](https://browserbase.com) por proporcionar la plataforma de navegadores en la nube
- [Playwright](https://playwright.dev) por la excelente herramienta de automatización
- La comunidad open source por las librerías utilizadas

---

**¿Tienes preguntas?** Abre un [issue](https://github.com/vctorgab/browserbase_test/issues) o revisa la [documentación completa](./GUIA-BROWSERBASE.md).

**¡Feliz automatización!** 🚀