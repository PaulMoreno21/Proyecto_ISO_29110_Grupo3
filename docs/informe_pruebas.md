# Informe de pruebas técnicas

## Qué probamos y cómo

Este informe recoge las pruebas que hicimos para comprobar que ISO-Guía 29110 cumple sus requisitos y que otra persona puede instalarla y usarla. Usamos tres tipos de prueba:

- Pruebas automatizadas (npm test): 33 casos que comprueban las reglas del sistema (el cálculo, los permisos, las sesiones, el historial, las evidencias, los reportes y el respaldo) sin abrir el navegador.
- Recorridos en el navegador (npm run test:e2e): 2 recorridos con Playwright que usan la aplicación como lo haría una persona.
- Pruebas manuales y mediciones: la instalación desde cero, el respaldo real, Docker, la verificación de enlaces y los tiempos de carga.

Las pruebas se ejecutaron en dos entornos. El primero fue el equipo donde se desarrolló, con Windows, Node.js 24.15.0, npm 11.12.1 y el navegador Brave. El segundo, el 13-dic-2026, fue un clon limpio del repositorio en un equipo del grupo: Windows 11, Intel Core i7-11390H, Node.js 22.16.0 y Microsoft Edge 159 sin interfaz gráfica. Las pruebas trabajan en carpetas temporales, así que nunca modifican la base de datos real de la aplicación.

Resultado actual: 33 de 33 pruebas aprobadas, ninguna fallida ni omitida, y los 2 recorridos aprobados. No siempre fue así: la primera vez, los recorridos fallaron porque el navegador enviaba los formularios con origen «null» por la política de referente. Cambiamos la cabecera a strict-origin-when-cross-origin y volvimos a ejecutarlos.

## Casos probados y resultados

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

Que las pruebas pasen no significa que no haya errores: puede que simplemente no se esté probando el caso que falla. Por eso revisamos el código fuente (src, tests y scripts) buscando situaciones que las pruebas no cubrían, y encontramos cuatro: un guardado tardío que recreaba una sesión ya cerrada; permisos leídos antes de una espera y no revalidados; el traslado de un apartado que dejaba ítems hijos en una norma incompatible; y un tablero que mezclaba familias de normas. Para cada uno se escribió primero una prueba que reproducía el fallo y luego se corrigió el código: registro de sesiones revocadas, consulta de identidad vigente al confirmar, rechazo del traslado y filtrado por familia antes del cálculo. La suite pasó de 29 a 33 casos, todos aprobados.

## Defectos detectados al repetir las pruebas desde un clon

Hasta aquí, todas las pruebas se habían ejecutado en la copia local donde se desarrolló el proyecto. Cuando las repetimos desde un clon limpio del repositorio, como lo haría el docente, aparecieron defectos que en la copia local no se veían; el más grave impedía ejecutar las pruebas. Cada defecto se reprodujo, se corrigió y se verificó con el mismo comando que lo había revelado. El registro completo de los 15 defectos del proyecto, con severidad, causa raíz y estado, está en evidencias/registro_defectos.md: 14 cerrados y 1 abierto, sin defectos de severidad alta abiertos.

| N.º | Antes (comando y resultado) | Corrección | Después |
| --- | --- | --- | --- |
| D1 | npm test: 0 de 33; los seis archivos fallan con ERR_MODULE_NOT_FOUND src/data/database.mjs | .gitignore con /data/; capa src/data reconstruida y versionada | npm test: 33 de 33; npm run test:e2e: 2 de 2 |
| D2 | npm ci: EBADENGINE (se exigía Node.js >=24.15 <25) | engines >=22.13 | npm ci sin advertencia de motor; migración, demo y arranque correctos |
| D3 | verify:content: 80 ítems en el Perfil Básico (13 duplicados) | Mínimos integrados en sus tareas | 67 tareas y 13 mínimos integrados |
| D4 | 3 pruebas fallidas: «Guarda primero una respuesta.» e «Identificador SQL inválido» | Ítems seleccionados por código; validación de identificadores con dígitos | 33 de 33 |
| D5 | Textos «pendiente» y notas de redacción en PDF y evidencias | Documentos reescritos y regenerados | Búsqueda sin coincidencias de ese tipo |
| D6 | Lista de 300 ítems: mediana 2026,53 ms y máximo 2296,62 ms (5 sesiones) | Prueba con content-visibility en CSS: mediana 2532,05 ms, revertida | Abierto; la lista real de 67 ítems tiene un máximo de 1095,88 ms |

## Instalación limpia, respaldo y contenedor (13-dic-2026)

Para asegurarnos de que el proyecto se puede instalar en otro equipo, repetimos la instalación completa en carpetas vacías, sin aprovechar la base ni el archivo .env del equipo de desarrollo. También hicimos un respaldo real, lo restauramos y ejecutamos la aplicación en Docker. El registro detallado, con cada comando, su salida y su duración, está en evidencias/prueba_instalacion.md.

| Prueba | Antes | Después |
| --- | --- | --- |
| Instalación desde el clon (commit c5e983f) | 7 comandos y edición manual de .env | npm ci (36 s), npm run setup (10 s) y npm start; segunda ejecución de setup sin duplicar datos |
| Suite y recorridos en el clon | — | npm test 33 de 33; Playwright 2 de 2 con Edge; npm audit 0 vulnerabilidades |
| Respaldo y restauración (RNF-02) | Solo prueba automatizada en directorio temporal | Respaldo real de 5 archivos (476 KB); restauración con los mismos conteos en 7 tablas e integrity_check ok; el servidor arrancó con los datos restaurados |
| Casos de rechazo | La traza interna de Node.js ocupaba la pantalla (DEF-14) | «Error: Destino debe estar vacío» y «Error: Respaldo incompleto o corrupto», código 1 |
| Docker (RNF-06) | Solo docker compose config --quiet | Imagen de 241 MB en 34 s; contenedor «healthy» con usuario sin privilegios; inicio de sesión y reporte PDF de 71 KB emitido dentro del contenedor; datos conservados tras down y up |
| Navegador de pruebas | Ruta de Brave fija en .env.example (DEF-15) | setup detecta Edge, Chrome o Brave |

## Cobertura de código

La cobertura indica qué parte del código se ejecuta durante las pruebas. Comando: node --test --experimental-test-coverage tests/*.test.mjs (33 pruebas, 17,5 s). Cobertura total: 98,66 % de líneas, 76,27 % de ramas y 87,04 % de funciones. Como el código usa líneas largas, la cobertura por líneas sobrestima lo probado y la meta se fija sobre ramas (80 %). Cobertura de ramas por módulo: cálculo (src/services/compliance.mjs) 100 %, evaluaciones 88,46 %, reportes 83,93 %, evidencias 67,74 %, tablero (src/services/dashboard.mjs) 33,33 % y configuración 40 %. El detalle está en docs/mediciones/cobertura_pruebas.txt.

## Ejemplo y capturas

El reporte de ejemplo (entregables/evaluacion_ejemplo.pdf y .csv) se generó iniciando sesión con la cuenta docente y usando las rutas POST /evaluations/:id/reports y GET /reports/:id/download. Cada emisión registra responsable, fecha, revisión y huella SHA-256 del contenido.

Las ocho capturas de docs/capturas se obtuvieron con el navegador sobre el sistema en ejecución; su manifest.json registra ruta y fecha de cada captura.

## Rendimiento y dependencias

El script measure-performance prepara veinte ámbitos, doscientas evaluaciones, hasta trescientos ítems por evaluación, doscientos archivos de 1 MiB y cinco sesiones concurrentes, y registra cada carga de ficha y lista.

npm audit no reportó vulnerabilidades en las dependencias instaladas. Las versiones quedan fijadas en package-lock.json.

## Otras verificaciones

docker compose config --quiet validó la configuración de contenedores sin errores, y el 13-dic-2026 se construyó y ejecutó el contenedor (sección anterior). npm run verify:links consulta los enlaces oficiales de cada ficha y registra fecha y resultado.

## Medición de rendimiento (RNF-04)

El requisito RNF-04 pide que las páginas carguen en menos de dos segundos. Para medirlo con una carga parecida a la real, cada ejecución completa 50 cargas de ficha y 50 de lista bajo cinco sesiones concurrentes, con 20 ámbitos, 200 evaluaciones y 200 archivos de 1 MiB. Todas las cargas devolvieron HTTP 200.

| Ejecución | Ficha: mediana / máximo | Lista: mediana / máximo | RNF-04 (< 2000 ms) |
| --- | --- | --- | --- |
| Inicial, Node.js 24.15, 300 ítems | 225,42 / 273,12 ms | 1324,26 / 1494,44 ms | Cumple |
| Clon, Node.js 22.16, 300 ítems | 322,53 / 369,00 ms | 2033,33 / 2340,54 ms | No cumple la lista |
| Clon, Node.js 22.16, 67 ítems (Perfil Básico real) | 351,54 / 525,33 ms | 593,49 / 1095,88 ms | Cumple |

El servidor genera la lista de 300 ítems en unos 30 ms (mediana de 10 solicitudes), pero el HTML ocupa 489 KB. El tiempo restante corresponde al análisis y la representación en el navegador con cinco páginas simultáneas. La variable PERF_ITEMS de scripts/measure-performance.mjs permite repetir la medición con otro tamaño de lista; los resultados están en docs/mediciones/rendimiento_lista_67.json y rendimiento_lista_300.json. El defecto D6 queda abierto: se propone dividir la lista por proceso o cargar bajo demanda los formularios de evidencia.

## Conclusiones de las pruebas

- Las reglas centrales del sistema (cálculo, permisos, historial y reportes) están cubiertas por pruebas automatizadas que pasan, y el módulo de cálculo tiene todas sus ramas probadas.
- Probar desde un clon limpio fue la decisión más útil: reveló el defecto más grave del proyecto, que en la copia local no se veía.
- La instalación, el respaldo con su restauración y la ejecución en Docker se comprobaron con datos reales.
- Queda abierto un defecto de rendimiento con listas muy grandes (300 ítems). La lista real del Perfil Básico cumple el límite.
- Lo siguiente por mejorar es la cobertura del tablero y de la configuración, que son los módulos con menos ramas probadas.
