# Corrección del arranque en Windows

El registro de la instalación local mostraba `Cannot read properties of null (reading 'port')`. Express invoca el callback de escucha también al fallar; el arranque resolvía la promesa sin comprobar ese error e intentaba leer una dirección inexistente. Se corrigió para propagar el error original y liberar el bloqueo de datos. El lanzador informa cuando el proceso termina antes de iniciar, con el detalle del registro.

En este equipo se comprobó que Windows reservaba los puertos 2976–3675. Las pruebas de escucha sobre 3000, 3001, 3010 y 3100 devolvieron EACCES. Se comprobó el puerto 3800, se respaldó la configuración instalada y se cambiaron PORT y APP_BASE_URL para usar http://127.0.0.1:3800. Se respaldaron los archivos de código reemplazados; no se eliminaron usuarios, evaluaciones ni evidencias.

Verificación real: el lanzador inició la aplicación y las solicitudes de estado, formulario de acceso e inicio de sesión docente devolvieron HTTP 200. `npm test` aprobó 34 pruebas, incluida la nueva prueba que reproduce un puerto ocupado, comprueba EADDRINUSE, verifica la liberación del bloqueo y permite iniciar de nuevo al liberar el puerto.

La reserva corresponde a este equipo; no implica que otro equipo tenga el mismo problema. Los cambios del código fuente deben incluirse al construir futuros paquetes. No se generó otro instalador ZIP en esta corrección.
