# Registro de defectos

Producto de trabajo de IS.4.5 (corrección de defectos) e IS.5.5 (corrección y regresión) del Perfil Básico. Cada defecto se registra con lo que se observó antes de corregirlo, su causa, la corrección aplicada y la verificación posterior con el mismo comando que lo reveló.

## Criterios

- **Severidad alta:** impide instalar o usar una función, o compromete la seguridad o la integridad de los datos.
- **Severidad media:** la función opera, pero produce un resultado incorrecto o incumple un requisito no funcional.
- **Severidad baja:** afecta pruebas, scripts de apoyo o la presentación, sin efecto en el usuario final.
- **Estados:** Abierto (detectado, sin corrección verificada) y Cerrado (corrección verificada y prueba de regresión aprobada).

## Ciclo de atención

1. Reproducir el defecto con un comando o una prueba y anotar el resultado observado (columna «Antes»).
2. Identificar la causa raíz en el código o la configuración.
3. Escribir o ajustar una prueba que falle por el defecto, cuando es automatizable.
4. Corregir y repetir la prueba específica y la suite completa (columna «Después»).
5. Actualizar la trazabilidad, el reporte de avance y, si cambia el resultado, la autoevaluación del proyecto.

## Defectos

| ID | Detección | Severidad | Antes (reproducción y resultado) | Causa raíz | Corrección | Después (verificación) | Estado |
| --- | --- | --- | --- | --- | --- | --- | --- |
| DEF-01 | Recorrido E2E, desarrollo | Alta | Al enviar formularios desde el navegador, el servidor rechazaba la solicitud porque la cabecera Origin llegaba como null | La política de referente por defecto de Helmet (no-referrer) | src/app.mjs: referrerPolicy strict-origin-when-cross-origin | npm run test:e2e: 2/2 | Cerrado |
| DEF-02 | Revisión de código, desarrollo | Alta | Una petición lenta que terminaba después del cierre de sesión volvía a guardar la sesión y la recreaba | El almacén guardaba sin comprobar si el SID había sido revocado | src/http/session-store.mjs: registro de sesiones revocadas | Prueba «late request cannot resurrect expired or explicitly revoked SID» aprobada | Cerrado |
| DEF-03 | Revisión de código, desarrollo | Alta | Un usuario desactivado o cambiado a consultor mientras subía un archivo podía registrar la evidencia | Los permisos se leían antes de la espera de la carga y no se revalidaban | src/services/evidence.mjs: consulta de la identidad vigente al confirmar | Prueba «revocation while upload is pending is checked again before commit» aprobada | Cerrado |
| DEF-04 | Revisión de código, desarrollo | Media | Mover un apartado con hijos a otra norma dejaba ítems hijos asociados a una norma incompatible | La validación revisaba solo el apartado movido | src/services/catalog.mjs: rechazo del traslado de apartados con hijos | Prueba «moving parent section across norms…» aprobada | Cerrado |
| DEF-05 | Revisión de código, desarrollo | Media | El tablero de un ámbito promediaba normas de familias distintas | La consulta no filtraba por familia | src/services/dashboard.mjs: filtro por familia antes del cálculo | Prueba «new family, profile, norm, section and item…» consulta el tablero filtrado por familia (HTTP 200) | Cerrado |
| DEF-06 | Revisión de contenido, 13-dic-2026 | Media | verify:content informaba 80 ítems en el Perfil Básico; los 13 mínimos se contaban además de sus tareas, lo que distorsionaba el porcentaje | Los mínimos de la Tabla 7 se cargaron como ítems separados | seed/catalog.json y seed/basic-task-index.json: cada mínimo integrado en su tarea GP/IS | verify:content: 67 tareas y 13 mínimos integrados | Cerrado |
| DEF-07 | Instalación desde un clon, 13-dic-2026 | Alta | npm test: 0 de 33; los seis archivos fallan con ERR_MODULE_NOT_FOUND src/data/database.mjs; la aplicación no arranca | La regla data/ de .gitignore excluía también src/data | .gitignore: /data/; capa src/data reconstruida (conexión, bloqueo y migración con 20 tablas y 27 triggers) | npm test: 33/33; db:migrate, seed:demo y start correctos | Cerrado |
| DEF-08 | Instalación desde un clon, 13-dic-2026 | Media | npm ci mostraba EBADENGINE con Node.js 22.16, que es la versión de los equipos del grupo | package.json exigía Node.js >=24.15 <25 sin necesidad | engines >=22.13; README, manual técnico y plan actualizados | npm ci sin advertencia de motor; suite y recorridos aprobados con Node.js 22.16 | Cerrado |
| DEF-09 | Ejecución de pruebas, 13-dic-2026 | Baja | 3 pruebas fallidas tras cambiar el catálogo: «Guarda primero una respuesta.» | Las pruebas tomaban los ítems por posición (items[3], items[4]) | tests/evidence-reports.test.mjs: ítems seleccionados por código (GP.2.5, GP.3.1) | npm test: 33/33 | Cerrado |
| DEF-10 | Ejecución de pruebas, 13-dic-2026 | Alta | La emisión de reportes fallaba con «Identificador SQL inválido» | La validación de identificadores de la capa de datos reconstruida no admitía dígitos (payload_sha256) | src/data/database.mjs: patrón ^[a-z_][a-z0-9_]*$ | Prueba «report snapshot persists actor/content, valid PDF and safe CSV» aprobada | Cerrado |
| DEF-11 | Revisión de entregables, 13-dic-2026 | Media | Enunciado, manuales y PDF contenían textos «pendiente» y notas del proceso de redacción | Los documentos se generaron a partir de borradores sin depurar | Documentos reescritos y PDF regenerados | Búsqueda de «pendiente» en los PDF: solo la frase técnica «ocho pendientes» de la cola de contraseñas | Cerrado |
| DEF-12 | Carga de datos, 13-dic-2026 | Baja | seed:demo se detenía con EVALUATION_CLOSED al cargar la autoevaluación del proyecto | El script asignaba la clave de la evaluación después de cerrarla, y el trigger de inmutabilidad lo impidió | scripts/seed.mjs: clave asignada antes del cierre; carga completa en una transacción | seed:demo carga las evaluaciones #3 y #4; una segunda ejecución no duplica datos | Cerrado |
| DEF-13 | Ensayo de rendimiento, 13-dic-2026 | Media | npm run test:performance con 300 ítems y 5 sesiones: lista con mediana 2026,53 ms y máximo 2296,62 ms (límite RNF-04: 2000 ms) | El HTML de la lista pesa 489 KB y el navegador tarda en procesarlo (el servidor lo genera en unos 30 ms) | Se probó content-visibility en CSS: mediana 2532,05 ms, revertido. Propuesto: dividir la lista por proceso o cargar los formularios de evidencia bajo demanda | Lista real de 67 ítems: máximo 1095,88 ms (cumple). Lista de 300 ítems: máximo 2340,54 ms (no cumple) | Abierto |
| DEF-14 | Prueba de instalación, 13-dic-2026 | Baja | Ante errores esperados (restaurar sobre una carpeta con datos, copia alterada), backup y restore mostraban la traza interna de Node.js en lugar de un mensaje legible | Los scripts de mantenimiento no capturaban los errores | scripts/cli-errors.mjs incluido en backup, restore, migrate, seed, unlock y setup: una línea «Error: …»; traza completa con DEBUG=1 | restore sobre carpeta con datos: «Error: Destino debe estar vacío»; copia alterada: «Error: Respaldo incompleto o corrupto»; ambos con código 1 | Cerrado |
| DEF-15 | Prueba de instalación, 13-dic-2026 | Baja | En un equipo sin Brave, los recorridos de navegador fallaban hasta editar .env a mano | .env.example traía fija la ruta de Brave | .env.example con PLAYWRIGHT_EXECUTABLE_PATH vacío; npm run setup detecta Edge, Chrome o Brave y desactiva rutas inexistentes | Copia vacía: setup detectó Edge; npx playwright test: 2 aprobados | Cerrado |

DEF-12 muestra que las protecciones del historial funcionan: el trigger de la base rechazó modificar una evaluación cerrada, incluso desde un script de mantenimiento.

## Resumen

| Indicador | Valor |
| --- | --- |
| Defectos registrados | 15 |
| Cerrados / abiertos | 14 / 1 (93 % cerrados) |
| Por severidad: alta / media / baja | 5 / 6 / 4 |
| Detectados en desarrollo / en la revisión del 13-dic-2026 | 5 / 10 |
| Cerrados con prueba automatizada de regresión | 8 de 14 (DEF-06, DEF-08, DEF-11, DEF-12, DEF-14 y DEF-15 se verifican con comandos de comprobación) |
| Defectos de alta severidad abiertos | 0 |

En el informe técnico (sección «Autoevaluación del propio proyecto»), D1 corresponde a DEF-07, D2 a DEF-08, D3 a DEF-06, D4 a DEF-09, D5 a DEF-11 y D6 a DEF-13. DEF-10 y DEF-12 surgieron durante las propias correcciones. DEF-14 y DEF-15 se detectaron en la prueba de instalación registrada en prueba_instalacion.md.

| Registrado por | Rol | Fecha |
| --- | --- | --- |
| [Nombre] | PR, Programador | [fecha] |
| [Nombre] | GP, Gestor del proyecto (revisión) | [fecha] |
