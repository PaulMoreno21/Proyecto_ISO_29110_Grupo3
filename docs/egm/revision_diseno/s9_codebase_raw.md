# Resultado nativo Stage 9 — Codebase Details

Origen: respuesta final real de `/root/design_s9_codebase`. Se conserva íntegra a continuación.

Identidad: `/root/design_s9_codebase`, lente **Codebase Details Goldfish**, modo **REVIEW**, Stage 9, pasada única e ininterrumpida, estrictamente de solo lectura.

Leí completas la persona `C:/Users/Admin/.codex/plugins/cache/egm/egm/0.2.0/agents/codebase_details.md` y el estándar `C:/Users/Admin/.codex/plugins/cache/egm/egm/0.2.0/resources/document_standards/implementation-readiness-standard.md`. Revisé íntegramente `docs/designs/iso-guia-29110.md`, líneas **494–836**, hasta el final real del archivo. El manifiesto anuncia 837 como extremo; el archivo leído contiene 836 líneas de contenido.

Contexto efectivamente consultado:

- `docs/egm/revision_diseno/entradas/manifest.json`; snapshots **02–06**, completos, y `guia_actividad_texto.txt`, con las doce páginas completas. No consulté snapshot 01 ni amplié el target a líneas 1–493.
- `docs/egm/revision_diseno/fuentes_web/manifest.json`.
- Textos web locales: **01**, Express/plantillas, completo; **03**, `node:sqlite`, búsquedas de API y lectura del contrato de `DatabaseSync`; **04**, `express-session`, búsquedas y lectura de opciones de renovación y contrato del almacén; **05**, OWASP, pasajes de scrypt; **06**, crypto, búsqueda del contrato y parámetros de scrypt; **07**, PDFKit, pasajes de generación, fuentes, streams y páginas; **08**, respaldo SQLite, completo. No leí **02**, React, porque el target lo excluye.
- Inventario de raíz, incluidos elementos ocultos; inventario de archivos y búsqueda de manifiestos, fuentes JavaScript/MJS/EJS/SQL, dependencias, Docker, Compose, Playwright e infraestructura de pruebas.
- `docs/07_capacidades_entorno.md`, completo, por estar expresamente marcado como archivo existente a modificar y respaldar la afirmación de Node.js 24.15.0.

No consulté web adicional, memoria, historial ni reportes nuevos de otras lentes. No ejecuté pruebas, compilaciones, instalaciones ni escrituras. El primer intento de localizar `fuentes_web/manifest.json` en la raíz no encontró archivo; después localicé y consulté el manifiesto autorizado dentro de `docs/egm/revision_diseno/`.

El inventario confirma un proyecto documental: no encontré código de aplicación, `package.json`, infraestructura de pruebas ni configuración Docker existentes. Esto concuerda con el target y **no constituye defecto**: los módulos están marcados Crear/Generar. Tampoco encontré una contradicción técnica entre los parámetros scrypt propuestos y las fuentes locales consultadas.

Resultado: **0 Blocker, 4 Major, 0 Nit**. El plan necesita concretar cuatro contratos operativos para satisfacer la regla de cero decisiones.

**S9-B-1 — Major — Falta el mecanismo de creación del primer administrador sin datos de demostración.**

Ámbito: líneas 511–514, 543, 586, 611–617, 695–696 y 776–777.

Citas: «`seed:catalog` […] Importar catálogo y listas», «`seed:demo` […] tres usuarios de prueba», «`npm start` […] no […] crear credenciales por defecto» y «No inicializar producción con cuentas demo».

El esquema comienza sin usuarios, el único comando que declara crearlos carga demostración y la administración requiere una sesión de administrador. No se define ninguna operación inicial independiente que rompa ese círculo. El inventario no revela una herramienta existente reutilizable para ello.

Riesgo: una instalación limpia sin demostración arranca, pero no puede acceder a la administración ni crear sus usuarios por los mecanismos documentados. El implementador debe inventar un procedimiento o utilizar datos demo en la instalación ordinaria.

Recomendación: definir un comando explícito de bootstrap administrativo, su ubicación dentro de la lista permitida, entradas de identidad y contraseña, validaciones, comportamiento si ya existe un administrador y ausencia de credenciales predeterminadas. Añadir el caso de instalación limpia → primer administrador → login → creación de usuarios, sin ejecutar `seed:demo`.

**S9-B-2 — Major — El contrato de carga de `.env` queda sin resolver.**

Ámbito: líneas 508–526, 629–631 y 638–640.

Cita: «Configuración mediante `.env` local excluido de Git o variables de despliegue».

La sección enumera variables y promete `npm start` y scripts de consola, pero no decide cómo cargan `.env`: opción de arranque de Node.js, carga explícita desde `src/config.mjs` u otro mecanismo. La lista de dependencias tampoco incluye un cargador externo. La responsabilidad «Leer y validar entorno» no concreta si incluye interpretar ese archivo ni cómo se aplica a migración, semillas, respaldo y generación documental.

Riesgo: copiar `.env.example` a `.env` puede producir una instalación aparentemente configurada cuyos procesos no reciben secretos, directorios o fuentes; los distintos comandos pueden utilizar configuraciones diferentes.

Recomendación: seleccionar el mecanismo nativo de Node.js que se utilizará, fijar precedencia entre archivo y entorno, resolver su ubicación y decidir si su ausencia es aceptable. Expresar cómo comparten esa carga el servidor y todos los scripts. Añadir comprobación de lectura del archivo y de precedencia de una variable ya exportada. No es necesario introducir otra dependencia.

**S9-B-3 — Major — La expiración de sesión declara sus límites, pero no fija cómo interactúan middleware y almacén.**

Ámbito: líneas 528, 553, 658–659 y 708–710.

Citas: «30 minutos de inactividad y máximo ocho horas desde creación» y «Adaptador persistente SQLite get/set/destroy/touch y expiración».

Se fija el resultado requerido, pero quedan decisiones que cambian materialmente su cumplimiento: opciones `rolling`, `resave` y `saveUninitialized`; renovación de cookie frente a renovación de `expires_at`; conservación del instante inicial; y comportamiento de `touch` al alcanzar el límite absoluto. Tampoco se incluyen casos de expiración en la infraestructura de pruebas enumerada.

Fuente comprobable: `fuentes_web/04.txt`, líneas 226–266 y 385–430. La documentación explica que `rolling` cambia la renovación de la cookie, que `resave` puede generar carreras y que `touch` participa en la vigencia del almacén. Por tanto, enumerar los métodos no decide la política efectiva.

Riesgo: actividad válida puede terminar en logout prematuro, o cada renovación puede prolongar una sesión más allá de ocho horas. Reiniciar el proceso puede perder el límite absoluto si este no queda persistido.

Recomendación: fijar expresamente esas opciones, el dato persistido de creación autenticada y la fórmula de vencimiento, por ejemplo el mínimo entre límite de inactividad y límite absoluto. Precisar qué solicitudes cuentan como actividad y el contrato de sesión vencida para `get`/`touch`. Agregar pruebas con reloj controlable para inactividad, actividad continua, límite absoluto y reinicio.

**S9-B-4 — Major — El rechazo de mantenimiento con servicio activo carece de un protocolo compartido de exclusión.**

Ámbito: líneas 520–521, 558, 638, 641, 657, 699–700 y 799.

Citas: «Con servicio detenido», «único proceso escritor» y «rechazo de servicio activo».

El plan exige respaldar/restaurar solamente con el servicio detenido y mantener un escritor, pero no fija cómo servidor y herramientas acreditan y mantienen esa exclusión. Consultar salud, comprobar un puerto o ver que SQLite puede abrirse no garantiza que otro proceso no arranque durante una copia o restauración. No hay código existente que suministre ese protocolo.

Fuente comprobable: `fuentes_web/08.txt`, sección inicial, distingue la copia de archivos bajo exclusión de los mecanismos de respaldo de una base activa. `fuentes_web/03.txt`, líneas 247–249, documenta el timeout de bloqueo de SQLite; ese bloqueo de base no constituye por sí mismo una exclusión conjunta de base y archivos adjuntos.

Riesgo: carreras entre arranque y mantenimiento pueden producir un respaldo incoherente de base/adjuntos o interferir con una restauración. El implementador tiene que diseñar el mecanismo, especialmente entre ejecución local y contenedor.

Recomendación: seleccionar y documentar un protocolo único de exclusión compartido por servidor, migraciones, respaldo y restauración: adquisición, alcance por instalación/directorio, liberación, recuperación de estado abandonado y fallo seguro. Definir además cómo verifica el respaldo la finalización de escrituras y temporales. Añadir casos de mantenimiento con servicio activo y de arranque intentado durante mantenimiento.

Los cuatro hallazgos corresponden a contratos pendientes de construcción; no atribuyen comportamiento defectuoso a módulos todavía inexistentes ni exigen incluir todo su código en el diseño.
