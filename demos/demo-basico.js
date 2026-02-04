import { Browserbase } from '@browserbasehq/sdk';
import { chromium } from 'playwright';
import dotenv from 'dotenv';

dotenv.config();

async function demoBasico() {
  console.log('🚀 Demo Básico de Browserbase');
  console.log('=' .repeat(40));
  
  const bb = new Browserbase({
    apiKey: process.env.BROWSERBASE_API_KEY,
  });
  
  try {
    // Crear sesión
    console.log('📡 Creando sesión...');
    const session = await bb.createSession({
      projectId: process.env.BROWSERBASE_PROJECT_ID,
      browserSettings: {
        recordSession: true,
      }
    });
    
    if (!session || !session.id) {
      console.error('❌ Error: No se pudo crear la sesión correctamente');
      console.log('💡 Tip: Ejecuta "npm run cleanup" para cerrar sesiones activas');
      return;
    }
    
    console.log(`✅ Sesión creada: ${session.id}`);
    console.log(`📊 Estado: ${session.status}`);
    console.log(`🌍 Región: ${session.region}`);
    
    // Conectar con Playwright
    console.log('🌐 Conectando navegador...');
    const browser = await chromium.connectOverCDP(session.connectUrl);
    const context = browser.contexts()[0];
    const page = context.pages()[0];
    
    // Navegar a una página
    console.log('📄 Navegando a Google...');
    await page.goto('https://www.google.com');
    
    // Obtener información básica
    const titulo = await page.title();
    console.log(`📋 Título: ${titulo}`);
    
    // Buscar algo
    console.log('🔍 Realizando búsqueda...');
    await page.fill('textarea[name="q"]', 'Browserbase automation');
    await page.press('textarea[name="q"]', 'Enter');
    
    // Esperar resultados
    await page.waitForSelector('#search', { timeout: 10000 });
    
    // Obtener primeros resultados
    try {
      const resultados = await page.$$eval('#search .g', elements => 
        elements.slice(0, 3).map(el => ({
          titulo: el.querySelector('h3')?.textContent || '',
          enlace: el.querySelector('a')?.href || '',
          descripcion: el.querySelector('.VwiC3b')?.textContent || ''
        }))
      );
      
      if (resultados.length > 0) {
        console.log('\n🔍 Primeros 3 resultados:');
        resultados.forEach((resultado, i) => {
          console.log(`\n${i + 1}. ${resultado.titulo}`);
          console.log(`   🔗 ${resultado.enlace}`);
          console.log(`   📝 ${resultado.descripcion.substring(0, 100)}...`);
        });
      } else {
        console.log('⚠️  No se encontraron resultados con el selector actual');
        
        // Intentar selector alternativo
        const resultadosAlt = await page.$$eval('[data-ved]', elements => 
          elements.slice(0, 3).map(el => ({
            titulo: el.querySelector('h3')?.textContent || 'Sin título',
            enlace: el.querySelector('a')?.href || 'Sin enlace'
          }))
        );
        
        if (resultadosAlt.length > 0) {
          console.log('\n🔍 Resultados encontrados (selector alternativo):');
          resultadosAlt.forEach((resultado, i) => {
            console.log(`\n${i + 1}. ${resultado.titulo}`);
            console.log(`   🔗 ${resultado.enlace}`);
          });
        }
      }
    } catch (error) {
      console.log('⚠️  Error obteniendo resultados:', error.message);
      console.log('✅ Pero la navegación y búsqueda funcionaron correctamente');
    }
    
    await browser.close();
    console.log('\n✅ Demo completado exitosamente');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

demoBasico();