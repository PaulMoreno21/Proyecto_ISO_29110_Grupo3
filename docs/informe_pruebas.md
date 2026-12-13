# Informe de pruebas técnicas

## Entorno y método

Entorno: Windows, Node.js 24.15.0, npm 11.12.1, SQLite de node:sqlite y navegador Chromium (Brave) en modo headless mediante Playwright. Las pruebas de integración y navegador usan directorios temporales, por lo que no alteran la base de la aplicación.

Se ejecutaron npm test y npm run test:e2e. La suite Node más reciente registró 33 pruebas aprobadas, cero fallos y cero omitidas, después de corregir hallazgos de revisión independiente. Los dos recorridos Playwright pasaron en la ejecución registrada; una ejecución inicial había fallado por política de referente que causaba Origin null en formularios. Se ajustó la cabecera a strict-origin-when-cross-origin y se repitió el recorrido.

## Casos y resultados observados

| Conjunto | Casos verificados | Resultado |
| --- | --- | --- |
| Cálculo | T=0, sin respuestas, cero con respuestas, algunos/todos NA, parciales, límites 40/80/100 y valores inferiores | Aprobado en tests/compliance.test.mjs |
| Exactitud | Conteos imposibles rechazados, redondeo no cruza estado, agregación 20 % en vez de promedio 50 % | Aprobado |
| Acceso | Bootstrap sin demo, hash persistido, repetición rechazada, login/logout, CSRF y origen | Aprobado en tests/access.test.mjs |
| Permisos | Admin/evaluator/consultant, membresías, desactivación y restricción de rutas directas | Aprobado |
| Sesiones | Inactividad, límite absoluto, touch sin resurrección y guardado tardío de SID revocado/vencido | Aprobado |
| Catálogo | Reimportación preserva edición, archivo y cantidad; importación inválida revierte | Aprobado en tests/catalog.test.mjs |
| Extensión | Familia, perfil, norma, apartado e ítem nuevos por administración; creación de evaluación/tablero | Aprobado |
| Jerarquía | Cambio de norma de apartado con hijos rechazado | Aprobado |
| Evaluación | Copia histórica, versión obsoleta, NA sin justificación, ítem de otra evaluación | Aprobado en tests/evaluations.test.mjs |
| Cierre/historia | Triggers por acceso SQL, cierre inmutable y corrección vinculada | Aprobado |
| Evidencias | Archivo y descarga HTTP, enlace ejecutable/HTML disfrazado rechazados, mayor de 10 MiB/sexta referencia rechazados, fallo de commit compensado y referencias compartidas | Aprobado en tests/evidence-reports.test.mjs |
| Permiso durante carga | Usuario desactivado/cambiado a consultor antes de confirmar no puede insertar evidencia | Aprobado |
| Reportes | Actor/ámbito históricos conservados, PDF parseable, CSV protegido, emisión inmutable y alcance de consultor | Aprobado |
| Recuperación | Reapertura, respuesta persistida, respaldo en frío, exclusión, restore limpio, hash y corrupción rechazada | Aprobado en tests/persistence-backup.test.mjs |
| Navegador | Biblioteca 14 fichas, mapa, ámbito, respuesta progresiva, enlace, tablero, historial y administración | Dos recorridos aprobados en tests/ui.spec.mjs |
| Accesibilidad técnica | Enlace de salto por Tab, radios consultor deshabilitados y viewport móvil | Aprobado en el recorrido automatizado |

## Revisión de código y defectos corregidos

Una revisión del código fuente (src, tests y scripts) detectó cuatro escenarios que la suite inicial no cubría: un guardado tardío que recreaba una sesión ya cerrada; permisos leídos antes de una espera y no revalidados; el traslado de un apartado que dejaba ítems hijos en una norma incompatible; y un tablero que mezclaba familias de normas. Para cada uno se escribió primero una prueba que reproducía el fallo y luego se corrigió el código: registro de sesiones revocadas, consulta de identidad vigente al confirmar, rechazo del traslado y filtrado por familia antes del cálculo. La suite pasó de 29 a 33 casos, todos aprobados.

## Ejemplo y capturas

El reporte de ejemplo (entregables/evaluacion_ejemplo.pdf y .csv) se generó iniciando sesión con la cuenta docente y usando las rutas POST /evaluations/:id/reports y GET /reports/:id/download. Cada emisión registra responsable, fecha, revisión y huella SHA-256 del contenido.

Las ocho capturas de docs/capturas se obtuvieron con el navegador sobre el sistema en ejecución; su manifest.json registra ruta y fecha de cada captura.

## Rendimiento y dependencias

El script measure-performance prepara veinte ámbitos, doscientas evaluaciones, hasta trescientos ítems por evaluación, doscientos archivos de 1 MiB y cinco sesiones concurrentes, y registra cada carga de ficha y lista.

npm audit no reportó vulnerabilidades en las dependencias instaladas. Las versiones quedan fijadas en package-lock.json.

## Otras verificaciones

docker compose config --quiet validó la configuración de contenedores sin errores. npm run verify:links consulta los enlaces oficiales de cada ficha y registra fecha y resultado.

## Medición de rendimiento (RNF-04)

Se completaron 50 cargas de ficha y 50 de lista bajo cinco sesiones concurrentes. Ficha: mediana 225,42 ms, máximo 273,12 ms. Lista de 300 ítems: mediana 1324,26 ms, máximo 1494,44 ms. Todas devolvieron HTTP 200 y quedaron por debajo del límite de 2000 ms de RNF-04.
