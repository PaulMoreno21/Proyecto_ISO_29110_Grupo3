# Stage 8 — Intermediate Zoom Out

Origen: respuesta final real de `/root/design_s8_zoom`. Se conserva íntegra a continuación; la etapa finalizó sin modificar el target.

Confirmo identidad: **Skeptical Architect / Zoom Out Goldfish nativo nuevo**, Mode **REVIEW**, Stage 8 Intermediate Zoom Out, preset **uninterrupted**. Actué estrictamente en solo lectura, sin modificar archivos, compilar, implementar, ejecutar pruebas ni consultar web adicional. No utilicé historial conversacional ni memoria externa.

Leí completas la persona `agents/zoom_out.md`, el estándar `resources/document_standards/zoom-out-standard.md` y el target `docs/designs/iso-guia-29110.md`, desde el inicio hasta «Drafted with EGM / Redactado con EGM»: 836 líneas de contenido, FeatureRange 1–493 y DetailedRange 494–fin. Comprobé el SHA-256 del target: `2c96d73571cc35a691105998fd35f578c8ca38e40273e2f4fa5bfd312e4086cb`, coincidente con la entrada indicada. Las recomendaciones de etapas anteriores siguen siendo recomendaciones; no se han aplicado al diseño.

**Lecturas de contexto realizadas**

- Completos: `entradas/manifest.json`, snapshots `02_concepts_brief.md`, `03_01_matriz_trazabilidad.md`, `04_04_reglas_calculo_propuestas.md`, `05_conciliacion_diseno.md`, `06_revision_concepto.md` y `guia_actividad_texto.txt`, con sus doce páginas.
- Completos: `zoom_out_report.md`, obligatorio para esta etapa, y los contextos adicionales `comprehension_report.md` y `critic_report.md`.
- Completo: `fuentes_web/manifest.json`.
- Secciones pertinentes de las copias autorizadas: `03.txt`, API síncrona de `DatabaseSync` y consultas parametrizadas; `04.txt`, MemoryStore, secreto, `touch` y almacenes compatibles, incluidos adaptadores SQLite; `05.txt`, recomendaciones y parámetros scrypt; `06.txt`, `crypto.scrypt`, asincronía y límite de memoria; `08.txt`, copia de archivos y API de respaldo. No leí íntegros estos textos extensos ni consulté `01.txt`, `02.txt` o `07.txt`: no fueron necesarios para los hallazgos de esta lente.

**Resultado**

El objetivo y la motivación son suficientes. La aplicación atiende directamente la actividad: consulta de contenido, evaluación trazable y entregables académicos. Las tres capas, un solo servicio, SQLite, páginas EJS, catálogo común y ámbitos independientes constituyen una arquitectura proporcionada. La copia por evaluación y el cierre inmutable responden a compromisos explícitos de conservación; no son extensiones especulativas.

No identifico un hallazgo nuevo de arquitectura, YAGNI o complejidad que deba sumarse a los ya abiertos. Persisten dos asuntos Major y una observación editorial ya registrada.

**S8-Z-1 — Major — Repetición de S5-Z-1 y S6-C-1: falta el comienzo del recorrido de instalación limpia**

- **Secciones/citas comprobables:** «Seguridad e inicio de sesión», línea 364: «La instalación de producción requerirá crear credenciales propias»; tabla de comandos, líneas 511–514: migración sin demostración, demostración explícita y arranque sin crear credenciales; «Secuencia de construcción y controles», primer grupo: «arrancar una instancia sin datos».
- **Razón:** el diseño describe administración autenticada y protege al último administrador, pero no contiene una operación accesible para crear el primero. Falta una conexión entre instalación y utilización del sistema. Resolverlo mediante pasos manuales sobre SQLite o recurriendo a demostración introduciría un desvío innecesario respecto del recorrido prometido.
- **Recomendación:** incorporar una inicialización local mínima del primer administrador, con entradas explícitas, reutilización del mismo servicio de hash, condición de habilitación y repetición segura. Comprobar instalación limpia sin demostración. Basta integrar este paso en los componentes existentes; no hace falta un asistente web, servicio de aprovisionamiento o sistema adicional de identidad.
- **Estado:** abierto anteriormente; no es un descubrimiento nuevo ni una corrección aplicada.

**S8-Z-2 — Major — Repetición de S7-D-1: el límite individual de evidencia no acota el conjunto persistente**

- **Secciones/citas comprobables:** «Ciclo de evaluación y conservación de evidencias», línea 327: «hasta 10 MiB por archivo y cinco evidencias por respuesta»; «Docker, datos y recuperación»: directorio persistente conjunto para base y evidencias; «Volumen, rendimiento y diagnósticos propuestos», línea 402: doscientas evaluaciones y hasta trescientos ítems por evaluación.
- **Razón:** límites por archivo y respuesta permiten crecimiento acumulado considerable. La conservación histórica impide resolverlo borrando archivos utilizados. El agotamiento del almacenamiento compartido afecta al recorrido central de respuestas y persistencia, además de a los adjuntos.
- **Recomendación:** cerrar el hallazgo con capacidad de despliegue documentada, presupuesto global de adjuntos, reserva operativa y rechazo comprensible antes de consumirla. Mantener intacta la historia. Para este alcance basta un control local proporcional: no se justifica introducir almacenamiento distribuido, deduplicación general o un servicio de cuotas.
- **Estado:** ya abierto en Stage 7; esta etapa confirma su consecuencia arquitectónica.

**S8-Z-3 — Nit — Repetición de los ajustes editoriales de Stage 7: antecedentes y aceptación activa aparecen mezclados**

- **Secciones/citas comprobables:** «Aceptación prevista de T-01» conserva «Para B, comprobar además…», y «Aceptación prevista de T-04» conserva «Si se elige B, probar además…», aunque ambas decisiones declaran elegida A. Varias introducciones anuncian que detalles «se decidirán» o «se enumerarán» más adelante, cuando el documento completo ya los contiene.
- **Razón:** un ejecutor debe separar manualmente antecedentes de obligaciones actuales. Añadir correcciones a este documento sin depurar esas referencias aumentaría ese coste de lectura.
- **Recomendación:** conservar las alternativas como antecedentes y expresar la aceptación vigente solo para A; sustituir anuncios futuros por referencias a las secciones presentes. Consolidar las aclaraciones repetidas de atribución sin perder el registro de decisiones.
- **Estado:** solapa S7-D-2/S7-S-1/S7-T-1, S7-T-2 y S7-T-3; no debe contarse otra vez como hallazgo nuevo.

**Reutilización verificada**

Realicé inventario con `rg --files` y búsqueda por extensiones de implementación/configuración, incluyendo archivos ocultos y excluyendo `.git` y las entradas/reportes EGM. No encontré una aplicación, utilidades, módulos de sesión, servicios de cálculo, generadores o scripts existentes que puedan sustituir componentes propuestos. Los archivos marcados Crear/Generar son trabajo previsto; su inexistencia no es un defecto.

Sí existen la matriz de trazabilidad, las reglas y casos de cálculo, el brief y los registros normativos. El diseño ya los reutiliza para aceptación y contenido, evitando reinventar reglas divergentes. La documentación autorizada enumera adaptadores de sesión SQLite de terceros, pero no demuestra compatibilidad con `node:sqlite` ni mantenimiento suficiente para imponer una sustitución del adaptador acotado previsto; no atribuyo un defecto de reutilización por esa sola lista.

La consolidación debería resolver los dos Major con cambios locales y depurar las repeticiones editoriales. Las dependencias reconocidas —fuente completa de 2011, capacidad humana y ensayos pendientes— siguen condicionando la aceptación; no justifican ampliar arquitectura ni declarar implementado lo que solo está planificado.

**Conteo de esta etapa:** 0 Blocker; 2 Major reiterados; 1 Nit reiterado agrupado; **0 hallazgos nuevos**.
