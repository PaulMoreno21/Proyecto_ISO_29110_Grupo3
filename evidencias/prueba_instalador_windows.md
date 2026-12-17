# Verificación del instalador Windows sin Docker

Se construyó y verificó el paquete `entregables/ISO-Guia-29110-Windows-x64.zip` en el equipo de desarrollo Windows. La ejecución actual del instalador utilizó Node.js 24.19.0. No se presenta esta verificación como una instalación realizada por el docente o en otro equipo.

La ejecución actual de `npm run test:installer:windows` aprobó las diez comprobaciones del paquete. Los cinco recorridos E2E y las 47 pruebas de unidad/integración se registran en `docs/informe_pruebas.md`. El JSON reproducible y el SHA-256 del ZIP están en `prueba_instalador_windows.json`.

| Comprobación del paquete | Resultado |
| --- | --- |
| Instalar desde el ZIP con Node.js y npm ausentes del PATH, en una ruta con espacios y tilde | Aprobada |
| Excluir dependencias de desarrollo e incluir la licencia del runtime | Aprobada |
| Iniciar el servicio local y repetir el inicio sin crear otro servidor | Aprobada |
| Rechazar una actualización mientras el servicio está activo | Aprobada |
| Iniciar sesión como docente por HTTP con CSRF y origen correcto | Aprobada |
| Detener de forma controlada y liberar el bloqueo de SQLite | Aprobada |
| Reinstalar conservando configuración, cambios y evaluaciones, con respaldo previo e integridad de SQLite | Aprobada |
| Iniciar y detener nuevamente después de reinstalar | Aprobada |
| Cambiar automáticamente de puerto si el configurado está ocupado y conservar la nueva URL en .env | Aprobada |
| Rechazar archivos del paquete alterados antes de escribir el destino | Aprobada |

Durante la preparación se detectó y corrigió la comunicación del control local por tubería de Windows. También se ajustó la prueba HTTP para cerrar sus conexiones antes del reinicio, evitando reutilizar una conexión al servidor anterior. Los resultados de la tabla corresponden a la ejecución final completa, no a los intentos iniciales fallidos.

La prueba automatizada no crea accesos en el escritorio o menú Inicio y no abre el navegador. Se comprobó la sintaxis de `shortcuts.ps1`; queda pendiente comprobar visualmente esos accesos y completar una instalación en otro equipo Windows. El flujo de instalación no descarga recursos; no se desconectó físicamente la red del equipo durante la prueba. Los enlaces externos de la biblioteca requieren conexión.

Las pruebas utilizaron carpetas independientes dentro de `artifacts/installers`; no modificaron la base del repositorio ni la de Docker. No se atribuyen estas pruebas a integrantes del equipo ni se registra una aceptación del docente.

El ZIP actual contiene la lógica revisable/evaluable, secuencia de tareas, datos de demostración y selección automática de puerto. Se verificó su SHA-256 y que no incluya `.env` ni la base personal del desarrollador. El manual de instalación se incluye como `LEEME.pdf`.

## Ejecución actual

La validación aprobó 10 de 10 comprobaciones con Node.js 24.19.0 en Windows. Se aumentó el timeout de la prueba automatizada para permitir que la inicialización de datos históricos termine en equipos Windows más lentos. El ZIP verificado tiene SHA-256 `8e9d7f9ea3ae85d3f8a0f35ba7b4092b68fe9d7cc3d346d97ec595b40124c664`. La evidencia detallada se conserva en `prueba_instalador_windows.json`.

## Registro histórico de una versión anterior

El paquete de esa versión incluía correcciones de usabilidad anteriores. Su hash y conteos fueron sustituidos por la ejecución actual descrita arriba; esta sección solo conserva el antecedente de la validación previa.
