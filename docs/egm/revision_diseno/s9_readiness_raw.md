# Resultado nativo Stage 9 — Implementation Readiness

Origen: respuesta final real de `/root/design_s9_readiness`. Se conserva íntegra a continuación.

Identidad: `/root/design_s9_readiness`, Goldfish nativo, lente **Implementation Readiness**, Stage 9. Modo **REVIEW**, preset **uninterrupted**, revisión única y estrictamente de lectura.

Persona leída íntegramente: `C:/Users/Admin/.codex/plugins/cache/egm/egm/0.2.0/agents/implementation_readiness.md`.

Estándar leído íntegramente: `C:/Users/Admin/.codex/plugins/cache/egm/egm/0.2.0/resources/document_standards/implementation-readiness-standard.md`.

Documento evaluado: `C:/Users/Admin/Downloads/Proyecto_Aseguramiento/docs/designs/iso-guia-29110.md`. Rango evaluado íntegro: **494–836, hasta fin de archivo**. La línea 837 indicada por el manifiesto no contiene contenido adicional. El FeatureRange no se evaluó como plan de implementación.

Contexto efectivamente consultado:

- `docs/egm/revision_diseno/entradas/manifest.json`, completo.
- Snapshots `02_concepts_brief.md`, `03_01_matriz_trazabilidad.md`, `04_04_reglas_calculo_propuestas.md`, `05_conciliacion_diseno.md` y `06_revision_concepto.md`. Se consultaron como antecedentes autorizados, sin importar sus hallazgos como resultados de esta revisión.
- `guia_actividad_texto.txt`, las doce páginas de la fuente principal.
- El documento objetivo fue solicitado inicialmente completo; esa salida quedó truncada. Después se releyó íntegro el rango 494–836 y se consultaron explícitamente las líneas 271–465 para entender decisiones históricas, seguridad y operación. No se usó snapshot01.
- `fuentes_web/manifest.json`, completo. De las copias oficiales locales: `03.txt`, líneas 201–279; `04.txt`, 226–276 y 385–428; `05.txt`, 74–82; `06.txt`, 4454–4490; `07.txt`, 11–30; `08.txt`, 34–72. Adicionalmente se localizaron términos relevantes mediante búsquedas en esos seis textos. No se consultaron `01.txt` ni `02.txt`, porque la comparación Express/React no requería revisión adicional para estos hallazgos.

No se consultó web adicional, memoria, historial ni reportes nuevos de otras lentes. No se escribieron archivos, implementó código, compiló ni ejecutaron pruebas. La ausencia de los archivos futuros no se considera defecto.

**Resultado: el plan todavía no cumple la regla de cero decisiones. Se identifican 9 Major; 0 Blocker y 0 Nit.**

### S9-R-1 — Major — Falta el procedimiento para crear el primer administrador

**Sección:** Entorno, dependencias y comandos; rutas administrativas; secuencia de construcción.

**Cita comprobable:** línea 514: «no reiniciar la base ni crear credenciales por defecto». Línea adicional 776: «Crear el esquema y arrancar una instancia sin datos […] No inicializar producción con cuentas demo».

Los únicos mecanismos descritos para crear usuarios son `seed:demo` y las rutas administrativas protegidas. El contexto técnico distingue correctamente credenciales propias de producción, pero no concreta cómo crearlas. Una instalación limpia sin usuarios no puede autenticarse para acceder a `/admin/users`.

**Impacto:** el implementador debe diseñar un comando, procedimiento interactivo o mecanismo de arranque para producir una instalación utilizable.

**Cambio concreto recomendado:** incorporar al plan el mecanismo elegido por el autor para inicializar el primer administrador, con comando o interfaz exacta, variables necesarias, validaciones, comportamiento cuando ya existe uno, archivos afectados y caso de aceptación de una instalación limpia sin demostración.

### S9-R-2 — Major — Los JSON históricos se exigen, pero sus estructuras no están definidas

**Sección:** Contrato del esquema persistente; contratos de servicios; emisión de reportes.

**Cita comprobable:** línea 546: «Copias JSON validadas con estructura conocida». Línea adicional 552: «payload_json, payload_sha256. Datos suficientes para reproducir el contenido emitido».

El plan nombra `scope_snapshot`, `norm_snapshot`, `content_verification`, `closed_result`, `payload_json` y `rule_version`, pero no establece sus estructuras, campos obligatorios, tipos, valores iniciales ni representación de resultados no calculables. Tampoco determina qué datos del actor deben quedar copiados para que el responsable histórico no cambie al editar su usuario.

El contexto enumera información que debe preservarse, pero no proporciona el contrato concreto al que alude «estructura conocida».

**Impacto:** servicios, almacenamiento, vistas y generadores pueden implementar representaciones incompatibles. La reproducción histórica y su huella dependen de decisiones que todavía tendría que tomar quien programe.

**Cambio concreto recomendado:** añadir esquemas completos y ejemplos mínimos para esos documentos JSON, identificador inicial de reglas y contrato de serialización usado para calcular/verificar la huella. Incorporar casos que modifiquen usuario, ámbito y catálogo después de emitir un reporte y verifiquen los campos históricos esperados.

### S9-R-3 — Major — El esquema editorial y los archivos de semilla dejan dominios e identidades por decidir

**Sección:** Contrato del esquema persistente; lista única de archivos; secuencia de construcción.

**Cita comprobable:** línea 538: «document_type […] access_type […] verification_status». Línea adicional 783: «Su contrato incluye […] `minimum_items` y `mappings` de código de tarea a identificadores de ítem».

No se especifican los dominios de `document_type`, `access_type`, `verification_status`, `kind` o `relation_type`, ni la estructura de `catalog.json`, `demo.json`, `minimum_items` y `mappings`. La importación idempotente exige códigos estables, pero no documenta las claves de resolución para apartados/perfiles/enlaces ni qué ocurre cuando una segunda importación encuentra un registro cambiado, archivado o editado desde administración.

No se exige redactar aquí las tareas normativas todavía no verificadas: el vacío es el formato y la política de importación que permitirán almacenarlas después.

**Impacto:** el esquema, los formularios, las semillas y `verify:content` pueden adoptar convenciones distintas; repetir una importación puede sobrescribir ediciones administrativas o producir relaciones ambiguas.

**Cambio concreto recomendado:** definir formatos y ejemplos de las tres semillas, dominios editoriales, claves naturales de importación y política de actualización/conflicto. Especificar pruebas de importación repetida y de importación posterior a una edición administrativa.

### S9-R-4 — Major — Los contratos HTTP aún no permiten implementar cliente y servidor sin acordar detalles adicionales

**Sección:** Contratos de servicios y errores; rutas y validación de solicitudes.

**Cita comprobable:** línea 578: «solicitudes JSON reciben código estable y mensaje». Línea adicional 601: «Guardar respuesta/observación/acción; actor con edición y borrador vigente».

Se fijan rutas y categorías HTTP, pero faltan los cuerpos y respuestas concretos de las mutaciones: nombres y tipos de campos, obligatoriedad de responsable/fecha, representación de `write_version`, respuesta de guardado con nueva revisión, envelope de error y códigos estables. `attach` y `close` necesitan revisión; retirar evidencia no tiene contrato equivalente. Tampoco se define cómo distingue la misma ruta un enlace de una carga multipart.

El JavaScript progresivo y las vistas deben compartir exactamente esos contratos, incluidos errores recuperables y conflictos.

**Impacto:** el implementador debe diseñar el protocolo y decidir validaciones que afectan al recorrido rápido, la concurrencia y las pruebas HTTP.

**Cambio concreto recomendado:** añadir una tabla de solicitudes/respuestas por mutación, ejemplos JSON y formularios, campos obligatorios/opcionales, transportes admitidos, códigos de error y comportamiento de conflicto. Incluir explícitamente retirada de evidencia y devolución de la nueva revisión.

### S9-R-5 — Major — La administración no concreta cómo mantener la relación norma–perfil

**Sección:** Contrato del esquema persistente; rutas y validación.

**Cita comprobable:** línea 539: «`norm_profiles` | norm_id, profile_id; combinación única». Línea adicional 619: «`entity` se limita […] a families, profiles, norms, sections, items y links».

La relación muchos a muchos está prevista, y las fichas necesitan perfiles relacionados, pero no aparece como entidad administrativa ni se describe como parte del formulario de norma o perfil. No se determina cómo agregar, reemplazar o retirar asociaciones ni cómo validar que norma y perfil pertenecen a la misma familia.

**Impacto:** registrar contenido nuevo desde administración requiere que el desarrollador diseñe una operación adicional o deje sin mantenimiento una relación utilizada por las fichas.

**Cambio concreto recomendado:** documentar en qué formulario y solicitud se administra `norm_profiles`, formato de entrada, reglas de pertenencia y transacción de actualización. Añadir un caso que cree una familia, sus perfiles y una norma asociada únicamente por administración.

### S9-R-6 — Major — Falta el protocolo concreto entre archivo físico y transacción SQLite

**Sección:** Contratos de servicios y errores; cargas de evidencia; archivos de servicios.

**Cita comprobable:** línea 570: «Referencia persistida; limpiar temporal ante error». Línea adicional 621: «revalidar borrador/revisión antes de confirmar».

El resultado deseado está definido, pero no la secuencia para convertir el temporal en archivo permanente y registrar `files`/`evidence`. Una transacción SQLite no incluye por sí sola operaciones del sistema de archivos. Si se mueve primero y falla el commit queda un archivo huérfano; si se confirma primero y falla el movimiento queda una referencia sin archivo. Tampoco se indica cómo recuperar restos después de una interrupción del proceso.

**Impacto:** quien implemente debe elegir el protocolo de confirmación, compensación y recuperación de cargas; el caso de conflicto con cierre no basta para resolver los fallos de almacenamiento.

**Cambio concreto recomendado:** describir el orden de validación, movimiento, transacción y limpieza, y la política ante cada fallo o reinicio intermedio. Asignar esas acciones a los archivos existentes del inventario y agregar pruebas con fallos inyectados de movimiento, escritura y commit, con resultados esperados.

### S9-R-7 — Major — La exclusión de servicio activo en respaldo/restauración no tiene mecanismo definido

**Sección:** Entorno y comandos; operación y recuperación.

**Cita comprobable:** línea 520: «Con servicio detenido, copiar datos completos y generar manifiesto». Línea adicional 699: «rechazo de servicio activo».

No se define cómo servidor, migrador, importador y comandos de respaldo/restauración comprueban y mantienen exclusión sobre el mismo `DATA_DIR`. Comprobar únicamente un puerto o una marca inicial no garantiza que otro proceso no arranque durante la copia. El manifiesto tampoco tiene formato especificado para versión compatible, rutas incluidas y huellas.

La documentación oficial local de SQLite distingue explícitamente la copia coordinada de una copia de base abierta; no resuelve por sí sola la coordinación de los archivos de evidencia.

**Impacto:** el implementador debe elegir el mecanismo de mantenimiento y su política ante marcas obsoletas. Sin esa decisión, no puede garantizar el rechazo exigido ni la coherencia del conjunto restaurado.

**Cambio concreto recomendado:** fijar el protocolo de exclusión compartido, comportamiento ante otro proceso y cierre anormal, formato del manifiesto y verificaciones de compatibilidad. Añadir casos de arranque concurrente durante respaldo y de manifiesto/archivo incompatible o incompleto.

### S9-R-8 — Major — La generación de la presentación PDF y del ZIP exige una decisión de implementación pendiente

**Sección:** Herramientas de desarrollo; lista única de archivos; entregables.

**Cita comprobable:** línea 504: «`pptxgenjs` para presentación editable». Línea adicional 757: «`presentacion.pptx` y `presentacion.pdf` […] desde el mismo contenido de diapositivas». También línea 758: «`evidencias_perfil_basico.zip`».

La lista fija herramientas para PPTX y PDF, pero no determina si la presentación PDF se renderiza independientemente con PDFKit, se convierte desde PPTX o se produce mediante otra ruta. Tampoco define el mecanismo para crear el ZIP con las dependencias permitidas. El plan prohíbe incorporar dependencias adicionales por iniciativa propia y exige que estos productos se generen mediante el script previsto.

**Impacto:** el desarrollador debe escoger un renderizador/conversor, una dependencia o una implementación propia y decidir qué equivalencia visual se exige entre ambos formatos de presentación.

**Cambio concreto recomendado:** documentar el mecanismo autorizado para ambos productos, sus requisitos de entorno, entradas, tratamiento de fallos y archivos afectados. Establecer una comprobación de correspondencia entre diapositivas PPTX y PDF, y el contenido exacto incluido/excluido en el ZIP.

### S9-R-9 — Major — Los grupos de construcción no fijan estados ejecutables ni pruebas de salida suficientes

**Sección:** Secuencia de construcción y controles.

**Cita comprobable:** línea 774: «La secuencia ejecuta la lista anterior por grupos». Línea adicional 776: «configuración, aplicación, migración y sesión».

Los seis grupos identifican capacidades, pero no asignan los archivos del inventario a cada fase ni indican qué rutas, vistas y servicios deben quedar conectados al terminar cada una. Por ejemplo, la aplicación y composición de rutas se crean en la base, mientras sus servicios y vistas aparecen en grupos posteriores. No se define cómo mantener el arranque válido durante esa transición. La tabla de verificación final no establece comandos y resultados obligatorios de salida de cada fase.

**Impacto:** un ingeniero nuevo debe elegir dependencias de construcción, orden de conexión y criterio para continuar; las fases pueden terminar con importaciones incompletas o con capacidades que todavía no pueden probarse.

**Cambio concreto recomendado:** añadir para cada fase sus archivos concretos, dependencias previas, superficie ejecutable al finalizar y comandos/casos de salida con resultados esperados. Mantener explícita la excepción de cobertura normativa pendiente, separada de las comprobaciones técnicas que sí deben pasar para continuar.

Las fórmulas y los casos numéricos tienen una base concreta mediante el documento 04, y el inventario delimita ampliamente los archivos futuros. Los hallazgos anteriores se refieren a decisiones necesarias para construir y comprobar esa solución; no resuelven esas elecciones por el autor.
