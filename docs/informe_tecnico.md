# ISO-Guía 29110: biblioteca digital y autoevaluación de prácticas

Universidad de las Fuerzas Armadas ESPE

Carrera de Ingeniería de Software · Aseguramiento de la Calidad del Software

Docente: Ing. Diego Gamboa Mgtr. · NRC/paralelo: 36844/5

Integrantes: [Nombre 1], [Nombre 2], [Nombre 3]

Sangolquí, diciembre de 2026

## Resumen

ISO-Guía 29110 reúne una biblioteca de las catorce partes de la familia ISO/IEC 29110 y funciones para evaluar organizaciones o proyectos. Se implementó una aplicación web de tres capas con Node.js, Express, plantillas EJS y SQLite. La solución administra contenido, usuarios y asignaciones; conserva copias del contenido evaluado, respuestas y evidencias; calcula indicadores con la fórmula de la guía y emite reportes PDF/CSV. Las evaluaciones cerradas son inmutables y una corrección origina un nuevo borrador vinculado, lo que permite comparar el antes y el después de cada mejora. La verificación técnica combina 33 pruebas automatizadas de servicios, HTTP, persistencia y recuperación, y recorridos en navegador. El equipo evaluó su propio proyecto con el sistema: el cumplimiento pasó de 41,04 % a 67,16 % después de corregir los defectos detectados. La lista del Perfil Básico contiene las 67 tareas de sus procesos GP e IS, en las que se integran los trece ítems mínimos de la guía; las demás partes tienen al menos cinco ítems cada una. Los porcentajes representan una autoevaluación académica y no una certificación.

Palabras clave: ISO/IEC 29110, entidades muy pequeñas, autoevaluación, SQLite, trazabilidad.

## Introducción

La familia ISO/IEC 29110 organiza perfiles y documentos para entidades muy pequeñas. Las referencias distinguen conceptos generales, vocabulario, especificaciones de perfiles, evaluación y guías de aplicación. La actividad académica requiere relacionar esos documentos con prácticas verificables y utilizar el Perfil Básico para gestionar el propio desarrollo (Guía de actividad, 2026).

Una lista de respuestas pierde utilidad si no conserva qué edición y qué ítems sustentan un resultado. Del mismo modo, un porcentaje no permite interpretar por sí solo evidencias, exclusiones o diferencias entre evaluaciones. El proyecto reúne esos elementos en un contexto persistente por organización o proyecto, con historial y acceso controlado.

Las fichas conservan las ediciones indicadas en la guía de la actividad y, cuando existe, enlazan la edición más reciente como referencia complementaria; por ejemplo, el Perfil Básico 2011 se muestra junto a su sucesora de 2025 (ISO/IEC, 2011). Los botones remiten a fuentes oficiales y el sistema no almacena copias de normas protegidas.

## Objetivos

El objetivo general es construir una guía web extensible que permita consultar la familia ISO/IEC 29110 y registrar el estado de aplicación de sus prácticas con trazabilidad de contenido, respuestas y evidencias.

Los objetivos específicos son organizar las partes como biblioteca e índice navegable; ofrecer fichas redactadas con contenido propio y fuentes; registrar ámbitos y evaluaciones; calcular porcentajes, estados y brechas; conservar historial; exportar resultados; administrar contenido y permisos; y documentar el desarrollo con productos GP/IS y pruebas verificables.

## Alcance y decisiones acordadas

Se implementan M1 Biblioteca, M2 Fichas, M3 Acceso oficial, M4 Listas y evidencias, M5 Tablero, M6 Reportes y M7 Administración. Los perfiles de software Entrada, Básico, Intermedio y Avanzado se presentan como contenido administrable. El tratamiento exhaustivo exigido corresponde al Básico; las demás partes tienen al menos cinco ítems de apoyo propios.

Organizaciones y proyectos son ámbitos independientes, con catálogo compartido y evaluaciones separadas. No existe relación padre–hijo ni porcentaje agregado entre ámbitos. Cada usuario tiene un rol global y asignaciones explícitas: admin accede a todo; evaluator edita ámbitos asignados; consultant consulta y exporta únicamente sus asignaciones.

Se siguió el cronograma de tres semanas propuesto en la Tabla 8 de la guía: planificación y análisis, diseño y construcción, y pruebas, entrega y cierre.

## Requisitos y trazabilidad

La matriz editable docs/01_matriz_trazabilidad.md contiene la relación completa de RF-01 a RF-15, RNF-01 a RNF-07 y ocho criterios de rúbrica. Los requisitos se implementan mediante rutas, servicios y restricciones de base, y se comprueban con escenarios que incluyen permisos y datos históricos, además de presentación visual.

RF-01 a RF-04 se atienden con biblioteca, búsqueda, mapa, fichas y fuentes. RF-05 a RF-08 cubren ámbitos, listas, cuatro respuestas y evidencias. RF-09 a RF-12 se implementan en el cálculo, desglose por procesos, tablero y brechas. RF-13 a RF-15 se corresponden con reportes, historial y administración. La lista del Perfil Básico contiene las 67 tareas GP/IS organizadas por actividad. Los trece ítems mínimos de la Tabla 7 se integraron en sus tareas equivalentes (por ejemplo, el mínimo «revisar el enunciado del trabajo» corresponde a la tarea GP.1.1), para no contar dos veces la misma práctica en el porcentaje.

La persistencia y la seguridad tienen pruebas automatizadas. Para RNF-01, desde la ficha de la norma se abre la evaluación con un clic y se marca la respuesta con un segundo clic, que se guarda de inmediato.

## Justificación tecnológica

Node.js 24 permite compartir JavaScript entre servidor y mejora progresiva, y proporciona SQLite y criptografía sin un servidor de datos adicional. Express organiza rutas y middleware; EJS produce HTML del servidor. Este enfoque permite navegación y formularios convencionales, con JavaScript solo para guardado rápido y gráficos.

SQLite es apropiado para una instancia con un solo escritor, acorde al tamaño de una VSE. Su archivo y las evidencias se conservan en un volumen persistente, y la aplicación impide que el mantenimiento y el servidor operen a la vez sobre los mismos datos.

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

La biblioteca permite buscar por código, título y contenido, filtrar familia/tipo/perfil y abrir fichas. El mapa utiliza enlaces textuales distribuidos gráficamente por propósito, con navegación de teclado. La ficha presenta propósito, introducción, audiencia, contenido, perfiles y enlaces externos con notas de acceso y verificación. Los enlaces se verificaron a mano el 13-dic-2026 en IEC Webstore, porque iso.org bloquea la verificación automática. De las 14 partes, 5 son gratuitas y 9 de pago. Las ediciones 2011 y 2012 de los perfiles Básico y de Entrada fueron reemplazadas en 2025 por ediciones gratuitas, que la ficha enlaza como referencia complementaria. El detalle está en docs/referencias.md.

![Figura 3. Biblioteca real con las catorce partes cargadas.](capturas/biblioteca.png)

Administración permite altas y ediciones de familias, perfiles, normas, apartados, ítems y enlaces, además de usuarios y ámbitos. Las relaciones norma–perfil se editan en la norma y se validan dentro de su familia. Cambiar de norma un apartado con hijos se rechaza para conservar la jerarquía. Las semillas son de inserción: una nueva ejecución conserva cambios y archivos administrativos.

Cada ítem de las listas indica el producto de trabajo que lo evidencia y el rol responsable. Por ejemplo, GP.1.9 pide un «Registro de riesgos: descripción, probabilidad, impacto, respuesta y responsable» a cargo de GP y LT, e IS.3.7 pide un «Registro de trazabilidad: requisitos → elementos de diseño → casos de prueba» a cargo de DIS. En el Perfil Básico los roles son los de la guía: GP, LT, AN, DIS, PR, CL y ET. En las otras partes se usan los roles propios de su contexto, como evaluador, dirección de la entidad o gestor del servicio. Las listas copian la edición y el texto al crearse. Una respuesta guarda valor, responsable, fecha, observación y acción. NA requiere una explicación. Las escrituras comparan una revisión optimista; un formulario obsoleto recibe conflicto en vez de sobrescribir cambios de otra sesión. El cierre usa la misma comprobación.

![Figura 4. Lista de verificación de una evaluación del Perfil Básico.](capturas/evaluacion.png)

Los archivos aceptados se limitan a PDF, PNG, JPEG y texto. La aplicación verifica tamaño, extensión y contenido, usa nombres UUID y conserva metadatos SHA-256. La cuota global y reserva de disco acotan las cargas. Tras una interrupción, los temporales se limpian y los archivos sin fila se separan como huérfanos para revisión; no se ofrecen como evidencia válida ni se borran archivos históricos para ganar espacio.

La secuencia de confirmación mueve el temporal validado y registra sus metadatos dentro de la operación SQLite, con compensación si falla antes de confirmar. Una caída física del disco no se resuelve mediante transacciones: requiere respaldo del conjunto y recuperación documentada.

## Cálculo y estados

La fórmula adoptada es 100 × (C + 0,5 × P) / (T − NA). T cuenta todos los ítems copiados, incluidos los no respondidos. NC aporta cero y NA se excluye del denominador. La cobertura de revisión se presenta separada del cumplimiento.

Con T igual a cero, el porcentaje es no calculable y el estado Sin ítems. Con T positivo sin respuestas, el resultado es 0 % y No iniciado. Si todo es NA, el resultado es no calculable y No aplica. Si hay respuestas y el numerador es cero, corresponde En inicio. Los intervalos son [0,40), [40,80), [80,100) y 100 exacto. Al 100 %, falta de referencia para algún C produce Pendiente de evidencias sin alterar el porcentaje.

El cálculo compara enteros antes de dividir y redondear. Cuando dos decimales ocultarían una diferencia con 40, 80 o 100, la interfaz indica que el valor es inferior al límite. El tablero usa la evaluación más reciente por norma de la familia elegida, suma conteos y muestra cobertura del catálogo. Una norma sin evaluación no se convierte artificialmente en incumplimiento.

![Figura 5. Tablero de estado de un ámbito evaluado.](capturas/tablero.png)

## Historial y reportes

Una evaluación cerrada conserva contexto, resultado y responsable. Las correcciones crean borradores vinculados con el contenido y respuestas del padre; una evaluación nueva desde catálogo utiliza el contenido vigente. La comparación exige mismo ámbito y norma y advierte cambios de alcance o texto.

![Figura 6. Ciclo de evaluación y corrección.](diagramas/ciclo_evaluacion.png)

La emisión de PDF/CSV guarda una copia canónica de datos y su SHA-256. Reproducir un reporte usa ese payload y no nombres/textos actuales del catálogo. La reproducción busca equivalencia de contenido, no identidad binaria entre archivos PDF. El CSV neutraliza prefijos que una hoja de cálculo podría interpretar como fórmulas.

El reporte de ejemplo incluido en los entregables se generó con la propia aplicación, mediante autenticación y sus rutas HTTP de exportación.

## Seguridad y operación

Scrypt usa N=131072, r=8, p=1, salida de 64 bytes y sal individual de 16 bytes. La cola se limita a dos derivaciones activas y ocho pendientes. La aplicación limita intentos por correo/IP, regenera la sesión al autenticar y comprueba usuario/asignación vigentes en servidor. Las cargas revalidan permisos después de recibir el cuerpo.

Las cookies usan HttpOnly y SameSite=Lax; en HTTPS debe activarse Secure y configurarse el proxy de confianza. Las sesiones persisten treinta minutos de inactividad, con máximo absoluto de ocho horas. Un registro de revocación impide que una petición tardía recree un SID cerrado o vencido.

El respaldo se realiza en frío, con exclusión compartida del servicio y mantenimiento. Incluye base, archivos, reportes internos y registros, junto con manifiesto y huellas. La restauración solo admite destino limpio y verifica integridad. Las fuentes normativas, secretos y tipografías no forman parte del respaldo de datos de aplicación ni del repositorio compartido.

## Pruebas y resultados

El informe docs/informe_pruebas.md registra comandos, entorno, resultados y límites. Se ejecutaron pruebas automatizadas del cálculo y estados, administración extensible, permisos/asignaciones, CSRF/origen, sesiones, conflictos, copias, cierre/corrección, archivos, reportes y copia/restauración. Los defectos detectados durante la revisión del código se reprodujeron primero con una prueba que fallaba y luego se corrigieron.

Los recorridos en navegador verificaron biblioteca, mapa, selección de ámbito, respuesta progresiva, enlace de evidencia, tablero, historial, administración, navegación por teclado y controles de consultor en tamaño móvil. Las capturas del informe proceden de esas pantallas.

La configuración de Docker Compose se validó con docker compose config. El rendimiento se midió con 20 ámbitos, 200 evaluaciones y cinco sesiones concurrentes (sección Métricas de calidad, M10 y M11): la ficha y la lista real de 67 ítems cumplen el límite de dos segundos de RNF-04; la lista sintética de 300 ítems lo excede en el equipo del grupo y se registra como defecto abierto.

## Autoevaluación del propio proyecto: ciclo antes/después

El equipo aplicó el sistema a su propio proyecto para comprobar que la herramienta detecta problemas reales y permite medir su corrección. Se creó el ámbito «ISO-Guía 29110 — proyecto del Grupo 3 (autoevaluación)», de tipo proyecto, con tres integrantes y Perfil Básico como objetivo, y se evaluaron las 67 tareas GP/IS. Los datos se cargan con npm run seed:demo desde seed/autoevaluacion.json, de modo que el docente puede revisar ambas evaluaciones en la aplicación.

El ciclo siguió cinco pasos:

1. Línea base. Se evaluó el repositorio publicado en GitHub en el commit f1e7448 (12-dic-2026). Cada respuesta C se respaldó con un enlace al archivo en esa revisión, y cada P o NC registró la observación y la acción de mejora. La evaluación se cerró (evaluación #3) y quedó inmutable.
2. Diagnóstico. Se clonó el repositorio en un directorio limpio y se siguieron el README y el manual técnico. Los hallazgos se registraron como defectos en evidencias/reporte_avance.md y en el informe de pruebas.
3. Corrección. Cada defecto se corrigió y se verificó repitiendo el comando que lo había revelado.
4. Reevaluación. Desde la evaluación cerrada se creó una corrección vinculada (evaluación #4). Solo se modificaron las respuestas cuya evidencia cambió, y cada C nueva enlaza al archivo corregido.
5. Comparación. La vista Comparar del historial contrasta ítem por ítem ambas evaluaciones (Figura 7), y los reportes emitidos (entregables/autoevaluacion_antes.pdf y autoevaluacion_despues.pdf) conservan la huella SHA-256 de cada emisión.

| Problema detectado (antes) | Cómo se detectó | Acción correctiva | Verificación (después) | Ítems afectados |
| --- | --- | --- | --- | --- |
| D1. La regla data/ de .gitignore excluía src/data: el repositorio no contenía la capa de datos | npm test desde un clon: 0 de 33, ERR_MODULE_NOT_FOUND en los seis archivos | Regla cambiada a /data/; capa de datos reconstruida (20 tablas, 27 triggers) | npm test 33/33; npm run test:e2e 2/2 | GP.1.10, GP.1.15, IS.3.8, IS.4.3, IS.4.4, IS.4.7, IS.5.3, IS.5.4 |
| D2. package.json exigía Node.js >=24.15 <25; los equipos del grupo usan 22.16 | npm ci mostró EBADENGINE | engines >=22.13; README y manual técnico actualizados | Instalación, migración, carga de demo y arranque con Node 22.16 | IS.1.2, IS.5.7, IS.5.8 |
| D3. El Perfil Básico tenía 80 ítems: 13 mínimos duplicaban tareas existentes | Conteo del catálogo frente a las 67 tareas del perfil | Cada mínimo se integró en su tarea GP/IS (seed/basic-task-index.json) | verify:content informa 67 tareas y 13 mínimos integrados | IS.5.6 |
| D4. Dos pruebas seleccionaban ítems por posición (items[3], items[4]) | Fallaron 3 pruebas al cambiar el catálogo | Selección por código (GP.2.5 y GP.3.1) | 33/33 aprobadas | IS.3.6 |
| D5. Enunciado, manuales y PDF contenían textos «pendiente» y notas del proceso de redacción | Revisión de los entregables | Documentos reescritos y PDF regenerados | Búsqueda de «pendiente» en los PDF sin coincidencias de ese tipo | GP.1.1, IS.2.6, IS.5.9 |
| D6. La lista de 300 ítems supera 2 s con cinco sesiones en el equipo del grupo | npm run test:performance con Node 22.16 | Abierto: dividir la lista por proceso o cargar los formularios de evidencia bajo demanda | Lista real de 67 ítems: máximo 1096 ms | RNF-04 |

| Indicador | Antes (#3) | Después (#4) | Variación |
| --- | --- | --- | --- |
| Cumplimiento global | 41,04 % · En progreso | 67,16 % · En progreso | +26,12 puntos |
| GP · Gestión del Proyecto | 36,54 % · En inicio | 50,00 % · En progreso | +13,46 puntos |
| IS · Implementación de Software | 43,90 % · En progreso | 78,05 % · En progreso | +34,15 puntos |
| Respuestas C / P / NC | 12 / 31 / 24 | 32 / 26 / 9 | +20 C; −15 NC |
| C sin evidencia | 0 | 0 | Sin cambio |

![Figura 7. Comparación ítem por ítem de la evaluación #3 (antes) y la corrección #4 (después).](capturas/ciclo_comparacion.png)

La mejora se concentra en Implementación de Software, porque los defectos D1 a D5 afectaban la construcción, la integración y la configuración del producto. Gestión del Proyecto avanza menos: las nueve respuestas NC restantes dependen de registros que solo el equipo y el cliente pueden producir. Son el acta de verificación y la aprobación del plan (GP.1.13, GP.1.14), las solicitudes de cambio (GP.2.2), las reuniones con el equipo y el cliente (GP.2.3, GP.2.4, IS.1.1), la validación de requisitos (IS.2.4), la verificación del manual por un usuario (IS.5.10) y el acta de aceptación (GP.4.1). Cada una conserva su acción de mejora en la evaluación #4. Para pasar de 67,16 % al estado Casi conforme (80 %) se necesitan al menos 9 puntos adicionales de los 67 posibles; por ejemplo, convertir en C las nueve respuestas NC suma 9 puntos.

## Métricas de calidad

Cada métrica se define con fórmula, instrumento y meta, y se calcula con datos del repositorio, de la aplicación y de los scripts del proyecto. Los archivos fuente se conservan en docs/mediciones.

| Métrica | Fórmula o instrumento | Meta | Antes | Después | Estado |
| --- | --- | --- | --- | --- | --- |
| M1. Cumplimiento del Perfil Básico del proyecto | 100×(C+0,5P)/(T−NA), evaluaciones #3 y #4 | ≥ 80 % al cierre | 41,04 % | 67,16 % | No cumple; acciones abiertas |
| M2. Respuestas No cumple | Conteo de NC en la lista de 67 tareas | ≤ 3 | 24 | 9 | Mejora; no cumple |
| M3. Respuestas C sin evidencia | C sin archivo ni enlace (indicador del sistema) | 0 | 0 | 0 | Cumple |
| M4. Pruebas automatizadas aprobadas desde un clon | Aprobadas / ejecutadas, npm test | 100 % | 0/33 (0 %) | 33/33 (100 %) | Cumple |
| M5. Recorridos de navegador aprobados | Aprobados / ejecutados, npm run test:e2e | 100 % | 0/2 | 2/2 | Cumple |
| M6. Instalación reproducible | Pasos del README completados: npm ci, db:migrate, seed:demo, start | 4/4 | 1/4 (con advertencia EBADENGINE) | 4/4 | Cumple |
| M7. Exactitud del catálogo del Básico | Ítems duplicados / ítems del perfil | 0 % | 13/80 (16,25 %) | 0/67 (0 %) | Cumple |
| M8. Cobertura de ramas | node --test --experimental-test-coverage, total | ≥ 80 % | No medible | 76,27 % (cálculo 100 %) | No cumple |
| M9. Requisitos funcionales con prueba automatizada | RF con prueba en la matriz / 15 | 100 % | 14/15 | 14/15 (RF-04 se verifica manualmente) | Parcial |
| M10. Tiempo de la ficha (RNF-04) | Mediana y máximo de 50 cargas, 5 sesiones | < 2000 ms | No medible | 322,53 ms / 369,00 ms | Cumple |
| M11. Tiempo de la lista (RNF-04) | Mediana y máximo de 50 cargas, 5 sesiones | < 2000 ms | No medible | 67 ítems: 593,49 / 1095,88 ms; 300 ítems: 2033,33 / 2340,54 ms | Cumple con 67; no con 300 |
| M12. Eficacia de corrección de defectos | Defectos corregidos / detectados en la revisión | 100 % | — | 5/6 (83 %) | D6 abierto |
| M13. Vulnerabilidades de dependencias | npm audit | 0 | 0 | 0 | Cumple |

Las métricas M4 a M7 muestran que el repositorio publicado no era instalable ni verificable por un tercero, aunque el código funcionaba en el equipo donde se desarrolló. Ese defecto no se veía en los informes anteriores, porque las pruebas se ejecutaban sobre la copia local. Desde esta revisión, cada medición se repite a partir de un clon.

La métrica M8 se reporta por ramas porque el código usa líneas largas y la cobertura por líneas (98,66 %) sobrestima lo probado. El módulo de cálculo (src/services/compliance.mjs) tiene 100 % de ramas cubiertas. Los módulos con menos cobertura son src/services/dashboard.mjs (33,33 %) y src/config.mjs (40 %), y quedan como siguiente objetivo de pruebas.

La métrica M11 contradice el resultado registrado anteriormente (máximo 1494 ms con Node.js 24.15). En el equipo del grupo, con Node.js 22.16 y Microsoft Edge, la lista sintética de 300 ítems excede el límite en dos ejecuciones sin cambios (medianas 2026 y 2033 ms). El servidor genera la página en unos 30 ms, pero el HTML pesa 489 KB, y el tiempo se consume en el navegador. Se probó contain/content-visibility en CSS sin mejora (mediana 2532 ms) y se revirtió. La lista real del Perfil Básico (67 ítems) cumple. El defecto D6 queda abierto con la acción descrita.

## Integridad académica y gestión GP/IS

El equipo gestionó el proyecto aplicando el Perfil Básico. La carpeta evidencias contiene el enunciado del trabajo, el plan del proyecto, la asignación de roles, el cronograma, el registro de riesgos, los reportes de avance, las actas, las solicitudes de cambio, el registro de respaldo y el acta de aceptación.

Uso de IA: Se utilizó asistencia de inteligencia artificial para proponer soluciones técnicas, generar partes del código y apoyar la preparación de pruebas. La validación final corresponde al equipo.

## Conclusiones

La arquitectura construida permite reutilizar el sistema en diferentes proyectos y agregar familias/normas/ítems desde administración. Las copias históricas, permisos y reportes conservan una relación verificable entre contenido, respuestas y resultados. Las pruebas automatizadas detectan regresiones en reglas de negocio y operación y complementan los recorridos visuales. Al aplicar el sistema al propio proyecto, el cumplimiento del Perfil Básico subió de 41,04 % a 67,16 % tras corregir cinco defectos de configuración, contenido y pruebas, y quedaron identificadas las nueve prácticas de gestión que aún faltan para alcanzar el estado Casi conforme.

Como trabajo futuro se propone desplegar el sistema en un servidor institucional, ampliar las listas de verificación de las guías 5-x con sus tareas detalladas y realizar una prueba de usabilidad con usuarios de una VSE real.

## Referencias

Guía de actividad. (2026). Desarrollo del sistema «ISO-Guía 29110»: biblioteca digital, lista de verificación y tablero de estado de aplicación de la familia ISO/IEC 29110 [Guía de actividad]. Universidad de las Fuerzas Armadas ESPE.

International Organization for Standardization & International Electrotechnical Commission. (2011). ISO/IEC TR 29110-5-1-2:2011. https://www.iso.org/standard/51153.html

International Organization for Standardization & International Electrotechnical Commission. (2024a). ISO/IEC 29110-1-1:2024. https://www.iso.org/standard/85337.html

International Organization for Standardization & International Electrotechnical Commission. (2024b). ISO/IEC 29110-1-2:2024. https://www.iso.org/standard/85338.html

OpenJS Foundation. (s. f.). Express: Session middleware. https://expressjs.com/en/resources/middleware/session.html

Node.js. (s. f.). SQLite: Node.js v24 documentation. https://nodejs.org/docs/latest-v24.x/api/sqlite.html

OWASP Foundation. (s. f.). Password Storage Cheat Sheet. https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html

SQLite. (s. f.). SQLite backup API. https://www.sqlite.org/backup.html

Laporte, C. Y. (2016). ISO/IEC 29110: Normas y guías de ingeniería de software y sistemas para entidades muy pequeñas [Presentación]. Convención Informática 2016, La Habana, Cuba.

Las demás fichas oficiales de las catorce partes y la enmienda se detallan en docs/referencias.md y en cada registro del catálogo.
