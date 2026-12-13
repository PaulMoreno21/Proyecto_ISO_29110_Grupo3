# ISO-Guía 29110: matriz de trazabilidad de implementación

Fuente principal: PDF de actividad de doce páginas. Esta versión sustituye destinos hipotéticos por rutas reales. Una prueba técnica aprobada no acredita aceptación docente ni participación humana.

## Requisitos y evidencias actuales

| Requisito | Criterio | Implementación real | Verificación | Evidencia | Estado y límites |
| --- | --- | --- | --- | --- | --- |
| RF-01 | 14 partes agrupadas, índice y buscador | `src/repositories/catalog.mjs`; `src/views/library.ejs` | `tests/ui.spec.mjs`; `tests/catalog.test.mjs` | `docs/capturas/biblioteca.png` | Implementado; agrupación por propósito y filtros por tipo/perfil |
| RF-02 | Fichas propias y citadas | `seed/catalog.json`; `src/views/norm.ejs` | `Revisión de las 14 fichas`; `tests/ui.spec.mjs` | `docs/referencias.md`; `docs/capturas/ficha.png` | Implementado; contenido de apoyo no equivale a texto normativo |
| RF-03 | Mapa con enlaces a fichas | `src/views/map.ejs` | `tests/ui.spec.mjs` | `docs/capturas/mapa.png` | Implementado y recorrido probado |
| RF-04 | Acceso oficial y tipo de acceso | `seed/catalog.json`; `src/views/norm.ejs`; `scripts/verify-links.mjs` | `Verificación web y HTTP fechada` | `docs/referencias.md`; `docs/05_fuentes_normativas_iniciales.md` | Botones implementados; HTTP automático bloqueado por ISO, condiciones históricas y una edición con acceso por confirmar |
| RF-05 | Ámbito, tamaño y perfil objetivo | `src/http/routes/admin.mjs`; `src/repositories/identity.mjs` | `tests/catalog.test.mjs`; `tests/access.test.mjs` | `docs/manual_usuario.md` | Implementado y probado |
| RF-06 | Listas por proceso/actividad/tarea | `seed/catalog.json`; `seed/basic-task-index.json`; `src/services/evaluations.mjs` | `scripts/verify-content.mjs`; `tests/evaluations.test.mjs` | `docs/08_acceso_perfil_basico_2011.md` | Parcial en contenido: 13 mínimos + 67 entradas secundarias provisionales; falta cotejo oficial completo de 2011 |
| RF-07 | Cuatro respuestas válidas | `src/services/evaluations.mjs`; `src/public/evaluation.js` | `tests/evaluations.test.mjs`; `tests/ui.spec.mjs` | `docs/capturas/evaluacion.png` | Implementado y probado |
| RF-08 | Evidencia/responsable/fecha/observación | `src/services/evidence.mjs`; `src/http/routes/evaluations.mjs` | `tests/evidence-reports.test.mjs` | `docs/manual_usuario.md`; `seed/evidence/` | Implementado y probado; ejemplos ficticios |
| RF-09 | Cálculo por norma/proceso/ámbito | `src/services/compliance.mjs`; `src/services/dashboard.mjs` | `tests/compliance.test.mjs`; `tests/evaluations.test.mjs` | `docs/04_reglas_calculo_propuestas.md` | Implementado; agregación ponderada por familia |
| RF-10 | Estados exactos y excepciones | `src/services/compliance.mjs` | `tests/compliance.test.mjs` | `docs/informe_pruebas.md` | Implementado y probado |
| RF-11 | Tablero e indicadores | `src/services/dashboard.mjs`; `src/views/dashboard.ejs`; `src/public/charts.js` | `tests/ui.spec.mjs`; `tests/catalog.test.mjs` | `docs/capturas/tablero.png` | Implementado y probado |
| RF-12 | Brechas P/NC y acciones | `src/services/dashboard.mjs`; `src/views/evaluation.ejs` | `tests/ui.spec.mjs`; `tests/evaluations.test.mjs` | `entregables/evaluacion_ejemplo.csv` | Implementado y probado |
| RF-13 | Exportar PDF/hoja de cálculo | `src/services/reports.mjs`; `src/http/routes/reports.mjs` | `tests/evidence-reports.test.mjs`; `scripts/export-example.mjs` | `entregables/evaluacion_ejemplo.pdf`; `entregables/evaluacion_ejemplo.csv` | Implementado; exportación HTTP real |
| RF-14 | Historial, comparación y copias | `src/services/evaluations.mjs`; `src/repositories/evaluations.mjs`; `src/views/compare.ejs` | `tests/evaluations.test.mjs`; `tests/persistence-backup.test.mjs` | `docs/capturas/historial.png` | Implementado y probado |
| RF-15 | Administrar contenido/usuarios por rol | `src/http/routes/admin.mjs`; `src/services/catalog.mjs`; `src/services/auth.mjs` | `tests/catalog.test.mjs`; `tests/access.test.mjs` | `docs/capturas/administracion.png` | Implementado y probado |
| RNF-01 | Responder en menos de tres clics desde ficha | `src/views/norm.ejs`; `src/public/evaluation.js` | `tests/ui.spec.mjs` | `docs/manual_usuario.md` | Recorrido técnico de dos acciones; validación con usuario nuevo pendiente |
| RNF-02 | Persistir al cerrar/reabrir | `src/data/database.mjs`; `src/services/backup.mjs` | `tests/persistence-backup.test.mjs` | `docs/informe_pruebas.md` | Persistencia/restore local probado; reinicio de servidor local realizado |
| RNF-03 | Hash seguro y permisos | `src/services/auth.mjs`; `src/http/session-store.mjs`; `src/http/middleware.mjs` | `tests/access.test.mjs`; `tests/evidence-reports.test.mjs` | `docs/egm/revision_implementacion.md` | Implementado y probado; scrypt, CSRF, origen y roles/asignaciones |
| RNF-04 | Ficha/lista bajo 2 s en laboratorio | `scripts/measure-performance.mjs` | `Ensayo 20 ámbitos/200 evaluaciones/300 ítems/5 sesiones` | `docs/informe_pruebas.md` | Local: ficha máx. 273,12 ms; lista máx. 1494,44 ms. Laboratorio pendiente |
| RNF-05 | Git/README/mantenibilidad | `README.md`; `package-lock.json`; `src/ por capas` | `npm ci y pruebas`; `revisión de repositorio` | `docs/manual_tecnico.md` | Código y documentación preparados; aportes reales de los tres integrantes y remoto GitHub pendientes |
| RNF-06 | Instalación en otro equipo | `Dockerfile`; `compose.yaml`; `README.md` | `docker compose config --quiet`; `procedimiento reproducible` | `docs/manual_tecnico.md` | Configuración válida; motor Docker y segunda máquina no ensayados |
| RNF-07 | Contraste, texto alternativo y teclado | `src/public/app.css`; `src/views/partials/header.ejs`; `src/views/dashboard.ejs` | `tests/ui.spec.mjs y revisión visual` | `docs/manual_usuario.md` | Foco, salto, controles/alternativas y móvil probados; auditoría completa/ensayo humano pendientes |

## Rúbrica y aceptación

| Criterio | Peso | Implementación / prueba / evidencia | Límite de aceptación |
| --- | --- | --- | --- |
| Biblioteca/fichas M1–M2 | 20 % | RF-01–03; seed/catalog.json; UI y capturas | Revisión editorial humana pendiente |
| Acceso M3 | 10 % | RF-04; fuentes oficiales, tipos y registros de consulta | ISO bloquea consulta HTTP automatizada; repetir en navegador humano antes de entrega |
| Listas M4 | 20 % | RF-05–08; 145 ítems, cuatro valores y evidencias | Cotejo oficial exhaustivo Básico 2011 pendiente |
| Tablero M5 | 15 % | RF-09–12; cálculo exacto y pruebas de frontera | Autoevaluación académica, no certificación |
| Reportes/admin M6–M7 | 10 % | RF-13–15; PDF/CSV HTTP, roles y extensibilidad probada | Validación docente pendiente |
| Calidad técnica | 10 % | Capas, 33 pruebas Node, 2 recorridos, README/lock y scripts | Docker/otra máquina y contribuciones Git reales pendientes |
| Evidencias ISO/IEC 29110 | 10 % | evidencias/ y docs/informe_pruebas.md | Actas, roles, validación y firmas requieren personas reales |
| Presentación | 5 % | 11 diapositivas PPTX/PDF y guion 600 s/tres puestos | Nombres, ensayo y exposición reales pendientes |

## Tabla 6 y mínimos de Tabla 7

`seed/catalog.json` contiene las catorce partes y la enmienda enlazada dentro de 3-2, sin contar una decimoquinta parte. El Básico contiene 80 ítems: trece mínimos con IDs BAS-MIN-01…13 y 67 entradas provisionales GP/IS (fuente secundaria, no equivalencia oficial). Cada otra parte contiene cinco ítems propios. `seed/basic-task-index.json` mantiene cobertura oficial completa en false y mappings no verificados. `npm run verify:content` falla mientras persista esa dependencia.

## Siete entregables

| Entregable | Fuentes/rutas | Verificación y pendientes |
| --- | --- | --- |
| 1 Código | src/, seed/, tests/, scripts/, package.json/lock, README.md | npm ci y pruebas; remoto y commits auténticos del equipo pendientes |
| 2 Sistema | Node/SQLite, .env.example, Dockerfile, compose.yaml | Demo local funcional; motor Docker no disponible |
| 3 Informe | docs/informe_tecnico.md; entregables/informe_tecnico.pdf | Generación con Times New Roman real; revisión humana final |
| 4 Evidencias | evidencias/; entregables/evidencias_perfil_basico.zip | Plantillas humanas identificadas; no hay firmas ficticias |
| 5 Manuales | docs/manual_usuario.md; docs/manual_tecnico.md y PDF en entregables/ | Pantallas/procedimientos reales; segunda máquina pendiente |
| 6 Exportación | entregables/evaluacion_ejemplo.pdf y .csv | Función HTTP real; entidad ficticia identificada |
| 7 Presentación | docs/presentacion.json; docs/guion_demostracion.md; entregables/presentacion.pptx y .pdf | 11 diapositivas/600 s, tres puestos; participación real pendiente |
