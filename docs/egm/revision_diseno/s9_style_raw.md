# Resultado nativo Stage 9 — Style

Origen: respuesta final real de `/root/design_s9_style`. Se conserva íntegra a continuación.

Identidad: Style Goldfish, Stage9, Mode REVIEW; preset uninterrupted, una sola pasada, estrictamente de solo lectura. Persona leída íntegramente: `C:/Users/Admin/.codex/plugins/cache/egm/egm/0.2.0/agents/style.md`. Sin estándar adicional.

Alcance revisado: `docs/designs/iso-guia-29110.md`, líneas 494–836, exclusivamente. Lecturas de contexto: manifiesto de entradas; snapshots 02, 04 y 05; consulta parcial del texto extraído de la guía. Referencias externas consultadas únicamente mediante copias locales: manifiesto de `fuentes_web`, `01.txt` — motores de plantillas de Express — y `08.txt` — respaldo SQLite. No consulté snapshot 01, snapshots 03/06, otras lentes, memoria, historial ni web adicional. No escribí archivos ni ejecuté compilaciones o pruebas.

Resultado: cinco Nit; ningún Blocker ni Major. La ausencia de implementación y pruebas ejecutadas corresponde a la fase declarada y no constituye defecto.

**S9-T-1 — Nit — Estado temporal contradictorio del propio documento. Acción: CALIBRATE.**

Sección «Lista única de archivos», línea 766: «Crear al finalizar diseño […] destino propuesto, sujeto a la selección de guardado EGM». En cambio, la línea 834 afirma: «el destino final fue confirmado por el usuario». El snapshot 05 también registra ese destino como definitivo.

Efecto: el lector no puede determinar si guardar el diseño sigue siendo una acción pendiente o ya está completada. Además, la línea 498 presenta todos los archivos como inexistentes salvo los marcados Modificar, lo que incluye incorrectamente el documento que está leyendo.

Corrección editorial: cambiar la fila 766 a «Guardado final completado | `./docs/designs/iso-guia-29110.md` | Diseño aprobado guardado en el destino confirmado; revisión independiente pendiente». Ajustar la apertura a «Los archivos de implementación y entrega siguientes son previstos, salvo los marcados Modificar; el diseño final ya está guardado».

**S9-T-2 — Nit — Repetición del estado de aprobación y de pruebas pendientes. Acción: DROP de las repeticiones.**

Líneas 498, 810 y 834 vuelven a declarar aprobación, revisión pendiente y ausencia de pruebas; la tabla 826–832 ya concentra el estado por secciones.

Efecto: tres cierres editoriales repiten el mismo estado y obligan a sincronizarlo en varios lugares. La repetición no añade una decisión concreta.

Corrección editorial: conservar en 498 la distinción entre archivos previstos y trabajo ejecutado; conservar el registro de aprobaciones en la tabla 826–832; sustituir 810 por una referencia breve a esa tabla y eliminar de 834 la repetición de «No se han creado archivos de producción ni ejecutado pruebas del sistema». Mantener una única indicación vigente del próximo paso.

**S9-T-3 — Nit — Caveat sobre commits colocado en el párrafo de respaldos. Acción: DROP.**

Línea 770: «Los archivos de respaldo estarán fuera del directorio vivo y se identificarán mediante manifiesto; no contienen commits atribuidos artificialmente».

Efecto: la segunda proposición no determina qué respaldar, dónde guardarlo ni cómo validarlo. También mezcla integridad académica con el contrato de recuperación. La decisión pertinente sobre identidades Git ya figura en 808.

Corrección editorial: eliminar únicamente «no contienen commits atribuidos artificialmente». Mantener la ubicación externa y el manifiesto, y conservar la regla sobre identidades en 808.

**S9-T-4 — Nit — Denominadores y concurrencia ambiguos en la descripción del ensayo.**

Tabla «Casos y evidencia de verificación», línea 797: «Veinte ámbitos/doscientas evaluaciones, hasta trescientos ítems, cinco sesiones; al menos diez cargas de ficha y lista».

Efecto: «trescientos ítems» puede significar total de la base o cantidad por evaluación; «cinco sesiones» no establece si actúan simultáneamente; «diez cargas de ficha y lista» puede significar diez por pantalla o diez entre ambas. Los resultados quedarían descritos con unidades distintas según quien ejecute el ensayo.

Corrección editorial: explicitar las tres unidades con los valores realmente previstos: «20 ámbitos, 200 evaluaciones, hasta 300 ítems [por evaluación/en total], cinco sesiones [simultáneas/secuenciales] y al menos diez cargas [de cada pantalla/en total]». Resolver los corchetes con la decisión existente; la revisión editorial no introduce nuevos valores.

**S9-T-5 — Nit — Descripción equívoca del formulario de inicio de sesión.**

Lista de archivos, línea 670: «`./src/views/login.ejs` | Formulario autenticado con CSRF y mensajes genéricos».

Efecto: «formulario autenticado» sugiere que la pantalla requiere una sesión existente, mientras que 586 exceptúa expresamente el inicio de sesión del requisito de sesión. Se confunde el propósito del formulario con una condición de acceso.

Corrección editorial: «Formulario de inicio de sesión con protección CSRF y mensajes genéricos».

Los demás caveats operativos examinados se clasifican **KEEP**, sin reportarlos como defectos: respaldo con servicio detenido y destino controlado — 520–521 —; evidencia documental separada de suficiencia humana — 582 —; fallo de cobertura normativa y consecuencias visibles — 783 —; resultados locales separados de validación en laboratorio — 797 —; autorización de publicación externa — 808 —. Cada uno determina una acción o una decisión concreta. No identifiqué un caveat que requiera RELOCATE adicional.
