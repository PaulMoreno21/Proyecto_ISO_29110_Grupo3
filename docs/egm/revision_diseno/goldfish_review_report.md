# Goldfish Annotated Review Report

Status: resolved

Decisi?n real: ?acepto todas?. Aplicadas 22 propuestas (12 Major y 10 Nit); 0 contestadas, escaladas, declinadas o sin atender en esta resoluci?n. Esto no certifica implementaci?n ni pruebas.

**Target:** `docs/designs/iso-guia-29110.md` (**full file**).

**FindingsList:** `consolidated_review_report.md`, M01–M12 y N01–N10. **Estado:** todas las propuestas aprobadas y aplicadas al dise?o. Las descripciones, motivos, citas y severidades del consolidado forman parte de cada entrada por referencia. No hay CONTEST, ESCALATE ni DECLINE: las 22 entradas se clasifican **PROPOSE FIX**. No se modifican T-01 a T-05, tecnología, fórmula ni alcance aprobados.

## Prioritized Findings & AI Suggestions

Cada bloque siguiente especifica el texto normativo que se añadirá al plan detallado, antes de «Lista única de archivos», salvo los reemplazos editoriales y de secuencia expresamente señalados. Los títulos M01–M12 se conservarán como identificadores de resolución. La aprobación permite aplicar exactamente estas concreciones y sincronizar estado/índices; no acredita implementación o pruebas.

### M01 [Zoom, Comprehension, Readiness, Codebase] — Severity: Major

- **Affected Scope:** Entorno/comandos, L511–514; Seguridad, L364.
- **Discrepancy Description:** No se define cómo crear el primer administrador sin demostración.
- **Rationale:** El alta administrativa requiere una cuenta previa; una instalación limpia queda sin acceso.
- **AI Suggestion:** PROPOSE FIX.
- **Justification:** Completar el arranque no altera permisos ni permite cuentas predeterminadas.
- **Proposed Edit:** Añadir `npm run admin:create -- --name NOMBRE --email CORREO`, implementado en `scripts/bootstrap-admin.mjs`. La contraseña se leerá por entrada estándar oculta si hay terminal; para ejecución no interactiva, por `BOOTSTRAP_ADMIN_PASSWORD`, nunca por argumento ni log. El comando valida nombre, correo y política scrypt del sistema, obtiene exclusión de instalación y comprueba dentro de una transacción que no existe administrador activo. Si existe, termina con error `ADMIN_ALREADY_EXISTS`, sin cambios. Inserta un admin activo, sin ámbitos ni datos ficticios; elimina la variable de contraseña del entorno del proceso después de leerla. Ante fallo no deja usuario parcial. Reutiliza `src/services/auth.mjs` y `src/repositories/identity.mjs`. Añadir comando, variable sin valor secreto a `.env.example`, instalación en README/manual técnico y prueba en `tests/access.test.mjs`: migración limpia → bootstrap → login → alta de usuario; segunda ejecución rechazada y hash persistido distinto de contraseña. La consola documentará el uso interactivo recomendado y el cuidado de no guardar la variable en archivos compartidos.

### M02 [Design, Zoom] — Severity: Major

- **Affected Scope:** Volumen L400–406 y Cargas L621.
- **Discrepancy Description:** Límite por archivo insuficiente para acotar almacenamiento acumulado.
- **Rationale:** Multiplicar límites por todo el volumen previsto puede superar ampliamente el disco.
- **AI Suggestion:** PROPOSE FIX.
- **Justification:** Una cuota y reserva concretas hacen comprobable la capacidad, conservando historia.
- **Proposed Edit:** Añadir configuración `EVIDENCE_QUOTA_BYTES=2147483648` (2 GiB de archivos permanentes, incluidos huérfanos), `MIN_FREE_DISK_BYTES=1073741824` (1 GiB libre) y `MAX_CONCURRENT_UPLOADS=2`. `src/services/evidence.mjs` reserva en memoria hasta 10 MiB por carga antes de aceptar el cuerpo; la instancia única impide reservas entre escritores distintos. Rechaza con 503 `UPLOAD_BUSY` si ambas plazas están ocupadas y con 507 `STORAGE_LIMIT` si bytes permanentes + reservas + tamaño máximo exceden cuota, o espacio libre menos reservas no conserva el mínimo. Comprobar de nuevo antes de confirmar, contabilizar el tamaño real al terminar y liberar toda reserva en éxito/error/desconexión. Si no se puede medir espacio, rechazar la carga con 503 `STORAGE_UNAVAILABLE`. Descargas y lectura siguen disponibles. No borrar evidencia histórica para liberar espacio. Instalación de demostración: al menos 5 GiB disponibles en el volumen; la capacidad real de historial depende de archivos reales, no de asumir que todos los ítems admiten cinco archivos llenos. Ensayo: 20 ámbitos, 200 evaluaciones, 300 ítems por evaluación y 200 archivos sintéticos de 1 MiB; probar además límites mediante cuota pequeña y reloj/medidor de disco inyectados en `tests/evidence-reports.test.mjs`. Permitir ampliar cuota por entorno y documentar migración de volumen/respaldo. Cola scrypt: dos trabajos activos y máximo ocho en espera; exceso 503 `AUTH_BUSY`, sin guardar contraseña en logs.

### M03 [Readiness] — Severity: Major

- **Affected Scope:** Esquema L546 y L552; servicios/reportes.
- **Discrepancy Description:** Estructuras históricas y serialización sin definir.
- **Rationale:** Persistencia, interfaz y reproducción necesitan el mismo contrato.
- **AI Suggestion:** PROPOSE FIX.
- **Justification:** Especificar los documentos copiados evita depender de entidades editables al reproducir.
- **Proposed Edit:** Insertar los contratos siguientes; todos los objetos prohíben claves desconocidas, incluyen `schemaVersion:1` y usan fechas UTC ISO para instantes, `YYYY-MM-DD` para fechas de respuesta. `id` es entero positivo; `string` es texto escapado al presentar. Un valor opcional se representa siempre como `null`, sin `undefined`. La versión inicial de reglas es `iso-guia-29110-v1`.

```text
Actor = {id, name:string, email:string}
scope_snapshot = {schemaVersion:1, id, type:"organization"|"project",
 name:string, teamSize:integer>0,
 targetProfile:{id,code:string,name:string,familyCode:string}}
norm_snapshot = {schemaVersion:1, id, family:{id,code:string,name:string},
 code:string, edition:string, title:string, documentType:DocumentType,
 profiles:[{id,code:string,name:string}],
 links:[{id,relationType:RelationType,title:string,url:string,
 accessType:AccessType,checkedAt:string|null,checkStatus:CheckStatus,note:string}]}
content_verification = {schemaVersion:1, status:VerificationStatus,
 fullTextVerified:boolean, inventoryComplete:boolean,
 expectedTaskCount:integer>=0|null, verifiedItemCount:integer>=0,
 totalItemCount:integer>=0, limitations:[string]}
Result = {schemaVersion:1, ruleVersion:"iso-guia-29110-v1",
 counts:{total:integer>=0,C:integer>=0,P:integer>=0,NC:integer>=0,
 NA:integer>=0,unanswered:integer>=0,applicable:integer>=0},
 scoreTwice:integer>=0, percent:number|null,
 state:"Sin ítems"|"No iniciado"|"No aplica"|"En inicio"|
 "En progreso"|"Casi conforme"|"Pendiente de evidencias"|"Conforme",
 answeredCoverage:number|null, evidenceCoverage:number|null,
 fulfilledWithoutEvidence:integer>=0, displayPercent:string}
closed_result = null mientras draft; al cerrar:
 {schemaVersion:1, result:Result, closedAt:string, actor:Actor}
payload_json = {schemaVersion:1, ruleVersion:"iso-guia-29110-v1",
 issuedAt:string, issuedBy:Actor, evaluatedBy:Actor,
 evaluation:{id,parentId:integer|null,createdAt:string,
 lifecycle:"draft"|"closed",writeVersion:integer>=1},
 scope:scope_snapshot,norm:norm_snapshot,verification:content_verification,
 result:Result,closedResult:closed_result,
 sections:[{id,parentId:integer|null,code:string,name:string,kind:SectionKind,sortOrder:integer>=0}],
 items:[{id,sectionId:integer,sourceItemId:integer,code:string,
 statement:string,expectedProduct:string,responsibleRole:string,
 sourceUrl:string,sourceLocator:string,verified:boolean,sortOrder:integer>=0,
 response:null|{value:"C"|"P"|"NC"|"NA",observation:string,
 responsible:string,responseDate:string,improvementAction:string,
 updatedAt:string,updatedBy:Actor,
 evidence:[{id,type:"file"|"link",description:string,createdAt:string,
 createdBy:Actor,url:string|null,
 file:null|{id:string,originalName:string,mediaType:string,
 byteSize:integer>=0,sha256:string}}]}}]}
```

Añadir `evaluations.evaluator_snapshot` con Actor al crear/copiar y `responses.updated_by_snapshot`, `evidence.created_by_snapshot` al guardar/copiar; no reconstruir estos nombres con el usuario actual. `closed_result` empieza en null; scope/norm/verificación/actor se fijan en la transacción inicial. Corrección copia estos contextos y conserva el actor de respuestas/evidencias heredadas; el evaluador de la nueva evaluación es quien solicita la corrección. Reportes copian siempre los actores históricos, salvo `issuedBy`, que corresponde a la emisión real. No incluir rutas físicas ni secretos en JSON.

`answeredCoverage=100*(C+P+NC+NA)/T`, null si T=0. `evidenceCoverage=100*(C-fulfilledWithoutEvidence)/C`, null si C=0. `percent` se calcula sin redondear desde enteros, null solo en Sin ítems/No aplica. Los estados y orden de excepciones son los del documento 04; `displayPercent` usa dos decimales y aviso de límite cuando corresponda. No derivar el estado desde el flotante.

Serialización canónica para SHA-256: ordenar recursivamente claves de objetos por comparación ordinal Unicode, conservar arrays ya ordenados por sortOrder/id (perfiles/enlaces/evidencias por id), JSON sin espacios mediante `JSON.stringify`, UTF-8 sin BOM, sin NaN/Infinity. Huella hexadecimal minúscula de 64 caracteres sobre esos bytes. Verificar al recuperar y fallar con `REPORT_INTEGRITY` si no coincide. Copia de emisión y resultado se leen/guardan en una transacción consistente. Pruebas en `tests/evidence-reports.test.mjs`: modificar nombres de usuario/ámbito/norma después de emitir y comprobar que el reporte anterior conserva datos/huella; detectar alteración del payload. Los archivos binarios pueden variar, el contenido histórico no.

### M04 [Readiness] — Severity: Major

- **Affected Scope:** Esquema L538–542; semillas L690–696; validación L783.
- **Discrepancy Description:** Dominios, formatos e identidades de importación indefinidos.
- **Rationale:** La repetición debe preservar cambios administrativos y producir relaciones inequívocas.
- **AI Suggestion:** PROPOSE FIX.
- **Justification:** Un contrato común habilita catálogo administrable y extensión sin editar código.
- **Proposed Edit:** Añadir dominios estables (etiquetas de interfaz en español): `DocumentType=standard|technical_report|guide|amendment`; `AccessType=free|paid|restricted|unavailable|unknown`; `VerificationStatus=unverified|partial|verified`; `SectionKind=process|activity|section`; `RelationType=official|source|amendment|supersedes|related`; `CheckStatus=not_checked|ok|redirect|blocked|not_found|error`. No inferir acceso gratuito por HTTP 200 ni verificación de texto por existencia de URL. `kind` de ámbito y `type` de evidencia conservan dominios ya definidos. URL oficial y pago institucional se explican mediante notas, sin descargar contenido protegido.

`seed/catalog.json`: raíz `{schemaVersion:1,families:[]}`; cada familia `{code,name,description,sort_order,profiles:[],norms:[]}`; perfil `{code,name,description}`; norma `{code,edition,title,document_type,purpose,introduction,audience,main_content,access_type,verification_status,profile_codes:[],links:[],sections:[],items:[]}`; enlace `{relation_type,title,url,access_type,checked_at:null|string,check_status,note}`; apartado `{code,parent_code:null|string,name,kind,sort_order}`; ítem `{code,section_code,statement,expected_product,responsible_role,source_url,source_locator,verified,sort_order}`. Campos de texto pueden ser vacíos excepto códigos, nombres, título, enunciado y URL de fuente; activos se inicializan true, órdenes no negativos. Ejemplo de clave de norma: `{family_code:"ISO29110",code:"5-1-2",edition:"2011"}`. Secciones usan códigos únicos dentro de norma; agregar restricción UNIQUE(norm_id,code).

Claves naturales: familia/code; perfil/familia+code; norma/familia+code+edition; apartado/norma+code; ítem/norma+code; enlace/norma+relation_type+url. Validar el archivo completo y referencias antes de una transacción. Solo insertar claves inexistentes. Si existe, conservar todos sus campos, actividad y asociaciones, incluso si fueron editados/archivados, y registrar `skipped_existing`. No actualizar silenciosamente desde semilla. Si falta una referencia necesaria o hay clave duplicada en la entrada, abortar toda la importación. Las asociaciones de perfiles se insertan solo al crear la norma. La edición posterior se hace desde administración.

`basic-task-index.json` = `{schemaVersion:1,edition:"2011",source_url:string,source_locator:string,full_text_verified:boolean,inventory_complete:boolean,expected_task_codes:null|[string],minimum_items:[{id:string,requirement:string,item_codes:[string]}],mappings:[{task_code:string,item_codes:[string],source_locator:string,verified:boolean}]}`. Trece mínimos tienen IDs propios `BAS-MIN-01`…`BAS-MIN-13`, independientes de códigos de tarea repetidos de la guía. Antes de verificar la fuente completa: expected_task_codes=null, ambos indicadores false, mappings contiene únicamente correspondencias realmente verificadas. No inventar el inventario. Validación estricta exige trece mínimos cubiertos por ítems existentes, códigos esperados únicos y mapeados, fuente completa e inventario completos, y todas las correspondencias verificadas.

`demo.json` = `{schemaVersion:1,users:[{key,name,email,role,password_env}],scopes:[{key,type,name,team_size,target_profile:{family_code,code},member_keys:[string]}],evaluations:[{key,scope_key,norm:{family_code,code,edition},evaluator_key,responses:[{item_code,value,observation,responsible,response_date,improvement_action,evidence:[{type:"file",seed_file:string,description:string}|{type:"link",url:string,description:string}]}]}]}`. Claves demo se prefijan `DEMO-`; correo y nombre de ámbito identifican repeticiones, y cada evaluación demo se registra con `demo_key` único nullable en evaluations. Si una clave ya existe se conserva sin modificar. Una colisión con entidad ajena a demo aborta; no adoptar un usuario real por coincidir correo. Añadir `demo_key` único nullable a users/scopes y usarlo para corroborar identidad. `seed_file` solo admite los dos archivos enumerados de `seed/evidence/`, resueltos/verificados dentro de esa carpeta. Ninguna contraseña se guarda en JSON. Validar y preparar hashes/archivos antes de transacción; aplicar protocolo de M07 y compensar archivos si falla. Pruebas en `tests/catalog.test.mjs` y `tests/evaluations.test.mjs`: dos importaciones no duplican; edición/archivo administrativo no se revierte; referencias inválidas no dejan inserciones parciales.

### M05 [Readiness] — Severity: Major

- **Affected Scope:** Servicios L578–580 y rutas L599–609.
- **Discrepancy Description:** Campos HTTP, respuestas y versión de retirada incompletos.
- **Rationale:** Las vistas, JavaScript y pruebas necesitan un protocolo compartido.
- **AI Suggestion:** PROPOSE FIX.
- **Justification:** Concretar los intercambios mantiene el recorrido rápido y el control de concurrencia.
- **Proposed Edit:** Añadir el contrato siguiente. Formularios usan `application/x-www-form-urlencoded`, salvo adjunto físico `multipart/form-data`; JavaScript puede enviar JSON en las rutas que no llevan archivo. Todos incluyen `_csrf` o cabecera `X-CSRF-Token`. JSON de éxito `{ok:true,data:{...},requestId:string}`; error `{ok:false,error:{code:string,message:string,fields?:{campo:string},currentVersion?:integer},requestId:string}`. Nunca reenviar hash, sesión o rutas físicas. HTML usa redirección 303 tras éxito y conserva campos ante error, excluyendo contraseña y contenido binario. JSON devuelve 201 al crear entidad/evaluación/evidencia/reporte y 200 al actualizar/cerrar/quitar; entrega de archivos solo por GET autorizado.

| Mutación | Campos de entrada adicionales a CSRF | data |
| --- | --- | --- |
| login | email:string, password:string | user:{id,name,role}, redirect:"/library" |
| logout | ninguno | redirect:"/login" |
| context | scope_id:entero positivo | scopeId, redirect |
| crear evaluación | norm_id:entero positivo | evaluationId,writeVersion:1,redirect |
| guardar respuesta | value:C/P/NC/NA; observation:string=""; responsible:string; response_date:fecha; improvement_action:string=""; write_version:entero>=1 | responseId,writeVersion,result:Result |
| adjuntar | kind:file/link; description:string=""; write_version; file:un archivo si file, url:string si link | evidenceId,writeVersion,result |
| retirar evidencia | write_version | removedId,writeVersion,result |
| cerrar | write_version | evaluationId,writeVersion,lifecycle:"closed",result |
| corregir | write_version de la cerrada | evaluationId,parentId,writeVersion:1,redirect |
| emitir | format:pdf/csv; write_version | reportId,downloadUrl,sha256 |
| catálogo | solo campos de la entidad definidos en M04; norma agrega profile_ids | entity,id,redirect |
| usuario | name,email,role,active:boolean,scope_ids:[entero], password al crear/opcional al editar | id,redirect |
| ámbito | type,name,team_size,target_profile_id,active:boolean | id,redirect |
| eliminar/archivar catálogo | ninguno adicional | id,operation:"deleted"|"archived",redirect |

`responsible` es texto de 1–160 caracteres y `response_date` una fecha real obligatoria. El formulario propone nombre del actor y fecha local actual, pero el servidor exige ambos; NA requiere observación no vacía. Identificadores/revisiones llegan como números enteros JSON o cadenas de dígitos en formularios y se normalizan sin aceptar fracciones. Arrays de formulario se reciben por claves repetidas `scope_ids`/`profile_ids`; casilla de active ausente equivale a false; JSON exige boolean. No aceptar cuerpos con campos desconocidos o destinos file/url contradictorios. `itemId` es el ID del ítem copiado, no del catálogo. Guardar, adjuntar, retirar y cerrar aumentan write_version una vez en su transacción; corregir/emitir comprueban versión sin modificar el padre/origen. En conflicto devolver 409 `VERSION_CONFLICT` con currentVersion y pedir recarga antes de reintentar; no reintentar automáticamente ni sobrescribir. Cierre produce 409 `EVALUATION_CLOSED` si se intenta editar. Otros códigos: 400 `VALIDATION_ERROR`, 401 `AUTH_REQUIRED`/`INVALID_CREDENTIALS`, 403 `FORBIDDEN`/`CSRF_INVALID`/`ORIGIN_INVALID`, 404 `NOT_FOUND`, 413 `FILE_TOO_LARGE`, 429 `RATE_LIMITED`, 500 `INTERNAL_ERROR`; almacenamiento y cola según M02. Alta/catálogo valida las longitudes ya fijadas; contraseña ausente al editar conserva hash. Para creación de ámbitos el perfil debe existir y estar activo; la norma puede tener perfiles distintos y su ficha informa esa relación sin bloquear evaluación por perfil. CSRF de login se sirve en una sesión anónima inicializada solo para ese formulario. Pruebas HTTP en access/evaluations/evidence-reports cubren HTML/JSON, revisión de retirada y diferencia enlace/multipart.

### M06 [Readiness] — Severity: Major

- **Affected Scope:** `norm_profiles`, L539, y administración L614–619.
- **Discrepancy Description:** Relación norma–perfil sin operación administrativa definida.
- **Rationale:** Alta de contenido extensible debe administrar también sus asociaciones.
- **AI Suggestion:** PROPOSE FIX.
- **Justification:** Usar el formulario de norma evita una pantalla o entidad adicional.
- **Proposed Edit:** En alta/edición de norma, `profile_ids` es array obligatorio (puede estar vacío), sin duplicados y con IDs de perfiles de la misma familia. Mostrar selección múltiple; solo admitir perfiles activos al agregar y conservar una asociación ya existente a perfil archivado si sigue seleccionada. Guardar norma y reemplazar el conjunto completo de `norm_profiles` dentro de la misma transacción. ID ajeno/inexistente devuelve VALIDATION_ERROR sin cambios. Cambio de familia exige relaciones compatibles y no altera copias históricas. Implementar en catalog service/repository, validation, ruta admin y catalog-form.ejs; probar alta de familia, dos perfiles, norma, edición y retirada de asociación solo desde HTTP administrativo.

### M07 [Readiness] — Severity: Major

- **Affected Scope:** Evidencia, L570 y L621; servicio/repositorio de archivos.
- **Discrepancy Description:** Falta protocolo entre filesystem y commit SQLite.
- **Rationale:** Ninguna transacción SQLite incluye automáticamente mover un archivo.
- **AI Suggestion:** PROPOSE FIX.
- **Justification:** Ordenar y compensar las acciones preserva referencias y detecta huérfanos tras caída.
- **Proposed Edit:** Con reserva M02 y autorización previa, escribir temporal en DATA_DIR/tmp (mismo volumen que uploads), validar contenido/tamaño, calcular SHA-256, abrir descriptor y sincronizar archivo antes de cerrarlo. Iniciar transacción SQLite, revalidar permisos, borrador, versión y número de adjuntos; asignar UUID/storage_key generado por servidor y mover temporal a uploads sin sobrescribir destino. Insertar files/evidence, aumentar versión y confirmar. Si mover/insertar/commit falla antes de confirmación, rollback y borrar exclusivamente temporal/permanente creado por esta operación; si limpieza falla, registrar UUID como huérfano, contabilizar espacio y no declarar éxito. Una vez confirmado no compensar por fallo de respuesta HTTP. Enlaces usan solo transacción, sin acceso remoto.

Al arrancar bajo exclusión M08, limpiar temporales abandonados y comparar claves permanentes con files. Archivos sin fila quedan preservados en `uploads/orphans/` y registrados como pendientes de revisión; no se sirven ni se eliminan automáticamente. Si mover a orphans falla, conservar en lugar y registrar. Toda ubicación cuenta en cuota; el escáner no sigue symlinks. Archivo referenciado faltante/inconsistente se registra y descarga responde 503 `EVIDENCE_UNAVAILABLE`; mostrar disponibilidad actual separada de referencia histórica, sin cambiar cálculo previo ni datos cerrados. Retirar una evidencia de borrador borra solo su referencia; conservar archivos físicos incluso sin referencias hasta mantenimiento explícito, para evitar carreras y pérdidas. Archivos compartidos por correcciones siguen disponibles. El informe de respaldo incluye todo uploads, incluidos huérfanos. Añadir pruebas de fallo de movimiento, inserción, commit, limpieza y reinicio con archivo huérfano; comprobar ausencia de referencia colgante tras errores ordinarios. No afirmar garantías frente a pérdida física del disco: recuperación de desastre depende del respaldo.

### M08 [Readiness, Codebase] — Severity: Major

- **Affected Scope:** Respaldo/restauración L520–521; exclusión L558; scripts L699–700.
- **Discrepancy Description:** Exclusión compartida y manifiesto sin contrato.
- **Rationale:** Comprobar un puerto no impide un arranque concurrente durante copia.
- **AI Suggestion:** PROPOSE FIX.
- **Justification:** Un bloqueo por instalación cubre base y evidencias en el despliegue de un solo escritor.
- **Proposed Edit:** Añadir `src/data/installation-lock.mjs`. Todos los procesos que abren/escriben la base —servidor, migración, semillas, bootstrap, backup y restore— adquieren antes una exclusión por DATA_DIR mediante `mkdir` atómico de `.installation.lock`. Si existe, fallar `INSTALLATION_BUSY`, sin intentar usar SQLite ni borrar la marca. Mantenerla durante toda la vida del proceso/operación; servidor la libera solo después de cerrar HTTP y SQLite. Crear `owner.json` con `{version:1,token:UUID,hostname,pid,mode,createdAt,heartbeatAt}` y actualizar heartbeat cada cinco segundos por archivo temporal y rename. Liberación exige token propio, elimina únicamente owner/temporal propio y hace rmdir no recursivo. Señales cierran ordenadamente; una caída deja marca, nunca se elimina por antigüedad automáticamente. El despliegue admite un solo host, volumen local con mkdir atómico; no declarar soporte multi host/NFS.

Nuevo `npm run maintenance:unlock -- --confirm-service-stopped --token TOKEN`, `scripts/unlock.mjs`: operador debe detener antes servicio y tareas locales/contenedor. Comprobar token leído, heartbeat sin cambios al menos 15 s, y rechazar si PID propio del mismo hostname sigue vivo. Si hostname/PID no puede verificarse positivamente en su espacio de procesos, fallar cerrado y documentar recuperación manual offline tras comprobar que ningún proceso monta/escribe el volumen. El comando no pretende que PID del host demuestre estado de un contenedor. Releer owner/token/heartbeat justo antes de quitar únicamente los archivos de marca conocidos; si cambian o hay archivos desconocidos, rechazar. La recuperación es una operación administrativa offline, no una ruta HTTP.

Backup obtiene la misma exclusión, valida SQLite por conexión propia, ejecuta checkpoint si hay WAL y cierra la base antes de copiar archivos. Rechaza origen/destino superpuestos, symlinks y rutas que escapen a sus raíces resueltas. No modificar archivos del respaldo tras generar manifiesto. Copiar base y todo uploads/reports/logs; excluir `.installation.lock`, tmp y secretos externos. Manifiesto `backup-manifest.json` = `{manifestVersion:1,appVersion:string,schemaVersion:integer,createdAt:string,files:[{path:string,byteSize:integer,sha256:string}]}`, rutas relativas normalizadas con `/`, sin `..` ni absolutas, ordenadas por path y sin duplicados. Exigir espacio destino al menos suma de bytes + máximo(10 %,100 MiB). La copia se verifica por tamaños/huellas y `PRAGMA integrity_check`/`foreign_key_check` sobre copia; cualquier error deja respaldo marcado incompleto, sin manifiesto final válido. Probar que cada file registrado existe y su hash coincide; si falta, abortar respaldo válido e informar.

Restore verifica formato/versiones/rutas/huellas antes de copiar. Solo acepta destino existente vacío o inexistente, nunca un DATA_DIR vivo o incluido en origen. La exclusión para restore se crea como directorio hermano `.<basename>.restore.lock` en el padre existente para reservar incluso destino inexistente; todo arranque/mantenimiento comprueba y respeta esta reserva antes y después de adquirir su bloqueo ordinario. Si aparece reserva entre comprobaciones, libera bloqueo propio y falla; restore adquiere además el bloqueo ordinario si el destino ya existe y lo mantiene durante toda la operación. Comprobar destino vacío excluyendo solo ese bloqueo propio. Copiar a destino, verificar integridad/relaciones/huellas, vaciar sesiones restauradas y cerrar SQLite antes de liberar exclusiones. Un fallo conserva destino marcado incompleto, sin arrancar aplicación ni sobrescribir ajenos. Pruebas en persistence-backup: servidor impide backup/restore; backup impide arranque; marca abandonada falla cerrado; corrupción/ruta hostil/incompatibilidad rechazada; recuperación conserva respuesta y hash de evidencia. El operador mantiene seguro el directorio padre del volumen.

### M09 [Readiness] — Severity: Major

- **Affected Scope:** Herramientas L504; entregables L757–758.
- **Discrepancy Description:** PDF de diapositivas y ZIP carecen de mecanismo seleccionado.
- **Rationale:** El inventario no autoriza elegir conversores/dependencias sin concretarlos.
- **AI Suggestion:** PROPOSE FIX.
- **Justification:** Reutilizar PDFKit y una dependencia ZIP explícita evita instalar una suite ofimática.
- **Proposed Edit:** Agregar `jszip` como dependencia directa de desarrollo, con versión exacta y bloqueo al instalar. `generate-deliverables.mjs` genera PPTX mediante PptxGenJS y PDF mediante PDFKit, ambos desde `docs/presentacion.json` (no conversión binaria). Raíz `{schemaVersion:1,title,slides:[{id,title,bullets:[string],image:null|string,speaker:1|2|3,seconds:integer,notes:string}]}`; formato 16:9; mismo número/orden/títulos/textos/figuras en ambos. Medir texto por renderizador, ajustar bloques antes de escribir y fallar si no caben; no prometer igualdad de píxeles. Comprobar suma de tiempos 600 s, participación de los tres puestos sin asignar aportes o nombres ficticios, textos extraídos y revisión visual de ambos formatos. PDF académico mantiene tipografía/espaciado exigidos; las diapositivas usan tamaños legibles y no simulan páginas APA. ZIP con JSZip incluye solo archivos regulares listados de `evidencias/`, sus editables y `docs/informe_pruebas.md`; rutas relativas seguras, sin symlinks, secretos, fuentes normativas protegidas ni DATA_DIR. Guardar lista/tamaños/huellas en manifest.json dentro del ZIP y comprobar entrada por entrada en check-artifacts. Si falta un archivo requerido, fallar con mensaje y no marcar generación completa.

### M10 [Readiness] — Severity: Major

- **Affected Scope:** Secuencia L772–783 e inventario L623–770.
- **Discrepancy Description:** Fases sin asignación concreta ni salida ejecutable.
- **Rationale:** Imports futuros y rutas incompletas no deben romper los hitos intermedios.
- **AI Suggestion:** PROPOSE FIX.
- **Justification:** Fijar superficies y controles permite comenzar a programar con incrementos verificables.
- **Proposed Edit:** Reemplazar los seis puntos de «Secuencia de construcción y controles» por esta tabla. Los nombres debajo usan las rutas exactas ya enumeradas; no crear stubs de capacidades que se declaren terminadas. `src/app.mjs` registra solo routers existentes, y cada fase agrega sus imports/rutas/vistas reales.

| Fase | Archivos asignados (además de actualizar README/config/app) | Superficie y control de salida |
| --- | --- | --- |
| 1 Base | package.json/lock, .env.example, .gitignore/.dockerignore; src/server.mjs, app.mjs, config.mjs; data/database.mjs, migrate.mjs, installation-lock.mjs, migrations/001_initial.sql; repositories/identity.mjs, operations.mjs; services/auth.mjs; http/session-store.mjs, middleware.mjs, validation.mjs, routes/auth.mjs; views/partials/*, login.ejs y error.ejs; src/public/app.css; scripts/migrate.mjs, bootstrap-admin.mjs, unlock.mjs; tests/helpers.mjs, access.test.mjs | `npm ci`, `npm run db:migrate`, `npm run admin:create`, `node --test tests/access.test.mjs`; arrancar con `npm start`, GET /health=200, login válido crea sesión y logout la destruye. Sesión/CSRF/expiración y repetición de bootstrap pasan. Tras login, /library puede seguir pendiente hasta fase 2; no registrar esa ruta hasta construirla. |
| 2 Catálogo/ámbitos | repositories/catalog.mjs; services/catalog.mjs; routes/catalog.mjs y admin.mjs; routes/scopes.mjs inicialmente solo listado/contexto; views/library.ejs, map.ejs, norm.ejs, scopes.ejs, admin/* del inventario; seed/catalog.json, demo.json, basic-task-index.json y seed/evidence/*; scripts/seed.mjs, verify-content.mjs, verify-links.mjs; tests/catalog.test.mjs | `npm run seed:catalog`; `node --test tests/catalog.test.mjs tests/access.test.mjs`; login→biblioteca/mapa/ficha; admin crea familia/perfiles/norma/ámbito/usuario/asignación; importación repetida preserva cambios. `npm run verify:content` registra cobertura real y puede fallar por fuente completa pendiente; no confundir con fallo de CRUD o permisos. |
| 3 Evaluación/cálculo | repositories/evaluations.mjs; services/evaluations.mjs, compliance.mjs, dashboard.mjs; routes/evaluations.mjs y ampliación scopes.mjs; views/evaluation.ejs, dashboard.ejs; src/public/evaluation.js y charts.js; tests/compliance.test.mjs, evaluations.test.mjs | `node --test tests/compliance.test.mjs tests/evaluations.test.mjs`; crear/responder con copia persistida; estados/límites exactos, aislamiento por ámbito, conflicto 409 y tablero ponderado pasan. |
| 4 Historia/evidencias | repositories/evidence.mjs; services/evidence.mjs; ampliar evaluations service/routes y vistas; views/history.ejs, compare.ejs; tests/evidence-reports.test.mjs inicialmente cargas/historia | `node --test tests/evaluations.test.mjs tests/evidence-reports.test.mjs`; adjuntar/descargar/retirar con permisos; fallos y cuota; cierre inmutable por HTTP y SQL; corrección vinculada e historia no alterada. Reinicio recupera datos. |
| 5 Reportes/operación | repositories/reports.mjs; services/reports.mjs, backup.mjs; routes/reports.mjs; scripts/backup.mjs, restore.mjs, export-example.mjs, measure-performance.mjs; Dockerfile, compose.yaml; tests/persistence-backup.test.mjs y completar evidence-reports.test.mjs | `npm test`, `npm run export:example`, `npm run test:performance`; PDF/CSV por HTTP y payload verificable; copia/restore exclusivos íntegros. `docker compose config` y build/up/health solo se declaran probados si el motor está disponible y se ejecutan. |
| 6 Entrega | playwright.config.mjs, tests/ui.spec.mjs; scripts/capture-system.mjs, generate-deliverables.mjs, generate-diagrams.mjs, check-artifacts.mjs; NOTICE.md; todos los editables docs/informe*, manual*, referencias.md, declaracion_ia.md, inventario_entrega.md, presentacion.json, guion_demostracion.md, diagramas/*.mmd; evidencias/* y entregables/README.md; salidas PDF/PPTX/ZIP/diagramas/capturas del inventario; actualizar los documentos existentes enumerados | `npm run test:e2e`, `npm run capture`, `npm run docs:build`, `node scripts/check-artifacts.mjs`; revisar visualmente archivos reales. Inventario distingue pruebas pasadas, pendientes normativos, humanos y Docker/segunda máquina. No cerrar alcance total si verify:content sigue fallando. |

Comprobar nombres del inventario antes de aplicar: las rutas de recursos públicos se ajustan literalmente a las ya autorizadas (sin crear duplicados); mantener el listado único como referencia. Los tres archivos fuente nuevos autorizados por esta resolución son `src/data/installation-lock.mjs`, `scripts/bootstrap-admin.mjs` y `scripts/unlock.mjs`; agregar sus filas al inventario, junto a comandos y pruebas descritos. No se requieren nuevos paquetes salvo JSZip. Las pruebas evolucionan por fase con casos reales; no registrar pruebas omitidas como aprobadas. La fuente completa del Básico se investiga en paralelo desde fase 1 y no bloquea construir el sistema, pero condiciona la aceptación final del contenido.

### M11 [Codebase] — Severity: Major

- **Affected Scope:** Configuración L526; src/config.mjs.
- **Discrepancy Description:** `.env` carece de mecanismo y precedencia compartidos.
- **Rationale:** Copiar el ejemplo no debe producir procesos con configuraciones distintas.
- **AI Suggestion:** PROPOSE FIX.
- **Justification:** Node ya ofrece carga nativa, sin añadir dependencia.
- **Proposed Edit:** `src/config.mjs` determina raíz desde import.meta.url y lee únicamente `.env` de esa raíz mediante `process.loadEnvFile`. Guardar antes los valores existentes de process.env y restaurarlos después para asegurar que el entorno exportado prevalece sobre archivo. Si falta `.env`, continuar si las variables requeridas por ese comando están presentes; otro error de lectura/sintaxis es fatal. Exportar `loadConfig({purpose,env,clock})`; cargar una vez por proceso antes de leer cualquier variable de aplicación en servidor y scripts. Resolver DATA_DIR y rutas relativas desde raíz del proyecto, no cwd de ejecución. Validar solo requisitos del propósito: fuentes para docs, secretos para servidor, contraseñas demo únicamente para seed:demo; migración/respaldo no necesitan secreto de sesión. No registrar valores secretos. Añadir pruebas de archivo/precedencia/ausencia/cwd alterno en tests/access.test.mjs y persistence-backup.test.mjs con entorno/directorio aislados, sin tocar `.env` real.

### M12 [Codebase] — Severity: Major

- **Affected Scope:** Sesión L528, tabla sessions L553 y adaptador L658.
- **Discrepancy Description:** Renovación y expiración absoluta sin política coordinada.
- **Rationale:** Cookie y almacén pueden prolongar o acortar indebidamente el acceso.
- **AI Suggestion:** PROPOSE FIX.
- **Justification:** Instantes persistidos y reloj controlable hacen comprobables ambos límites.
- **Proposed Edit:** Configurar express-session con `resave:false`, `saveUninitialized:false`, `rolling:true`. Tras login regenerar SID y guardar `authenticatedAt`/`lastActivityAt` como milisegundos UTC, no modificando authenticatedAt al renovar. Las solicitudes autenticadas de aplicación cuentan como actividad; excluir recursos estáticos, /health y descargas fallidas por falta de autorización. Un middleware valida primero `now < min(lastActivityAt+1800000,authenticatedAt+28800000)`; si vence, destruir sesión antes de ejecutar negocio. Solo después de validar sesión/usuario y solicitud autorizada actualizar lastActivityAt y cookie.maxAge con el mínimo entre 30 min y el tiempo absoluto restante; no renovar por solicitudes denegadas. `get` compara expires_at y los instantes persistidos con reloj actual y devuelve null/borrado si venció. `set`/`touch` nunca crean una sesión ausente mediante touch, conservan authenticatedAt, toman el mayor lastActivityAt válido sin superar now y limitan expires_at al mínimo de ambos límites. Nunca resucitar fila vencida; set posterior al vencimiento de una sesión autenticada exige nuevo login. Sesión anónima CSRF de login dura máximo 15 min y no tiene identidad; login regenera. Inyectar reloj en middleware/store. Pruebas: inactividad justo antes/en 30 min; actividad continua hasta/en 8 h; solicitudes de estáticos no renuevan; reinicio preserva origen temporal; touch de fila vencida/ausente no crea ni extiende sesión.

## Ajustes editoriales propuestos (severidad original Nit)

Todos son **PROPOSE FIX**: aclaran el documento para personas y no cambian requisitos. Alcance/cita y motivo originales en el consolidado.

### N01 [Design, Structural, Style, Zoom] — Severity: Nit

- **Affected Scope:** Visión general L16–18 y decisiones T-01 a T-05.
- **Discrepancy Description / Rationale:** Futuro editorial confunde decisiones ya tomadas.
- **AI Suggestion:** PROPOSE FIX.
- **Justification / Proposed Edit:** Reemplazar «se decidirán en el plan técnico» por «se concretan en el plan técnico con ámbitos independientes» y «se acordarán durante la sección técnica» por «se especifican en la sección técnica aprobada». En T-01 a T-05, conservar alternativas como antecedentes y marcar inequívocamente «Decisión aprobada: opción A». Mantener futuro cuando se refiere a código realmente aún no construido.

### N02 [Style, Zoom] — Severity: Nit

- **Affected Scope:** L131, aceptación T-01.
- **Discrepancy Description / Rationale:** Caso de B aún aparece en aceptación activa.
- **AI Suggestion:** PROPOSE FIX.
- **Justification / Proposed Edit:** Eliminar exactamente la oración «Para B, comprobar además pertenencia de proyectos a su organización y visibilidad del contexto seleccionado.» Conservar la comparación B en Alternativas.

### N03 [Style, Zoom] — Severity: Nit

- **Affected Scope:** Decisiones/responsabilidades L87–306.
- **Discrepancy Description / Rationale:** Caveats repetidos distraen de contratos.
- **AI Suggestion:** PROPOSE FIX.
- **Justification / Proposed Edit:** Conservar una sola nota al inicio de Alternativas: «Las opciones no elegidas se conservan como antecedentes; su documentación no atribuye al usuario un rechazo verbal.» Retirar únicamente repeticiones de esa advertencia y de que mantener la aplicación requiere responsable; conservar política general de mantenimiento y riesgos reales.

### N04 [Comprehension, Style] — Severity: Nit

- **Affected Scope:** Roles/fórmula, FeatureRange.
- **Discrepancy Description / Rationale:** Abreviaturas sin leyenda local.
- **AI Suggestion:** PROPOSE FIX.
- **Justification / Proposed Edit:** Agregar después de Objetivos: «C: Cumple; P: Parcial; NC: No cumple; NA: No aplica; T: total de ítems copiados, incluidos sin respuesta. GP: Gestión del Proyecto; IS: Implementación de Software. En roles del Perfil Básico, GP: Gestor de Proyecto; LT: Líder Técnico; AN: Analista; DIS: Diseñador; PR: Programador; CL: Cliente. El contexto distingue GP como proceso o rol. Estos roles de trabajo no son los permisos admin/evaluator/consultant del sistema.»

### N05 [Comprehension] — Severity: Nit

- **Affected Scope:** Tres semanas L424–434.
- **Discrepancy Description / Rationale:** Discrepancia temporal sin datos de origen.
- **AI Suggestion:** PROPOSE FIX.
- **Justification / Proposed Edit:** Reemplazar «discrepancia de portada» por «discrepancia entre las dos semanas de la portada y las tres del cronograma de la guía; se adoptaron tres semanas por decisión del usuario». Mantener fechas concretas pendientes.

### N06 [Style] — Severity: Nit

- **Affected Scope:** L6, L498 y fila L764.
- **Discrepancy Description / Rationale:** El archivo final existente sigue anunciado como por crear.
- **AI Suggestion:** PROPOSE FIX.
- **Justification / Proposed Edit:** Cambiar su fila a «Existente: actualizar tras resolución aprobada» y descripción «Diseño guardado en el destino confirmado; conservar entrada revisada y registrar resolución». Reemplazar la afirmación genérica de que no existe ningún archivo de la lista por «Los archivos de aplicación siguen pendientes; el diseño y documentos de preparación ya existen». Estado: «Revisión completa terminada; resolución [aprobada y aplicada, solo después de autorización]; implementación/pruebas aún pendientes».

### N07 [Style] — Severity: Nit

- **Affected Scope:** L498, L810 y L834.
- **Discrepancy Description / Rationale:** Estado repetido y propenso a quedar inconsistente.
- **AI Suggestion:** PROPOSE FIX.
- **Justification / Proposed Edit:** Mantener estado resumido al inicio y tabla única de aprobación al final; sustituir párrafos repetidos de estado por «Estado y aprobaciones: véase la tabla final». Actualizar fila de revisión como terminada, resolución según respuesta real y siguiente fase implementación, sin presentar propuestas como aplicadas antes del gate.

### N08 [Style] — Severity: Nit

- **Affected Scope:** Párrafo de respaldos L770.
- **Discrepancy Description / Rationale:** Política Git ajena al párrafo de datos.
- **AI Suggestion:** PROPOSE FIX.
- **Justification / Proposed Edit:** Suprimir «; no contienen commits atribuidos artificialmente» en ese párrafo. Conservar la política contra atribuciones ficticias de commits en Condición de término.

### N09 [Style] — Severity: Nit

- **Affected Scope:** Rendimiento L400–406 y caso L797.
- **Discrepancy Description / Rationale:** Unidades/denominadores ambiguos.
- **AI Suggestion:** PROPOSE FIX.
- **Justification / Proposed Edit:** Usar consistentemente «20 ámbitos, 200 evaluaciones en total, hasta 300 ítems por evaluación y cinco sesiones concurrentes; al menos diez cargas de ficha y diez de lista». Incorporar carga de archivos específica M02 y registrar mediciones reales sin declarar aceptación de laboratorio.

### N10 [Style] — Severity: Nit

- **Affected Scope:** Login L670.
- **Discrepancy Description / Rationale:** Formulario de acceso denominado autenticado.
- **AI Suggestion:** PROPOSE FIX.
- **Justification / Proposed Edit:** Reemplazar «Formulario autenticado con CSRF y mensajes genéricos» por «Formulario de inicio de sesión con CSRF y mensajes genéricos; accesible sin autenticación previa».

## Gate de resolución y aplicación

Revisar y aprobar este lote aplica M01–M12 y N01–N10 al target, sincroniza `design_draft.md` como copia de trabajo y actualiza el registro de decisiones/estado. No reabre elecciones A. Con aprobación: verificar referencias/inventario y pasar a implementación, pruebas y entregables; no repetir la revisión completa por ajustes locales. Si aparece contradicción concreta durante construcción, registrar y resolver su alcance afectado.

Opciones EGM: **auto accept** (aplicar lote); **continue / no changes** (avanzar sin aplicar, conservando los hallazgos abiertos); **interactive breakdown** (revisión individual); comentarios al archivo o instrucción específica. El permiso de esta puerta proviene de `egm-resolve/SKILL.md`, paso 4: «You MUST immediately yield active execution […] waiting for the human developer […] reply in the chat».
