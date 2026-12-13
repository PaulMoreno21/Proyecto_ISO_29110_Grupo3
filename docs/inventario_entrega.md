# Inventario de entrega — ISO-Guía 29110

Aplicación y entregables preparados. Se mantienen pendientes de aceptación normativa, humana y de portabilidad que no se resuelven por generar archivos. Consulta la matriz para cada RF/RNF y rúbrica.

## Acceso local preparado

URL: http://localhost:3000. Usuario docente: docente@iso-guia.local. Contraseña pública de demo: Demo-segura-29110! (solo demostración). Iniciar con npm start si la instancia ya no está activa. La configuración local está en .env excluido de Git; README explica generación de secreto e instalación desde cero.

## Siete entregables y rutas

| N.º | Producto | Rutas existentes/editables | Verificación y pendientes |
| --- | --- | --- | --- |
| 1 | Código completo preparado para GitHub | ../README.md; ../package.json; ../package-lock.json; ../src/; ../seed/; ../tests/; ../scripts/ | npm ci offline reproducido; repositorio Git local inicializado, sin commits inventados. Publicación remota e historial auténtico de los integrantes pendientes. |
| 2 | Sistema y despliegue | ../src/server.mjs; ../Dockerfile; ../compose.yaml; ../.env.example | Demo local funcional y Compose válido; motor Docker no disponible para build/up. |
| 3 | Informe técnico | informe_tecnico.md; ../entregables/informe_tecnico.pdf | Times New Roman real 12 pt, línea 18 pt, primera línea 36 pt; fuentes incrustadas. Diagramas/capturas reales. Identidades/fecha Moodle por completar. |
| 4 | Evidencias del Básico | ../evidencias/; ../entregables/evidencias_perfil_basico.zip; informe_pruebas.md y PDF | ZIP con manifiesto; actas, cambios, validación y aceptación como plantillas pendientes de participación real. |
| 5 | Manuales | manual_usuario.md; manual_tecnico.md; ../entregables/manual_usuario.pdf; ../entregables/manual_tecnico.pdf | Corresponden al sistema construido; instalación en segunda máquina pendiente. |
| 6 | Evaluación ficticia exportada | ../entregables/evaluacion_ejemplo.pdf; ../entregables/evaluacion_ejemplo.csv | Generados mediante autenticación/rutas HTTP reales; última evaluación de Andina Software Demo, con 80 ítems y 13 respondidos. Huella de payload y de archivo se distinguen. |
| 7 | Exposición de diez minutos | presentacion.json; guion_demostracion.md; ../entregables/presentacion.pptx; ../entregables/presentacion.pdf | 11 diapositivas, 600 segundos, tres puestos sin nombres ficticios. Asignación/ensayo/exposición reales pendientes. |

## Pruebas y comprobaciones ejecutadas

- Instalación inicial npm install y reproducción npm ci --offline --ignore-scripts --no-audit --no-fund --cache .npm-cache.
- npm test / node --test: 33 casos aprobados, cero fallos; cálculo y estados, bootstrap/roles/asignaciones, CSRF/origen, sesiones, catálogos/extensión, historial/cierre/corrección, cargas/reportes y copia/restore. Log real: ../artifacts/test-results/node-tests.tap.
- npm run test:e2e: dos recorridos aprobados en Brave/Playwright, incluidos teclado inicial y móvil. Resultado: ../artifacts/test-results/playwright.json.
- npm run test:performance: cinco sesiones, 20 ámbitos, 200 evaluaciones, 300 ítems por evaluación sintética y 200 archivos de 1 MiB; 50 cargas de ficha y 50 de lista, máximos 273,12/1494,44 ms. Ensayo local, no laboratorio.
- npm audit: cero vulnerabilidades reportadas en consulta final; registro ../artifacts/test-results/npm-audit.json.
- Exportación HTTP, ocho capturas reales, Mermaid SVG/PNG, generación PDF/PPTX/ZIP y apertura estructural con check:artifacts. Generación: ../entregables/generacion.json.
- Revisión visual de páginas renderizadas y fuentes incrustadas Times New Roman; referencias/editables conservados.
- docker compose config --quiet válido. docker info falló por endpoint Linux inexistente; contenedor no probado.
- verify:content falla de forma explícita por cotejo oficial Básico 2011 pendiente. verify:links registra bloqueo HTTP 403 de ISO y timeout universitario; no equivale a enlaces inexistentes.

## Pendientes que deben completar personalmente

1. Cotejar los 67 códigos/tareas, roles, productos y opcionalidad con el original oficial o acceso institucional autorizado de 2011. Fuente universitaria secundaria consultada e identificada; no reemplaza ese cotejo. Hasta entonces no declarar cobertura normativa exhaustiva ni máxima puntuación de listas.
2. Confirmar en navegador humano los enlaces oficiales y condiciones de acceso, especialmente la edición Entrada 2012 y las páginas que bloquean solicitudes automáticas.
3. Habilitar motor Docker y ejecutar build/up/salud, recreación de volumen y recuperación. Instalar siguiendo manual en otro equipo y registrar resultado.
4. Completar los tres nombres, roles efectivos, disponibilidad y fecha Moodle. Revisar enunciado/plan/requisitos con cliente/docente y registrar acuerdos reales.
5. Completar actas/cambios/validación/aceptación y firmas solamente cuando ocurran. No convertir plantillas en registros ficticios.
6. Realizar aportes Git auténticos, revisar secretos y publicar el repositorio remoto cuando corresponda. No se atribuyeron commits a los integrantes.
7. Ensayar y exponer durante diez minutos con participación real de los tres integrantes; validar recorrido con una persona nueva.

## Índice de archivos entregables y fuentes

Se excluyen dependencias instaladas, .env, datos privados, .git, cachés y previews temporales. Los reportes de revisión y sus entradas se conservan en egm/. Las fuentes tipográficas y el PDF universitario consultado temporalmente no se incluyen en el repositorio.

| Ruta relativa a raíz | Función |
| --- | --- |
| `.dockerignore` | Configuración o guía |
| `.env.example` | Configuración o guía |
| `.gitignore` | Configuración o guía |
| `Dockerfile` | Configuración o guía |
| `NOTICE.md` | Configuración o guía |
| `README.md` | Configuración o guía |
| `compose.yaml` | Configuración o guía |
| `docs/01_matriz_trazabilidad.md` | Documento editable |
| `docs/02_decisiones_pendientes.md` | Documento editable |
| `docs/03_registro_lectura_y_estado.md` | Documento editable |
| `docs/04_reglas_calculo_propuestas.md` | Documento editable |
| `docs/05_fuentes_normativas_iniciales.md` | Documento editable |
| `docs/06_hipotesis_para_revision.md` | Documento editable |
| `docs/07_capacidades_entorno.md` | Documento editable |
| `docs/08_acceso_perfil_basico_2011.md` | Documento editable |
| `docs/declaracion_ia.md` | Documento editable |
| `docs/guion_demostracion.md` | Documento editable |
| `docs/informe_pruebas.md` | Documento editable |
| `docs/informe_tecnico.md` | Documento editable |
| `docs/manual_tecnico.md` | Documento editable |
| `docs/manual_usuario.md` | Documento editable |
| `docs/referencias.md` | Documento editable |
| `entregables/README.md` | Producto generado o índice |
| `entregables/evaluacion_ejemplo.csv` | Producto generado o índice |
| `entregables/evaluacion_ejemplo.pdf` | Producto generado o índice |
| `entregables/evidencias_perfil_basico.zip` | Producto generado o índice |
| `entregables/generacion.json` | Producto generado o índice |
| `entregables/informe_pruebas.pdf` | Producto generado o índice |
| `entregables/informe_tecnico.pdf` | Producto generado o índice |
| `entregables/manual_tecnico.pdf` | Producto generado o índice |
| `entregables/manual_usuario.pdf` | Producto generado o índice |
| `entregables/presentacion.pdf` | Producto generado o índice |
| `entregables/presentacion.pptx` | Producto generado o índice |
| `evidencias/README.md` | Producto GP/IS o plantilla identificada |
| `evidencias/acta_aceptacion_plantilla.md` | Producto GP/IS o plantilla identificada |
| `evidencias/acta_reunion_plantilla.md` | Producto GP/IS o plantilla identificada |
| `evidencias/asignacion_roles.md` | Producto GP/IS o plantilla identificada |
| `evidencias/cronograma.md` | Producto GP/IS o plantilla identificada |
| `evidencias/enunciado_trabajo.md` | Producto GP/IS o plantilla identificada |
| `evidencias/plan_proyecto.md` | Producto GP/IS o plantilla identificada |
| `evidencias/registro_respaldo.md` | Producto GP/IS o plantilla identificada |
| `evidencias/reporte_avance.md` | Producto GP/IS o plantilla identificada |
| `evidencias/riesgos.md` | Producto GP/IS o plantilla identificada |
| `evidencias/solicitud_cambio_plantilla.md` | Producto GP/IS o plantilla identificada |
| `evidencias/validacion_requisitos_plantilla.md` | Producto GP/IS o plantilla identificada |
| `package-lock.json` | Configuración o guía |
| `package.json` | Configuración o guía |
| `playwright.config.mjs` | Configuración o guía |
| `scripts/backup.mjs` | Operación/generación |
| `scripts/bootstrap-admin.mjs` | Operación/generación |
| `scripts/capture-system.mjs` | Operación/generación |
| `scripts/check-artifacts.mjs` | Operación/generación |
| `scripts/export-example.mjs` | Operación/generación |
| `scripts/generate-deliverables.mjs` | Operación/generación |
| `scripts/generate-diagrams.mjs` | Operación/generación |
| `scripts/measure-performance.mjs` | Operación/generación |
| `scripts/migrate.mjs` | Operación/generación |
| `scripts/restore.mjs` | Operación/generación |
| `scripts/seed.mjs` | Operación/generación |
| `scripts/unlock.mjs` | Operación/generación |
| `scripts/verify-content.mjs` | Operación/generación |
| `scripts/verify-links.mjs` | Operación/generación |
| `seed/basic-task-index.json` | Contenido editable/demostración |
| `seed/catalog.json` | Contenido editable/demostración |
| `seed/demo.json` | Contenido editable/demostración |
| `seed/evidence/ejemplo_enunciado.md` | Contenido editable/demostración |
| `seed/evidence/ejemplo_prueba.md` | Contenido editable/demostración |
| `src/app.mjs` | Aplicación |
| `src/config.mjs` | Aplicación |
| `src/data/database.mjs` | Aplicación |
| `src/data/installation-lock.mjs` | Aplicación |
| `src/data/migrate.mjs` | Aplicación |
| `src/data/migrations/001_initial.sql` | Aplicación |
| `src/http/middleware.mjs` | Aplicación |
| `src/http/routes/admin.mjs` | Aplicación |
| `src/http/routes/auth.mjs` | Aplicación |
| `src/http/routes/catalog.mjs` | Aplicación |
| `src/http/routes/evaluations.mjs` | Aplicación |
| `src/http/routes/reports.mjs` | Aplicación |
| `src/http/routes/scopes.mjs` | Aplicación |
| `src/http/session-store.mjs` | Aplicación |
| `src/http/validation.mjs` | Aplicación |
| `src/public/app.css` | Aplicación |
| `src/public/charts.js` | Aplicación |
| `src/public/evaluation.js` | Aplicación |
| `src/repositories/catalog.mjs` | Aplicación |
| `src/repositories/evaluations.mjs` | Aplicación |
| `src/repositories/evidence.mjs` | Aplicación |
| `src/repositories/identity.mjs` | Aplicación |
| `src/repositories/operations.mjs` | Aplicación |
| `src/repositories/reports.mjs` | Aplicación |
| `src/server.mjs` | Aplicación |
| `src/services/auth.mjs` | Aplicación |
| `src/services/backup.mjs` | Aplicación |
| `src/services/catalog.mjs` | Aplicación |
| `src/services/compliance.mjs` | Aplicación |
| `src/services/dashboard.mjs` | Aplicación |
| `src/services/evaluations.mjs` | Aplicación |
| `src/services/evidence.mjs` | Aplicación |
| `src/services/reports.mjs` | Aplicación |
| `src/views/admin/catalog-form.ejs` | Aplicación |
| `src/views/admin/catalog.ejs` | Aplicación |
| `src/views/admin/index.ejs` | Aplicación |
| `src/views/admin/scope-form.ejs` | Aplicación |
| `src/views/admin/scopes.ejs` | Aplicación |
| `src/views/admin/user-form.ejs` | Aplicación |
| `src/views/admin/users.ejs` | Aplicación |
| `src/views/compare.ejs` | Aplicación |
| `src/views/dashboard.ejs` | Aplicación |
| `src/views/error.ejs` | Aplicación |
| `src/views/evaluation.ejs` | Aplicación |
| `src/views/history.ejs` | Aplicación |
| `src/views/library.ejs` | Aplicación |
| `src/views/login.ejs` | Aplicación |
| `src/views/map.ejs` | Aplicación |
| `src/views/norm.ejs` | Aplicación |
| `src/views/partials/footer.ejs` | Aplicación |
| `src/views/partials/header.ejs` | Aplicación |
| `src/views/partials/messages.ejs` | Aplicación |
| `src/views/scopes.ejs` | Aplicación |
| `tests/access.test.mjs` | Prueba ejecutable |
| `tests/catalog.test.mjs` | Prueba ejecutable |
| `tests/compliance.test.mjs` | Prueba ejecutable |
| `tests/evaluations.test.mjs` | Prueba ejecutable |
| `tests/evidence-reports.test.mjs` | Prueba ejecutable |
| `tests/helpers.mjs` | Prueba ejecutable |
| `tests/persistence-backup.test.mjs` | Prueba ejecutable |
| `tests/ui.spec.mjs` | Prueba ejecutable |

Diagramas: docs/diagramas/{arquitectura,modelo_datos,ciclo_evaluacion}.{mmd,svg,png}. Capturas: docs/capturas/{login,biblioteca,mapa,ficha,evaluacion,tablero,historial,administracion}.png y manifest.json. Revisiones independientes: docs/egm/revision_diseno/, revision_implementacion.md y revision_documentacion.md.
