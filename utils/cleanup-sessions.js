import { Browserbase } from '@browserbasehq/sdk';
import dotenv from 'dotenv';

dotenv.config();

async function limpiarSesiones() {
  console.log('🧹 Limpiando sesiones activas...');
  
  const bb = new Browserbase({
    apiKey: process.env.BROWSERBASE_API_KEY,
  });

  try {
    // Listar sesiones activas
    console.log('📋 Listando sesiones...');
    const sesiones = await bb.listSessions();
    
    console.log(`📊 Encontradas ${sesiones.length} sesiones:`);
    
    for (const sesion of sesiones) {
      console.log(`\n🔍 Sesión: ${sesion.id}`);
      console.log(`   📊 Estado: ${sesion.status}`);
      console.log(`   📅 Creada: ${sesion.createdAt}`);
      console.log(`   ⏰ Expira: ${sesion.expiresAt}`);
      
      if (sesion.status === 'RUNNING') {
        console.log('   🛑 Cerrando sesión activa...');
        try {
          await bb.completeSession(sesion.id);
          console.log('   ✅ Sesión cerrada exitosamente');
        } catch (error) {
          console.log(`   ❌ Error cerrando sesión: ${error.message}`);
        }
      }
    }
    
    console.log('\n✅ Limpieza completada');
    
  } catch (error) {
    console.error('❌ Error en limpieza:', error.message);
  }
}

limpiarSesiones();