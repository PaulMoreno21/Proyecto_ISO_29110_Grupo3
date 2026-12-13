# ISO-Guía 29110: matriz de trazabilidad inicial

Fecha de levantamiento: 12 de diciembre de 2026. Fuente principal: `Guia_Actividad_ISO_29110_ESPE (1).pdf`, 12 páginas, leído íntegramente mediante extracción local de texto. Las páginas siguientes corresponden a la numeración física del PDF.

Estado de todas las filas: **pendiente de diseño, implementación y verificación**, salvo donde se indique expresamente una comprobación documental. Los destinos son propuestas de organización, no archivos existentes ni resultados de pruebas. Esta matriz se actualizará con rutas y resultados reales después de aprobar el diseño.

## Requisitos funcionales

| ID / fuente | Criterio verificable | Implementación prevista | Prueba de aceptación prevista | Evidencia documental prevista |
| --- | --- | --- | --- | --- |
| RF-01, p. 5 | Mostrar todas las partes agrupadas en visión general, perfiles, evaluación y certificación, y guías. | Catálogo basado en familias y normas persistidas; índice agrupado y buscador. | Comprobar las 14 partes de la Tabla 6 y sus grupos; buscar por código y palabras. | Inventario de contenido; captura de biblioteca; informe técnico. |
| RF-02, p. 5 | Introducción propia y fuentes en cada parte. | Fichas con texto original y referencias oficiales registradas. | Revisar 14 introducciones y correspondencia entre fuente, edición y ficha. | Registro de fuentes y revisión editorial. |
| RF-03, p. 5 | Mapa gráfico con navegación a las fichas. | Mapa generado desde los datos, enlaces y alternativa textual accesible. | Abrir cada ficha desde el mapa con ratón y teclado. | Capturas y manual de usuario. |
| RF-04, p. 5 | Botón de descarga o consulta oficial en cada ficha. | Enlace registrado con tipo de acceso, fecha y resultado de verificación. | Comprobar destino, norma y acceso de los 14 botones; no confundir vista previa con texto completo. | Registro de verificación de enlaces y capturas. |
| RF-05, p. 5 | Registrar organización o proyecto, nombre, personas y perfil objetivo. | Formulario persistido con validación y permisos. | Crear, editar, rechazar datos inválidos y recuperar tras reinicio. | Manual; informe de pruebas; organización ficticia de demostración. |
| RF-06, p. 5 | Lista propia por parte, por proceso, actividad y tarea cuando corresponda. | Apartados e ítems editables; jerarquía y orden explícitos. | Comprobar todas las tareas verificadas del Perfil Básico, sus 13 mínimos y ≥5 ítems en cada una de las otras 13 partes. | Matriz tarea–ítem–fuente y catálogo de listas. |
| RF-07, p. 5 | Responder C, P, NC o NA. | Respuestas validadas y guardadas por evaluación. | Guardar cada valor, modificarlo y rechazar valores ajenos al dominio. | Pruebas funcionales y manual. |
| RF-08, p. 6 | Evidencia por archivo o enlace, observaciones, responsable y fecha. | Evidencias ligadas a respuestas; almacenamiento controlado y descarga autorizada. | Adjuntar archivo y enlace, recuperar ambos y rechazar cargas inválidas; comprobar permisos. | Ejemplos ficticios identificados; pruebas y capturas. |
| RF-09, p. 6 | Calcular cumplimiento por norma, proceso y organización. | Servicio único de cálculo según las reglas confirmadas del documento 04; implementación pendiente. | Casos con C/P/NC/NA, vacíos, ceros y agrupaciones; comparación con cálculo manual. | Especificación del cálculo y resultados automatizados. |
| RF-10, pp. 6–7 | Asignar estado según Tabla 4 y reglas acordadas. | Clasificador separado del redondeo de pantalla y de la validación de evidencias. | Casos frontera y decimales; diferenciar 0 sin revisar, 0 revisado y todos NA. | Registro de decisiones y pruebas de estados. |
| RF-11, p. 6 | Tablero con indicadores y gráficos por norma. | Resumen por organización, norma y proceso con filtros. | Verificar coincidencia con respuestas persistidas y exportación. | Capturas reales del tablero y manual. |
| RF-12, p. 6 | Listar NC y P con acción de mejora. | Consulta de brechas con acción editable y responsable. | Comprobar inclusión de NC/P, exclusión de C/NA y persistencia de acciones. | Reporte de ejemplo y pruebas. |
| RF-13, p. 6 | Exportar a PDF o a hoja de cálculo. | Exportación desde datos autorizados, con organización, fecha y responsable. | Descargar y abrir archivo; contrastarlo con tablero, estados y brechas. | Reporte real generado por el sistema y prueba de exportación. |
| RF-14, p. 6 | Historial para comparar avance. | Versiones o instantáneas preservadas de evaluaciones y del contenido evaluado. | Crear dos evaluaciones, compararlas y comprobar que editar catálogo no altera la anterior. | Pruebas de historial; captura de comparación. |
| RF-15, p. 6 | Administrar normas, apartados, ítems y usuarios por rol. | Administración persistida, controles en servidor y borrado compatible con historial. | Probar administrador/evaluador/consultor en interfaz y acceso HTTP directo. | Matriz de permisos, manual técnico y pruebas. |

## Requisitos no funcionales

| ID / fuente | Aceptación | Implementación prevista | Verificación prevista | Evidencia prevista |
| --- | --- | --- | --- | --- |
| RNF-01, p. 6 | Marcar un ítem en menos de tres clics desde su ficha. | Contexto de organización/evaluación seleccionado; lista y controles directos. | Medir recorrido de máximo dos clics desde ficha; distinguir prueba técnica de prueba con usuario nuevo real. | Guion, captura y registro de usabilidad; validación humana pendiente si no participa un usuario nuevo. |
| RNF-02, p. 6 | Conservar evaluaciones al cerrar y reabrir. | Base de datos, transacciones y almacenamiento persistente. | Guardar, detener servidor, iniciarlo y verificar evaluaciones y evidencias. | Resultado de prueba de reinicio y manual de respaldo. |
| RNF-03, p. 6 | Autenticación y permisos de edición/consulta. | Hash seguro con sal; sesiones protegidas; autorización en servidor; controles de carga y formularios. | Verificar ausencia de contraseñas en claro, inicio/cierre de sesión, denegaciones y acceso a archivos. | Matriz de permisos e informe de pruebas de seguridad. |
| RNF-04, p. 6 | Ficha y lista cargan en menos de dos segundos en laboratorio. | Consultas e índices adecuados, recursos locales y datos de demostración. | Medir varias cargas, registrar equipo, volumen, entorno y tiempos; validar además en laboratorio real. | Mediciones reales; pendiente de validación del equipo si no es el laboratorio. |
| RNF-05, p. 6 | Git, README, instalación y comentarios principales. | Repositorio ordenado, dependencias fijadas y módulos documentados. | Revisar estado Git e instrucciones; comprobar comentarios donde aportan contexto. | README y manual técnico. El historial de los tres integrantes solo puede provenir de aportes reales. |
| RNF-06, p. 6 | Instalar en equipo distinto. | Instalación reproducible, migraciones, configuración y carga inicial. | Ensayo limpio donde sea posible; repetición en otra máquina por el equipo. | Registro de instalación; no afirmar segunda máquina si no se probó. |
| RNF-07, p. 6 | Contraste, alternativas a imágenes y teclado. | HTML semántico, etiquetas, foco visible, contraste y equivalentes textuales de gráficos. | Recorrer flujos con teclado y revisar contraste/etiquetas; no afirmar certificación de accesibilidad. | Lista de revisión y resultados reales. |

## Cobertura por módulo

| Módulo, p. 5 | Requisitos principales | Recorrido de aceptación | Evidencia |
| --- | --- | --- | --- |
| M1 Biblioteca | RF-01, RF-03 | Índice → búsqueda → mapa → ficha. | Capturas y manual. |
| M2 Fichas | RF-02 | Abrir 14 fichas con código, título, edición, propósito, introducción, audiencia, perfiles, contenido y vínculos. | Inventario editorial y capturas. |
| M3 Documentos | RF-04 | Consultar fuente oficial y reconocer tipo de acceso. | Registro de enlaces. |
| M4 Verificación | RF-05–08, RF-14 | Crear evaluación → responder → adjuntar evidencia → recuperar historial. | Pruebas y evidencias ficticias identificadas. |
| M5 Tablero | RF-09–12 | Ver porcentajes, estados, gráficos y brechas. | Pruebas del cálculo y capturas. |
| M6 Reportes | RF-13 | Exportar evaluación de ejemplo desde la aplicación. | Archivo exportado y prueba. |
| M7 Administración | RF-15 | Agregar familia, norma e ítem sin cambiar código; administrar usuarios. | Pruebas de extensibilidad y permisos. |

## Contenido de la Tabla 6, pp. 8–9

Las ediciones son la línea base exigida por la guía, no una afirmación de vigencia actual. Cualquier sustitución detectada se documentará sin eliminar la cobertura exigida. Los tipos de acceso se verificarán individualmente.

| Parte | Edición de la guía | Lista y verificación previstas |
| --- | --- | --- |
| 29110-1-1 | 2024 | ≥5 ítems propios; visión general; fuente y acceso. |
| 29110-1-2 | 2024 | ≥5 ítems propios; vocabulario; fuente y acceso. |
| 29110-2-1 | 2015 | ≥5 ítems propios; marco y taxonomía; fuente y acceso. |
| 29110-3-1 | 2020 | ≥5 ítems propios; evaluación; fuente y acceso. |
| 29110-3-2 | 2018 + Amd 1:2025 | ≥5 ítems propios; esquema y enmienda vinculados; verificar ambos documentos. |
| 29110-4-1 | 2018 | ≥5 ítems propios; especificaciones de perfiles; fuente y acceso. |
| 29110-5-1-1 | 2012 | ≥5 ítems propios; Perfil de Entrada; fuente y acceso. |
| 29110-5-1-2 | 2011 | Todos los mínimos de Tabla 7 y todas las tareas de la fuente oficial verificadas; GP e IS. |
| 29110-5-1-3 | 2017 | ≥5 ítems propios; Perfil Intermedio; fuente y acceso. |
| 29110-5-1-4 | 2018 | ≥5 ítems propios; Perfil Avanzado; fuente y acceso. |
| 29110-5-3 | 2018 | ≥5 ítems propios; servicios; fuente y acceso. |
| 29110-5-4 | 2025 | ≥5 ítems propios; desarrollo ágil; fuente y acceso. |
| 29110-5-6-1 | 2015 | ≥5 ítems propios; sistemas, Entrada; ficha separada. |
| 29110-5-6-2 | 2014 | ≥5 ítems propios; sistemas, Básico; ficha separada. |

Tabla 7, pp. 9–10: conservar sus 13 enunciados mínimos con identificadores propios, porque la guía repite códigos de actividad (GP.1, GP.2 y GP.3). Mapearlos a tareas oficiales sin presentar esos códigos repetidos como identificadores únicos.

| Mínimo de Tabla 7 | Producto previsto | Prueba / evidencia |
| --- | --- | --- |
| GP.1: revisar enunciado e instrucciones de entrega | Enunciado del trabajo y plan. | Documento elaborado; revisión real del cliente pendiente. |
| GP.1: tareas, estimaciones, calendario, recursos, riesgos y versiones | Plan del proyecto. | Revisar cobertura; aprobación humana pendiente. |
| GP.2: avance y reuniones | Reportes verificables y plantillas de actas. | No inventar reuniones ni participantes. |
| GP.2: respaldo del repositorio | Procedimiento de respaldo. | Registrar ensayo real si se ejecuta; no afirmar periodicidad sin historial. |
| GP.3: avance frente al plan | Seguimiento y acciones correctivas. | Datos reales y diferencias documentadas. |
| GP.3: solicitudes de cambio | Plantilla con estados propuesta/evaluada/aceptada. | Solo completar decisiones reales. |
| GP.4: aceptación del cliente | Plantilla de acta de aceptación. | Firma y aceptación pendientes del cliente. |
| IS.1: revisión del plan al iniciar | Plantilla de revisión inicial. | Participación del equipo pendiente. |
| IS.2: verificación y validación de requisitos | Especificación y registro de validación. | Verificación técnica real; aprobación de cliente pendiente. |
| IS.3: arquitectura y diseño trazables | Diseño, diagramas y esta matriz actualizada. | Revisión EGM y aprobación explícita. |
| IS.4: construcción y pruebas unitarias | Código y resultados. | Ejecución real de pruebas. |
| IS.5: integración y resultados | Casos, procedimientos e informe de pruebas. | Recorridos reales y registro de fallos. |
| IS.6: configuración, usuario y mantenimiento | Entrega reproducible y manuales. | Instalación y demostración. |

## Rúbrica, Tabla 10, p. 11

| Criterio | Peso | Condición de máxima cobertura | Implementación / prueba | Evidencia |
| --- | --- | --- | --- | --- |
| Biblioteca y fichas | 20 % | Todas las partes, contenido coherente, propio y citado. | M1/M2; inventario y revisión editorial de 14 fichas. | Contenido, fuentes y capturas. |
| Acceso a documentos | 10 % | Botones funcionales, enlaces verificados y acceso indicado. | M3; comprobación individual. | Registro de enlaces con fecha y resultado. |
| Listas | 20 % | Ítems completos, cuatro valores y evidencia adjunta. | M4; cobertura de tareas y pruebas de respuestas/archivos. | Catálogo, matriz de tareas y pruebas. |
| Estado y tablero | 15 % | Fórmula, estados automáticos y gráficos claros. | M5; pruebas unitarias, integración y coherencia visual. | Informe de pruebas y capturas. |
| Reportes y administración | 10 % | Exportación y gestión de contenido/usuarios por rol. | M6/M7; exportar y probar permisos. | Reporte generado y matriz de permisos. |
| Calidad técnica | 10 % | Capas, automatización, repositorio y README. | Revisar dependencias, arquitectura e instalación. | Diagramas, código, instrucciones y resultados. |
| Evidencias ISO/IEC 29110 | 10 % | Productos GP/IS completos y coherentes con el trabajo. | Contrastar cada producto con implementación y registros reales. | Carpeta de evidencias; plantillas pendientes claramente marcadas. |
| Presentación | 5 % | Demostración fluida y respuestas fundamentadas. | Ensayar exposición de diez minutos y reparto de tres personas. | Presentación editable/PDF y guion; ejecución humana pendiente. |

Los pesos suman 100 %. La existencia de una fila o documento no acredita una calificación ni aceptación docente.

## Entregables, Tabla 9, pp. 10–11

| ID | Contenido y destino previsto | Comprobación | Participación personal pendiente |
| --- | --- | --- | --- |
| E1 | Código, README, instrucciones, dependencias y documentos para GitHub. | Instalación, Git y coherencia de rutas. | Repositorio remoto y aportes auténticos de tres integrantes. |
| E2 | Sistema ejecutable, datos de demostración y cuenta docente. | Inicio, autenticación y recorridos. | Despliegue externo si se requiere; ensayo en otra máquina. |
| E3 | `entregables/informe_tecnico.pdf` y fuente editable. | Introducción, objetivos, alcance, requisitos, arquitectura, datos, tecnología, implementación, pruebas, conclusiones y referencias; Times New Roman 12, 1,5 y sangría 1,27 cm. | Datos de portada y revisión académica del equipo. |
| E4 | `evidencias/`: enunciado, plan, roles, cronograma, riesgos, avance, actas, cambios, pruebas y aceptación. | Trazabilidad con trabajo real; estados documentales explícitos. | Roles nominales, reuniones, decisiones, validaciones y firmas reales. |
| E5 | Manual de usuario y técnico en PDF con sus editables. | Contrastar instrucciones y capturas con versión construida. | Ensayo de instalación del equipo. |
| E6 | `entregables/evaluacion_ejemplo.*`, producido mediante exportación del sistema. | Abrir y comparar con evaluación persistida de organización ficticia. | No requiere inventar una organización real ni certificar conformidad. |
| E7 | Presentación editable/PDF y guion de diez minutos con tres intervenciones. | Comprobar tiempos y recorrido reproducible. | Identificar participantes, ensayar y exponer. |

## Restricciones transversales

| Restricción / fuente | Tratamiento y verificación | Evidencia |
| --- | --- | --- |
| Tres capas, p. 8 | Separar presentación, servicios de negocio y acceso a datos; revisar dependencias. | Diseño aprobado e informe técnico. |
| Extensión a otras familias sin código, p. 4 | Crear desde administración una familia y su contenido; comprobar navegación, evaluación y exportación. | Prueba de extensibilidad. |
| Derechos de autor, pp. 7–8 | Enlazar originales; no guardar ni distribuir normas de pago ni asumir que gratuidad autoriza redistribución. | Catálogo con origen, acceso y fecha. |
| APA e IA, pp. 11–12 | Estilo requerido por la guía y declaración específica del uso de IA. | PDFs y fuentes editables; declaración del equipo. |
| Evidencias auténticas, solicitud del usuario | Separar ejemplos ficticios, resultados reales y plantillas pendientes. | Etiquetas y registro de procedencia. |
| Dos frente a tres semanas, pp. 1 y 10 | El usuario acordó tres semanas; documentar discrepancia sin atribuir acuerdo docente ni inventar fecha Moodle. | Registro de decisiones; cronograma por completar con fechas reales. |
| Revisión Elephant/Goldfish | Diseño por el agente principal, revisión independiente con contexto nuevo y aprobaciones conservadas. | Revisión conceptual de siete lentes completada en `docs/egm/revision_concepto.md`; diseño y revisión de diseño pendientes. |

## Precisiones posteriores del usuario

Estas precisiones conservan el alcance original y guían el diseño siguiente. Se incorporaron después de la ronda conceptual Goldfish y no se presentan como revisadas por esa ronda.

| ID / instrucción | Aceptación | Implementación a diseñar | Prueba prevista | Evidencia prevista |
| --- | --- | --- | --- | --- |
| U-01. Cobertura del Básico y perfiles | Perfil Básico con ambos procesos GP/IS y todas las tareas verificadas; catálogo con Entrada, Básico, Intermedio y Avanzado además de las demás partes de Tabla 6. | Contenido administrable; correspondencia tarea–ítem–fuente; relación explícita entre perfil y guía. | Revisar inventario completo del Básico frente a fuente 2011 y recuperar las fichas/listas de los cuatro perfiles. | Inventario normativo; prueba de cobertura; manual. No afirmar tareas completas mientras siga pendiente la fuente íntegra. |
| U-02. Reutilización en otros proyectos | Crear proyectos adicionales sin cambiar código; mantener sus evaluaciones, evidencias, responsables, brechas y versiones independientes. | Relación organización/proyecto por acordar; catálogo común; consultas y autorización con ámbito explícito. | Crear proyectos A y B, responder y adjuntar evidencia en A, comprobar B sin cambios y denegar accesos no autorizados. | Pruebas de aislamiento; modelo de datos; demostración. |
| U-03. Extensibilidad por contenido | Agregar familias, normas, apartados e ítems desde administración y utilizarlos en otro proyecto. | Modelo basado en datos y capas separadas, sin condiciones fijas para una organización o norma de demostración. | Registrar familia/norma/ítem nuevos; navegar, evaluar y exportar sin modificar ni recompilar código. | Prueba de extensibilidad y manual de administración. |

Los agregados por organización/proyecto requieren concretar su ámbito en el diseño. La precisión del usuario no autoriza alterar por cuenta propia la fórmula ni la selección de evaluaciones ya acordadas.
