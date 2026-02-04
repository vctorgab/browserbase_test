#!/usr/bin/env node

import { Browserbase } from '@browserbasehq/sdk';
import { chromium } from 'playwright';
import dotenv from 'dotenv';
import { readFileSync } from 'fs';

// Cargar variables de entorno
dotenv.config();

class BrowserbaseDemo {
  constructor() {
    this.apiKey = process.env.BROWSERBASE_API_KEY;
    this.projectId = process.env.BROWSERBASE_PROJECT_ID;
    
    if (!this.apiKey || !this.projectId) {
      console.error('❌ Error: Faltan credenciales de Browserbase');
      console.log('📝 Asegúrate de configurar BROWSERBASE_API_KEY y BROWSERBASE_PROJECT_ID en tu archivo .env');
      process.exit(1);
    }

    this.bb = new Browserbase({
      apiKey: this.apiKey,
    });
  }

  async mostrarMenu() {
    console.log('\n🌐 BROWSERBASE DEMO - Explorador de Funcionalidades');
    console.log('=' .repeat(50));
    console.log('1. 🚀 Demo básico - Navegación simple');
    console.log('2. 🔍 Demo de scraping - Extraer datos');
    console.log('3. 📸 Demo de screenshot - Capturar pantalla');
    console.log('4. ⚙️  Configuraciones avanzadas');
    console.log('5. 📊 Ver estadísticas del proyecto');
    console.log('6. 🔄 Listar sesiones activas');
    console.log('0. ❌ Salir');
    console.log('=' .repeat(50));
  }

  async ejecutarDemo() {
    console.log('🎯 Iniciando Browserbase Demo...\n');
    
    while (true) {
      await this.mostrarMenu();
      
      const opcion = await this.preguntarOpcion();
      
      switch (opcion) {
        case '1':
          await this.demoBasico();
          break;
        case '2':
          await this.demoScraping();
          break;
        case '3':
          await this.demoScreenshot();
          break;
        case '4':
          await this.demoConfiguracionesAvanzadas();
          break;
        case '5':
          await this.verEstadisticas();
          break;
        case '6':
          await this.listarSesiones();
          break;
        case '0':
          console.log('👋 ¡Hasta luego!');
          return;
        default:
          console.log('❌ Opción no válida');
      }
      
      await this.pausa();
    }
  }

  async preguntarOpcion() {
    process.stdout.write('Selecciona una opción: ');
    return new Promise((resolve) => {
      process.stdin.once('data', (data) => {
        resolve(data.toString().trim());
      });
    });
  }

  async pausa() {
    console.log('\n⏸️  Presiona Enter para continuar...');
    return new Promise((resolve) => {
      process.stdin.once('data', () => resolve());
    });
  }

  async demoBasico() {
    console.log('\n🚀 DEMO BÁSICO - Navegación Simple');
    console.log('-'.repeat(40));
    
    try {
      console.log('📡 Creando sesión de navegador...');
      const session = await this.bb.createSession({
        projectId: this.projectId,
        browserSettings: {
          recordSession: true,
          logSession: true,
        }
      });
      
      console.log(`✅ Sesión creada: ${session.id}`);
      console.log(`🔗 URL de conexión: ${session.connectUrl}`);
      
      console.log('🌐 Conectando con Playwright...');
      const browser = await chromium.connectOverCDP(session.connectUrl);
      const context = browser.contexts()[0];
      const page = context.pages()[0];
      
      console.log('📄 Navegando a ejemplo.com...');
      await page.goto('https://example.com');
      
      const titulo = await page.title();
      console.log(`📋 Título de la página: "${titulo}"`);
      
      const contenido = await page.textContent('h1');
      console.log(`📝 Contenido H1: "${contenido}"`);
      
      console.log('🔍 Buscando enlaces...');
      const enlaces = await page.$$eval('a', links => 
        links.map(link => ({ texto: link.textContent, href: link.href }))
      );
      
      console.log(`🔗 Encontrados ${enlaces.length} enlaces:`);
      enlaces.forEach((enlace, i) => {
        console.log(`   ${i + 1}. ${enlace.texto} -> ${enlace.href}`);
      });
      
      await browser.close();
      console.log('✅ Demo básico completado');
      
    } catch (error) {
      console.error('❌ Error en demo básico:', error.message);
    }
  }

  async demoScraping() {
    console.log('\n🔍 DEMO SCRAPING - Extracción de Datos');
    console.log('-'.repeat(40));
    
    try {
      console.log('📡 Creando sesión con configuración para scraping...');
      const session = await this.bb.createSession({
        projectId: this.projectId,
        browserSettings: {
          blockAds: true,
          advancedStealth: true,
          recordSession: true,
        }
      });
      
      console.log(`✅ Sesión creada: ${session.id}`);
      
      const browser = await chromium.connectOverCDP(session.connectUrl);
      const context = browser.contexts()[0];
      const page = context.pages()[0];
      
      console.log('🔍 Scrapeando noticias de Hacker News...');
      await page.goto('https://news.ycombinator.com');
      
      const noticias = await page.$$eval('.athing', items => 
        items.slice(0, 5).map(item => {
          const titulo = item.querySelector('.titleline > a')?.textContent || 'Sin título';
          const enlace = item.querySelector('.titleline > a')?.href || '';
          const puntos = item.nextElementSibling?.querySelector('.score')?.textContent || '0 points';
          return { titulo, enlace, puntos };
        })
      );
      
      console.log('📰 Top 5 noticias de Hacker News:');
      noticias.forEach((noticia, i) => {
        console.log(`\n${i + 1}. ${noticia.titulo}`);
        console.log(`   🔗 ${noticia.enlace}`);
        console.log(`   👍 ${noticia.puntos}`);
      });
      
      await browser.close();
      console.log('\n✅ Demo de scraping completado');
      
    } catch (error) {
      console.error('❌ Error en demo de scraping:', error.message);
    }
  }

  async demoScreenshot() {
    console.log('\n📸 DEMO SCREENSHOT - Captura de Pantalla');
    console.log('-'.repeat(40));
    
    try {
      console.log('📡 Creando sesión para capturas...');
      const session = await this.bb.createSession({
        projectId: this.projectId,
        browserSettings: {
          viewport: { width: 1920, height: 1080 },
          recordSession: true,
        }
      });
      
      console.log(`✅ Sesión creada: ${session.id}`);
      
      const browser = await chromium.connectOverCDP(session.connectUrl);
      const context = browser.contexts()[0];
      const page = context.pages()[0];
      
      console.log('🌐 Navegando a GitHub...');
      await page.goto('https://github.com');
      
      // Crear directorio si no existe
      try {
        await import('fs').then(fs => fs.promises.mkdir('screenshots', { recursive: true }));
      } catch (e) {}
      
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const nombreArchivo = `screenshots/github-${timestamp}.png`;
      
      console.log('📸 Tomando captura de pantalla...');
      await page.screenshot({ 
        path: nombreArchivo,
        fullPage: true 
      });
      
      console.log(`✅ Captura guardada en: ${nombreArchivo}`);
      
      // También tomar captura de un elemento específico
      const elemento = await page.$('.Header');
      if (elemento) {
        const nombreElemento = `screenshots/github-header-${timestamp}.png`;
        await elemento.screenshot({ path: nombreElemento });
        console.log(`📸 Captura del header guardada en: ${nombreElemento}`);
      }
      
      await browser.close();
      console.log('✅ Demo de screenshot completado');
      
    } catch (error) {
      console.error('❌ Error en demo de screenshot:', error.message);
    }
  }

  async demoConfiguracionesAvanzadas() {
    console.log('\n⚙️ DEMO CONFIGURACIONES AVANZADAS');
    console.log('-'.repeat(40));
    
    try {
      console.log('📡 Creando sesión con configuraciones avanzadas...');
      const session = await this.bb.createSession({
        projectId: this.projectId,
        proxies: true, // Usar proxy de Browserbase
        timeout: 3600, // 1 hora
        keepAlive: true,
        browserSettings: {
          blockAds: true,
          solveCaptchas: true,
          advancedStealth: true,
          os: 'windows',
          viewport: { width: 1440, height: 900 },
          recordSession: true,
          logSession: true,
        },
        userMetadata: {
          demo: 'configuraciones-avanzadas',
          timestamp: new Date().toISOString(),
        }
      });
      
      console.log(`✅ Sesión avanzada creada: ${session.id}`);
      console.log('🔧 Configuraciones aplicadas:');
      console.log('   • Proxy habilitado');
      console.log('   • Bloqueo de anuncios');
      console.log('   • Resolución de captchas');
      console.log('   • Modo stealth avanzado');
      console.log('   • OS simulado: Windows');
      console.log('   • Viewport: 1440x900');
      console.log('   • Keep-alive habilitado');
      
      const browser = await chromium.connectOverCDP(session.connectUrl);
      const context = browser.contexts()[0];
      const page = context.pages()[0];
      
      console.log('🌐 Probando detección de bot...');
      await page.goto('https://bot.sannysoft.com/');
      
      await page.waitForTimeout(3000); // Esperar a que cargue
      
      console.log('🔍 Verificando user agent...');
      const userAgent = await page.evaluate(() => navigator.userAgent);
      console.log(`🤖 User Agent: ${userAgent}`);
      
      await browser.close();
      console.log('✅ Demo de configuraciones avanzadas completado');
      
    } catch (error) {
      console.error('❌ Error en demo de configuraciones avanzadas:', error.message);
    }
  }

  async verEstadisticas() {
    console.log('\n📊 ESTADÍSTICAS DEL PROYECTO');
    console.log('-'.repeat(40));
    
    try {
      // Nota: La API de estadísticas puede variar según la versión del SDK
      console.log('📈 Obteniendo estadísticas...');
      console.log(`🆔 Project ID: ${this.projectId}`);
      console.log('ℹ️  Para ver estadísticas detalladas, visita tu dashboard de Browserbase');
      console.log('🔗 https://www.browserbase.com/dashboard');
      
    } catch (error) {
      console.error('❌ Error obteniendo estadísticas:', error.message);
    }
  }

  async listarSesiones() {
    console.log('\n🔄 SESIONES ACTIVAS');
    console.log('-'.repeat(40));
    
    try {
      console.log('📋 Listando sesiones...');
      // Nota: Dependiendo de la versión del SDK, la API puede variar
      console.log('ℹ️  Para ver sesiones activas, visita:');
      console.log('🔗 https://www.browserbase.com/sessions');
      
    } catch (error) {
      console.error('❌ Error listando sesiones:', error.message);
    }
  }
}

// Ejecutar el demo si se llama directamente
if (import.meta.url === `file://${process.argv[1]}`) {
  const demo = new BrowserbaseDemo();
  
  // Configurar entrada estándar para Windows
  process.stdin.setEncoding('utf8');
  
  demo.ejecutarDemo().catch(console.error);
}