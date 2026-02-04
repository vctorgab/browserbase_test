import { Browserbase } from '@browserbasehq/sdk';
import { chromium } from 'playwright';
import dotenv from 'dotenv';
import { writeFileSync } from 'fs';

dotenv.config();

async function demoScraping() {
  console.log('🔍 Demo de Web Scraping con Browserbase');
  console.log('=' .repeat(45));
  
  const bb = new Browserbase({
    apiKey: process.env.BROWSERBASE_API_KEY,
  });
  
  try {
    // Crear sesión optimizada para scraping
    console.log('📡 Creando sesión optimizada para scraping...');
    const session = await bb.createSession({
      projectId: process.env.BROWSERBASE_PROJECT_ID,
      browserSettings: {
        blockAds: true,
        recordSession: true,
        viewport: { width: 1920, height: 1080 }
      }
    });
    
    if (!session || !session.id) {
      console.error('❌ Error: No se pudo crear la sesión correctamente');
      console.log('💡 Tip: Ejecuta "npm run cleanup" para cerrar sesiones activas');
      return;
    }
    
    console.log(`✅ Sesión creada: ${session.id}`);
    
    const browser = await chromium.connectOverCDP(session.connectUrl);
    const context = browser.contexts()[0];
    const page = context.pages()[0];
    
    // Scraping de noticias de Hacker News
    console.log('📰 Scrapeando Hacker News...');
    await page.goto('https://news.ycombinator.com');
    
    const noticias = await page.$$eval('.athing', items => 
      items.slice(0, 10).map((item, index) => {
        const tituloElement = item.querySelector('.titleline > a');
        const titulo = tituloElement?.textContent || 'Sin título';
        const enlace = tituloElement?.href || '';
        
        const siguienteElemento = item.nextElementSibling;
        const puntos = siguienteElemento?.querySelector('.score')?.textContent || '0 points';
        const autor = siguienteElemento?.querySelector('.hnuser')?.textContent || 'Anónimo';
        const comentarios = siguienteElemento?.querySelector('a[href*="item?id="]')?.textContent || '0 comments';
        
        return {
          posicion: index + 1,
          titulo,
          enlace,
          puntos,
          autor,
          comentarios
        };
      })
    );
    
    console.log(`\n📊 Extraídas ${noticias.length} noticias:`);
    noticias.forEach(noticia => {
      console.log(`\n${noticia.posicion}. ${noticia.titulo}`);
      console.log(`   👤 Por: ${noticia.autor}`);
      console.log(`   👍 ${noticia.puntos} | 💬 ${noticia.comentarios}`);
      console.log(`   🔗 ${noticia.enlace}`);
    });
    
    // Guardar datos en JSON
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const nombreArchivo = `datos/hackernews-${timestamp}.json`;
    
    try {
      await import('fs').then(fs => fs.promises.mkdir('datos', { recursive: true }));
      writeFileSync(nombreArchivo, JSON.stringify(noticias, null, 2));
      console.log(`\n💾 Datos guardados en: ${nombreArchivo}`);
    } catch (e) {
      console.log('⚠️  No se pudieron guardar los datos:', e.message);
    }
    
    // Scraping adicional: obtener trending repositories de GitHub
    console.log('\n🐙 Scrapeando GitHub trending...');
    await page.goto('https://github.com/trending');
    
    await page.waitForSelector('.Box-row', { timeout: 10000 });
    
    const repos = await page.$$eval('.Box-row', items => 
      items.slice(0, 5).map(item => {
        const nombre = item.querySelector('h2 a')?.textContent?.trim() || 'Sin nombre';
        const descripcion = item.querySelector('p')?.textContent?.trim() || 'Sin descripción';
        const lenguaje = item.querySelector('[itemprop="programmingLanguage"]')?.textContent || 'N/A';
        const estrellas = item.querySelector('.octicon-star')?.parentElement?.textContent?.trim() || '0';
        const forks = item.querySelector('.octicon-repo-forked')?.parentElement?.textContent?.trim() || '0';
        
        return {
          nombre,
          descripcion,
          lenguaje,
          estrellas,
          forks
        };
      })
    );
    
    console.log(`\n⭐ Top 5 repositorios trending:`);
    repos.forEach((repo, i) => {
      console.log(`\n${i + 1}. ${repo.nombre}`);
      console.log(`   📝 ${repo.descripcion}`);
      console.log(`   💻 Lenguaje: ${repo.lenguaje}`);
      console.log(`   ⭐ ${repo.estrellas} | 🍴 ${repo.forks}`);
    });
    
    // Guardar datos de GitHub también
    const nombreArchivoGH = `datos/github-trending-${timestamp}.json`;
    try {
      writeFileSync(nombreArchivoGH, JSON.stringify(repos, null, 2));
      console.log(`\n💾 Datos de GitHub guardados en: ${nombreArchivoGH}`);
    } catch (e) {
      console.log('⚠️  No se pudieron guardar los datos de GitHub:', e.message);
    }
    
    await browser.close();
    console.log('\n✅ Demo de scraping completado exitosamente');
    
  } catch (error) {
    console.error('❌ Error en scraping:', error.message);
  }
}

demoScraping();