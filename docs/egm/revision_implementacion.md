# Revisión independiente de implementación y resolución

Revisor nativo: /root/implementation_security_review, contexto nuevo fork_turns none, solo lectura. Leyó src, tests, scripts/seed.mjs, bootstrap-admin.mjs, unlock.mjs y diseño aprobado M01–M12. Ejecutó npm test: 29 casos aprobados en esa versión. Reproducciones adicionales mediante SQLite en memoria; sin red ni escritura de fuentes. La exclusión de instrucciones del host no está verificada.

## Hallazgos originales

1. P1 — SqliteSessionStore.set podía recrear un SID vencido/revocado si una petición antigua terminaba después de eliminar su fila. Reproducción: set → avanzar 30 min → get null → set tardío con actividad actualizada → get válido.
2. P1 — attachEvidence y alta/edición de usuario podían confirmar con actor capturado antes de recibir carga o esperar hash. Desactivar/cambiar a consultor durante la espera no se revalidaba contra users al confirmar.
3. P2 — Cambiar de norma un apartado raíz con hijos permitía dejar jerarquía incompatible y crear evaluación fallaba con Jerarquía de copia inválida.
4. P2 — Tablero sin query family sumaba todas las familias, aunque el selector mostraba una. Una familia nueva podía alterar el porcentaje visualmente atribuido a otra.

## Correcciones aplicadas

1. Tombstone de SID al destruir/vencer y rechazo en set/touch; cambio de contraseña revoca mediante el mismo estado persistido. Regresión de guardado tardío añadido en access.test.mjs.
2. Autorización consulta usuario vigente; el servicio/commit vuelve a comprobar actividad/rol. Regresión de desactivación y cambio de rol antes de adjuntar en evidence-reports.test.mjs.
3. Se rechaza trasladar un apartado con hijos entre normas; prueba por HTTP en catalog.test.mjs.
4. La ruta elige familia activa efectiva antes de invocar summarize; el servicio recibe esa familia. La selección y el resultado comparten contexto.

Suite posterior: 32 pruebas Node aprobadas, cero fallos. Ver artifacts/test-results/node-tests.tap y docs/informe_pruebas.md. Las correcciones de implementación están dentro del alcance previamente aprobado; no cambian las decisiones A ni la fórmula.
