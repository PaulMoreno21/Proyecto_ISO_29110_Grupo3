# ISO-Guía 29110: matriz de trazabilidad de implementación

Fuente: guía de la actividad (12 páginas). Relaciona cada requisito y criterio de la rúbrica con su implementación, su verificación y su evidencia.

## Requisitos y evidencias actuales

| Requisito | Criterio | Implementación real | Verificación | Evidencia | Estado y límites |
| --- | --- | --- | --- | --- | --- |
| RF-01 | 14 partes agrupadas, índice y buscador | `src/repositories/catalog.mjs`; `src/views/library.ejs` | `tests/ui.spec.mjs`; `tests/catalog.test.mjs` | `docs/capturas/biblioteca.png` | Implementado; agrupación por propósito y filtros por tipo/perfil |
| RF-02 | Fichas propias y citadas | `seed/catalog.json`; `src/views/norm.ejs` | `Revisión de las 14 fichas`; `tests/ui.spec.mjs` | `docs/referencias.md`; `docs/capturas/ficha.png` | Implementado; introducción propia con fuente citada |
| RF-03 | Mapa con enlaces a fichas | `src/views/map.ejs` | `tests/ui.spec.mjs` | `docs/capturas/mapa.png` | Implementado y recorrido probado |
| RF-04 | Acceso oficial y tipo de acceso | `seed/catalog.json`; `src/views/norm.ejs`; `scripts/verify-links.mjs` | `Verificación manual en navegador del 13-dic-2026 (14 partes en IEC Webstore)`; `npm run verify:links` | `docs/referencias.md`; `docs/capturas/ficha.png` | Implementado; enlace oficial, ficha verificada, tipo de acceso y fecha en cada ficha; 5 gratuitas y 9 de pago |
| RF-05 | Ámbito, tamaño y perfil objetivo | `src/http/routes/admin.mjs`; `src/repositories/identity.mjs` | `tests/catalog.test.mjs`; `tests/access.test.mjs` | `docs/manual_usuario.md` | Implementado y probado |
| RF-06 | Listas por proceso/actividad/tarea y modo por norma | `seed/catalog.json`; `src/services/evaluations.mjs`; `src/services/norm-reviews.mjs` | `scripts/verify-content.mjs`; la rama incluye pruebas de inicio y paginación, pero no una prueba específica de la nueva revisión | `docs/manual_usuario.md`; `seed/basic-task-index.json` | Implementado: 4 guías de perfil evaluables; las otras 10 partes son revisables. Básico con 67 tareas GP/IS y 13 mínimos integrados; otros perfiles con 5 ítems académicos por guía |
| RF-07 | C/P/NC/NA en normas evaluables; marca revisado/pendiente en normas revisables | `src/services/evaluations.mjs`; `src/services/norm-reviews.mjs`; `src/public/evaluation.js` | `tests/evaluations.test.mjs`; `tests/ui.spec.mjs`; sin caso específico de revisión documental en la suite actual | `docs/manual_usuario.md`; esquema actual `docs/diagramas/modos_evaluacion.png`; captura de evaluación histórica | Implementado; hace falta validar los modos con pruebas y capturas actuales |
| RF-08 | Evidencia/responsable/fecha/observación para respuestas evaluables | `src/services/evidence.mjs`; `src/http/routes/evaluations.mjs` | `tests/evidence-reports.test.mjs` | `docs/manual_usuario.md`; `seed/evidence/` | Implementado y probado para evaluación; las listas revisables registran responsable y fecha de la marca |
| RF-09 | Cálculo evaluable por norma/proceso/ámbito y avance de revisión separado | `src/services/compliance.mjs`; `src/services/dashboard.mjs` | `tests/compliance.test.mjs`; `tests/evaluations.test.mjs`; falta una prueba específica que asegure que el avance revisable no afecta el puntaje | `docs/informe_tecnico.md` | Implementado; agregación ponderada por familia; lo revisable se informa aparte |
| RF-10 | Estados exactos y excepciones | `src/services/compliance.mjs` | `tests/compliance.test.mjs` | `docs/informe_pruebas.md` | Implementado y probado |
| RF-11 | Tablero con cumplimiento evaluable y revisión documental independiente | `src/services/dashboard.mjs`; `src/views/dashboard.ejs`; `src/public/charts.js` | `tests/ui.spec.mjs`; aún sin caso específico para la separación de métricas | `docs/diagramas/modos_evaluacion.png`; captura de tablero histórica | Implementado; verde para evaluables y azul para revisables; verificar la separación con la suite y una captura actual antes de declarar el cierre de pruebas |
| RF-12 | Brechas P/NC y acciones de mejora solo en evaluaciones | `src/services/dashboard.mjs`; `src/views/evaluation.ejs` | `tests/ui.spec.mjs`; `tests/evaluations.test.mjs` | `entregables/evaluacion_ejemplo.csv` | Implementado y probado en evaluación; las revisiones no producen brechas |
| RF-13 | Exportar PDF/hoja de cálculo | `src/services/reports.mjs`; `src/http/routes/reports.mjs` | `tests/evidence-reports.test.mjs`; `scripts/export-example.mjs` | `entregables/evaluacion_ejemplo.pdf`; `entregables/evaluacion_ejemplo.csv` | Implementado; exportación HTTP real |
| RF-14 | Historial y comparación de evaluaciones evaluables | `src/services/evaluations.mjs`; `src/repositories/evaluations.mjs`; `src/views/compare.ejs`; `src/http/routes/scopes.mjs` | `tests/evaluations.test.mjs`; `tests/persistence-backup.test.mjs`; `tests/format.test.mjs` | `docs/capturas/historial.png` | Implementado; las listas revisables se excluyen de la comparación |
| RF-15 | Administrar contenido/usuarios por rol | `src/http/routes/admin.mjs`; `src/services/catalog.mjs`; `src/services/auth.mjs` | `tests/catalog.test.mjs`; `tests/access.test.mjs` | `docs/capturas/administracion.png` | Implementado y probado |
| RNF-01 | Responder en menos de tres clics desde ficha | `src/views/norm.ejs`; `src/public/evaluation.js` | `tests/ui.spec.mjs`; `tests/format.test.mjs` | `docs/manual_usuario.md`; `docs/informe_pruebas.md` | Implementado: dos clics desde la ficha (abrir evaluación y marcar); lista compacta de 15 ítems por página; fechas, ciclo y porcentajes en español (revisión de usabilidad del 15-dic-2026) |
| RNF-02 | Persistir al cerrar/reabrir | `src/data/database.mjs`; `src/services/backup.mjs` | `tests/persistence-backup.test.mjs`; `evidencias/prueba_instalacion.md` | `docs/informe_pruebas.md` | Implementado y probado; respaldo real del 13-dic-2026 restaurado con los mismos conteos e integridad ok |
| RNF-03 | Hash seguro y permisos | `src/services/auth.mjs`; `src/http/session-store.mjs`; `src/http/middleware.mjs` | `tests/access.test.mjs`; `tests/evidence-reports.test.mjs` | `docs/informe_pruebas.md` | Implementado y probado; scrypt, CSRF, origen y roles/asignaciones |
| RNF-04 | Ficha/lista bajo 2 s en laboratorio | `scripts/measure-performance.mjs`; `src/http/pagination.mjs` | `Ensayo 20 ámbitos/200 evaluaciones/300 ítems/5 sesiones` | `docs/informe_pruebas.md`; `docs/mediciones/rendimiento_lista_300_paginada.json` | Cumple: con la lista paginada, 300 ítems dan máx. 559 ms (15-dic-2026); antes de paginar, máx. 2341 ms (DEF-13, cerrado) |
| RNF-05 | Git/README/mantenibilidad | `README.md`; `package-lock.json`; `src/ por capas` | `npm ci y pruebas`; `revisión de repositorio` | `docs/manual_tecnico.md` | Implementado: repositorio Git, README, manuales y comentarios |
| RNF-06 | Instalación en otro equipo | `Dockerfile`; `compose.yaml`; `README.md`; `installer/windows` | `docker compose config --quiet`; `npm run setup`; `npm run test:installer:windows`; `evidencias/prueba_instalacion.md`; `evidencias/prueba_instalador_windows.md` | `docs/manual_tecnico.md`; `docs/instalador_windows.md` | Probado el 13-dic-2026: instalación en 3 comandos desde una copia vacía y contenedor Docker «healthy» con datos conservados. 15-dic-2026: instalador para Windows sin Node.js ni Docker, 10 comprobaciones aprobadas |
| RNF-07 | Contraste, texto alternativo y teclado | `src/public/app.css`; `src/views/partials/header.ejs`; `src/views/dashboard.ejs` | `tests/ui.spec.mjs y revisión visual` | `docs/manual_usuario.md` | Implementado: foco visible, salto al contenido, textos alternativos y vista móvil |

## Rúbrica

| Criterio | Peso | Implementación, prueba y evidencia |
| --- | --- | --- |
| Biblioteca/fichas M1–M2 | 20 % | RF-01–03; 14 partes en seed/catalog.json; biblioteca, mapa y fichas con fuentes |
| Acceso M3 | 10 % | RF-04; botón por ficha, tipo de acceso y fecha de comprobación |
| Listas M4 | 20 % | RF-05–08; 132 ítems, cuatro valores de respuesta y evidencias por ítem |
| Tablero M5 | 15 % | RF-09–12; fórmula de la guía, estados automáticos, gráficos y brechas |
| Reportes/admin M6–M7 | 10 % | RF-13–15; PDF/CSV, CRUD de contenido y usuarios por rol |
| Calidad técnica | 10 % | Tres capas, resultados de 40 pruebas automatizadas y 5 recorridos E2E medidos el 15-dic-2026, README e instalador para Windows. La nueva lógica de revisión/secuencia requiere pruebas en la rama vigente |
| Evidencias ISO/IEC 29110 | 10 % | Carpeta evidencias/ e informe de pruebas |
| Presentación | 5 % | Presentación PPTX/PDF y guion de 10 minutos |

## Tabla 6 y mínimos de Tabla 7

`seed/catalog.json` contiene las catorce partes de la Tabla 6; la enmienda 1:2025 se enlaza dentro de la Parte 3-2. El Perfil Básico evaluable contiene 67 ítems, uno por cada tarea GP (26) e IS (41). Los trece mínimos de la Tabla 7 están integrados en sus tareas equivalentes; la correspondencia está en `seed/basic-task-index.json`. Las otras tres guías de perfil son evaluables con cinco ítems académicos cada una, no una lista completa de todas las tareas oficiales. Las diez partes informativas restantes son revisables con cinco puntos cada una, sin impacto en puntajes, brechas ni comparaciones.

## Siete entregables

| Entregable | Fuentes y rutas |
| --- | --- |
| 1 Código | src/, seed/, tests/, scripts/, package.json, README.md |
| 2 Sistema | Node.js/SQLite, .env.example, Dockerfile, compose.yaml |
| 3 Informe técnico | docs/informe_tecnico.md; entregables/informe_tecnico.pdf |
| 4 Evidencias | evidencias/; entregables/evidencias_perfil_basico.zip |
| 5 Manuales | docs/manual_usuario.md; docs/manual_tecnico.md y sus PDF en entregables/ |
| 6 Reporte de ejemplo | entregables/evaluacion_ejemplo.pdf y .csv |
| 7 Presentación | docs/presentacion.json; docs/guion_demostracion.md (10 minutos); docs/guion_defensa_detallado.md (versión extendida); entregables/presentacion.pptx y .pdf |
