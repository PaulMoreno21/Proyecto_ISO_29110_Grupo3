# ISO-Guía 29110: biblioteca digital y autoevaluación de prácticas

Universidad de las Fuerzas Armadas ESPE

Carrera de Ingeniería de Software · Aseguramiento de la Calidad del Software

Docente: Ing. Diego Gamboa Mgtr. · NRC/paralelo: 36844/5

Integrantes: [completar los tres nombres y sus aportes reales]

Fecha de entrega: [confirmar en Moodle]

## Resumen

ISO-Guía 29110 reúne una biblioteca de catorce partes de la familia ISO/IEC 29110 y funciones para evaluar organizaciones o proyectos independientes. Se implementó una aplicación web de tres capas con Node.js, Express, plantillas EJS y SQLite. La solución administra contenido, usuarios y asignaciones; conserva copias del contenido evaluado, respuestas y evidencias; calcula indicadores con reglas explícitas y emite reportes PDF/CSV reproducibles desde datos históricos. Las evaluaciones cerradas son inmutables y una corrección origina un nuevo borrador vinculado. La verificación técnica combina pruebas de servicios, HTTP, persistencia, recuperación y navegador. La lista inicial contiene los trece mínimos académicos del Perfil Básico, 67 entradas provisionales de una fuente universitaria secundaria y cinco ítems de apoyo para cada otra parte; la correspondencia exhaustiva contra todas las tareas de la edición 2011 permanece pendiente. Este informe distingue resultados observados, ejemplos ficticios y validaciones que debe realizar el equipo. Los porcentajes representan una autoevaluación académica y no una certificación.

Palabras clave: ISO/IEC 29110, entidades muy pequeñas, autoevaluación, SQLite, trazabilidad.

## Introducción

La familia ISO/IEC 29110 organiza perfiles y documentos para entidades muy pequeñas. Las referencias distinguen conceptos generales, vocabulario, especificaciones de perfiles, evaluación y guías de aplicación. La actividad académica requiere relacionar esos documentos con prácticas verificables y utilizar el Perfil Básico para gestionar el propio desarrollo (Guía de actividad, 2026).

Una lista de respuestas pierde utilidad si no conserva qué edición y qué ítems sustentan un resultado. Del mismo modo, un porcentaje no permite interpretar por sí solo evidencias, exclusiones o diferencias entre evaluaciones. El proyecto reúne esos elementos en un contexto persistente por organización o proyecto, con historial y acceso controlado.

Las ediciones exigidas por la actividad se conservan aunque sus catálogos señalen sucesoras. En particular, la edición 2011 del Perfil Básico no se sustituye silenciosamente por la de 2025 (ISO/IEC, 2011). Los botones remiten a fuentes externas autorizadas. No se almacena una colección de normas protegidas.

## Objetivos

El objetivo general es construir una guía web extensible que permita consultar la familia ISO/IEC 29110 y registrar el estado de aplicación de sus prácticas con trazabilidad de contenido, respuestas y evidencias.

Los objetivos específicos son organizar las partes como biblioteca e índice navegable; ofrecer fichas redactadas con contenido propio y fuentes; registrar ámbitos y evaluaciones; calcular porcentajes, estados y brechas; conservar historial; exportar resultados; administrar contenido y permisos; y documentar el desarrollo con productos GP/IS y pruebas verificables.

## Alcance y decisiones acordadas

Se implementan M1 Biblioteca, M2 Fichas, M3 Acceso oficial, M4 Listas y evidencias, M5 Tablero, M6 Reportes y M7 Administración. Los perfiles de software Entrada, Básico, Intermedio y Avanzado se presentan como contenido administrable. El tratamiento exhaustivo exigido corresponde al Básico; las demás partes tienen al menos cinco ítems de apoyo propios.

Organizaciones y proyectos son ámbitos independientes, con catálogo compartido y evaluaciones separadas. No existe relación padre–hijo ni porcentaje agregado entre ámbitos. Cada usuario tiene un rol global y asignaciones explícitas: admin accede a todo; evaluator edita ámbitos asignados; consultant consulta y exporta únicamente sus asignaciones.

Se adoptaron tres semanas, conforme al cronograma de la actividad, frente a las dos indicadas en la portada. Es una decisión de planificación, no una afirmación de tres semanas ya ejecutadas. La fecha concreta de entrega y disponibilidad del equipo deben confirmarse en Moodle y con sus integrantes.

## Requisitos y trazabilidad

La matriz editable docs/01_matriz_trazabilidad.md contiene la relación completa de RF-01 a RF-15, RNF-01 a RNF-07 y ocho criterios de rúbrica. Los requisitos se implementan mediante rutas, servicios y restricciones de base, y se comprueban con escenarios que incluyen permisos y datos históricos, además de presentación visual.

RF-01 a RF-04 se atienden con biblioteca, búsqueda, mapa, fichas y fuentes. RF-05 a RF-08 cubren ámbitos, listas, cuatro respuestas y evidencias. RF-09 a RF-12 se implementan en el cálculo, desglose por procesos, tablero y brechas. RF-13 a RF-15 se corresponden con reportes, historial y administración. La carga inicial satisface los mínimos de la Tabla 7; el criterio de todas las tareas del Básico no se marca completo mientras falte su cotejo íntegro.

La persistencia y seguridad tienen pruebas automatizadas. El recorrido de respuesta se apoya en guardado progresivo: desde la ficha se abre/crea una evaluación y se elige una respuesta. La comprobación con una persona nueva permanece pendiente y se distingue del recorrido técnico con navegador automatizado.

## Justificación tecnológica

Node.js 24 permite compartir JavaScript entre servidor y mejora progresiva, y proporciona SQLite y criptografía sin un servidor de datos adicional. Express organiza rutas y middleware; EJS produce HTML del servidor. Este enfoque permite navegación y formularios convencionales, con JavaScript solo para guardado rápido y gráficos.

SQLite es apropiado para el despliegue acordado de una instancia y un escritor. Su archivo y las evidencias se conservan en un volumen persistente. La aplicación incorpora una exclusión por instalación para que mantenimiento y servidor no operen simultáneamente sobre ese conjunto. No se afirma soporte para réplicas, múltiples hosts o una escala ilimitada.

PDFKit genera reportes y documentos académicos; PptxGenJS produce diapositivas editables. La presentación PDF se renderiza desde la misma fuente JSON. JSZip empaqueta evidencias y un manifiesto. Playwright comprueba recorridos y obtiene capturas reales. Las versiones exactas se fijan en package-lock.json y las instalaciones siguientes utilizan npm ci.

## Arquitectura

La presentación comprende vistas EJS, CSS y JavaScript progresivo. Las rutas HTTP validan entradas y aplican autenticación, origen, CSRF y permisos. Los servicios concentran cálculo, evaluación, evidencias y reportes. Los repositorios ejecutan consultas parametrizadas sobre SQLite; las migraciones definen relaciones, dominios y protecciones históricas.

![Figura 1. Arquitectura de la aplicación. Elaboración propia a partir de la implementación.](diagramas/arquitectura.png)

La aplicación se crea como función con base y configuración inyectables. Las pruebas usan directorios temporales, puertos libres y relojes controlables. Esta separación permite comprobar reglas sin depender de la interfaz y verificar a la vez los contratos HTTP reales.

## Modelo de datos

Familias, perfiles, normas, relaciones norma–perfil, enlaces, apartados e ítems componen el catálogo. Usuarios, ámbitos y membresías representan identidad y autorización. Evaluaciones, apartados/ítems copiados y respuestas preservan el contexto evaluado. Files conserva metadatos y huellas; evidence relaciona una respuesta con archivo o enlace. Issued_reports conserva payload, responsable y huella de cada emisión. Sessions persiste sesiones; operation_events registra diagnósticos mínimos sin contraseñas ni cuerpos privados.

![Figura 2. Modelo de datos implementado. Las copias por evaluación preservan el contexto histórico.](diagramas/modelo_datos.png)

Claves foráneas, restricciones de dominio e índices impiden relaciones incompatibles y agilizan búsquedas. La copia inicial se construye dentro de una transacción y queda bloqueada. Triggers rechazan cambios de contenido copiado y modificaciones de respuestas/evidencias al cerrarse una evaluación. Los reportes emitidos no se actualizan ni eliminan por rutas de aplicación.

## Implementación de los módulos

La biblioteca permite buscar por código, título y contenido, filtrar familia/tipo/perfil y abrir fichas. El mapa utiliza enlaces textuales distribuidos gráficamente por propósito, con navegación de teclado. La ficha presenta propósito, introducción, audiencia, contenido, perfiles y enlaces externos con notas de acceso y verificación.

![Figura 3. Biblioteca real con las catorce partes cargadas.](capturas/biblioteca.png)

Administración permite altas y ediciones de familias, perfiles, normas, apartados, ítems y enlaces, además de usuarios y ámbitos. Las relaciones norma–perfil se editan en la norma y se validan dentro de su familia. Cambiar de norma un apartado con hijos se rechaza para conservar la jerarquía. Las semillas son de inserción: una nueva ejecución conserva cambios y archivos administrativos.

Las listas copian la edición y el texto al crearse. Una respuesta guarda valor, responsable, fecha, observación y acción. NA requiere una explicación. Las escrituras comparan una revisión optimista; un formulario obsoleto recibe conflicto en vez de sobrescribir cambios de otra sesión. El cierre usa la misma comprobación.

![Figura 4. Evaluación real del ejemplo ficticio.](capturas/evaluacion.png)

Los archivos aceptados se limitan a PDF, PNG, JPEG y texto. La aplicación verifica tamaño, extensión y contenido, usa nombres UUID y conserva metadatos SHA-256. La cuota global y reserva de disco acotan las cargas. Tras una interrupción, los temporales se limpian y los archivos sin fila se separan como huérfanos para revisión; no se ofrecen como evidencia válida ni se borran archivos históricos para ganar espacio.

La secuencia de confirmación mueve el temporal validado y registra sus metadatos dentro de la operación SQLite, con compensación si falla antes de confirmar. Una caída física del disco no se resuelve mediante transacciones: requiere respaldo del conjunto y recuperación documentada.

## Cálculo y estados

La fórmula adoptada es 100 × (C + 0,5 × P) / (T − NA). T cuenta todos los ítems copiados, incluidos los no respondidos. NC aporta cero y NA se excluye del denominador. La cobertura de revisión se presenta separada del cumplimiento.

Con T igual a cero, el porcentaje es no calculable y el estado Sin ítems. Con T positivo sin respuestas, el resultado es 0 % y No iniciado. Si todo es NA, el resultado es no calculable y No aplica. Si hay respuestas y el numerador es cero, corresponde En inicio. Los intervalos son [0,40), [40,80), [80,100) y 100 exacto. Al 100 %, falta de referencia para algún C produce Pendiente de evidencias sin alterar el porcentaje.

El cálculo compara enteros antes de dividir y redondear. Cuando dos decimales ocultarían una diferencia con 40, 80 o 100, la interfaz indica que el valor es inferior al límite. El tablero usa la evaluación más reciente por norma de la familia elegida, suma conteos y muestra cobertura del catálogo. Una norma sin evaluación no se convierte artificialmente en incumplimiento.

![Figura 5. Tablero real del ámbito ficticio.](capturas/tablero.png)

## Historial y reportes

Una evaluación cerrada conserva contexto, resultado y responsable. Las correcciones crean borradores vinculados con el contenido y respuestas del padre; una evaluación nueva desde catálogo utiliza el contenido vigente. La comparación exige mismo ámbito y norma y advierte cambios de alcance o texto.

![Figura 6. Ciclo de evaluación y corrección.](diagramas/ciclo_evaluacion.png)

La emisión de PDF/CSV guarda una copia canónica de datos y su SHA-256. Reproducir un reporte usa ese payload y no nombres/textos actuales del catálogo. La reproducción busca equivalencia de contenido, no identidad binaria entre archivos PDF. El CSV neutraliza prefijos que una hoja de cálculo podría interpretar como fórmulas.

El reporte de Andina Software Demo se generó mediante autenticación y rutas HTTP de la aplicación; la entidad y sus evidencias se identifican como ficticias. No se utiliza ese reporte como prueba de adopción real del equipo.

## Seguridad y operación

Scrypt usa N=131072, r=8, p=1, salida de 64 bytes y sal individual de 16 bytes. La cola se limita a dos derivaciones activas y ocho pendientes. La aplicación limita intentos por correo/IP, regenera la sesión al autenticar y comprueba usuario/asignación vigentes en servidor. Las cargas revalidan permisos después de recibir el cuerpo.

Las cookies usan HttpOnly y SameSite=Lax; en HTTPS debe activarse Secure y configurarse el proxy de confianza. Las sesiones persisten treinta minutos de inactividad, con máximo absoluto de ocho horas. Un registro de revocación impide que una petición tardía recree un SID cerrado o vencido.

El respaldo se realiza en frío, con exclusión compartida del servicio y mantenimiento. Incluye base, archivos, reportes internos y registros, junto con manifiesto y huellas. La restauración solo admite destino limpio y verifica integridad. Las fuentes normativas, secretos y tipografías no forman parte del respaldo de datos de aplicación ni del repositorio compartido.

## Pruebas y resultados

El informe docs/informe_pruebas.md registra comandos, entorno, resultados y límites. Se ejecutaron pruebas automatizadas del cálculo y estados, administración extensible, permisos/asignaciones, CSRF/origen, sesiones, conflictos, copias, cierre/corrección, archivos, reportes y copia/restauración. Las regresiones detectadas por revisión independiente se reprodujeron mediante casos específicos.

El navegador real verificó biblioteca, mapa, selección de ámbito, respuesta progresiva, enlace de evidencia, tablero, historial, administración, navegación inicial por teclado y controles de consultor en tamaño móvil. Las capturas incluidas proceden de esas pantallas funcionales; no son maquetas.

La validación de Docker Compose no sustituye una prueba de contenedor: el motor Linux de Docker Desktop no estuvo disponible. La instalación en otro equipo, el ensayo con una persona nueva y la exposición no se registran como ejecutados. El ensayo de rendimiento local tiene datos y resultados separados y no acredita por sí solo el criterio del laboratorio.

## Integridad académica y gestión GP/IS

Los documentos de evidencias contienen enunciado, plan, roles, cronograma, riesgos, avance y registro de respaldo. Actas, validación de cliente, solicitudes de cambio y aceptación que necesitan participación humana permanecen como plantillas. No se inventaron firmas, reuniones ni aportes por integrante.

La IA asistió el análisis de la guía, diseño EGM, redacción, implementación y pruebas. Goldfish trabajó en contextos nuevos para revisiones independientes; la exclusión de instrucciones del host no se afirma verificada. Los hallazgos y correcciones se conservan en docs/egm. La responsabilidad de revisión académica, validación normativa y contribución real corresponde a los integrantes.

## Conclusiones

La arquitectura construida permite reutilizar el sistema en diferentes proyectos y agregar familias/normas/ítems desde administración. Las copias históricas, permisos y reportes conservan una relación verificable entre contenido, respuestas y resultados. Las pruebas automatizadas detectan regresiones en reglas de negocio y operación y complementan los recorridos visuales.

El proyecto debe presentarse con sus límites reales: cobertura inicial de los mínimos del Básico, verificación exhaustiva de la edición 2011 pendiente, Docker/segunda máquina sin ensayo completo y participación humana por completar. Estos límites condicionan la aceptación final; aprobar el diseño o generar PDF no los convierte en actividades realizadas.

## Contexto del ejemplo exportado

El ejemplo final utiliza una evaluación nueva con 80 ítems copiados del catálogo actual: trece mínimos respondidos y 67 entradas secundarias aún sin respuesta. Las evaluaciones iniciales de trece ítems se conservan como historia. La diferencia de porcentaje entre ellas refleja cambio de alcance y no debe interpretarse como mejora o deterioro de prácticas. El índice de fuente oficial sigue marcado pendiente.

## Referencias

Guía de actividad. (2026). Desarrollo del sistema «ISO-Guía 29110»: biblioteca digital, lista de verificación y tablero de estado de aplicación de la familia ISO/IEC 29110 [Material de clase proporcionado por el usuario]. Universidad de las Fuerzas Armadas ESPE.

International Organization for Standardization & International Electrotechnical Commission. (2011). ISO/IEC TR 29110-5-1-2:2011. https://www.iso.org/standard/51153.html

International Organization for Standardization & International Electrotechnical Commission. (2024a). ISO/IEC 29110-1-1:2024. https://www.iso.org/standard/85337.html

International Organization for Standardization & International Electrotechnical Commission. (2024b). ISO/IEC 29110-1-2:2024. https://www.iso.org/standard/85338.html

OpenJS Foundation. (s. f.). Express: Session middleware. https://expressjs.com/en/resources/middleware/session.html

Node.js. (s. f.). SQLite: Node.js v24 documentation. https://nodejs.org/docs/latest-v24.x/api/sqlite.html

OWASP Foundation. (s. f.). Password Storage Cheat Sheet. https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html

SQLite. (s. f.). SQLite backup API. https://www.sqlite.org/backup.html

Las demás fichas oficiales de las catorce partes y la enmienda se detallan en docs/referencias.md y en cada registro del catálogo.
