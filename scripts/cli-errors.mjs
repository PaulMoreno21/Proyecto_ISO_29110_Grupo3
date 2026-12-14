// Errores legibles en los comandos de mantenimiento (backup, restore, migrate, seed, unlock, setup).
// Un error esperado (destino no vacío, respaldo alterado, instalación ocupada) se muestra como una
// sola línea en español, sin la traza interna. Para depurar: definir DEBUG=1.
function report(error){
  if(process.env.DEBUG)console.error(error);
  else console.error(`Error: ${error?.message||error}`);
  process.exit(1);
}
process.on('uncaughtException',report);
process.on('unhandledRejection',report);
