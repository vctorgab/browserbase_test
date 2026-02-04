import BrowserbaseHelper from '../utils/browserbase-helper.js';
import dotenv from 'dotenv';

dotenv.config();

async function ejemploConHelper() {
  console.log('🛠️  Ejemplo usando BrowserbaseHelper');
  console.log('=' .repeat(40));

  const helper = new BrowserbaseHelper(
    process.env.BROWSERBASE_API_KEY,
    process.env.BROWSERBASE_PROJECT_ID
  );

  // Ejemplo 1: Scraping simple con helper
  console.log('\n1️⃣  Scraping con helper...');
  await helper.ejecutarConSesion(async ({ page }) => {
    await helper.navegarSeguro(page, 'https://quotes.toscrape.com');
    
    const citas = await helper.scrapearConReintentos(
      page,
      '.quote',
      async (page) => {
        return await page.$$eval('.quote', quotes => 
          quotes.slice(0, 3).map(quote => ({
            texto: quote.querySelector('.text')?.textContent || '',
            autor: quote.querySelector('.author')?.textContent || '',
            tags: Array.from(quote.querySelectorAll('.tag')).map(tag => tag.textContent)
          }))
        );
      }
    );

    console.log('📝 Citas extraídas:');
    citas.forEach((cita, i) => {
      console.log(`\n${i + 1}. "${cita.texto}"`);
      console.log(`   - ${cita.autor}`);
      console.log(`   Tags: ${cita.tags.join(', ')}`);
    });

    return citas;
  }, 'scraping');

  // Ejemplo 2: Screenshot con diferentes configuraciones
  console.log('\n2️⃣  Screenshots con helper...');
  await helper.ejecutarConSesion(async ({ page }) => {
    await helper.navegarSeguro(page, 'https://httpbin.org/user-agent');
    
    // Crear directorio si no existe
    try {
      await import('fs').then(fs => fs.promises.mkdir('ejemplos/screenshots', { recursive: true }));
    } catch (e) {}

    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    
    // Screenshot normal
    await helper.tomarScreenshot(
      page, 
      `ejemplos/screenshots/httpbin-${timestamp}.png`
    );
    
    // Screenshot de página completa
    await helper.tomarScreenshot(
      page, 
      `ejemplos/screenshots/httpbin-completa-${timestamp}.png`,
      { fullPage: true }
    );

    // Obtener info del navegador
    const infoNavegador = await helper.obtenerInfoNavegador(page);
    console.log('\n🤖 Información del navegador:');
    console.log(`   User Agent: ${infoNavegador.userAgent}`);
    console.log(`   Platform: ${infoNavegador.platform}`);
    console.log(`   Viewport: ${infoNavegador.viewport.width}x${infoNavegador.viewport.height}`);
    console.log(`   Screen: ${infoNavegador.screen.width}x${infoNavegador.screen.height}`);

  }, 'basica');

  // Ejemplo 3: Usando proxy
  console.log('\n3️⃣  Ejemplo con proxy...');
  await helper.ejecutarConSesion(async ({ page }) => {
    await helper.navegarSeguro(page, 'https://httpbin.org/ip');
    
    const contenido = await page.textContent('pre');
    console.log('🌍 IP detectada:', contenido);
    
    // Verificar geolocalización
    await helper.navegarSeguro(page, 'https://ipapi.co/json/');
    const geoInfo = await page.textContent('pre');
    console.log('📍 Información geográfica:', geoInfo);

  }, 'proxy', { pais: 'US' });

  console.log('\n✅ Ejemplos con helper completados');
}

// Ejemplo adicional: Monitoreo de precios
async function ejemploMonitoreoPrecios() {
  console.log('\n💰 Ejemplo: Monitoreo de Precios');
  console.log('=' .repeat(35));

  const helper = new BrowserbaseHelper(
    process.env.BROWSERBASE_API_KEY,
    process.env.BROWSERBASE_PROJECT_ID
  );

  await helper.ejecutarConSesion(async ({ page }) => {
    // Simular monitoreo de precios en un sitio de ejemplo
    await helper.navegarSeguro(page, 'https://books.toscrape.com');
    
    const libros = await helper.scrapearConReintentos(
      page,
      '.product_pod',
      async (page) => {
        return await page.$$eval('.product_pod', productos => 
          productos.slice(0, 5).map(producto => ({
            titulo: producto.querySelector('h3 a')?.getAttribute('title') || '',
            precio: producto.querySelector('.price_color')?.textContent || '',
            disponibilidad: producto.querySelector('.availability')?.textContent?.trim() || '',
            rating: producto.querySelector('.star-rating')?.className?.match(/star-rating (\w+)/)?.[1] || 'No rating'
          }))
        );
      }
    );

    console.log('📚 Libros encontrados:');
    libros.forEach((libro, i) => {
      console.log(`\n${i + 1}. ${libro.titulo}`);
      console.log(`   💰 Precio: ${libro.precio}`);
      console.log(`   📦 ${libro.disponibilidad}`);
      console.log(`   ⭐ Rating: ${libro.rating}`);
    });

    // Guardar datos
    try {
      await import('fs').then(fs => fs.promises.mkdir('ejemplos/datos', { recursive: true }));
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const nombreArchivo = `ejemplos/datos/libros-${timestamp}.json`;
      
      await import('fs').then(fs => 
        fs.promises.writeFile(nombreArchivo, JSON.stringify(libros, null, 2))
      );
      console.log(`\n💾 Datos guardados en: ${nombreArchivo}`);
    } catch (e) {
      console.log('⚠️  Error guardando datos:', e.message);
    }

  }, 'scraping');
}

// Ejecutar ejemplos
async function ejecutarTodosLosEjemplos() {
  try {
    await ejemploConHelper();
    await ejemploMonitoreoPrecios();
  } catch (error) {
    console.error('❌ Error en ejemplos:', error.message);
  }
}

ejecutarTodosLosEjemplos();