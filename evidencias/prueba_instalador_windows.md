# Verificación del instalador Windows sin Docker

Se construyó y verificó el paquete `entregables/ISO-Guia-29110-Windows-x64.zip` en el equipo de desarrollo Windows, con Node.js 24.15.0. No se presenta esta verificación como una instalación realizada por el docente o en otro equipo.

Comandos ejecutados: `npm run installer:windows`, `npm run test:installer:windows`, `npm test`, comprobación de sintaxis de los scripts y `git diff --check`. La validación de la selección automática de puerto aprobó 38 pruebas de la aplicación. La última reconstrucción, con evidencias disponibles inmediatamente después de responder, aprobó diez comprobaciones del paquete y cinco recorridos de navegador. El registro reproducible y el SHA-256 del ZIP están en `prueba_instalador_windows.json`.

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

El ZIP actual contiene las listas compactas de 15 ítems, la selección de ámbito que conserva pantalla y página, y la selección automática de puerto. Se compararon las fuentes principales empaquetadas con las del repositorio, se verificó el SHA-256 del archivo final y se comprobó que no incluye .env ni la base personal del desarrollador. El manual de instalación actualizado se incluye como LEEME.pdf.

## Reconstrucción tras la revisión de usabilidad (15-dic-2026)

El paquete se volvió a construir con npm run installer:windows para incluir las correcciones de usabilidad (fechas, ciclo y porcentajes en español, comparación que resalta los cambios, biblioteca con 6 documentos por página, menú lateral fijo y aviso de No aplica) y la corrección de la propia prueba (DEF-18). La descarga de Node.js 24.15.0 se verificó contra el SHA-256 publicado en SHASUMS256.txt. npm run test:installer:windows aprobó otra vez las diez comprobaciones. Se compararon las fuentes empaquetadas con las del repositorio (86 archivos idénticos) y se comprobó que el ZIP no incluye .env ni bases de datos. El nuevo SHA-256 del ZIP es d0733f3f9e124b7e3f3edc7fb4ec2008778bc5e6ceca91475f70df22f33d34a4 (también en prueba_instalador_windows.json y en el archivo .sha256). Sigue pendiente la instalación en otro equipo Windows.

## Reconstrucción del 17-dic-2026

Tras integrar el PR #1, el paquete anterior fallaba en un equipo nuevo con «Falló seed.mjs» (DEF-21). Con las correcciones de DEF-21 a DEF-24 se reconstruyó el paquete y npm run test:installer:windows aprobó las 10 comprobaciones, incluida la instalación desde cero.

- SHA-256: 92d333bbf4d79f0f940b68455fdb542dc86bd076f125b9b1f7396656d72d97e3
- Tamaño: 38828846 bytes
