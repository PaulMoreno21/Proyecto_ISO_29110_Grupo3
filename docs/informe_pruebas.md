# Informe de pruebas técnicas

## Qué probamos y cómo

Este informe recoge las pruebas que hicimos para comprobar que ISO-Guía 29110 cumple sus requisitos y que otra persona puede instalarla y usarla. Usamos tres tipos de prueba:

- Pruebas automatizadas (npm test): 40 casos que comprueban las reglas del sistema (el cálculo, los permisos, las sesiones, el historial, las evidencias, los reportes, el respaldo, la paginación, el formato en español y la elección de puerto) sin abrir el navegador.
- Recorridos en el navegador (npm run test:e2e): 5 recorridos con Playwright que usan la aplicación como lo haría una persona.
- Pruebas manuales y mediciones: la instalación desde cero, el respaldo real, Docker, el instalador para Windows (que además tiene su propia prueba automática), una revisión de usabilidad, la verificación de enlaces y los tiempos de carga.

Las pruebas se ejecutaron en dos entornos. El primero fue el equipo donde se desarrolló, con Windows, Node.js 24.15.0, npm 11.12.1 y el navegador Brave. El segundo, el 13-dic-2026, fue un clon limpio del repositorio en un equipo del grupo: Windows 11, Intel Core i7-11390H, Node.js 22.16.0 y Microsoft Edge 159 sin interfaz gráfica. Las pruebas trabajan en carpetas temporales, así que nunca modifican la base de datos real de la aplicación.

Resultado actual (15-dic-2026): 40 de 44 pruebas aprobadas, ninguna fallida ni omitida, los 5 recorridos aprobados y las 10 comprobaciones del instalador para Windows aprobadas. No siempre fue así: la primera vez, los recorridos fallaron porque el navegador enviaba los formularios con origen «null» por la política de referente. Cambiamos la cabecera a strict-origin-when-cross-origin y volvimos a ejecutarlos.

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
| Navegador | Biblioteca de 14 partes en páginas de 6 fichas, mapa, ámbito, respuesta progresiva, enlace, tablero, historial y administración | Aprobado en tests/ui.spec.mjs |
| Paginación | Páginas fuera de rango, filtros conservados, enlace a un ítem de otra página, regreso a la pantalla de origen al elegir ámbito y rechazo de destinos externos | Aprobado en tests/pagination.test.mjs y en el recorrido «pagination, scoped return…» |
| Lista compacta | NA sin justificación abre el detalle, la observación persiste y el formulario de evidencia aparece al guardar la primera respuesta | Aprobado en dos recorridos de tests/ui.spec.mjs |
| Formato y comparación | Fechas dd/mm/aaaa hh:mm, coma decimal, Borrador/Cerrada y clasificación Mejoró/Empeoró/Cambió | Aprobado en tests/format.test.mjs |
| Arranque en Windows | Puerto ocupado devuelve EADDRINUSE, libera el bloqueo y permite reintentar; elección automática de otro puerto | Aprobado en tests/server-startup.test.mjs y tests/local-endpoint.test.mjs |
| Accesibilidad técnica | Enlace de salto por Tab, radios consultor deshabilitados y viewport móvil | Aprobado en el recorrido automatizado |

## Evidencia de la implementación actual

La tabla siguiente identifica evidencia inspeccionable en el código de la rama, pero no la presenta como resultado de una prueba ejecutada. La nueva lógica de revisión y secuencia aún debe pasar pruebas de regresión específicas.

| Comportamiento que se debe comprobar | Evidencia actual en el repositorio | Estado de validación |
| --- | --- | --- |
| La ficha muestra acciones distintas según el modo | `src/http/routes/catalog.mjs`; `src/views/norm.ejs` | Implementación inspeccionada; falta recorrido E2E actualizado |
| Las listas informativas guardan revisado/pendiente, usuario y fecha | `src/services/norm-reviews.mjs`; migración 4; `src/views/review.ejs` | Implementación inspeccionada; falta prueba de servicio/UI |
| Las guías evaluables conservan C/P/NC/NA y la comparación excluye revisables | `src/services/evaluations.mjs`; `src/http/routes/scopes.mjs` | Implementación inspeccionada; falta prueba de separación de modos |
| El tablero informa porcentajes evaluables y revisables por separado | `src/services/dashboard.mjs`; `src/views/dashboard.ejs` | Implementación inspeccionada; falta prueba que verifique la independencia de métricas |
| La secuencia de tareas del Perfil Básico aplica prerrequisitos GP/IS | `src/services/evaluation-sequence.mjs`; `src/http/routes/evaluations.mjs` | Implementación inspeccionada; falta suite específica de secuencia |
| Esquema visual que resume ambos modos | `docs/diagramas/modos_evaluacion.mmd` y `docs/diagramas/modos_evaluacion.png` | Diagrama regenerado desde la fuente Mermaid; no es captura de interfaz |

## Revisión de código y defectos corregidos

Que las pruebas pasen no significa que no haya errores: puede que simplemente no se esté probando el caso que falla. Por eso revisamos el código fuente (src, tests y scripts) buscando situaciones que las pruebas no cubrían, y encontramos cuatro: un guardado tardío que recreaba una sesión ya cerrada; permisos leídos antes de una espera y no revalidados; el traslado de un apartado que dejaba ítems hijos en una norma incompatible; y un tablero que mezclaba familias de normas. Para cada uno se escribió primero una prueba que reproducía el fallo y luego se corrigió el código: registro de sesiones revocadas, consulta de identidad vigente al confirmar, rechazo del traslado y filtrado por familia antes del cálculo. La suite pasó de 29 a 33 casos, todos aprobados.

## Defectos detectados al repetir las pruebas desde un clon

Hasta aquí, todas las pruebas se habían ejecutado en la copia local donde se desarrolló el proyecto. Cuando las repetimos desde un clon limpio del repositorio, como lo haría el docente, aparecieron defectos que en la copia local no se veían; el más grave impedía ejecutar las pruebas. Cada defecto se reprodujo, se corrigió y se verificó con el mismo comando que lo había revelado. El registro completo de los 24 defectos del proyecto, con severidad, causa raíz y estado, está en evidencias/registro_defectos.md: los 20 están cerrados.

| N.º | Antes (comando y resultado) | Corrección | Después |
| --- | --- | --- | --- |
| D1 | npm test: 0 de 33; los seis archivos fallan con ERR_MODULE_NOT_FOUND src/data/database.mjs | .gitignore con /data/; capa src/data reconstruida y versionada | npm test: 33 de 33; npm run test:e2e: 2 de 2 |
| D2 | npm ci: EBADENGINE (se exigía Node.js >=24.15 <25) | engines >=22.13 | npm ci sin advertencia de motor; migración, demo y arranque correctos |
| D3 | verify:content: 80 ítems en el Perfil Básico (13 duplicados) | Mínimos integrados en sus tareas | 67 tareas y 13 mínimos integrados |
| D4 | 3 pruebas fallidas: «Guarda primero una respuesta.» e «Identificador SQL inválido» | Ítems seleccionados por código; validación de identificadores con dígitos | 33 de 33 |
| D5 | Textos «pendiente» y notas de redacción en PDF y evidencias | Documentos reescritos y regenerados | Búsqueda sin coincidencias de ese tipo |
| D6 | Lista de 300 ítems: mediana 2026,53 ms y máximo 2296,62 ms (5 sesiones) | Primero content-visibility en CSS (mediana 2532,05 ms, revertida); después, lista paginada de 15 ítems por página | 15-dic-2026: mediana 481,17 ms y máximo 558,53 ms; cerrado |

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

## Instalador para Windows (15-dic-2026)

El paquete entregables/ISO-Guia-29110-Windows-x64.zip permite instalar la aplicación sin Node.js, npm ni Docker. Su prueba automática (npm run test:installer:windows) extrae el ZIP, lo instala en una carpeta con espacios y tildes y con Node.js fuera del PATH, y aprobó sus diez comprobaciones: instalación, solo dependencias de producción, inicio sin duplicar el servidor, rechazo de actualizar con la aplicación abierta, inicio de sesión con CSRF, detención controlada, reinstalación con respaldo y datos conservados, reinicio, cambio automático de puerto y rechazo de un paquete alterado. También comparamos el código empaquetado con el del repositorio (85 archivos idénticos) y comprobamos que el ZIP no incluye .env ni la base de datos.

Durante esta etapa se registraron tres defectos: el arranque fallaba cuando Windows reservaba el puerto 3000 (DEF-16), el control local de Iniciar y Detener no se comunicaba correctamente con el servidor (DEF-17) y la propia prueba fallaba en un clon nuevo porque no creaba su carpeta de trabajo (DEF-18). Los tres quedaron corregidos. La prueba no crea los accesos del escritorio ni abre el navegador; falta instalarlo en un equipo distinto al de desarrollo (evidencias/prueba_instalador_windows.md).

## Revisión de usabilidad (15-dic-2026)

Recorrimos la aplicación en el navegador, en escritorio y con la vista de celular (375 px), como lo haría un evaluador: elegir un ámbito, responder ítems, cambiar de página, revisar el tablero, el historial y la comparación. Lo que encontramos y corregimos:

| Hallazgo | Corrección | Verificación |
| --- | --- | --- |
| Fechas en formato técnico (2026-12-15T14:50:46.374Z), ciclo en inglés (draft, closed) y punto decimal (67.16 %) en historial, comparación, tablero y reportes (DEF-19) | Formato en español en las vistas, el PDF y el CSV, sin cambiar los datos guardados | «15/12/2026 10:01 · Cerrada · 41,04 %»; tests/format.test.mjs |
| Al cambiar a No aplica un ítem con observación previa, la observación se aceptaba sin mostrarla (DEF-20) | Se abre el detalle y se avisa que se usó la observación existente | Revisión en el navegador; recorridos 5 de 5 |
| La comparación mostraba los 67 ítems sin indicar cuáles cambiaron | Resumen «27 de 67 ítems cambiaron: 27 mejoraron · 0 empeoraron», filas resaltadas y botón «Ver solo los cambios» | Revisión en el navegador con las evaluaciones #3 y #4 |
| La biblioteca obligaba a desplazarse mucho para recorrer las 14 partes | 6 documentos por página (tres páginas); el resumen «Mostrando…» solo aparece si hay más de una página | Recorrido del navegador: 6 fichas en la primera página; «2» lleva a la página siguiente y la búsqueda se conserva |
| En páginas largas, el menú lateral se perdía al bajar y había que volver arriba para cambiar de sección | En computadora el menú queda fijo al desplazarse; en celular sigue arriba de la página | Revisión en el navegador: el menú permanece a 24 px del borde superior en la mitad y al final de la página, sin recortes; en 375 px no cambia |
| Error en la consola del navegador por una línea @import bloqueada por la política de seguridad | Línea eliminada de app.css | Consola sin errores al recargar |

En la vista de celular no apareció desplazamiento horizontal y la respuesta seguía guardándose con un toque.

## Cobertura de código

La cobertura indica qué parte del código se ejecuta durante las pruebas. Comando: node --test --experimental-test-coverage tests/*.test.mjs (44 pruebas, 24,3 s, medición del 15-dic-2026). Cobertura total: 98,26 % de líneas, 77,20 % de ramas y 87,75 % de funciones; antes de la paginación y del instalador era de 76,27 % de ramas. Como el código usa líneas largas, la cobertura por líneas sobrestima lo probado y la meta se fija sobre ramas (80 %). Cobertura de ramas por módulo: cálculo (src/services/compliance.mjs) 100 %, evaluaciones 88,46 %, reportes 83,93 %, evidencias 66,15 %, paginación 89,29 %, tablero (src/services/dashboard.mjs) 33,33 % y configuración 40 %. El detalle está en docs/mediciones/cobertura_pruebas.txt.

## Ejemplo y capturas

El reporte de ejemplo (entregables/evaluacion_ejemplo.pdf y .csv) se generó iniciando sesión con la cuenta docente y usando las rutas POST /evaluations/:id/reports y GET /reports/:id/download. Cada emisión registra responsable, fecha, revisión y huella SHA-256 del contenido.

Las ocho capturas de `docs/capturas/` se tomaron entre el 13 y el 15-dic-2026, antes de separar los modos revisable y evaluable. El `manifest.json` registra la ruta y fecha; por ello sirven como evidencia histórica de los recorridos de esa versión, no como prueba visual de la interfaz actual. No se tomaron capturas nuevas para este informe, ya que la aplicación no se inició. El diagrama `modos_evaluacion.png` es la única figura nueva relacionada con esta implementación y representa el diseño funcional, no una pantalla del sistema.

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
| 15-dic-2026, Node.js 22.16, 300 ítems, lista paginada (15 por página) | 306,26 / 330,90 ms | 481,17 / 558,53 ms | Cumple |

Antes de paginar, el servidor generaba la lista de 300 ítems en unos 30 ms (mediana de 10 solicitudes), pero el HTML ocupaba 489 KB y el tiempo restante correspondía al análisis y la representación en el navegador con cinco páginas simultáneas. Con la paginación, cada página trae solo 15 ítems. La variable PERF_ITEMS de scripts/measure-performance.mjs permite repetir la medición con otro tamaño de lista; los resultados están en docs/mediciones/rendimiento_lista_67.json, rendimiento_lista_300.json y rendimiento_lista_300_paginada.json. Con la última medición, el defecto D6 (DEF-13) quedó cerrado.

## Conclusiones de las pruebas

- Las reglas centrales del sistema (cálculo, permisos, historial y reportes) están cubiertas por pruebas automatizadas que pasan, y el módulo de cálculo tiene todas sus ramas probadas.
- Probar desde un clon limpio fue la decisión más útil: reveló el defecto más grave del proyecto, que en la copia local no se veía.
- La instalación, el respaldo con su restauración, la ejecución en Docker y el instalador para Windows se comprobaron con datos reales.
- El defecto de rendimiento con listas muy grandes quedó cerrado gracias a la paginación: 300 ítems cargan en menos de 0,6 s.
- La revisión de usabilidad mostró detalles que las pruebas automáticas no detectaban, como las fechas en formato técnico o el ciclo en inglés.
- Lo siguiente por mejorar es la cobertura del tablero y de la configuración, que son los módulos con menos ramas probadas.
