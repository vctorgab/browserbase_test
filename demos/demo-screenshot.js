import { Browserbase } from '@browserbasehq/sdk';
import { chromium } from 'playwright';
import dotenv from 'dotenv';

dotenv.config();

async function demoScreenshot() {
  console.log('📸 Demo de Capturas de Pantalla con Browserbase');
  console.log('=' .repeat(50));
  
  const bb = new Browserbase({
    apiKey: process.env.BROWSERBASE_API_KEY,
  });
  
  try {
    // Crear directorio para screenshots
    try {
      await import('fs').then(fs => fs.promises.mkdir('screenshots', { recursive: true }));
    } catch (e) {}
    
    // Crear sesión con viewport específico
    console.log('📡 Creando sesión para capturas...');
    const session = await bb.createSession({
      projectId: process.env.BROWSERBASE_PROJECT_ID,
      browserSettings: {
        viewport: { width: 1920, height: 1080 },
        recordSession: true,
        blockAds: true
      }
    });
    
    console.log(`✅ Sesión creada: ${session.id}`);
    
    const browser = await chromium.connectOverCDP(session.connectUrl);
    const context = browser.contexts()[0];
    const page = context.pages()[0];
    
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    
    // 1. Captura de página completa
    console.log('🌐 Navegando a Wikipedia...');
    await page.goto('https://es.wikipedia.org/wiki/Inteligencia_artificial');
    
    console.log('📸 Tomando captura de página completa...');
    await page.screenshot({ 
      path: `screenshots/wikipedia-completa-${timestamp}.png`,
      fullPage: true 
    });
    console.log('✅ Captura completa guardada');
    
    // 2. Captura del viewport actual
    console.log('📸 Tomando captura del viewport...');
    await page.screenshot({ 
      path: `screenshots/wikipedia-viewport-${timestamp}.png`,
      fullPage: false 
    });
    console.log('✅ Captura del viewport guardada');
    
    // 3. Captura de un elemento específico
    console.log('📸 Capturando elemento específico (tabla de contenidos)...');
    const toc = await page.$('#toc');
    if (toc) {
      await toc.screenshot({ 
        path: `screenshots/wikipedia-toc-${timestamp}.png` 
      });
      console.log('✅ Captura del elemento guardada');
    }
    
    // 4. Captura con diferentes dispositivos móviles
    console.log('📱 Simulando dispositivo móvil...');
    await page.setViewportSize({ width: 375, height: 667 }); // iPhone SE
    await page.screenshot({ 
      path: `screenshots/wikipedia-mobile-${timestamp}.png`,
      fullPage: true 
    });
    console.log('✅ Captura móvil guardada');
    
    // 5. Captura de múltiples páginas
    const sitios = [
      { url: 'https://github.com', nombre: 'github' },
      { url: 'https://stackoverflow.com', nombre: 'stackoverflow' },
      { url: 'https://dev.to', nombre: 'devto' }
    ];
    
    console.log('🌍 Capturando múltiples sitios...');
    await page.setViewportSize({ width: 1920, height: 1080 }); // Volver a desktop
    
    for (const sitio of sitios) {
      try {
        console.log(`📄 Navegando a ${sitio.nombre}...`);
        await page.goto(sitio.url, { waitUntil: 'networkidle' });
        
        await page.screenshot({ 
          path: `screenshots/${sitio.nombre}-${timestamp}.png`,
          fullPage: false 
        });
        console.log(`✅ Captura de ${sitio.nombre} guardada`);
        
        // Pequeña pausa entre capturas
        await page.waitForTimeout(1000);
      } catch (error) {
        console.log(`⚠️  Error capturando ${sitio.nombre}: ${error.message}`);
      }
    }
    
    // 6. Captura con scroll automático
    console.log('📜 Demo de scroll y captura...');
    await page.goto('https://news.ycombinator.com');
    
    // Hacer scroll hacia abajo
    await page.evaluate(() => {
      window.scrollTo(0, document.body.scrollHeight / 2);
    });
    
    await page.waitForTimeout(1000);
    
    await page.screenshot({ 
      path: `screenshots/hackernews-scrolled-${timestamp}.png` 
    });
    console.log('✅ Captura con scroll guardada');
    
    // 7. Captura en formato JPEG (más pequeño)
    console.log('🖼️  Captura en formato JPEG...');
    await page.screenshot({ 
      path: `screenshots/hackernews-jpeg-${timestamp}.jpg`,
      type: 'jpeg',
      quality: 80
    });
    console.log('✅ Captura JPEG guardada');
    
    // 8. Captura con máscara de elementos
    console.log('🎭 Captura con elementos ocultos...');
    await page.addStyleTag({
      content: `
        .hnuser { visibility: hidden !important; }
        .score { visibility: hidden !important; }
      `
    });
    
    await page.screenshot({ 
      path: `screenshots/hackernews-masked-${timestamp}.png` 
    });
    console.log('✅ Captura con elementos ocultos guardada');
    
    await browser.close();
    
    console.log('\n📊 RESUMEN DE CAPTURAS:');
    console.log('=' .repeat(30));
    console.log('✅ Captura de página completa');
    console.log('✅ Captura del viewport');
    console.log('✅ Captura de elemento específico');
    console.log('✅ Captura en dispositivo móvil');
    console.log('✅ Capturas de múltiples sitios');
    console.log('✅ Captura con scroll');
    console.log('✅ Captura en formato JPEG');
    console.log('✅ Captura con elementos ocultos');
    console.log(`\n📁 Todas las capturas guardadas en: screenshots/`);
    console.log('\n✅ Demo de screenshots completado exitosamente');
    
  } catch (error) {
    console.error('❌ Error en demo de screenshots:', error.message);
  }
}

demoScreenshot();