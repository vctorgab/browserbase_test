# Browserbase Demo

Este proyecto te ayuda a explorar y entender cómo funciona Browserbase, una plataforma de navegadores en la nube para automatización web.

## ¿Qué es Browserbase?

Browserbase proporciona navegadores Chrome/Chromium ejecutándose en la nube que puedes controlar remotamente usando herramientas como Playwright, Puppeteer, o Selenium. Es ideal para:

- Web scraping a gran escala
- Testing automatizado
- Automatización de tareas web
- Capturas de pantalla y PDFs
- Evitar detección anti-bot

## Configuración

1. **Instala las dependencias:**
   ```bash
   npm install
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

## Estructura del Proyecto

- `index.js` - Programa principal interactivo
- `demos/` - Ejemplos específicos de funcionalidades
- `utils/` - Utilidades y helpers
- `screenshots/` - Capturas generadas por los demos

## Funcionalidades Demostradas

1. **Navegación básica** - Abrir páginas web y interactuar
2. **Web scraping** - Extraer datos de sitios web
3. **Capturas de pantalla** - Generar imágenes de páginas
4. **Configuraciones avanzadas** - Proxies, stealth mode, etc.