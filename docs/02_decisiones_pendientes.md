# Decisiones previas al diseño

Fecha: 12 de diciembre de 2026. Estado: **Node.js, SQLite, Docker Compose, tres semanas, alcance y reglas D-03 a D-08 aprobados por el usuario; revisión conceptual Goldfish completada; diseño pendiente**.

## D-01. Tecnología

Decisión del usuario: «Node.js con SQLite». La selección tecnológica queda acordada. Se conserva la comparación de alternativas como antecedente; los detalles de bibliotecas y arquitectura se precisarán en el diseño.

Docker Compose está acordado por el usuario para el despliegue. SQLite se integra en el proceso Node.js y accede a archivos; no requiere un servicio de base de datos separado. Propuesta de detalle para el diseño: contenedor de la aplicación, directorio `/app/data` montado en un volumen persistente para la base de datos y sus archivos auxiliares, y almacenamiento persistente de evidencias. Incluir Dockerfile, Compose y procedimiento de respaldo/restauración después de aprobar el diseño. Probar recreación del contenedor y recuperación de evaluaciones y evidencias. No se ha creado ni probado aún esa configuración.

Comprobación local posterior: Docker Compose v5.7.0 está instalado. La primera consulta a Docker Engine informó que el conducto `docker_engine` no existía; además se informó acceso denegado al archivo de configuración Docker del usuario. Al repetir por solicitud del usuario, Docker Client 29.9.3 respondió, pero el motor devolvió «permission denied» tanto en `docker_engine` como en `dockerDesktopLinuxEngine`. La segunda ruta también se probó con un directorio temporal de configuración, sin modificar la configuración del usuario. No se ha iniciado Docker Desktop ni ejecutado un contenedor. La prueba de despliegue queda pendiente de acceso al motor desde esta sesión; estos resultados no permiten afirmar que el motor esté detenido.

Fuentes: [arquitectura de SQLite](https://www.sqlite.org/serverless.html) y [volúmenes de Docker](https://docs.docker.com/engine/storage/volumes/). La persistencia depende de conservar el volumen; el respaldo debe describirse y probarse por separado.

Las tres alternativas consideradas permiten separar presentación, negocio y datos:

| Alternativa | Mecanismo | Ventajas prácticas | Costes y condiciones de fallo |
| --- | --- | --- | --- |
| Python + Django + plantillas HTML + SQLite | Aplicación de servidor con ORM, migraciones y administración; servicios separados para cálculo y evaluación. | Autenticación, formularios y administración integrables; instalación local con una base de datos en archivo. | Hay que instalar dependencias y verificar versión de Python compatible; SQLite necesita replanteamiento ante muchas escrituras concurrentes o múltiples instancias. |
| JavaScript/TypeScript + Node.js + Express + plantillas HTML + SQLite | Rutas y vistas de servidor; módulos explícitos para negocio y repositorios. | Un lenguaje para servidor e interacciones del navegador; persistencia local simple. | Hay que integrar y probar administración, sesiones, validaciones y protección de formularios; una selección excesiva de paquetes incrementa mantenimiento. |
| Java + Spring Boot + Thymeleaf + PostgreSQL | Controladores, servicios, repositorios y base de datos separada. | Estructura explícita para capas, transacciones y permisos; adecuada si el equipo conoce Java. | Instalación y configuración de base de datos, dependencias y mayor consumo de recursos; puede exceder el tiempo disponible sin experiencia previa. |

Fuentes oficiales consultadas para describir las opciones: [Django](https://docs.djangoproject.com/en/5.2/intro/overview/), [Express](https://expressjs.com/) y [Spring Boot](https://spring.io/projects/spring-boot/). Las versiones exactas se fijarán tras seleccionar y comprobar compatibilidad; no se eligen por la fecha del último lanzamiento.

Comprobaciones locales: Node.js v24.15.0 y Python 3.14.6 ejecutables; Java disponible; SDK .NET 11.0.101 disponible. Django no está instalado en el Python comprobado. Existe ReportLab para generar documentos. No hay dependencias del proyecto ni repositorio Git inicializado. Los intentos de descargar herramientas desde PyPI no tuvieron conectividad; cualquier instalación pendiente debe verificarse antes de prometer ejecución. No se ha modificado la instalación de herramientas del usuario.

## D-02. Duración y fecha

Decisión del usuario: utilizar **tres semanas**, siguiendo las fases de la Tabla 8: semana 1, planificación y análisis; semana 2, diseño y construcción; semana 3, integración, pruebas, entrega y cierre. Se conserva en el informe la discrepancia con las dos semanas de portada. Esta elección es del usuario y no acredita aprobación del docente. La fecha concreta de entrega remite a Moodle y sigue pendiente; no asignar fechas ficticias.

## D-03. Evaluación sin respuestas

La fórmula literal es `100 × (C + 0,5 × P) / (T − NA)`. T es el total de ítems de la norma, no solo los respondidos. Propuesta: si T > 0 y no hay respuestas, devolver 0 % y estado «No iniciado»; mostrar aparte cantidad de respuestas y cobertura. Si T = 0, señalar «Sin ítems» y porcentaje no calculable, para no confundir catálogo incompleto con incumplimiento.

Alternativa que requiere aprobación explícita: calcular solo sobre respondidos. Cambia el significado de T en el PDF y puede inflar el avance; no aplicarla silenciosamente.

## D-04. Cero con respuestas

La Tabla 4 reserva 0 % «No iniciado» a la ausencia de ítems evaluados, pero el siguiente intervalo comienza en 1 %. Una evaluación con NC produce 0 % y queda fuera de los intervalos. Propuesta: con al menos una respuesta guardada y resultado menor que 40 %, usar «En inicio», incluido 0 %. Si solo se respondieron algunos NA y aún quedan ítems sin responder, también se considera iniciado. La excepción de todos los ítems NA se resuelve primero según D-05. Preservar el conteo de respuestas.

## D-05. Todos los ítems NA

Si NA = T, el denominador es cero. Propuesta: porcentaje nulo y estado separado «No aplica», con explicación; no presentar 0 % ni 100 %. Mostrar además cobertura de revisión del 100 % y conservar justificación de NA. En agregaciones, excluir conjuntos sin ítems aplicables y explicar el denominador.

## D-06. Límites decimales y redondeo

La tabla utiliza intervalos enteros y no define 39,5 %, 79,5 % o 99,5 %. Propuesta de intervalos continuos, después de resolver vacíos y NA: `[0,40)` En inicio; `[40,80)` En progreso; `[80,100)` Casi conforme; `100` candidato a Conforme. Clasificar con el valor exacto y redondear solo para pantalla. Probar 0, 0,5, 1, 39,5, 40, 79,5, 80, 99,5 y 100, además de valores cercanos a los límites.

Evitar que un valor menor que 100 se vea como 100 por redondeo: mostrar precisión adicional o indicar explícitamente que no llega a 100.

## D-07. Cien por ciento y evidencia

La interpretación de Conforme exige evidencia de todos los ítems aplicables, pero la fórmula no examina evidencias. Propuesta: conservar porcentaje numérico y exigir evidencia por cada C aplicable para mostrar «Conforme»; si falta evidencia, mostrar una advertencia y estado específico pendiente de evidencia, sin afirmar conformidad. Otra opción es impedir guardar C sin evidencia, con impacto en el recorrido de menos de tres clics. Esta decisión debe acordarse junto con la usabilidad.

NA no es evidencia de cumplimiento; su justificación y revisión deben quedar visibles. Una autoevaluación académica no equivale a certificación.

## D-08. Agregación por organización y proceso

La guía exige porcentajes por norma, proceso y organización, pero solo da la fórmula por norma. Propuesta: sumar C, P, T y NA de un conjunto definido de evaluaciones antes de aplicar la fórmula; no promediar porcentajes de normas con distinto número de ítems. Para el tablero actual, usar una sola evaluación seleccionada o la más reciente por norma y organización; mostrar cuáles se incluyeron. Conservar el historial para comparar sin contar varias veces la misma norma.

Propuesta concreta para aprobación: incluir en el porcentaje global solamente la evaluación más reciente de cada norma para esa organización, contando todos los ítems de cada evaluación, incluidos los no respondidos. Mostrar separadamente la cobertura del catálogo: normas con evaluación frente al total de normas activas de la familia seleccionada. Las normas sin evaluación quedan fuera del porcentaje y visibles como «Sin evaluación»; no ocultarlas ni presentar el indicador como cobertura total. Si no hay evaluaciones, mostrar porcentaje global no calculable y «Sin evaluaciones». Si todas las evaluaciones incluidas son íntegramente NA, mostrar porcentaje no calculable y «No aplica». La comparación histórica debe indicar las evaluaciones y versiones de contenido comparadas.

## D-09. Historial, edición y eliminación

Propuesta: evaluaciones conservadas con la versión de sus ítems y las evidencias utilizadas. Archivar contenido utilizado en evaluaciones en vez de eliminarlo de forma que destruya el historial. Definir si una evaluación cerrada se modifica o se crea una nueva revisión. Desactivar usuarios no debe borrar su atribución histórica.

## D-10. Permisos y organizaciones

La guía nombra administrador, evaluador y consultor, pero no precisa si todos ven todas las organizaciones. Propuesta inicial para discutir: administrador gestiona contenido y usuarios; evaluador gestiona evaluaciones autorizadas; consultor consulta y exporta evaluaciones autorizadas. Definir la asignación de organizaciones y el permiso para crear, archivar y exportar. Probar accesos directos del servidor además de botones visibles.

## D-11. Ediciones, acceso y contenido normativo

Cubrir exactamente las 14 partes de la Tabla 6; tratar las dos guías de sistemas como fichas separadas y vincular la enmienda de 3-2. Si una fuente muestra una edición sucesora, documentarla sin reemplazar la edición académica sin acuerdo. Comprobar texto completo oficial del Perfil Básico antes de afirmar cobertura de todas sus tareas. Los resúmenes del catálogo no bastan para extraer una lista exhaustiva.

El sitio [ISO Publicly Available Standards](https://standards.iso.org/ittf/PubliclyAvailableStandards/index.html) informa que el antiguo servicio ITTF cerró y remite a las tiendas ISO/IEC. El [catálogo de 1-1:2024](https://www.iso.org/standard/85337.html) muestra precio cero. El [catálogo de 5-4:2025](https://www.iso.org/standard/82668.html) también muestra precio cero, mientras la guía solo indica «Catálogo ISO». Son verificaciones iniciales de las páginas, no pruebas de que se haya descargado el documento completo. Etiquetar acceso real y no deducir derechos de redistribución de un precio cero.

## D-12. Datos reales del equipo y entrega

Pendientes: nombres de los tres integrantes, reparto real de roles, identificadores académicos de portada, fecha Moodle y destino de despliegue. `git config user.name` devuelve Paul Moreno; este dato solo identifica la configuración local y no acredita integrantes ni aportes.

Las actas, firmas y aceptaciones quedarán como plantillas pendientes hasta su participación real. La organización de ejemplo, sus respuestas y evidencias se identificarán como ficticias. No generar commits con identidades atribuidas artificialmente. Documentar el uso de IA por actividad y conservar fuentes editables de los PDF.

## D-13. Perfil Básico completo y reutilización en otros proyectos

El usuario reiteró la cobertura completa del Básico y pidió que el sistema sea escalable a otros proyectos. Incorporado al brief y a la matriz como U-01–U-03: Básico con GP/IS, actividades, tareas y evidencia verificadas; catálogo de perfiles exigidos; proyectos adicionales con evaluaciones e historiales independientes; catálogo administrable común.

No se toma «perfiles del básico» como una nueva taxonomía normativa: Básico es un perfil, cuyas tareas deben cubrirse completamente. Entrada, Intermedio y Avanzado también forman parte del catálogo exigido. No se afirma que el inventario de tareas del Básico esté ya verificado.

En el diseño deben acordarse la relación organización/proyecto y el ámbito de los agregados. La fórmula permanece aprobada; no se decidirá sin acuerdo una agregación que mezcle distintos proyectos. La reutilización solicitada no presupone servicios distribuidos ni cambia la tecnología acordada. Esta precisión llegó después de la revisión conceptual y debe incluirse en el diseño y su futura revisión.

Resolución posterior T-01: el usuario seleccionó **A**, organizaciones y proyectos como registros evaluables independientes, sin relación padre–hijo. Cada registro tiene evaluaciones, evidencias e historial propios; el catálogo se comparte. El cálculo se realiza dentro del ámbito seleccionado y no consolida distintos proyectos. Se añadió al diseño el modelo de ámbito y su recorrido de evaluación. No se atribuye al usuario un motivo de descarte de B.

## D-14. Interfaz web, T-02

Alternativas presentadas en `design_draft.md`: A, Express con páginas HTML/plantillas EJS y JavaScript de apoyo; B, API Express con React/Vite y compilación del frontend. Ambas conservan Node.js, SQLite, las tres capas y T-01. Incluyen mecanismo, costes y condiciones de dificultad. **El usuario seleccionó A**. Se incorporaron responsabilidades de vistas, controladores, servicios y repositorios y un diagrama del recorrido de guardado. No se atribuye al usuario un motivo de descarte de B.

## D-15. Conservación histórica del contenido, T-03

Alternativas presentadas: A, copia del contenido y su contexto por evaluación; B, revisiones inmutables compartidas del catálogo. **El usuario seleccionó A**. Cada evaluación copia sus apartados, ítems y contexto al crearse, y las respuestas se vinculan a esos ítems copiados. El contenido histórico no se actualiza al editar el catálogo. La política concreta de cierre, corrección y evidencias todavía debe precisarse; fórmula y estados aprobados sin cambios.

## D-16. Asignación de roles, T-04

Alternativas presentadas en el diseño: A, rol general por usuario y ámbitos asignados; B, roles de evaluador/consultor por ámbito y administrador general. **El usuario eligió A**. Se incorporó la matriz de permisos: administrador gestiona contenido, usuarios y ámbitos; evaluador edita evaluaciones de ámbitos asignados; consultor consulta y exporta los asignados. Las operaciones sobre evidencias también comprueban acceso en servidor. No se atribuye un motivo de descarte de B al usuario.

## D-17. Cierre y correcciones, T-05

Se presentaron A, borrador editable y cierre inmutable con nueva evaluación para correcciones; B, revisión automática conservada con cada cambio. **El usuario eligió A**. El cierre es un estado de edición y no una firma, aceptación del cliente ni certificado de conformidad. Las correcciones crean otro borrador vinculado y conservan la evaluación anterior. Tablero y agregación mantienen la regla de evaluación más reciente por norma, sin preferir automáticamente cerradas. Se completaron en el plan técnico las propuestas de datos, seguridad, archivos, exportación, recuperación y verificación, pendientes de aprobación de sección.

## Secuencia de aprobación EGM

1. Aclarar estas decisiones de una en una, empezando por la tecnología.
2. Guardar hipótesis y alcance verificables; solicitar confirmación de preparación para revisión Goldfish.
3. Ejecutar revisión independiente con contexto nuevo y conservar resultados reales.
4. Alinear el brief; redactar y aprobar el diseño por secciones conforme a EGM.
5. Tras aprobación del diseño, pasar a implementación según la autorización del usuario; continuar con pruebas y documentos del sistema construido.

Node.js, SQLite, Docker Compose y el calendario de tres semanas están aprobados por el usuario. Mediante «si esta bien», en respuesta a la confirmación de la propuesta de alcance y cálculo, el usuario aprobó las reglas detalladas en `04_reglas_calculo_propuestas.md` y autorizó iniciar Goldfish. Las secciones D-03 a D-08 conservan la palabra «propuesta» como antecedente: su resolución exacta es el documento 04 aprobado. La aprobación no incluye decisiones nuevas de arquitectura ni equivale a aprobación del diseño final. Pruebas del sistema pendientes porque todavía no existe implementación.

Revisión conceptual completada: siete lentes nativas y sus reportes íntegros, sin fallos, en `docs/egm/revisiones/`. Síntesis en `docs/egm/revision_concepto.md` y brief en `concepts_brief.md`: 0 bloqueos conceptuales, 11 asuntos mayores y 3 menores después de deduplicar. Las recomendaciones nuevas siguen pendientes de decisión; no se interpretan como aprobación del diseño ni como pruebas del sistema.

El usuario aprobó posteriormente el brief completo e indicó continuar. Se inició egm-draft con ese contexto y se redactó `design_draft.md`, primera sección: problema, visión general, objetivos y límites. Esa sección requiere aprobación antes del plan técnico. No se reabre la aprobación del brief ni se interpreta como diseño final aprobado.

El usuario aprobó la primera sección mediante «si». Se inició el plan técnico y se presentaron las alternativas T-01: registros evaluables independientes, o una organización con proyectos y ámbitos de evaluación separados. Ninguna alternativa está elegida. Las dos conservan la fórmula y evitan consolidar resultados de proyectos sin acuerdo. El plan técnico completo todavía no está aprobado.

El usuario eligió después T-01 A. Esa decisión está incorporada al diseño. Continúa pendiente T-02 y la aprobación del plan técnico completo; no se vuelve a solicitar la elección de T-01.

El usuario eligió T-02 A. La interfaz será Express/EJS con JavaScript de apoyo. Continúan pendientes T-03 y la aprobación del plan técnico completo; no se vuelven a solicitar las decisiones T-01 o T-02.

El usuario eligió T-03 A. Se incorporó al diseño el modelo de copias por evaluación y su diagrama de relaciones. Continúan pendientes T-04 y la aprobación del plan técnico completo; no se vuelve a solicitar T-03.

El usuario eligió T-04 A. Se incorporó el modelo de rol general y asignaciones de ámbitos y su matriz de permisos. Continúan pendientes T-05 y la aprobación del plan técnico completo; no se vuelve a solicitar T-04.

El usuario eligió T-05 A. Las cinco decisiones principales están incorporadas. El plan técnico está redactado para aprobación, sin implementación ni pruebas del sistema. La próxima transición es aprobar esa sección y redactar alternativas consideradas conforme a EGM Draft.

El usuario aprobó el plan técnico completo mediante «si». Se redactó la sección de alternativas consideradas en `design_draft.md`, partiendo del brief y de T-01 a T-05. Distingue costes del diseño y motivos expresados por el usuario: estos últimos no se inventan. La sección requiere aprobación antes del plan detallado de implementación; no se ha creado código ni ejecutado pruebas del sistema.

El usuario aprobó la sección de alternativas mediante «si». Se redactó el plan detallado: esquema, servicios, rutas, validación, lista explícita de archivos, secuencia, pruebas y entregables. Requiere aprobación de sección antes de finalizar el diseño. No se han creado archivos de producción ni ejecutado pruebas del sistema. La cobertura normativa completa del Básico 2011 continúa como condición de aceptación y no se da por satisfecha con los mínimos.

El usuario aprobó el plan detallado mediante «si». Se conciliaron diseño y brief, sin contradicciones pendientes, en `docs/egm/conciliacion_diseno.md`. Todas las secciones de egm-draft están aprobadas. Sigue pendiente seleccionar el destino final de guardado, propuesto como `docs/designs/iso-guia-29110.md`, y ejecutar la revisión independiente del diseño completo. No se inicia implementación en esta fase.

El usuario confirmó el destino definitivo mediante «si». Se guarda el diseño en `docs/designs/iso-guia-29110.md`, ajustando enlaces relativos y conservando el borrador de raíz como fuente de trabajo. La siguiente fase es egm-review: el modo de ejecución se selecciona según su protocolo antes de iniciar las etapas de revisión. No se considera realizada ninguna revisión de diseño por el guardado del archivo.


## Resoluci?n Goldfish e inicio de construcci?n

El usuario respondi? ?acepto todas?: se aplicaron las 22 propuestas del informe de resoluci?n (12 Major y 10 Nit). Se conservan decisiones A, f?rmula, tecnolog?a y alcance. Revisi?n completa terminada; implementaci?n, pruebas y entregables autorizados. No se atribuyen resultados de pruebas a la aprobaci?n del dise?o.
