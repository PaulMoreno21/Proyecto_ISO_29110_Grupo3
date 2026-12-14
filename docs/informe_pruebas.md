# Informe de pruebas técnicas

## Entorno y método

Entornos: (a) ejecución inicial en Windows con Node.js 24.15.0, npm 11.12.1 y Chromium (Brave); (b) repetición del 13-dic-2026 desde un clon del repositorio en el equipo del grupo: Windows 11, Intel Core i7-11390H, Node.js 22.16.0 y Microsoft Edge 159 en modo headless mediante Playwright. Ambos usan SQLite de node:sqlite. Las pruebas de integración y navegador usan directorios temporales, por lo que no alteran la base de la aplicación.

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

## Defectos detectados al repetir las pruebas desde un clon

La repetición desde un clon limpio reveló defectos que no aparecían en la copia local de desarrollo. Cada uno se reprodujo, se corrigió y se verificó con el mismo comando. El registro completo de los 13 defectos del proyecto, con severidad, causa raíz y estado, está en evidencias/registro_defectos.md: 12 cerrados y 1 abierto, sin defectos de severidad alta abiertos.

| N.º | Antes (comando y resultado) | Corrección | Después |
| --- | --- | --- | --- |
| D1 | npm test: 0 de 33; los seis archivos fallan con ERR_MODULE_NOT_FOUND src/data/database.mjs | .gitignore con /data/; capa src/data reconstruida y versionada | npm test: 33 de 33; npm run test:e2e: 2 de 2 |
| D2 | npm ci: EBADENGINE (se exigía Node.js >=24.15 <25) | engines >=22.13 | npm ci sin advertencia de motor; migración, demo y arranque correctos |
| D3 | verify:content: 80 ítems en el Perfil Básico (13 duplicados) | Mínimos integrados en sus tareas | 67 tareas y 13 mínimos integrados |
| D4 | 3 pruebas fallidas: «Guarda primero una respuesta.» e «Identificador SQL inválido» | Ítems seleccionados por código; validación de identificadores con dígitos | 33 de 33 |
| D5 | Textos «pendiente» y notas de redacción en PDF y evidencias | Documentos reescritos y regenerados | Búsqueda sin coincidencias de ese tipo |
| D6 | Lista de 300 ítems: mediana 2026,53 ms y máximo 2296,62 ms (5 sesiones) | Prueba con content-visibility en CSS: mediana 2532,05 ms, revertida | Abierto; la lista real de 67 ítems tiene un máximo de 1095,88 ms |

## Cobertura de código

Comando: node --test --experimental-test-coverage tests/*.test.mjs (33 pruebas, 17,5 s). Cobertura total: 98,66 % de líneas, 76,27 % de ramas y 87,04 % de funciones. Como el código usa líneas largas, la cobertura por líneas sobrestima lo probado y la meta se fija sobre ramas (80 %). Cobertura de ramas por módulo: cálculo (src/services/compliance.mjs) 100 %, evaluaciones 88,46 %, reportes 83,93 %, evidencias 67,74 %, tablero (src/services/dashboard.mjs) 33,33 % y configuración 40 %. El detalle está en docs/mediciones/cobertura_pruebas.txt.

## Ejemplo y capturas

El reporte de ejemplo (entregables/evaluacion_ejemplo.pdf y .csv) se generó iniciando sesión con la cuenta docente y usando las rutas POST /evaluations/:id/reports y GET /reports/:id/download. Cada emisión registra responsable, fecha, revisión y huella SHA-256 del contenido.

Las ocho capturas de docs/capturas se obtuvieron con el navegador sobre el sistema en ejecución; su manifest.json registra ruta y fecha de cada captura.

## Rendimiento y dependencias

El script measure-performance prepara veinte ámbitos, doscientas evaluaciones, hasta trescientos ítems por evaluación, doscientos archivos de 1 MiB y cinco sesiones concurrentes, y registra cada carga de ficha y lista.

npm audit no reportó vulnerabilidades en las dependencias instaladas. Las versiones quedan fijadas en package-lock.json.

## Otras verificaciones

docker compose config --quiet validó la configuración de contenedores sin errores. npm run verify:links consulta los enlaces oficiales de cada ficha y registra fecha y resultado.

## Medición de rendimiento (RNF-04)

Cada ejecución completa 50 cargas de ficha y 50 de lista bajo cinco sesiones concurrentes, con 20 ámbitos, 200 evaluaciones y 200 archivos de 1 MiB. Todas las cargas devolvieron HTTP 200.

| Ejecución | Ficha: mediana / máximo | Lista: mediana / máximo | RNF-04 (< 2000 ms) |
| --- | --- | --- | --- |
| Inicial, Node.js 24.15, 300 ítems | 225,42 / 273,12 ms | 1324,26 / 1494,44 ms | Cumple |
| Clon, Node.js 22.16, 300 ítems | 322,53 / 369,00 ms | 2033,33 / 2340,54 ms | No cumple la lista |
| Clon, Node.js 22.16, 67 ítems (Perfil Básico real) | 351,54 / 525,33 ms | 593,49 / 1095,88 ms | Cumple |

El servidor genera la lista de 300 ítems en unos 30 ms (mediana de 10 solicitudes), pero el HTML ocupa 489 KB. El tiempo restante corresponde al análisis y la representación en el navegador con cinco páginas simultáneas. La variable PERF_ITEMS de scripts/measure-performance.mjs permite repetir la medición con otro tamaño de lista; los resultados están en docs/mediciones/rendimiento_lista_67.json y rendimiento_lista_300.json. El defecto D6 queda abierto: se propone dividir la lista por proceso o cargar bajo demanda los formularios de evidencia.
