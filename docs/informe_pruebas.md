# Informe de pruebas técnicas

## Entorno y método

Entorno observado: Windows, Node.js 24.15.0, npm 11.12.1, SQLite de node:sqlite y Brave en modo headless mediante Playwright. Datos aislados en directorios temporales para ensayos de integración y navegador. Las cuentas y evidencias del ejemplo se identifican como ficticias.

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
| Accesibilidad técnica | Enlace de salto por Tab, radios consultor deshabilitados y viewport móvil | Aprobado en el recorrido automatizado; no equivale a auditoría completa |

## Revisión independiente y defectos corregidos

Goldfish de implementación revisó src, tests y scripts operativos sin modificar archivos. Detectó cuatro escenarios fuera de la suite inicial: guardado tardío que recreaba sesión; permisos capturados antes de una espera; traslado de apartado que dejaba hijos incompatibles; tablero que mezclaba familias. Las correcciones incluyen tombstones de sesión, consulta de identidad vigente al confirmar, rechazo del traslado y familia efectiva antes del cálculo. Se añadieron regresiones específicas; el conteo de la suite pasó de 29 a 33 casos. El cambio de familia del tablero fue comprobado además al revisar su ruta/servicio y requiere conservarse en futuros ensayos de extensión.

## Ejemplo y capturas

Se autenticó la cuenta docente contra el servidor local y se utilizaron POST /evaluations/:id/reports y GET /reports/:id/download para generar entregables/evaluacion_ejemplo.pdf y .csv. La emisión registra responsable, fecha, revisión y huella; artifacts/test-results/example-export.json conserva la procedencia técnica. El ejemplo representa Andina Software Demo, organización ficticia, y no es una evaluación real del equipo.

Ocho imágenes de docs/capturas se obtuvieron con navegador desde el sistema activo. Su manifest.json identifica ruta y fecha real de captura. No se utilizaron maquetas como capturas.

## Rendimiento y dependencias

El script measure-performance prepara veinte ámbitos, doscientas evaluaciones, hasta trescientos ítems por evaluación sintética, doscientos archivos de un MiB y cinco sesiones. Registra cargas individuales de ficha/lista, HTTP, navegador y equipo en artifacts/test-results/performance.json. Consultar ese registro para valores; no deducir rendimiento a partir de que exista el script. El ensayo local no sustituye medición en laboratorio.

La consulta npm audit posterior al ajuste de image-size informó cero vulnerabilidades. Se fijó PptxGenJS dentro de la familia elegida y un override del parser corregido; no se aplicó una actualización forzada de arquitectura. Los avisos futuros requieren nueva revisión y no están cubiertos por esa consulta puntual.

## Verificaciones pendientes o limitadas

docker compose config --quiet no informó error. docker info falló porque no existe el endpoint dockerDesktopLinuxEngine; build/up, salud de contenedor y recuperación de volumen no se ejecutaron. Tampoco se realizó instalación en otra máquina, ensayo humano de primer uso, auditoría completa de accesibilidad, aprobación docente ni aceptación del cliente.

verify:content debe fallar mientras no estén verificados el texto íntegro y el inventario de tareas Básico 2011. Tener trece mínimos y cinco ítems por otra parte no reemplaza ese criterio. La verificación de enlaces distingue HTTP, identidad y acceso; un catálogo accesible no acredita disponibilidad del texto completo.

Los resultados de nuevas ejecuciones deben actualizar este informe, la matriz y los PDF. No se consignan reuniones, firmas o resultados aportados por integrantes sin evidencia real.


## Medición local registrada

Se completaron 50 cargas de ficha y 50 de lista bajo cinco sesiones concurrentes. Ficha: mediana 225,42 ms, máximo 273,12 ms. Lista de 300 ítems: mediana 1324,26 ms, máximo 1494,44 ms. Todas devolvieron HTTP 200 y quedaron por debajo de 2000 ms en este equipo. Los datos de equipo, navegador y cargas individuales están en artifacts/test-results/performance.json; laboratorio y segunda máquina siguen pendientes.
