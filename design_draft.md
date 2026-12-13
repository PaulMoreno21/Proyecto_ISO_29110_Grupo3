# ISO-Guía 29110: diseño del sistema y sus entregables

- **Autor de referencia:** Paul Moreno, según el brief y la configuración Git; identidad académica de los tres integrantes por confirmar.
- **Redacción:** asistida por IA mediante EGM; no acredita aportes individuales del equipo.
- **Fecha:** 2026-12-12.
- **Estado del documento:** diseño aprobado por secciones y decisiones T-01 a T-05 A. Diez revisiones Goldfish terminadas. Resolución M01–M12 y N01–N10 aprobada mediante «acepto todas» y aplicada. Transición a implementación autorizada; resultados técnicos en docs/03_registro_lectura_y_estado.md.
- **Contexto aprobado:** [brief conceptual](../../concepts_brief.md), confirmado por el usuario mediante «continuemos si apruebo el brief».
- **Fuente principal de requisitos:** `Guia_Actividad_ISO_29110_ESPE (1).pdf`, leída completa; [matriz de trazabilidad](../01_matriz_trazabilidad.md).

## Overview — Visión general

ISO-Guía 29110 permitirá consultar la familia normativa de la actividad y registrar cómo una organización o un proyecto aplica sus prácticas. La aplicación reunirá fichas explicativas propias, fuentes oficiales, listas de verificación, evidencias, responsables, brechas, indicadores e informes. Una persona debe poder identificar qué se evaluó, con qué edición y lista, y desde qué respuestas se obtuvo un resultado.

El sistema cubrirá las catorce partes de la Tabla 6. Incluirá los perfiles de software Entrada, Básico, Intermedio y Avanzado y las demás guías de la tabla, incluidas las dos partes de ingeniería de sistemas. El Perfil Básico recibirá el tratamiento exhaustivo exigido por la sección 6: sus procesos de Gestión del Proyecto (GP) e Implementación de Software (IS), actividades y todas las tareas verificadas de la edición académica. Cada otra parte tendrá al menos cinco ítems propios. La enmienda de 2025 de la parte 3-2 estará vinculada a su documento base.

El mismo sistema deberá servir para otros proyectos: se reutilizará el catálogo administrable y se conservará el contexto independiente de sus evaluaciones, evidencias e historiales. La organización concreta de esos proyectos y el ámbito de los indicadores se concretan en el plan técnico con ámbitos independientes, manteniendo la fórmula y las reglas ya aprobadas. Agregar contenido compatible con esas reglas no requerirá modificar código.

El resultado de desarrollo incluirá la aplicación y los siete entregables de la guía. Node.js, SQLite, Docker Compose y un horizonte de tres semanas son decisiones confirmadas. La implementación separará presentación, lógica de negocio y datos; las bibliotecas, la estructura concreta de componentes y el modelo se especifican en la sección técnica aprobada.

## The Problem — Problema

La actividad exige consultar documentos de propósitos distintos y relacionarlos con prácticas observables. Un porcentaje aislado no permite determinar qué tareas lo sustentan, qué falta, quién respondió o si sus evidencias siguen asociadas a la evaluación. El sistema necesita mantener esa relación y permitir recuperarla al consultar el historial o generar un reporte.

La guía fija una profundidad desigual de contenido: todas las tareas del Perfil Básico y al menos cinco ítems en cada una de las otras partes. También exige evaluar el propio desarrollo con prácticas GP/IS. Por ello, el catálogo de normas, las evaluaciones de organizaciones ficticias o reales y los documentos de gestión del equipo deben conservar su propósito y procedencia claramente identificados.

El problema de acceso a las fuentes no se resuelve con una lista aparente de tareas. Está pendiente consultar íntegramente el Perfil Básico 2011 por una vía autorizada y contrastar su correspondencia tarea–ítem. Las fichas del catálogo, las muestras incompletas y la edición sucesora de 2025 permiten identificar el documento, pero no acreditan cobertura exhaustiva de 2011. La implementación puede avanzar con contenido identificado como provisional; la aceptación de listas completas depende de cerrar esta verificación.

No hay una aplicación previa en la carpeta ni una descripción comprobada del procedimiento actual del equipo. La justificación se apoya en los requisitos de la actividad. Localizar fuentes, conservar evaluaciones y reconstruir resultados son beneficios esperados que se verificarán mediante recorridos; no se afirmarán ahorros de tiempo sin medirlos.

## Goals — Objetivos y aceptación

| ID | Objetivo | Condición verificable de aceptación | Trazabilidad |
| --- | --- | --- | --- |
| G-01 | Consultar la biblioteca como una guía navegable. | Las catorce partes aparecen agrupadas por tipo; índice, búsqueda y mapa permiten llegar a sus fichas. | M1; RF-01 y RF-03. |
| G-02 | Comprender cada parte con información propia y fuentes. | Cada ficha incluye código, título, edición académica, propósito, introducción propia, audiencia, perfiles relacionados, contenido y vínculos; distinguir sucesoras cuando se identifiquen. | M2; RF-02; Tabla 6. |
| G-03 | Acceder a documentos por rutas autorizadas. | Cada parte tiene un botón a fuente oficial o institucional autorizada, tipo de acceso y comprobación documentada. No confundir muestra con texto completo. | M3; RF-04; sección 4.7. |
| G-04 | Evaluar con la profundidad exigida. | Básico con correspondencia completa de tareas de 2011 e inclusión de los trece mínimos de Tabla 7; cada otra parte con al menos cinco ítems. Estructura por proceso, actividad y tarea o por apartados, según corresponda. | M4; RF-06; sección 6; U-01. |
| G-05 | Registrar respuestas y sus evidencias. | Guardar Cumple, Cumple parcialmente, No cumple o No aplica; responsable, fecha, observación y evidencias por archivo o enlace; recuperar datos al reabrir. | RF-07 y RF-08; RNF-02. |
| G-06 | Reutilizar el sistema en distintos proyectos. | Crear al menos dos proyectos y verificar que modificar respuestas o adjuntos de uno no altera el otro; mantener un catálogo común administrable y controles de acceso. Organizaciones y proyectos son ámbitos independientes según T-01 A elegida por el usuario. | RF-05 y RF-15; U-02 y U-03. |
| G-07 | Explicar el cumplimiento y sus brechas. | Cálculo por norma, proceso y organización conforme al documento 04 aprobado; estados, gráficos y brechas con acciones de mejora coherentes con las respuestas. | M5; RF-09–RF-12. |
| G-08 | Conservar un historial interpretable. | Comparar evaluaciones conservando contenido y contexto utilizados; cambios de catálogo y evidencias deben tener efectos definidos y comprobables. El mecanismo concreto se especifica en T-03 y T-05. | RF-14; hallazgos Goldfish M3, M4 y M6. |
| G-09 | Exportar resultados verificables. | Descargar y abrir un PDF o una hoja de cálculo generados por el sistema, con fecha y responsable; organización, resultados y brechas coinciden con el conjunto de evaluación seleccionado. | M6; RF-13; entregable 6. |
| G-10 | Administrar contenido y permisos. | Administrador, evaluador y consultor solo realizan operaciones autorizadas; agregar familia, norma, apartado e ítem desde administración y utilizarlos sin modificar código. | M7; RF-15; RNF-03; extensibilidad. |
| G-11 | Facilitar los recorridos principales. | Desde una ficha y con contexto de evaluación preparado, marcar un ítem en máximo dos clics. Revisar también el primer uso, el contexto visible y la confirmación de guardado; registrar pruebas humanas realmente realizadas. | RNF-01; Goldfish M10. |
| G-12 | Cumplir seguridad, accesibilidad y rendimiento verificables. | Contraseñas con hash seguro; autorización en servidor; revisión de teclado, contraste y alternativas textuales; medir carga de ficha y lista inferior a dos segundos bajo volumen y equipo documentados. | RNF-03, RNF-04 y RNF-07. |
| G-13 | Instalar, persistir y recuperar. | Instalación reproducible, datos de demostración y cuenta docente; probar reinicio y recuperación coherente de base y evidencias. El ensayo en otra máquina y los contenedores pendientes se declararán como tales hasta ejecutarlos. | RNF-02, RNF-05 y RNF-06; Goldfish M5. |
| G-14 | Entregar documentación del sistema construido. | Informe, manuales, evidencias, exportación y presentación coinciden con implementación y resultados reales. Conservar editables junto a PDF, diagramas y capturas reales. | Entregables 1–7 y rúbrica. |
| G-15 | Preservar integridad académica. | Declarar uso de IA; identificar ejemplos ficticios y plantillas; dejar pendientes firmas, reuniones, aportes, aceptación y ensayos humanos no realizados. No atribuir commits a personas sin aportes reales. | Sección 10; instrucciones del usuario. |

La aceptación se verificará con la [matriz](../01_matriz_trazabilidad.md) y los [casos de cálculo confirmados](../04_reglas_calculo_propuestas.md), además de los escenarios de historial, recuperación y proyectos que concrete el diseño. Los objetivos describen resultados exigidos: no afirman que ya estén implementados o probados.

C: Cumple; P: Parcial; NC: No cumple; NA: No aplica; T: total de ítems copiados, incluidos sin respuesta. GP: Gestión del Proyecto; IS: Implementación de Software. En roles del Perfil Básico, GP: Gestor de Proyecto; LT: Líder Técnico; AN: Analista; DIS: Diseñador; PR: Programador; CL: Cliente. El contexto distingue GP como proceso o rol. Estos roles de trabajo no son los permisos admin/evaluator/consultant del sistema.

### Entregables comprendidos

1. Código fuente preparado para GitHub, README e instalación reproducible; historial de aportes auténticos del equipo pendiente de su trabajo real.
2. Aplicación funcional local o lista para desplegar mediante Docker Compose, con datos de demostración y acceso docente.
3. Informe técnico en PDF y editable con introducción, objetivos, alcance, requisitos, arquitectura, modelo, justificación tecnológica, implementación, pruebas, conclusiones y referencias.
4. Carpeta GP/IS con enunciado, plan, roles, cronograma de tres semanas, riesgos, avance, actas, cambios, informe de pruebas y acta de aceptación; distinguir documentos redactados de registros que requieran participación o firma real.
5. Manual de usuario y manual técnico de instalación en PDF con sus fuentes editables.
6. Evaluación de organización ficticia explícitamente identificada, exportada mediante la aplicación.
7. Presentación editable y PDF, con guion de demostración de diez minutos y tres intervenciones cuyos nombres se completarán con integrantes reales.

Los documentos aplicarán el formato indicado por la actividad: Times New Roman 12, interlineado 1,5 y sangría de primera línea de 1,27 cm donde corresponda, con referencias y presentación APA 7 conforme a esas instrucciones. La fecha Moodle y los datos académicos personales quedan pendientes de información real.

## Non-Goals — Límites

- Emitir certificaciones o afirmar que el estado académico «Conforme» equivale al dictamen de un certificador.
- Comprobar automáticamente que una evidencia es suficiente: el sistema registra y conserva documentación; la valoración de su contenido requiere revisión humana.
- Redistribuir normas protegidas sin autorización o sustituir una edición exigida por la guía sin acuerdo.
- Garantizar operación a cualquier escala o múltiples nodos sin límites; el diseño definirá un volumen comprobable para SQLite y un camino de evolución basado en las capas separadas.
- Admitir automáticamente fórmulas normativas futuras distintas. La extensión por administración se aplica a contenido compatible con las reglas confirmadas.
- Reducir módulos, entregables o profundidad del Básico para cumplir el plazo sin decisión del usuario.
- Inventar la práctica actual del equipo, disponibilidad, reuniones, aprobaciones, firmas, pruebas o atribución de aportes.

## Open Questions — Dependencias e información pendientes

Las decisiones de arquitectura tratadas durante el diseño están resueltas: ámbitos independientes (T-01), Express/EJS (T-02), copia por evaluación (T-03), rol general y asignaciones (T-04), borrador/cierre/corrección vinculada (T-05). La seguridad, almacenamiento, exportación, contratos, límites y verificación quedaron concretados en las secciones aprobadas.

Continúan pendientes de hechos y comprobaciones, sin darse por resueltos mediante aprobación del diseño:

- Acceso autorizado a todas las tareas del Básico 2011 y correspondencia comprobada tarea–ítem–fuente. La aceptación de cobertura completa depende de esta consulta.
- Resolución y compatibilidad real de versiones de paquetes e imagen, bloqueo reproducible y disponibilidad operativa de Docker desde el entorno de ejecución.
- Resultados de las pruebas y mediciones previstas, instalación en otra máquina, revisión visual de entregables y experiencia de un usuario nuevo.
- Nombres, roles efectivos, disponibilidad, fecha Moodle y validaciones que deban realizar los tres integrantes. No se inventan estos datos ni se transforman pendientes humanos en pruebas técnicas.

## Technical Plan — Plan técnico

### Restricciones y responsabilidades confirmadas

La arquitectura debe separar las tres capas exigidas por la guía. La presentación permitirá biblioteca, evaluación, tablero y administración. La lógica de negocio aplicará reglas de evaluación, permisos y preparación de reportes. La capa de datos persistirá catálogo, usuarios, evaluaciones y referencias a evidencias en SQLite. Los archivos de evidencia también requieren almacenamiento persistente y recuperación coherente con sus referencias.

```mermaid
flowchart TB
    U[Administrador, evaluador y consultor] --> P[Presentación: biblioteca, listas, tablero y administración]
    P --> N[Negocio: autorización, evaluación, cálculo e informes]
    N --> D[Datos: catálogo, usuarios e historial en SQLite]
    N --> E[Almacenamiento persistente de evidencias]
```

El diagrama expresa responsabilidades lógicas requeridas. Express y EJS se eligieron posteriormente en T-02; las interfaces concretas y el modelo definitivo se describen en esta sección. Docker Compose debe permitir iniciar la aplicación y conservar base de datos y evidencias cuando se recree su contenedor.

### Decisión T-01: relación entre organización y proyecto

RF-05 permite registrar una organización o un proyecto. La precisión posterior del usuario exige reutilizar el sistema en otros proyectos con evaluaciones independientes. Dos modelos satisfacen esa necesidad con distinto alcance de organización de los datos. Ambos mantienen catálogo común, nombre, tamaño del equipo, perfil objetivo, permisos y un historial propio por ámbito evaluado.

| Opción | Mecanismo | Ventaja y coste | Condición en que resulta insuficiente |
| --- | --- | --- | --- |
| A. Organizaciones y proyectos independientes | Un registro evaluable tiene tipo Organización o Proyecto. Sus evaluaciones, evidencias y usuarios autorizados pertenecen a ese registro. No se establece una relación padre–hijo entre ambos tipos. | Permite evaluar cualquiera de los dos y reutilizar todos los módulos con un contexto uniforme. Para agrupar posteriormente proyectos bajo una empresa habría que ampliar relaciones y navegación. | Si se necesita que una empresa gestione su cartera de proyectos como parte del modelo, la relación no está representada. |
| B. Organizaciones con proyectos | Una organización puede contener varios proyectos. Se puede evaluar directamente a la organización o seleccionar uno de sus proyectos; cada evaluación identifica un único ámbito. | Permite navegar por empresa y proyectos y conservar evaluaciones propias en ambos niveles. Requiere más relaciones, validaciones y selección explícita del ámbito. | Si se espera que el porcentaje de una organización consolide automáticamente todos sus proyectos, este modelo por sí solo no define esa regla; habría que acordarla antes. |

**Decisión del usuario: opción A**, comunicada mediante «A». Organizaciones y proyectos se representan como registros evaluables independientes. Las elecciones posteriores T-02, T-03 y T-04 establecen la interfaz, la conservación de contenido y los permisos respectivamente.

```mermaid
flowchart LR
    subgraph A[Opción A: registros independientes]
        A1[Organización evaluable] --> A2[Evaluaciones de la organización]
        A3[Proyecto evaluable] --> A4[Evaluaciones del proyecto]
    end
    subgraph B[Opción B: relación organización y proyectos]
        B1[Organización] --> B2[Evaluaciones directas de la organización]
        B1 --> B3[Proyecto A]
        B1 --> B4[Proyecto B]
        B3 --> B5[Evaluaciones del proyecto A]
        B4 --> B6[Evaluaciones del proyecto B]
    end
```

En A, el tablero se calcula dentro del registro seleccionado. En B, el tablero debe indicar si se está evaluando a la organización directamente o a un proyecto; el porcentaje organizacional directo no se obtendrá sumando proyectos automáticamente. En ambos se conserva el criterio de una evaluación más reciente por norma dentro del ámbito elegido y la fórmula aprobada. Los resultados de otros ámbitos permanecerán separados y accesibles solo a usuarios autorizados.

Ejemplo de B: la organización ficticia tiene proyectos A y B. Cambiar una respuesta de A no altera B ni una evaluación directa de la organización. La vista de la organización puede mostrar accesos y resultados separados de sus proyectos. Un porcentaje consolidado entre proyectos sería una decisión adicional, no un efecto implícito de la relación.

**Aceptación prevista de T-01:** crear dos ámbitos, realizar evaluaciones de una misma norma con respuestas distintas, recuperar sus respectivos historiales y exportar cada uno verificando que no mezcla respuestas o evidencias.

### Modelo seleccionado de ámbitos de evaluación

Un ámbito es el registro de una organización o de un proyecto, con identificador, tipo, nombre, número de personas y perfil objetivo. Esta entidad corresponde al «Organización o proyecto» del modelo mínimo de la guía. Un proyecto no requiere una organización padre para existir.

Cada evaluación pertenece a un solo ámbito y una norma. Respuestas, evidencias, acciones de mejora e historial se recuperan a través de esa evaluación. El catálogo de familias, normas e ítems es común y no se duplica para cada nuevo proyecto. La referencia histórica al contenido utilizado se preservará mediante una copia propia por evaluación, según T-03 A seleccionada por el usuario.

```mermaid
erDiagram
    AMBITO ||--o{ EVALUACION : conserva
    NORMA ||--o{ EVALUACION : se_evalua_en
    EVALUACION ||--o{ RESPUESTA : contiene
    RESPUESTA ||--o{ EVIDENCIA : respalda
    AMBITO {
        id identificador
        tipo organizacion_o_proyecto
        texto nombre
        entero numero_personas
        referencia perfil_objetivo
    }
```

El tablero y la exportación indicarán el ámbito activo. El cálculo por norma y proceso utilizará solo sus respuestas. El indicador global de ese ámbito utilizará la evaluación más reciente de cada norma de la familia seleccionada, con agregación por conteos y cobertura del catálogo separada, conforme al documento 04. La misma regla se aplica si el registro es de tipo Organización o de tipo Proyecto. Cambiar de ámbito no debe conservar inadvertidamente el identificador de otra evaluación.

La opción A evita cualquier consolidación implícita entre proyectos. La definición de permisos debe comprobar el acceso al ámbito antes de leer, editar, exportar o descargar una evidencia, incluso cuando alguien use una URL directa.

### Decisión T-02: arquitectura de la interfaz web

El usuario eligió Node.js y SQLite. Las siguientes alternativas se presentaron para decidir cómo generar y actualizar la interfaz; ambas mantienen las tres capas, el modelo T-01, el catálogo administrable y la misma fórmula. Esta elección no cambia los requisitos de listas, tableros ni accesibilidad.

| Opción | Mecanismo | Beneficio y coste | Condiciones en que añade dificultades |
| --- | --- | --- | --- |
| A. Express con páginas HTML y plantillas EJS | Node.js genera las páginas con datos; formularios y enlaces cubren las operaciones. JavaScript en el navegador actualiza respuestas y gráficos cuando convenga. | Vistas, servicios y repositorios se mantienen separados en un solo proyecto. Las interacciones locales requieren código JavaScript específico y algunas navegaciones vuelven a solicitar la página. | Si se necesita mucho estado interactivo persistente entre pantallas, esas actualizaciones y su coordinación exigen trabajo adicional. |
| B. Express con API y React/Vite | React genera las pantallas y consulta una API de Express. El servidor puede servir también la compilación del frontend para desplegar todo bajo un mismo origen y contenedor. | Separa explícitamente los componentes visuales del contrato HTTP y facilita interfaces con muchos estados interactivos. Añade compilación del frontend, contratos de API y manejo de carga, errores y estado de sesión en cliente. | Si no se mantienen alineados API y frontend, o se duplican reglas de negocio en cliente, aparecen inconsistencias. Los controles de autorización siguen siendo obligatorios en el servidor. |

**Decisión del usuario: opción A**, comunicada mediante «A». Se utilizarán Express con páginas HTML y plantillas EJS, y JavaScript de apoyo para las interacciones. La opción B queda como alternativa considerada; no se atribuye un motivo de descarte que el usuario no expresó. El cálculo definitivo, los permisos y la persistencia pertenecen al servidor.

Fuentes consultadas para el mecanismo de presentación: [motores de plantillas de Express](https://expressjs.com/en/guide/using-template-engines/) y [creación de aplicaciones React](https://react.dev/learn/creating-a-react-app). React documenta que una configuración propia requiere resolver enrutamiento y acceso a datos; esas responsabilidades deben contemplarse si se elige B. La separación de capas exigida por la guía puede mantenerse con cualquiera de las dos opciones.

### Presentación y recorrido con Express/EJS

Las vistas EJS presentarán el catálogo, fichas, mapa, organizaciones/proyectos, listas, tablero, historial, reportes y administración. Los controladores de Express recibirán solicitudes y llamarán a servicios de negocio. Las vistas no ejecutarán consultas SQL ni decidirán el porcentaje final. Los repositorios concentrarán consultas y operaciones persistentes; los servicios coordinarán autorización, cálculo y consistencia de los datos.

Un selector visible identificará el registro Organización o Proyecto activo. Desde su ficha, la lista de una norma permitirá responder con controles directos. JavaScript podrá enviar la respuesta y mostrar guardado o error sin recargar toda la página; el servidor devolverá el resultado validado y los indicadores derivados. Los formularios y enlaces conservarán un recorrido alternativo que permita usar las funciones principales sin depender de esa actualización parcial. La medición de máximo dos clics empieza desde la ficha con sesión y ámbito preparados, según el objetivo aprobado.

La biblioteca y el catálogo se comparten entre ámbitos. El tablero, las evaluaciones y las descargas de evidencia siempre comprobarán el ámbito asociado; el identificador guardado en el navegador no será prueba de autorización. La selección de un ámbito diferente restablecerá la selección de evaluación para evitar guardar respuestas en un contexto anterior.

```mermaid
sequenceDiagram
    actor Persona as Evaluador autorizado
    participant Vista as Navegador y vista EJS
    participant HTTP as Controlador Express
    participant Servicio as Servicio de evaluación
    participant Datos as Repositorio SQLite
    Persona->>Vista: Responder un ítem en el ámbito activo
    Vista->>HTTP: Solicitar guardado de respuesta
    HTTP->>Servicio: Validar entrada, sesión y contexto
    Servicio->>Datos: Comprobar acceso y contenido de evaluación
    Servicio->>Datos: Guardar la respuesta de forma transaccional
    Servicio->>Datos: Leer los conteos del mismo ámbito
    Servicio-->>HTTP: Resultado y cumplimiento con reglas aprobadas
    HTTP-->>Vista: Confirmación o error concreto
    Vista-->>Persona: Mostrar respuesta guardada e indicadores
```

Este flujo fija la separación de responsabilidades, no firmas de funciones ni rutas finales; se especificarán en el plan detallado una vez acordado el modelo de historial.

### Decisión T-03: conservar el contenido evaluado

RF-14 requiere comparar evaluaciones en el tiempo y el usuario aprobó conservar el contexto que se evaluó. Cambiar un enunciado o agregar una tarea al catálogo no debe modificar el denominador ni el significado de una evaluación anterior. Las alternativas siguientes cumplen esa conservación sin cambiar la fórmula.

| Opción | Mecanismo | Beneficio y coste | Condición en que añade dificultades |
| --- | --- | --- | --- |
| A. Copia del contenido por evaluación | Al crear una evaluación se conserva su propia copia del contenido utilizado: norma, edición, apartados, ítems, orden, fuentes y contexto de cálculo. Las respuestas se vinculan a esa copia. | Permite reconstruir cada evaluación sin depender del catálogo actual. Repite contenido entre evaluaciones y requiere relacionar correctamente los ítems al comparar versiones distintas. | Si se acumulan muchas evaluaciones con listas extensas, crece el espacio ocupado y conviene revisar índices, tamaño y recuperación. |
| B. Revisiones compartidas del catálogo | El catálogo conserva revisiones inmutables. Cada evaluación apunta a la revisión utilizada; editar contenido crea una nueva revisión para evaluaciones futuras. | Reutiliza una misma revisión entre muchas evaluaciones y hace explícita su procedencia. Requiere un ciclo editorial de borrador/publicación y más relaciones de versión. | Si el ciclo de publicación no se respeta, una modificación puede afectar múltiples evaluaciones; la inmutabilidad y sus permisos deben verificarse. |

**Decisión del usuario: opción A**, comunicada mediante «A». Cada evaluación conservará su propia copia del contenido utilizado. El diseño preservará además las referencias de evidencia y la versión de las reglas aplicadas. La conservación del contenido no equivale por sí sola a conservar respuestas y evidencias: la elección posterior T-05 y su desarrollo establecen el ciclo de borrador, cierre y corrección.

Ejemplo de aceptación: una evaluación de cinco ítems tiene dos C y tres NC, por lo que obtiene 40 %. Después el administrador agrega un sexto ítem al catálogo. Al consultar la evaluación anterior, debe seguir mostrando cinco ítems y 40 %. Una evaluación nueva podrá usar seis ítems y mostrará ese alcance; comparar ambas advertirá la diferencia de denominador.

La copia de A o las revisiones de B almacenarán los textos propios de la aplicación y sus referencias; no implican guardar o redistribuir el documento oficial de ISO.

### Modelo de contenido histórico seleccionado

Al crear una evaluación, el servicio copiará el contexto utilizado y la totalidad de sus apartados e ítems dentro de una misma transacción. La copia incluirá identificadores de procedencia, código y título de norma, edición, versión de reglas, textos propios, estructura, orden, producto esperado, rol esperado, fuentes y estado de verificación editorial. Los identificadores de procedencia ayudan a comparar ítems, pero las consultas históricas no dependerán de sus valores actuales en el catálogo.

Una respuesta pertenecerá a un ítem copiado de esa misma evaluación. La ausencia de respuesta se representará como ausencia de respuesta guardada; el ítem copiado seguirá existiendo para contar en T. Antes de escribir una respuesta, el servicio comprobará que ítem, evaluación y ámbito coinciden. Los conteos se obtendrán desde los ítems de la evaluación, no desde la lista vigente.

```mermaid
erDiagram
    FAMILIA ||--o{ NORMA : agrupa
    NORMA ||--o{ APARTADO : organiza
    APARTADO ||--o{ ITEM_CATALOGO : contiene
    AMBITO ||--o{ EVALUACION : conserva
    EVALUACION ||--o{ APARTADO_EVALUADO : copia
    EVALUACION ||--o{ ITEM_EVALUADO : incluye
    APARTADO_EVALUADO ||--o{ ITEM_EVALUADO : organiza
    ITEM_EVALUADO ||--o| RESPUESTA : recibe
    RESPUESTA ||--o{ EVIDENCIA : documenta
```

La copia de contenido queda fija al crear la evaluación, aunque sus respuestas todavía estén en elaboración. Agregar, editar o archivar elementos del catálogo no actualiza esa copia. Una nueva evaluación podrá utilizar el catálogo vigente; comparar listas diferentes deberá advertir diferencias de alcance. Conservar los metadatos históricos de la norma no autoriza a borrar por cascada las evaluaciones relacionadas.

El diseño detallado fijará las restricciones, índices y política de archivo que aseguren estas relaciones. Los reportes identificarán la evaluación y el alcance que utilizaron; no presentarán como iguales una copia histórica y el contenido actual cuando difieran.

### Decisión T-04: asignación de roles y ámbitos

La guía exige administrador, evaluador y consultor, y el diseño ya requiere comprobar acceso al ámbito. Se presentaron las siguientes opciones para determinar si una persona tiene el mismo rol en todos sus ámbitos o si puede actuar de manera distinta en cada uno. Ambas mantienen autorización en servidor, contraseña con hash seguro y aislamiento entre proyectos.

| Opción | Mecanismo | Beneficio y coste | Condición en que resulta insuficiente o más compleja |
| --- | --- | --- | --- |
| A. Un rol general por usuario y asignación de ámbitos | El usuario es administrador, evaluador o consultor. Administrador gestiona contenido, usuarios y todos los ámbitos. Evaluador y consultor solo acceden a ámbitos asignados; el primero puede evaluar y el segundo solo consultar/exportar. | Hace explícito el rol global y combina ese rol con pertenencia al ámbito. Es sencillo de explicar, pero la persona conserva el mismo nivel de actuación en todos sus ámbitos asignados. | No permite que una persona sea evaluadora en un proyecto y consultora en otro sin cambiar el modelo. |
| B. Roles por ámbito y administrador general | Administrador mantiene funciones globales. Para otros usuarios, cada asignación de ámbito indica si actúan como evaluador o consultor en ese contexto. | Permite que una persona edite en un proyecto y solo consulte en otro. Requiere calcular y mostrar el rol del contexto y probar más combinaciones de asignación. | Una vista o servicio que reutilice el rol de un ámbito anterior puede autorizar indebidamente; todas las operaciones deben resolver el rol del ámbito solicitado. |

**Decisión del usuario: opción A**, comunicada mediante «A». Cada usuario tendrá un rol general: administrador, evaluador o consultor. Evaluadores y consultores necesitarán además asignación al ámbito solicitado. Los usuarios autenticados pueden consultar el catálogo compartido; las funciones de contenido y usuarios permanecen reservadas al administrador.

**Aceptación prevista de T-04:** con ámbitos A y B, un usuario autorizado únicamente para A no puede leer, editar, exportar ni descargar evidencias de B mediante interfaz ni URL directa. Un consultor autorizado puede consultar y exportar A, pero no responder ni modificar evidencia. Administrador puede gestionar contenido y usuarios. Si se elige B, probar además a la misma persona como evaluador en A y consultor en B.

### Matriz de permisos del modelo elegido

En la tabla, «asignado» significa que el usuario tiene acceso explícito a la organización o proyecto al que pertenece el recurso. El administrador tiene acceso global. La comprobación se realiza en el servidor para cada operación, incluso cuando la solicitud usa identificadores válidos de otro ámbito.

| Operación | Administrador | Evaluador | Consultor |
| --- | --- | --- | --- |
| Consultar biblioteca, fichas y mapa | Sí | Sí | Sí |
| Crear y editar familias, normas, apartados, ítems y perfiles de contenido | Sí | No | No |
| Crear, editar, desactivar usuarios y asignar ámbitos | Sí | No | No |
| Crear, editar y archivar organizaciones/proyectos | Sí | No | No |
| Consultar organización/proyecto, tablero e historial | Todos | Solo asignados | Solo asignados |
| Crear una evaluación y responder ítems | Sí, sujeto al ciclo de evaluación | Solo asignados, sujeto al ciclo | No |
| Registrar evidencia, observación y acción de mejora | Sí, sujeto al ciclo | Solo asignados, sujeto al ciclo | No |
| Descargar evidencia y exportar reportes | Todos | Solo asignados | Solo asignados |
| Aplicar cierre/corrección de evaluaciones | Conforme a T-05 | Solo asignados, conforme a T-05 | No |
| Borrar historial conservado por una evaluación | No mediante la administración ordinaria | No | No |

El rol de negocio indicado como responsable de una tarea —GP, líder técnico, cliente u otro— es contenido de la lista y no concede acceso de administrador, evaluador o consultor. Las responsabilidades documentales y los permisos del sistema son conceptos distintos.

Revocar una asignación o desactivar una cuenta impedirá nuevos accesos aunque el navegador conserve una URL anterior. Las operaciones no confiarán únicamente en el contexto almacenado en una sesión. El diseño de sesiones y controles de solicitud concretará cómo se aplica y verifica esta condición.

```mermaid
erDiagram
    USUARIO ||--o{ ASIGNACION_AMBITO : tiene
    AMBITO ||--o{ ASIGNACION_AMBITO : autoriza
    USUARIO {
        id identificador
        texto nombre
        texto correo
        rol administrador_evaluador_consultor
        texto hash_contrasena
        booleano activo
    }
    ASIGNACION_AMBITO {
        referencia usuario
        referencia ambito
    }
```

### Decisión T-05: cierre y correcciones de evaluaciones

La copia del contenido protege una evaluación frente a cambios del catálogo. Falta definir cómo se conservan sus respuestas, evidencias y resultados cuando el evaluador necesita corregirlas. El ciclo de edición es distinto del estado académico de cumplimiento: una evaluación puede estar cerrada y seguir «En progreso».

| Opción | Mecanismo | Beneficio y coste | Condiciones en que requiere especial atención |
| --- | --- | --- | --- |
| A. Borrador editable y cierre inmutable | Mientras está en borrador se editan respuestas y evidencias. Al cerrarla se conserva el conjunto y se impiden cambios. Para corregir una cerrada se crea otra evaluación vinculada, conservando la anterior. | Distingue trabajo en curso de un resultado conservado; facilita comparación y reproducción de una evaluación cerrada. Añade una acción de cierre y otra de crear corrección. | Un reporte de borrador puede diferir de otro generado después de editarlo, por lo que debe indicar su fecha y condición de borrador. Cerrar no implica aceptación humana ni conformidad normativa. |
| B. Revisiones automáticas con cada cambio | La evaluación permanece editable y cada cambio de respuesta, evidencia u observación conserva una revisión recuperable. Las consultas distinguen revisión actual e histórica. | Permite recuperar estados intermedios sin exigir cierre manual. Aumenta almacenamiento, operaciones y complejidad de consulta y exportación por revisión. | Si se guarda solo parte de un cambio compuesto, una revisión puede quedar incoherente; respuestas, asociaciones de evidencia y resultado necesitan un límite transaccional claro. |

**Decisión del usuario: opción A**, comunicada mediante «A». La evaluación comienza como borrador editable y su cierre es inmutable. Las correcciones de evaluaciones cerradas crean otra evaluación vinculada; conservan la anterior. El sistema conservará los archivos y referencias que sostienen el historial, sin garantizar la disponibilidad futura de sitios externos. Registrar el nombre o URL de una evidencia no prueba su suficiencia real.

En A, un evaluador autorizado o administrador podrá cerrar una evaluación dentro de su acceso y crear otra para corregirla. El cierre conserva el resultado existente, incluso si hay ítems pendientes o evidencia faltante: esos pendientes y el estado de cumplimiento seguirán visibles. El consultor no podrá editar ni cerrar. No se añadirá una firma o aprobación de cliente ficticia mediante el botón de cierre.

En ambas opciones, tablero y agregación deben conservar la regla aprobada de evaluación más reciente por norma dentro del ámbito; no se elegirá automáticamente una evaluación antigua solo por estar cerrada. Las referencias históricas conservarán el identificador exacto que se consultó o exportó.

**Aceptación prevista de T-05:** crear una evaluación con un resultado y una evidencia, conservar una versión histórica según la opción elegida, corregir una respuesta y comprobar que se puede recuperar el resultado anterior. Cambiar o retirar una evidencia en la versión actual no debe eliminar el archivo o referencia que sigue utilizando la histórica. La comparación y la exportación identificarán el contexto exacto utilizado.

### Ciclo de evaluación y conservación de evidencias

La creación de una evaluación genera un identificador, una fecha de creación, su ámbito, norma de procedencia, copia de contenido y versión de cálculo. Sus respuestas comienzan vacías. La evaluación más reciente por norma se selecciona por fecha de creación y, ante empate, identificador; editar una evaluación antigua no la convierte en la más reciente. La fecha de respuesta y la última modificación se conservan como información distinta.

El borrador admite cambios de respuesta, observación, responsable, fecha, acción de mejora y referencias de evidencia por usuarios autorizados. Cada escritura comprueba el estado de edición dentro de la misma operación transaccional. Una revisión de escritura permitirá detectar que otro usuario guardó cambios desde que se abrió el formulario y devolver un conflicto, sin sobrescribirlos silenciosamente.

El cierre conserva respuestas, referencias, conteos, porcentaje, estado, versión de reglas, autor y fecha de cierre. Administrador y evaluador autorizado pueden cerrar; no se habilita una reapertura que modifique el registro cerrado. Cerrar con preguntas sin responder o evidencia faltante conservará esas condiciones visibles y no creará aceptación ni firma ficticia.

Una corrección crea un borrador nuevo con vínculo a la evaluación anterior, su copia de contenido y respuestas copiadas, para corregir el mismo alcance. Los archivos pueden compartirse mediante referencias al mismo archivo inmutable, sin duplicar el archivo ni mezclar ámbitos. El resultado anterior permanece consultable. Para evaluar el catálogo actualizado se usará la acción distinta «Nueva evaluación con contenido actual», con copia nueva y advertencia de alcance cuando corresponda.

```mermaid
stateDiagram-v2
    [*] --> Borrador: Crear evaluación
    Borrador --> Borrador: Guardar respuestas o evidencia
    Borrador --> Cerrada: Cerrar por usuario autorizado
    Cerrada --> NuevoBorrador: Crear corrección vinculada
    NuevoBorrador --> NuevaCerrada: Cerrar corrección
```

Los archivos de evidencia se guardarán fuera de los recursos públicos, con nombres internos aleatorios. Su registro incluirá nombre original, tipo validado, tamaño, huella de integridad y ubicación relativa controlada. El nombre aportado por el usuario no determinará una ruta de disco. Las descargas pasarán por comprobación de sesión, rol, ámbito y relación respuesta/evaluación, y se servirán como adjuntos.

La propuesta inicial admite PDF, PNG, JPEG y texto, hasta 10 MiB por archivo y cinco evidencias por respuesta. Los enlaces admiten HTTPS o HTTP y se registran sin que el servidor descargue automáticamente su destino. Se rechazarán rutas locales, esquemas de ejecución y archivos ejecutables o contenido activo como HTML/SVG. La validación considerará extensión y contenido, además del tipo declarado. Los límites se documentarán y probarán; podrán ajustarse por configuración sin debilitar la comprobación del tipo.

Las cargas temporales tendrán tamaño limitado. Primero se comprobará autorización y estado editable; después se validará el archivo y se completará el registro. Un fallo de registro limpiará el temporal y no dejará referencias visibles a archivos inexistentes. El cierre volverá a comprobar estado y revisión para evitar que una carga iniciada antes modifique la evaluación después de cerrarse.

Quitar una referencia del borrador no borrará un archivo utilizado por una evaluación cerrada o una corrección. La administración ordinaria no eliminará historial. La disponibilidad actual de un archivo o URL se mostrará separada de su existencia registrada y de la suficiencia que debe revisar una persona. Una pérdida detectada se comunicará y se registrará; no se reescribirá silenciosamente el resultado histórico.

### Modelo de datos y restricciones

El modelo conserva las nueve entidades mínimas de la guía y añade las relaciones necesarias para contenido, ámbitos e historia. Sus nombres físicos y columnas definitivas se enumerarán en el plan detallado.

| Entidad o conjunto | Información y relación | Restricción necesaria |
| --- | --- | --- |
| Familia | Nombre, descripción, estado y orden del catálogo. | No borrar en cascada historia al archivar. |
| Perfil | Código, nombre y relación con familias/normas. | Datos administrables; no condicionar la aplicación a cuatro nombres en el código. |
| Norma | Código estable, edición, tipo, título, propósito, audiencia, texto propio, acceso, fuentes y relaciones. | Una ficha conserva la edición de la actividad y distingue una sucesora; enmiendas vinculadas. |
| Apartado e ítem de catálogo | Jerarquía, orden, código, texto, producto y rol esperado; fuente y verificación. | Admite apartados variables sin exigir GP/IS a otras familias. Identificadores propios para los mínimos de Tabla 7 que repiten código de actividad. |
| Ámbito | Organización o Proyecto, nombre, personas, perfil objetivo y estado. | Cada registro independiente; no consolidar ámbitos por su nombre. |
| Usuario y asignación | Nombre, correo normalizado, rol general, hash, activo; relación con ámbitos. | Correo único y asignación sin duplicados. No desactivar ni degradar al último administrador activo. |
| Evaluación | Ámbito, norma de procedencia, metadatos copiados, versión de reglas, fecha, autor, ciclo, revisión de escritura y vínculo de corrección. | Copia de contenido inmutable; cierre impide cambios ordinarios; selección por creación e identificador. |
| Apartado e ítem evaluados | Copia propia, estructura y fuente histórica. | Cada elemento pertenece a una evaluación; sus relaciones internas no cruzan evaluaciones. |
| Respuesta | Ítem evaluado, C/P/NC/NA, observación, responsable, fecha y acción de mejora. | Como máximo una por ítem; no responder ítems de otra evaluación. NA requiere justificación. |
| Evidencia y archivo | Asociación a respuesta; tipo enlace/archivo, descripción y datos del archivo inmutable. | Relaciones autorizadas; conservar referencias históricas y comprobar integridad al recuperar. |
| Reporte emitido | Evaluación, fecha, responsable, condición borrador/cerrada, datos utilizados y huella de contenido. | Conservar el conjunto exacto exportado para reproducir contenido aunque después cambie un borrador. |
| Sesión y registro de operaciones | Sesión con vencimiento; evento con fecha, actor, operación, recurso y resultado. | No registrar contraseñas, tokens, secretos ni contenido completo de evidencias. |

SQLite tendrá claves foráneas activadas, consultas parametrizadas, transacciones de escritura y comprobaciones de dominio. Los índices cubrirán selección de evaluaciones por ámbito/norma/fecha, respuestas por evaluación, búsqueda de catálogo y asignaciones. La aplicación no construirá consultas concatenando filtros del usuario.

La propuesta usará la integración `node:sqlite` disponible en la rama Node.js 24 probada localmente. El acceso quedará encapsulado en repositorios para que una futura migración de almacenamiento no invada vistas y cálculo. Se comprobarán las API utilizadas contra la [documentación de la versión local 24.15.0](https://nodejs.org/download/release/v24.15.0/docs/api/sqlite.html); no se dará por supuesto que ejemplos de Node.js 26 funcionen igual. Una actualización de versión se validará antes de fijarla en instalación y Docker.

### Seguridad e inicio de sesión

La propuesta técnica utiliza sesiones de servidor y cookies de identificación; la cookie no contendrá permisos confiables ni datos de evaluación. `express-session` se integrará con almacenamiento persistente en SQLite y expiración, evitando su almacén de memoria destinado al desarrollo. La configuración de producción requerirá secreto externo al repositorio, cookie HttpOnly, SameSite y Secure sobre HTTPS; la instalación local HTTP documentará su configuración separada. Regenerar sesión al iniciar y destruirla al cerrar o invalidar acceso. [Referencia de sesiones Express](https://expressjs.com/en/resources/middleware/session/).

Se propone hash de contraseñas con `scrypt` de Node.js: sal aleatoria de al menos 16 bytes, N=2^17, r=8, p=1, límite de memoria configurado para permitir el coste y comparación de igual longitud en tiempo constante. Se guardarán algoritmo, parámetros, sal y hash; nunca la contraseña recuperable. El hash será asíncrono y el inicio de sesión tendrá límite de intentos para controlar el coste. La configuración sigue una de las combinaciones de [OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) y la API de [Node.js](https://nodejs.org/docs/latest-v24.x/api/crypto.html#cryptoscryptpassword-salt-keylen-options-callback). Sus tiempos y memoria deben medirse en el equipo objetivo.

Las operaciones que cambian datos requerirán comprobación de origen y protección contra solicitudes falsificadas, además de sesión y autorización. Los formularios tendrán validación en servidor; EJS escapará el texto del usuario y los datos de administración. No aceptar HTML ejecutable como contenido editorial. Los errores de acceso no expondrán datos de ámbitos ajenos; las descargas de archivos se tratarán con los mismos controles que sus evaluaciones.

La cuenta docente se creará mediante carga de demostración explícita, con credenciales de prueba documentadas para ese modo. La instalación de producción requerirá crear credenciales propias y no habilitará cuentas de demostración por defecto. Los datos ficticios se identificarán en pantallas y reportes.

### Componentes, pantallas y operaciones

| Componente | Responsabilidad | Interfaz prevista |
| --- | --- | --- |
| Catálogo | Consultar y administrar familias, perfiles, normas, apartados, ítems y fuentes. | Biblioteca, buscador, mapa, ficha y formularios de administración. |
| Ámbitos y acceso | Gestionar Organización/Proyecto, usuarios, rol y asignaciones. | Selector de ámbito, administración y comprobación de permisos en servidor. |
| Evaluación | Crear copia, guardar respuestas, acciones y evidencia; cerrar y corregir. | Lista por apartados, confirmación de guardado, cierre y nueva corrección. |
| Cálculo | Obtener conteos, coberturas, porcentaje y estado según documento 04. | Servicio único utilizado por lista, tablero y exportación. |
| Historial | Recuperar evaluaciones y comparar alcance y resultados. | Vista de dos evaluaciones autorizadas del mismo ámbito y norma; aviso de alcance diferente. |
| Reportes | Preparar datos autorizados y emitir archivo. | Descarga de PDF y hoja CSV, con selección de evaluación y metadatos del resultado. |
| Operación | Configuración, migración, demostración, respaldo, restauración y diagnóstico. | Comandos documentados y comprobación de salud sin exponer datos privados. |

La búsqueda usará código, título, palabras clave y texto propio; sus resultados mostrarán familia y edición. El mapa se generará desde relaciones del catálogo y ofrecerá enlaces accesibles y una representación textual equivalente. Los gráficos del tablero tendrán también valores numéricos y textos, para que color o imagen no sean la única forma de leerlos.

Las rutas finales se enumerarán en el plan detallado. Sus contratos deberán incluir identificadores explícitos de ámbito, evaluación e ítem cuando corresponda; la coincidencia se verificará en servidor. No se crearán rutas específicas por norma o por organización ficticia que impidan extender contenido desde administración.

### Exportación y entregables escritos

La exportación usará los mismos conteos y reglas del tablero, leídos de un conjunto consistente. Propuesta: PDF mediante PDFKit y CSV compatible con hoja de cálculo. El archivo incluirá organización/proyecto, norma, edición, identificador de evaluación, fecha, responsable, versión de cálculo, C/P/NC/NA, ítems sin respuesta, porcentaje, estado, coberturas, evidencias registradas, brechas y acciones. Un borrador se identificará como tal y conservará su fecha de emisión. Los valores CSV se protegerán contra interpretación como fórmulas cuando procedan de texto aportado por usuarios.

El registro del reporte conservará los datos efectivamente utilizados y su huella, permitiendo regenerar su contenido sin consultar valores posteriores del borrador o catálogo. La reproducción prevista es de información y alcance; no promete identidad binaria entre distintas versiones de bibliotecas. Los reportes cerrados no dependerán de los metadatos actuales del ámbito para identificar a quién se evaluó. [PDFKit documenta generación y salida a archivo o respuesta HTTP](https://pdfkit.org/docs/getting_started.html).

Informe técnico, manuales y evidencias escritas tendrán fuentes editables junto a sus PDF. Los documentos académicos se generarán y revisarán con Times New Roman real disponible en el entorno de generación, 12 puntos, interlineado 1,5 y sangría 1,27 cm según la guía. No se incluirán archivos tipográficos propietarios en el repositorio. El manual de generación explicará cómo proporcionar la fuente autorizada; no se etiquetará una sustituta como si fuera Times New Roman. La presentación tendrá un editable y un PDF, con guion de diez minutos y tres intervenciones todavía sin atribuir a personas desconocidas.

### Docker, datos y recuperación

Un servicio de aplicación ejecutará Node.js/Express y utilizará SQLite integrado. Docker Compose montará un directorio persistente de datos que contenga la base, sus archivos auxiliares, evidencias y metadatos necesarios. La aplicación se ejecutará con permisos de usuario de servicio sobre ese directorio. Se expondrá el puerto web configurable y una comprobación de salud; las claves y credenciales se proporcionarán por configuración externa. Se fijarán dependencias mediante archivo de bloqueo y una imagen Node.js verificada al preparar la instalación reproducible.

La recuperación inicial se diseñará como copia coherente con la aplicación detenida: detener el servicio y confirmar que no hay escrituras; cerrar la base; copiar el directorio completo y generar un manifiesto de versión e integridad. Mantener base y evidencias en el mismo conjunto evita restaurarlas de momentos diferentes. Para restaurar, utilizar un destino limpio, comprobar manifiesto, versión e integridad, arrancar y recuperar una evaluación con evidencia. Una copia de Git no reemplaza este respaldo de datos. Si más adelante se incorpora copia de base en línea, requiere la [API de respaldo de SQLite u otro mecanismo admitido](https://www.sqlite.org/backup.html) y coordinación adicional con los adjuntos; no se presupone resuelta por copiar un archivo abierto.

Antes de una migración de estructura se comprobará la versión de esquema y se creará un respaldo completo. La restauración recuperará una combinación compatible de versión de aplicación y datos; no se intentará revertir una migración destructiva sobre el único ejemplar. La carga de demostración será explícita e idempotente y no borrará evaluaciones existentes al reiniciar.

El acceso de esta sesión al motor Docker falló en las comprobaciones previas. Ese resultado no impide preparar los archivos ni probar localmente el sistema. La validación de Compose, arranque y recreación de contenedor se marcará pendiente hasta ejecutarla realmente; el usuario podrá ejecutar los mismos pasos desde su terminal.

### Volumen, rendimiento y diagnósticos propuestos

Escenario de demostración: catorce partes académicas, las listas completas que correspondan, al menos dos ámbitos independientes y usuarios de los tres roles. Escenario ampliado de prueba propuesto: veinte ámbitos, doscientas evaluaciones, hasta trescientos ítems por evaluación y cinco sesiones concurrentes. Es una carga de ensayo, no una promesa de escala ilimitada ni una afirmación sobre el uso real del equipo.

Medir la carga completa de ficha y lista en navegador y el tiempo de servidor, registrar equipo, volumen, errores, repeticiones y caché. Objetivo de la guía: menos de dos segundos en el equipo de laboratorio; la medición local solo acredita su propio entorno. Las operaciones de escritura y exportación se incluirán en una prueba de concurrencia representativa para detectar bloqueo o pérdida de respuestas. Si no se cumple, optimizar consultas y recursos y repetir la medición con las condiciones documentadas.

Los registros de operación tendrán identificador de solicitud, fecha, usuario cuando corresponda, acción, ámbito/recurso y resultado. Los errores de guardado devolverán un mensaje que permita conservar lo escrito y reconocer si se guardó o no. Los detalles técnicos quedarán disponibles para diagnóstico autorizado, sin contraseñas, secretos ni contenido de archivos.

### Recorridos críticos y verificación del plan técnico

| Recorrido | Precondición y acción | Resultado que debe probarse |
| --- | --- | --- |
| Biblioteca y ficha | Usuario autenticado busca código/palabra y navega por mapa. | Llega a ficha correcta, con edición, fuentes, acceso y lista correspondiente. |
| Respuesta rápida | Evaluador asignado, ámbito y evaluación preparados; abre ficha y marca ítem. | Máximo dos clics desde ficha; confirmación de guardado e indicador coherente. |
| Evidencia y brecha | Evaluador asignado responde P/NC, agrega archivo/enlace y acción. | Evidencia recuperable solo por usuarios autorizados y brecha visible con acción. |
| Separación de ámbitos | El mismo catálogo se evalúa en proyectos A y B. | Guardar en A no altera B; accesos directos a B sin asignación se deniegan. |
| Historial | Se crea evaluación, se cambia el catálogo y se crea otra. | Copia previa intacta y aviso de diferencias de alcance al comparar. |
| Cierre y corrección | Se cierra una evaluación y se solicita corregirla. | La cerrada permanece inmutable; nueva evaluación vinculada editable, sin pérdida de evidencia histórica. |
| Exportación | Consultor o evaluador autorizado descarga evaluación seleccionada. | PDF/CSV abiertos y comparados con sus datos; borrador, fecha, responsable y pendientes correctamente identificados. |
| Extensión | Administrador agrega familia, norma y lista con apartados distintos de GP/IS. | Biblioteca, evaluación, tablero y exportación funcionan sin cambiar código. |
| Persistencia y restauración | Guardar evaluación y evidencia; reiniciar y restaurar copia en destino limpio. | Registros, archivos, integridad y resultado recuperables; documentar lo realmente ejecutado. |

Las pruebas automatizadas previstas cubren casos exactos del documento 04, límites decimales, cierre, correcciones, copia histórica, permisos por rol/ámbito, carga de evidencias, concurrencia de escritura y reinicio. La comprobación de instalación en otra máquina, usabilidad con persona nueva, revisión de evidencia y participación en exposición requiere registros humanos auténticos.

### Tres semanas y dependencias de aceptación

| Semana acordada | Punto de control propuesto | Dependencia que debe hacerse visible |
| --- | --- | --- |
| 1 | Requisitos y diseño revisables; inventario normativo y acceso a fuentes; plan del equipo. | Acceso autorizado al texto completo de 2011; nombres, disponibilidad y fecha Moodle por confirmar. |
| 2 | Recorrido integrado de catálogo, respuesta, evidencia, tablero e historial; administración y pruebas de cálculo/permisos. | Contenido verificado e instalación de dependencias; no reducir módulos si se detecta retraso. |
| 3 | Exportación, ensayo de recuperación/instalación, documentos contrastados y presentación. | Validación humana, prueba en otro equipo y Docker donde haya acceso; firmas y exposición reales. |

Esta es la organización de controles para el plazo elegido, sin fechas ni horas de trabajo inventadas. La dedicación real y los costes de acceso a documentos permanecen por confirmar; por ello no se declara demostrada la viabilidad de recursos solo por disponer de tres semanas. Una desviación requerirá seguimiento y decisión explícita, sin atribuir acuerdos al docente.

El acceso completo al Básico 2011 sigue siendo condición para declarar satisfecha la cobertura exhaustiva. El catálogo y las exportaciones conservarán el estado de verificación del contenido y no ocultarán una lista provisional. Esta condición no modifica porcentajes ni sustituye la edición académica por 2025.

## Alternatives Considered — Alternativas consideradas

Las opciones no elegidas se conservan como antecedentes; su documentación no atribuye al usuario un rechazo verbal.

Esta sección parte de `Alternatives Weighed` del [brief aprobado](../../concepts_brief.md) y de las cinco elecciones expresas realizadas durante el plan técnico. Su finalidad es conservar qué se comparó y qué consecuencias tiene lo elegido. No reabre elecciones ni presenta como rechazadas por incapacidad técnica las opciones que el usuario simplemente no seleccionó.

Los costes y límites de las alternativas son análisis del diseño. Las decisiones efectivas T-01 a T-05 conservan su selección A.

### Tecnología de aplicación y datos

| Alternativa | Ventajas consideradas | Costes o límites | Resultado documentado |
| --- | --- | --- | --- |
| Node.js y SQLite | Base de datos local en archivo y una aplicación JavaScript de servidor; el controlador queda separado mediante repositorios. | Concurrencia de escritura y operaciones síncronas deben medirse bajo el volumen propuesto; no se promete despliegue con múltiples escritores distribuidos. | Elegida expresamente por el usuario; Docker Compose aceptado después. |
| Python, Django y SQLite | Integración de ORM, formularios, usuarios y administración dentro de un marco de aplicación. | Requiere ese entorno y sus dependencias; no elimina los límites que deben comprobarse al usar SQLite. | No elegida tras seleccionar Node.js. El usuario no declaró un motivo técnico para descartarla. |
| Java, Spring Boot y PostgreSQL | Separación mediante controladores, servicios y repositorios, con servidor de base de datos. | Introduce instalación, configuración y operación de otro servicio de datos, además del entorno Java. | No elegida tras seleccionar Node.js/SQLite. El usuario no declaró un motivo técnico para descartarla. |

La justificación de la solución elegida es su adecuación a los mecanismos aprobados y a una entrega con instalación reproducible, sujeta a las pruebas de rendimiento y recuperación previstas. No se afirma que las otras tecnologías sean incapaces de cumplir la actividad.

### Organización de evaluaciones, T-01

Se eligieron organizaciones y proyectos como registros independientes de una misma clase de ámbito evaluable. El catálogo se comparte y cada ámbito conserva sus evaluaciones, asignaciones e historial. Permite reutilizar la aplicación sin introducir una jerarquía de empresas y proyectos.

La alternativa no seleccionada era una organización con proyectos internos y evaluaciones separadas en ambos niveles. Ofrece navegación y pertenencia organizacional explícitas, pero añade relaciones y contexto. Si en el futuro se requiere una cartera de proyectos por empresa, la opción elegida necesitará ampliar el modelo; esa evolución no se presenta como ya resuelta. No se introduce una consolidación de porcentajes entre ámbitos.

### Presentación web, T-02

Se eligió Express con EJS y JavaScript de apoyo. Las páginas se generan en el servidor, con vistas separadas de servicios y repositorios. La interfaz puede actualizar respuestas y gráficos sin trasladar al navegador el cálculo definitivo o la autorización.

La alternativa no seleccionada era una API Express con React/Vite. Permite manejar estados interactivos mediante componentes, con el coste de contratos de API, compilación y coordinación entre cliente y servidor. La solución elegida requerirá trabajo específico si crece mucho el estado interactivo entre pantallas. No se supone que páginas de servidor impliquen por sí solas peor accesibilidad o que React la garantice; ambos enfoques requieren verificación.

### Contenido histórico, T-03

Se eligió copiar el contenido utilizado dentro de cada evaluación. Esto permite reconstruir el significado de las respuestas y su denominador sin consultar el catálogo actual. Su coste es repetir textos propios y metadatos, además de resolver correspondencias al comparar alcances diferentes.

La alternativa no seleccionada era compartir revisiones inmutables del catálogo entre varias evaluaciones. Reduce duplicación, pero exige gestionar publicación e inmutabilidad de revisiones y sus relaciones. Para el volumen académico se comprobará el crecimiento de las copias elegidas; no se declara despreciable sin medición. La copia de listas propias no implica copiar los documentos normativos protegidos.

### Permisos, T-04

Se eligió un rol general por usuario combinado con asignaciones de ámbito. Administrador gestiona contenido, usuarios y ámbitos; evaluador y consultor conservan sus capacidades dentro de los ámbitos asignados. Todas las operaciones sensibles se comprueban en servidor.

La alternativa no seleccionada era asignar evaluador o consultor por cada ámbito, manteniendo administrador global. Es más flexible para una persona con funciones distintas entre proyectos, pero exige resolver el rol del contexto y verificar más combinaciones. El modelo elegido no cubre esa combinación de funciones sin ampliación. Ninguna de las opciones autoriza acceso a otros ámbitos solo por conocer una URL o identificador.

### Cierre y corrección, T-05

Se eligió borrador editable y cierre inmutable, con una nueva evaluación vinculada para corregir una cerrada. Conserva un resultado estable y sus evidencias registradas, a costa de una acción de cierre y otra de corrección. Los reportes emitidos desde un borrador deben indicar su condición y fecha, y conservar los datos utilizados si se requiere reproducirlos después.

La alternativa no seleccionada era mantener revisiones automáticas con cada cambio. Conserva estados intermedios sin cierre manual, pero aumenta almacenamiento y complejidad para recuperar conjuntos coherentes de respuestas, evidencias y resultado. El modelo elegido no promete recuperar cada edición intermedia de un borrador. Su cierre no es aceptación de cliente ni conformidad normativa y no altera la fórmula aprobada.

### Organización del trabajo y comprobaciones

El brief recogía como propuestas de revisión reutilizar la matriz y los casos de cálculo como criterios de aceptación, y organizar las tres semanas mediante bloques verificables. El plan técnico aprobado incorporó esos controles y las dependencias de fuentes, instalación y participación humana. Su coste es mantener la trazabilidad y coordinar los controles; su beneficio esperado es detectar diferencias de alcance o de resultados antes de la entrega.

No se comparó ni aprobó recortar requisitos como alternativa para cumplir el plazo. Tampoco se aprobó sustituir el Perfil Básico 2011 por 2025, emitir una certificación o inventar registros del equipo. Esas acciones están fuera de los límites ya acordados y no se presentan como caminos técnicos descartados por un revisor.

### Consecuencias para implementación y verificación

La implementación debe seguir las selecciones anteriores. Sus pruebas comprobarán en especial los límites aceptados: separación de ámbitos sin jerarquía; vistas y servidor coherentes; copias históricas que no cambian con el catálogo; rol uniforme por usuario y asignación de acceso; evaluaciones cerradas inmutables y reportes de borrador identificados.

Cambiar alguna de estas elecciones requeriría una modificación explícita del diseño y su decisión correspondiente. La siguiente sección enumerará los archivos, contratos, restricciones y pruebas necesarios para construir lo seleccionado; todavía no se ha escrito código de producción.

## Detailed Implementation Plan — Plan detallado de implementación

### Alcance de esta sección

Los archivos de aplicación siguen pendientes; el diseño y documentos de preparación ya existen. Esta sección fija la construcción de las decisiones aprobadas. Estado y aprobaciones: véase la tabla final. La verificación normativa pendiente se mantiene como condición de aceptación, no como autorización para reducir el alcance.

### Entorno, dependencias y comandos

Implementar en JavaScript con módulos ES, Node.js 24 y un mínimo compatible con la versión local 24.15.0 ya comprobada. Utilizar Express y EJS para el servidor y vistas; `node:sqlite` para SQLite; `express-session` para sesiones; Multer para cargas multipart limitadas; Helmet para cabeceras; PDFKit para PDF. No incorporar React, ORM, servidor de base de datos separado ni servicios de IA en ejecución. Estos componentes no forman parte del diseño elegido.

Herramientas de desarrollo: `@playwright/test` para recorridos/capturas, `markdown-it` para interpretar las fuentes de documentos, `pptxgenjs` para presentación editable, `@mermaid-js/mermaid-cli` para diagramas y `jszip` para el paquete de evidencias y `pdf-lib` para comprobar estructura de los PDF generados. Los módulos de prueba de servicios e integración usarán `node:test`, `assert`, `fetch`, directorios temporales y el servidor real de la aplicación con puerto libre. Evitar dependencias adicionales para funciones que cubra el entorno elegido.

Fijar versiones exactas de dependencias directas durante la primera resolución y guardar `package-lock.json`. Registrar versiones y compatibilidad comprobadas en el README; las siguientes instalaciones usarán `npm ci`. No cambiar de familia de dependencia o arquitectura por un fallo de instalación: diagnosticar y documentar cualquier sustitución antes de aplicarla. Las versiones exactas y la referencia verificable de imagen se fijan al resolver instalación; no se atribuye una instalación a esta fase de diseño.

| Comando previsto | Contrato |
| --- | --- |
| `npm ci` | Instalar exactamente el bloqueo de dependencias del repositorio. |
| `npm run db:migrate` | Crear o actualizar esquema mediante migraciones registradas; no cargar demostración ni borrar datos. |
| `npm run seed:catalog` | Importar catálogo y listas con códigos estables; repetir no duplica ni borra evaluaciones. |
| `npm run seed:demo` | Crear datos ficticios y tres usuarios de prueba solo mediante ejecución explícita y contraseñas de entorno. |
| `npm run admin:create -- --name NOMBRE --email CORREO` | Inicialización administrativa explícita según M01. |
| `npm run maintenance:unlock -- --confirm-service-stopped --token TOKEN` | Recuperación offline según M08. |
| `npm start` | Validar configuración, abrir SQLite y escuchar el puerto; no reiniciar la base ni crear credenciales por defecto. |
| `npm test` | Ejecutar pruebas unitarias e integración Node.js, con directorios temporales independientes. |
| `npm run test:e2e` | Iniciar una instancia aislada y probar recorridos mediante Playwright. |
| `npm run test:performance` | Preparar el volumen ampliado, medir y guardar resultados; no confundir esta medición con laboratorio no probado. |
| `npm run verify:content` | Verificar cobertura del catálogo y referencias; salida distinta de cero si falta la cobertura normativa exigida. |
| `npm run verify:links` | Consultar enlaces públicos oficiales y guardar resultados fechados; no descargar ni redistribuir normas. |
| `npm run backup -- --output RUTA` | Con servicio detenido, copiar datos completos y generar manifiesto. Rechazar destino dentro del origen. |
| `npm run restore -- --input RUTA --target DESTINO_LIMPIO` | Verificar respaldo y restaurar en destino vacío; nunca sobrescribir una instalación activa por defecto. |
| `npm run export:example` | Autenticarse por HTTP en el sistema y usar su ruta de exportación para guardar el ejemplo ficticio PDF/CSV. |
| `npm run capture` | Ejecutar recorridos reales y guardar las capturas enumeradas en este plan. |
| `npm run docs:build` | Generar diagramas, informe, manuales y presentación desde sus editables y resultados disponibles. Exigir fuente Times New Roman autorizada para PDF académicos. |

Configuración mediante `.env` local excluido de Git o variables de despliegue: `PORT`, `APP_BASE_URL`, `DATA_DIR`, `SESSION_SECRET`, `NODE_ENV`, `COOKIE_SECURE`, `TRUST_PROXY`, `DOCUMENT_FONT_REGULAR`, `DOCUMENT_FONT_BOLD`, `DOCUMENT_FONT_ITALIC` y contraseñas explícitas de demostración. La documentación definirá valores de ejemplo inocuos; no incluir contraseñas reales ni secretos. `DATA_DIR` contendrá base `iso-guia.sqlite`, subdirectorios `uploads`, `tmp`, `reports` y `logs`; no se servirá como carpeta pública.

El secreto de sesión tendrá al menos 32 bytes de entropía y será obligatorio fuera de pruebas. Cookies con HttpOnly y SameSite=Lax; Secure en HTTPS y desactivado únicamente en configuración local HTTP documentada. Sesiones con 30 minutos de inactividad y máximo ocho horas desde creación; su almacén SQLite conservará identificador, datos y vencimiento. Comprobar usuario activo y asignación vigente al acceder a recursos. Hash scrypt con salida de 64 bytes, sal de 16 bytes, N=2^17, r=8, p=1 y maxmem de 256 MiB; máximo dos hashes simultáneos y cola acotada. Contraseñas de 12 a 128 caracteres y máximo 1 024 bytes UTF-8. Limitar cinco intentos fallidos por combinación correo/IP en quince minutos y veinte por IP en ese intervalo; el límite devuelve 429 sin revelar cuentas.

### Contrato del esquema persistente

Migración inicial única y transaccional, con tabla `schema_migrations`. Identificadores de entidades: enteros autoincrementales; fechas de sistema: UTC en ISO 8601 con milisegundos; fechas de respuesta: `YYYY-MM-DD`, validadas como fecha real. Identificadores de archivo: UUID generado por el servidor. Las correcciones conservan la referencia al padre sin modificarlo.

| Tabla | Campos esenciales y restricciones |
| --- | --- |
| `families` | id, code único, name, description, active, sort_order. |
| `profiles` | id, family_id, code, name, description, active; código único dentro de familia. |
| `norms` | id, family_id, code, edition, title, document_type, purpose, introduction, audience, main_content, access_type, active, verification_status; combinación familia/código/edición única. Los documentos sucesores se pueden relacionar sin reemplazar la edición de la actividad. |
| `norm_profiles` | norm_id, profile_id; combinación única. |
| `norm_links` | id, norm_id, relation_type, title, url, access_type, checked_at, check_status, note. Incluye fuente, consulta oficial, enmienda y relación; URL HTTP/HTTPS validada. |
| `sections` | id, norm_id, parent_id opcional, code, name, kind, sort_order; el padre pertenece a la misma norma. Rechazar ciclos y orden inválido. |
| `items` | id, norm_id, section_id, code, statement, expected_product, responsible_role, source_url, source_locator, verified, sort_order, active; código único dentro de norma y apartado de la misma norma. |
| `users` | id, name, email normalizado único, role limitado a admin/evaluator/consultant, password_hash, active, created_at. Proteger al último administrador activo. |
| `scopes` | id, type limitado a organization/project, name, team_size entero positivo, target_profile_id, active, created_at. No relación de organización padre. |
| `scope_memberships` | user_id, scope_id, created_at; clave compuesta única. Rol tomado de usuario, no de esta asignación. |
| `evaluations` | id, scope_id, norm_id, evaluator_id, created_at, updated_at, closed_at opcional, closed_by opcional, lifecycle draft/closed, write_version, snapshot_locked, parent_evaluation_id opcional, rule_version, scope_snapshot, norm_snapshot, content_verification, closed_result opcional. Copias JSON validadas con estructura conocida. |
| `evaluation_sections` | id, evaluation_id, source_section_id, parent_id opcional, code, name, kind, sort_order; padre de la misma evaluación. |
| `evaluation_items` | id, evaluation_id, section_id, source_item_id, code, statement, expected_product, responsible_role, source_url, source_locator, verified, sort_order; apartado de la misma evaluación. |
| `responses` | id, evaluation_id, evaluation_item_id único, value limitado a C/P/NC/NA, observation, responsible, response_date, improvement_action, updated_by, updated_at. Relación compuesta para impedir ítems de otra evaluación. NA requiere observación no vacía. |
| `files` | id UUID, storage_key único, original_name, media_type, byte_size, sha256, created_by, created_at. Ruta relativa controlada; archivo inmutable. |
| `evidence` | id, response_id, type file/link, file_id opcional, url opcional, description, created_by, created_at. Exactamente un destino coherente con el tipo. |
| `issued_reports` | id, evaluation_id, actor_id, created_at, format, lifecycle_at_issue, rule_version, payload_json, payload_sha256. Datos suficientes para reproducir el contenido emitido. |
| `sessions` | sid, data_json, expires_at; índice de vencimiento, sin contraseñas. |
| `operation_events` | id, request_id, occurred_at, actor_id opcional, action, scope_id opcional, resource_type, resource_id, outcome, error_code opcional. No incluir cuerpo completo de solicitudes ni evidencia privada. |

Las relaciones a ámbitos, usuarios y normas no usarán borrado en cascada para eliminar evaluaciones. Una eliminación de contenido sin uso puede borrar su registro y dependencias editoriales compatibles; contenido referenciado por evaluaciones se archivará. Usuarios y ámbitos con historial se desactivan o archivan conservando sus identidades históricas. Las copias de procedencia mantienen el identificador y texto utilizados aunque el registro de catálogo deje de estar activo.

Índices: `evaluations(scope_id,norm_id,created_at,id)`, ítems y apartados evaluados por evaluación/orden, respuestas por evaluación, evidencia por respuesta, archivos por storage_key, asignaciones por usuario/ámbito, normas por familia/tipo/activo y enlaces por norma. Usar `PRAGMA foreign_keys=ON` y transacciones explícitas. Mantener un único proceso escritor de aplicación; las consultas síncronas deben ser cortas, limitadas y paginadas.

Proteger la inmutabilidad con servicios y restricciones de base: rechazar inserción, modificación o eliminación de respuestas y evidencias asociadas a una evaluación cerrada. Crear la evaluación con `snapshot_locked=0`, insertar su contenido dentro de la misma transacción y terminar fijando `snapshot_locked=1`. Una vez fijado, rechazar volver a cero y cualquier inserción/modificación/eliminación de su contenido copiado o cambio de sus metadatos de ámbito/norma/reglas. Impedir cambios de ciclo closed a draft o modificación del conjunto cerrado. Las migraciones se ejecutan como mantenimiento con respaldo y no como rutas HTTP. Las pruebas deberán intentar vulnerar estas condiciones también por acceso directo al repositorio.

### Contratos de servicios y errores

| Servicio y operación | Entrada | Salida o condición |
| --- | --- | --- |
| Autenticación: `login` | correo y contraseña | Usuario activo y sesión regenerada; error genérico ante credenciales inválidas. Límite por IP y correo; no revelar existencia de cuenta. |
| Autorización: `requireScopeAccess` | actor, scope_id, capacidad | Autorización o denegación, sin depender del selector del navegador. |
| Evaluación: `create` | actor, scope_id, norm_id | Nueva evaluación con copia completa y vacía de respuestas. Comprobar norma y ámbito activos. |
| Evaluación: `saveResponse` | actor, evaluación, ítem copiado, value, observación, responsable, fecha, acción y write_version | Respuesta guardada y conteos del mismo contexto; 409 ante revisión obsoleta o evaluación cerrada. |
| Evidencia: `attach` | actor, respuesta, archivo temporal validado o enlace, descripción y write_version | Referencia persistida; limpiar temporal ante error. Revalidar estado al confirmar. |
| Evaluación: `close` | actor, evaluación y write_version | Resultado y evidencia registrados de forma consistente, ciclo closed, fecha y autor reales. |
| Evaluación: `correct` | actor, evaluación cerrada | Nuevo borrador vinculado con copia del mismo contenido/respuestas y referencias a archivos preservados; no modificar la evaluación padre. |
| Cumplimiento: `calculate` | total y respuestas del conjunto, referencias de evidencia | Conteos, aplicables, sin respuesta, coberturas, fracción exacta, porcentaje y estado conforme al documento 04. |
| Tablero: `summarize` | actor, ámbito y familia | Última evaluación de cada norma activa autorizada y agregación de conteos, con lista de incluidas y cobertura separada. |
| Historial: `compare` | actor y dos evaluaciones | Mismo ámbito y norma; conteos/alcance/diferencias; no emparejar solo por texto ni comparar ámbitos ajenos. |
| Reporte: `issue` | actor, evaluación y formato | Payload consistente guardado, huella y archivo PDF/CSV; condición de borrador visible. |

Los nombres anteriores son contratos funcionales que implementarán los módulos enumerados abajo; los controladores no duplicarán sus reglas. Respuestas HTTP: 400 para datos inválidos, 401 para falta de sesión, 403 para capacidad insuficiente en recurso conocido/autorizado, 404 para recurso inexistente o fuera del ámbito visible, 409 para cierre/conflicto de edición, 413 para exceso de carga y 500 para fallo no previsto sin detalles sensibles. En formularios HTML, errores recuperables conservan los campos introducidos; solicitudes JSON reciben código estable y mensaje. Las operaciones de escritura requieren CSRF y comprobación de origen.

La transacción de guardado compara `write_version` con el valor persistido, escribe y aumenta la revisión. El cierre usa esa misma comprobación y conserva el resultado. La copia de corrección se completa de forma atómica. Ninguna ruta permitirá cambiar scope_id, norm_id, copias o ciclo mediante un formulario genérico.

El cálculo usará enteros para `score_twice=2C+P` y `applicable=T−NA`, con porcentaje `50×score_twice/applicable`. Clasificar comparando enteros antes de dividir o redondear. Los casos sin ítems, sin respuestas y todos NA se resuelven primero según documento 04. Mostrar normalmente dos decimales; si el redondeo cruza 40, 80 o 100, señalar que el valor es menor que el límite en vez de aparentar haberlo alcanzado. El estado pendiente de evidencias no cambia el numerador. La existencia de referencia documental, su disponibilidad actual y su suficiencia humana se muestran por separado.

### Rutas y validación de solicitudes

Las rutas web requieren sesión salvo inicio de sesión, recursos estáticos y salud. Las mutaciones usan POST para formularios con token CSRF; la mejora JavaScript usa las mismas rutas con `Accept: application/json`. No producir escrituras de negocio al consultar mediante GET.

| Método y ruta | Operación y permiso |
| --- | --- |
| GET/POST `/login` | Mostrar formulario e iniciar sesión; limitación de intentos y protección de solicitud. |
| POST `/logout` | Cerrar sesión actual. |
| GET `/health` | Salud básica del proceso y almacenamiento, sin nombres, rutas privadas ni credenciales. |
| GET `/library` | Biblioteca, filtros y búsqueda; usuario autenticado. |
| GET `/map` | Mapa y navegación textual de familias/normas; usuario autenticado. |
| GET `/norms/:normId` | Ficha, fuentes y accesos oficiales; evaluación rápida según ámbito autorizado seleccionado. |
| GET `/scopes` | Ámbitos visibles para el actor. |
| POST `/context` | Seleccionar ámbito permitido; eliminar selección de evaluación de contexto previo. |
| GET `/scopes/:scopeId/dashboard` | Resumen por familia autorizada y últimas evaluaciones. |
| POST `/scopes/:scopeId/evaluations` | Crear evaluación desde normId; administrador/evaluador autorizado. |
| GET `/evaluations/:evaluationId` | Lista y contexto histórico autorizado. |
| POST `/evaluations/:evaluationId/responses/:itemId` | Guardar respuesta/observación/acción; actor con edición y borrador vigente. |
| POST `/evaluations/:evaluationId/responses/:itemId/evidence` | Adjuntar evidencia a respuesta existente; edición y límites. |
| POST `/evidence/:evidenceId/remove` | Quitar referencia solo de borrador autorizado; conservar archivos compartidos/históricos. |
| GET `/evidence/:evidenceId/download` | Descargar archivo después de comprobar acceso a respuesta/evaluación/ámbito. |
| POST `/evaluations/:evaluationId/close` | Cerrar con revisión vigente; usuario con edición. |
| POST `/evaluations/:evaluationId/correct` | Nueva corrección de cerrada; usuario con edición. |
| GET `/scopes/:scopeId/history` | Historial filtrado por norma; todos los roles autorizados al ámbito. |
| GET `/scopes/:scopeId/compare` | Comparar left y right del mismo ámbito/norma. |
| POST `/evaluations/:evaluationId/reports` | Emitir PDF o CSV y registrar payload; usuario con acceso de consulta/exportación. |
| GET `/reports/:reportId/download` | Recuperar/reproducir contenido del reporte emitido tras autorización. |
| GET `/admin` | Menú de administración; solo administrador. |
| GET `/admin/catalog/:entity` y GET `/admin/catalog/:entity/new` | Listar o preparar alta de entidad editorial permitida. |
| GET `/admin/catalog/:entity/:id/edit` | Formulario de entidad editorial. |
| POST `/admin/catalog/:entity` y POST `/admin/catalog/:entity/:id` | Crear o modificar con campos permitidos y relaciones validadas. |
| POST `/admin/catalog/:entity/:id/remove` | Borrar contenido sin referencias o archivar si hay historia; nunca cascada de evaluaciones. |
| GET/POST `/admin/users` y GET/POST `/admin/users/:id` | Listar/crear/editar rol, actividad y asignaciones; impedir eliminación del último administrador. |
| GET/POST `/admin/scopes` y GET/POST `/admin/scopes/:id` | Administrar ámbitos, tamaño, perfil y archivo. |

`entity` se limita por tabla de descriptores de servidor a families, profiles, norms, sections, items y links. Esa tabla define campos y relaciones válidas; no se transforma el parámetro libremente en nombre de tabla SQL. Validar identificadores enteros positivos; texto de nombre hasta 160 caracteres; código hasta 80; título hasta 300; textos explicativos hasta 16 000; observación hasta 8 000; acción hasta 4 000; URL hasta 2 048 y protocolos HTTP/HTTPS. El tamaño de equipo debe ser entero positivo; si supera 25, informar el límite VSE sin falsear ni bloquear que la herramienta registre una entidad mayor. Perfil objetivo debe existir.

La carga se autoriza antes del parser multipart y verifica origen. Tras procesar temporal acotado, comprobar CSRF y campos, validar tipo/tamaño/contenido y revalidar borrador/revisión antes de confirmar. Limitar cinco evidencias por respuesta y 10 MiB por archivo, con PDF/PNG/JPEG/texto. Ni rutas aportadas por usuario ni HTML/SVG ejecutable se aceptan como archivo de evidencia. Un enlace se almacena; el servidor no consulta su destino automáticamente.

### Resolución M01 — [Zoom, Comprehension, Readiness, Codebase] — Severity: Major

Añadir `npm run admin:create -- --name NOMBRE --email CORREO`, implementado en `scripts/bootstrap-admin.mjs`. La contraseña se leerá por entrada estándar oculta si hay terminal; para ejecución no interactiva, por `BOOTSTRAP_ADMIN_PASSWORD`, nunca por argumento ni log. El comando valida nombre, correo y política scrypt del sistema, obtiene exclusión de instalación y comprueba dentro de una transacción que no existe administrador activo. Si existe, termina con error `ADMIN_ALREADY_EXISTS`, sin cambios. Inserta un admin activo, sin ámbitos ni datos ficticios; elimina la variable de contraseña del entorno del proceso después de leerla. Ante fallo no deja usuario parcial. Reutiliza `src/services/auth.mjs` y `src/repositories/identity.mjs`. Añadir comando, variable sin valor secreto a `.env.example`, instalación en README/manual técnico y prueba en `tests/access.test.mjs`: migración limpia → bootstrap → login → alta de usuario; segunda ejecución rechazada y hash persistido distinto de contraseña. La consola documentará el uso interactivo recomendado y el cuidado de no guardar la variable en archivos compartidos.

### Resolución M02 — [Design, Zoom] — Severity: Major

Añadir configuración `EVIDENCE_QUOTA_BYTES=2147483648` (2 GiB de archivos permanentes, incluidos huérfanos), `MIN_FREE_DISK_BYTES=1073741824` (1 GiB libre) y `MAX_CONCURRENT_UPLOADS=2`. `src/services/evidence.mjs` reserva en memoria hasta 10 MiB por carga antes de aceptar el cuerpo; la instancia única impide reservas entre escritores distintos. Rechaza con 503 `UPLOAD_BUSY` si ambas plazas están ocupadas y con 507 `STORAGE_LIMIT` si bytes permanentes + reservas + tamaño máximo exceden cuota, o espacio libre menos reservas no conserva el mínimo. Comprobar de nuevo antes de confirmar, contabilizar el tamaño real al terminar y liberar toda reserva en éxito/error/desconexión. Si no se puede medir espacio, rechazar la carga con 503 `STORAGE_UNAVAILABLE`. Descargas y lectura siguen disponibles. No borrar evidencia histórica para liberar espacio. Instalación de demostración: al menos 5 GiB disponibles en el volumen; la capacidad real de historial depende de archivos reales, no de asumir que todos los ítems admiten cinco archivos llenos. Ensayo: 20 ámbitos, 200 evaluaciones, 300 ítems por evaluación y 200 archivos sintéticos de 1 MiB; probar además límites mediante cuota pequeña y reloj/medidor de disco inyectados en `tests/evidence-reports.test.mjs`. Permitir ampliar cuota por entorno y documentar migración de volumen/respaldo. Cola scrypt: dos trabajos activos y máximo ocho en espera; exceso 503 `AUTH_BUSY`, sin guardar contraseña en logs.

### Resolución M03 — [Readiness] — Severity: Major

Insertar los contratos siguientes; todos los objetos prohíben claves desconocidas, incluyen `schemaVersion:1` y usan fechas UTC ISO para instantes, `YYYY-MM-DD` para fechas de respuesta. `id` es entero positivo; `string` es texto escapado al presentar. Un valor opcional se representa siempre como `null`, sin `undefined`. La versión inicial de reglas es `iso-guia-29110-v1`.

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

### Resolución M04 — [Readiness] — Severity: Major

Añadir dominios estables (etiquetas de interfaz en español): `DocumentType=standard|technical_report|guide|amendment`; `AccessType=free|paid|restricted|unavailable|unknown`; `VerificationStatus=unverified|partial|verified`; `SectionKind=process|activity|section`; `RelationType=official|source|amendment|supersedes|related`; `CheckStatus=not_checked|ok|redirect|blocked|not_found|error`. No inferir acceso gratuito por HTTP 200 ni verificación de texto por existencia de URL. `kind` de ámbito y `type` de evidencia conservan dominios ya definidos. URL oficial y pago institucional se explican mediante notas, sin descargar contenido protegido.

`seed/catalog.json`: raíz `{schemaVersion:1,families:[]}`; cada familia `{code,name,description,sort_order,profiles:[],norms:[]}`; perfil `{code,name,description}`; norma `{code,edition,title,document_type,purpose,introduction,audience,main_content,access_type,verification_status,profile_codes:[],links:[],sections:[],items:[]}`; enlace `{relation_type,title,url,access_type,checked_at:null|string,check_status,note}`; apartado `{code,parent_code:null|string,name,kind,sort_order}`; ítem `{code,section_code,statement,expected_product,responsible_role,source_url,source_locator,verified,sort_order}`. Campos de texto pueden ser vacíos excepto códigos, nombres, título, enunciado y URL de fuente; activos se inicializan true, órdenes no negativos. Ejemplo de clave de norma: `{family_code:"ISO29110",code:"5-1-2",edition:"2011"}`. Secciones usan códigos únicos dentro de norma; agregar restricción UNIQUE(norm_id,code).

Claves naturales: familia/code; perfil/familia+code; norma/familia+code+edition; apartado/norma+code; ítem/norma+code; enlace/norma+relation_type+url. Validar el archivo completo y referencias antes de una transacción. Solo insertar claves inexistentes. Si existe, conservar todos sus campos, actividad y asociaciones, incluso si fueron editados/archivados, y registrar `skipped_existing`. No actualizar silenciosamente desde semilla. Si falta una referencia necesaria o hay clave duplicada en la entrada, abortar toda la importación. Las asociaciones de perfiles se insertan solo al crear la norma. La edición posterior se hace desde administración.

`basic-task-index.json` = `{schemaVersion:1,edition:"2011",source_url:string,source_locator:string,full_text_verified:boolean,inventory_complete:boolean,expected_task_codes:null|[string],minimum_items:[{id:string,requirement:string,item_codes:[string]}],mappings:[{task_code:string,item_codes:[string],source_locator:string,verified:boolean}]}`. Trece mínimos tienen IDs propios `BAS-MIN-01`…`BAS-MIN-13`, independientes de códigos de tarea repetidos de la guía. Antes de verificar la fuente completa: expected_task_codes=null, ambos indicadores false, mappings contiene únicamente correspondencias realmente verificadas. No inventar el inventario. Validación estricta exige trece mínimos cubiertos por ítems existentes, códigos esperados únicos y mapeados, fuente completa e inventario completos, y todas las correspondencias verificadas.

`demo.json` = `{schemaVersion:1,users:[{key,name,email,role,password_env}],scopes:[{key,type,name,team_size,target_profile:{family_code,code},member_keys:[string]}],evaluations:[{key,scope_key,norm:{family_code,code,edition},evaluator_key,responses:[{item_code,value,observation,responsible,response_date,improvement_action,evidence:[{type:"file",seed_file:string,description:string}|{type:"link",url:string,description:string}]}]}]}`. Claves demo se prefijan `DEMO-`; correo y nombre de ámbito identifican repeticiones, y cada evaluación demo se registra con `demo_key` único nullable en evaluations. Si una clave ya existe se conserva sin modificar. Una colisión con entidad ajena a demo aborta; no adoptar un usuario real por coincidir correo. Añadir `demo_key` único nullable a users/scopes y usarlo para corroborar identidad. `seed_file` solo admite los dos archivos enumerados de `seed/evidence/`, resueltos/verificados dentro de esa carpeta. Ninguna contraseña se guarda en JSON. Validar y preparar hashes/archivos antes de transacción; aplicar protocolo de M07 y compensar archivos si falla. Pruebas en `tests/catalog.test.mjs` y `tests/evaluations.test.mjs`: dos importaciones no duplican; edición/archivo administrativo no se revierte; referencias inválidas no dejan inserciones parciales.

### Resolución M05 — [Readiness] — Severity: Major

Añadir el contrato siguiente. Formularios usan `application/x-www-form-urlencoded`, salvo adjunto físico `multipart/form-data`; JavaScript puede enviar JSON en las rutas que no llevan archivo. Todos incluyen `_csrf` o cabecera `X-CSRF-Token`. JSON de éxito `{ok:true,data:{...},requestId:string}`; error `{ok:false,error:{code:string,message:string,fields?:{campo:string},currentVersion?:integer},requestId:string}`. Nunca reenviar hash, sesión o rutas físicas. HTML usa redirección 303 tras éxito y conserva campos ante error, excluyendo contraseña y contenido binario. JSON devuelve 201 al crear entidad/evaluación/evidencia/reporte y 200 al actualizar/cerrar/quitar; entrega de archivos solo por GET autorizado.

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

### Resolución M06 — [Readiness] — Severity: Major

En alta/edición de norma, `profile_ids` es array obligatorio (puede estar vacío), sin duplicados y con IDs de perfiles de la misma familia. Mostrar selección múltiple; solo admitir perfiles activos al agregar y conservar una asociación ya existente a perfil archivado si sigue seleccionada. Guardar norma y reemplazar el conjunto completo de `norm_profiles` dentro de la misma transacción. ID ajeno/inexistente devuelve VALIDATION_ERROR sin cambios. Cambio de familia exige relaciones compatibles y no altera copias históricas. Implementar en catalog service/repository, validation, ruta admin y catalog-form.ejs; probar alta de familia, dos perfiles, norma, edición y retirada de asociación solo desde HTTP administrativo.

### Resolución M07 — [Readiness] — Severity: Major

Con reserva M02 y autorización previa, escribir temporal en DATA_DIR/tmp (mismo volumen que uploads), validar contenido/tamaño, calcular SHA-256, abrir descriptor y sincronizar archivo antes de cerrarlo. Iniciar transacción SQLite, revalidar permisos, borrador, versión y número de adjuntos; asignar UUID/storage_key generado por servidor y mover temporal a uploads sin sobrescribir destino. Insertar files/evidence, aumentar versión y confirmar. Si mover/insertar/commit falla antes de confirmación, rollback y borrar exclusivamente temporal/permanente creado por esta operación; si limpieza falla, registrar UUID como huérfano, contabilizar espacio y no declarar éxito. Una vez confirmado no compensar por fallo de respuesta HTTP. Enlaces usan solo transacción, sin acceso remoto.

Al arrancar bajo exclusión M08, limpiar temporales abandonados y comparar claves permanentes con files. Archivos sin fila quedan preservados en `uploads/orphans/` y registrados como pendientes de revisión; no se sirven ni se eliminan automáticamente. Si mover a orphans falla, conservar en lugar y registrar. Toda ubicación cuenta en cuota; el escáner no sigue symlinks. Archivo referenciado faltante/inconsistente se registra y descarga responde 503 `EVIDENCE_UNAVAILABLE`; mostrar disponibilidad actual separada de referencia histórica, sin cambiar cálculo previo ni datos cerrados. Retirar una evidencia de borrador borra solo su referencia; conservar archivos físicos incluso sin referencias hasta mantenimiento explícito, para evitar carreras y pérdidas. Archivos compartidos por correcciones siguen disponibles. El informe de respaldo incluye todo uploads, incluidos huérfanos. Añadir pruebas de fallo de movimiento, inserción, commit, limpieza y reinicio con archivo huérfano; comprobar ausencia de referencia colgante tras errores ordinarios. No afirmar garantías frente a pérdida física del disco: recuperación de desastre depende del respaldo.

### Resolución M08 — [Readiness, Codebase] — Severity: Major

Añadir `src/data/installation-lock.mjs`. Todos los procesos que abren/escriben la base —servidor, migración, semillas, bootstrap, backup y restore— adquieren antes una exclusión por DATA_DIR mediante `mkdir` atómico de `.installation.lock`. Si existe, fallar `INSTALLATION_BUSY`, sin intentar usar SQLite ni borrar la marca. Mantenerla durante toda la vida del proceso/operación; servidor la libera solo después de cerrar HTTP y SQLite. Crear `owner.json` con `{version:1,token:UUID,hostname,pid,mode,createdAt,heartbeatAt}` y actualizar heartbeat cada cinco segundos por archivo temporal y rename. Liberación exige token propio, elimina únicamente owner/temporal propio y hace rmdir no recursivo. Señales cierran ordenadamente; una caída deja marca, nunca se elimina por antigüedad automáticamente. El despliegue admite un solo host, volumen local con mkdir atómico; no declarar soporte multi host/NFS.

Nuevo `npm run maintenance:unlock -- --confirm-service-stopped --token TOKEN`, `scripts/unlock.mjs`: operador debe detener antes servicio y tareas locales/contenedor. Comprobar token leído, heartbeat sin cambios al menos 15 s, y rechazar si PID propio del mismo hostname sigue vivo. Si hostname/PID no puede verificarse positivamente en su espacio de procesos, fallar cerrado y documentar recuperación manual offline tras comprobar que ningún proceso monta/escribe el volumen. El comando no pretende que PID del host demuestre estado de un contenedor. Releer owner/token/heartbeat justo antes de quitar únicamente los archivos de marca conocidos; si cambian o hay archivos desconocidos, rechazar. La recuperación es una operación administrativa offline, no una ruta HTTP.

Backup obtiene la misma exclusión, valida SQLite por conexión propia, ejecuta checkpoint si hay WAL y cierra la base antes de copiar archivos. Rechaza origen/destino superpuestos, symlinks y rutas que escapen a sus raíces resueltas. No modificar archivos del respaldo tras generar manifiesto. Copiar base y todo uploads/reports/logs; excluir `.installation.lock`, tmp y secretos externos. Manifiesto `backup-manifest.json` = `{manifestVersion:1,appVersion:string,schemaVersion:integer,createdAt:string,files:[{path:string,byteSize:integer,sha256:string}]}`, rutas relativas normalizadas con `/`, sin `..` ni absolutas, ordenadas por path y sin duplicados. Exigir espacio destino al menos suma de bytes + máximo(10 %,100 MiB). La copia se verifica por tamaños/huellas y `PRAGMA integrity_check`/`foreign_key_check` sobre copia; cualquier error deja respaldo marcado incompleto, sin manifiesto final válido. Probar que cada file registrado existe y su hash coincide; si falta, abortar respaldo válido e informar.

Restore verifica formato/versiones/rutas/huellas antes de copiar. Solo acepta destino existente vacío o inexistente, nunca un DATA_DIR vivo o incluido en origen. La exclusión para restore se crea como directorio hermano `.<basename>.restore.lock` en el padre existente para reservar incluso destino inexistente; todo arranque/mantenimiento comprueba y respeta esta reserva antes y después de adquirir su bloqueo ordinario. Si aparece reserva entre comprobaciones, libera bloqueo propio y falla; restore adquiere además el bloqueo ordinario si el destino ya existe y lo mantiene durante toda la operación. Comprobar destino vacío excluyendo solo ese bloqueo propio. Copiar a destino, verificar integridad/relaciones/huellas, vaciar sesiones restauradas y cerrar SQLite antes de liberar exclusiones. Un fallo conserva destino marcado incompleto, sin arrancar aplicación ni sobrescribir ajenos. Pruebas en persistence-backup: servidor impide backup/restore; backup impide arranque; marca abandonada falla cerrado; corrupción/ruta hostil/incompatibilidad rechazada; recuperación conserva respuesta y hash de evidencia. El operador mantiene seguro el directorio padre del volumen.

### Resolución M09 — [Readiness] — Severity: Major

Agregar `jszip` como dependencia directa de desarrollo, con versión exacta y bloqueo al instalar. `generate-deliverables.mjs` genera PPTX mediante PptxGenJS y PDF mediante PDFKit, ambos desde `docs/presentacion.json` (no conversión binaria). Raíz `{schemaVersion:1,title,slides:[{id,title,bullets:[string],image:null|string,speaker:1|2|3,seconds:integer,notes:string}]}`; formato 16:9; mismo número/orden/títulos/textos/figuras en ambos. Medir texto por renderizador, ajustar bloques antes de escribir y fallar si no caben; no prometer igualdad de píxeles. Comprobar suma de tiempos 600 s, participación de los tres puestos sin asignar aportes o nombres ficticios, textos extraídos y revisión visual de ambos formatos. PDF académico mantiene tipografía/espaciado exigidos; las diapositivas usan tamaños legibles y no simulan páginas APA. ZIP con JSZip incluye solo archivos regulares listados de `evidencias/`, sus editables y `docs/informe_pruebas.md`; rutas relativas seguras, sin symlinks, secretos, fuentes normativas protegidas ni DATA_DIR. Guardar lista/tamaños/huellas en manifest.json dentro del ZIP y comprobar entrada por entrada en check-artifacts. Si falta un archivo requerido, fallar con mensaje y no marcar generación completa.

### Resolución M11 — [Codebase] — Severity: Major

`src/config.mjs` determina raíz desde import.meta.url y lee únicamente `.env` de esa raíz mediante `process.loadEnvFile`. Guardar antes los valores existentes de process.env y restaurarlos después para asegurar que el entorno exportado prevalece sobre archivo. Si falta `.env`, continuar si las variables requeridas por ese comando están presentes; otro error de lectura/sintaxis es fatal. Exportar `loadConfig({purpose,env,clock})`; cargar una vez por proceso antes de leer cualquier variable de aplicación en servidor y scripts. Resolver DATA_DIR y rutas relativas desde raíz del proyecto, no cwd de ejecución. Validar solo requisitos del propósito: fuentes para docs, secretos para servidor, contraseñas demo únicamente para seed:demo; migración/respaldo no necesitan secreto de sesión. No registrar valores secretos. Añadir pruebas de archivo/precedencia/ausencia/cwd alterno en tests/access.test.mjs y persistence-backup.test.mjs con entorno/directorio aislados, sin tocar `.env` real.

### Resolución M12 — [Codebase] — Severity: Major

Configurar express-session con `resave:false`, `saveUninitialized:false`, `rolling:true`. Tras login regenerar SID y guardar `authenticatedAt`/`lastActivityAt` como milisegundos UTC, no modificando authenticatedAt al renovar. Las solicitudes autenticadas de aplicación cuentan como actividad; excluir recursos estáticos, /health y descargas fallidas por falta de autorización. Un middleware valida primero `now < min(lastActivityAt+1800000,authenticatedAt+28800000)`; si vence, destruir sesión antes de ejecutar negocio. Solo después de validar sesión/usuario y solicitud autorizada actualizar lastActivityAt y cookie.maxAge con el mínimo entre 30 min y el tiempo absoluto restante; no renovar por solicitudes denegadas. `get` compara expires_at y los instantes persistidos con reloj actual y devuelve null/borrado si venció. `set`/`touch` nunca crean una sesión ausente mediante touch, conservan authenticatedAt, toman el mayor lastActivityAt válido sin superar now y limitan expires_at al mínimo de ambos límites. Nunca resucitar fila vencida; set posterior al vencimiento de una sesión autenticada exige nuevo login. Sesión anónima CSRF de login dura máximo 15 min y no tiene identidad; login regenera. Inyectar reloj en middleware/store. Pruebas: inactividad justo antes/en 30 min; actividad continua hasta/en 8 h; solicitudes de estáticos no renuevan; reinicio preserva origen temporal; touch de fila vencida/ausente no crea ni extiende sesión.

### Lista única de archivos a crear o modificar

La lista incluye fuente, configuración, pruebas, documentación y salidas previstas. Sus rutas se interpretan respecto a la raíz del proyecto, aunque la versión final del diseño se guarde dentro de `docs/designs/`. No se planifican eliminaciones de archivos existentes. Los directorios de entrada de la revisión conceptual y sus reportes originales se conservan sin reescribirlos. Los archivos generados se identifican como tales y no sustituyen sus fuentes editables.

| Acción | Archivo relativo | Cambio y razón |
| --- | --- | --- |
| Crear | `./package.json` | Dependencias fijadas y scripts de instalación, ejecución, datos, pruebas y entregables. |
| Generar | `./package-lock.json` | Bloqueo exacto de dependencias resueltas y verificadas. |
| Crear | `./.env.example` | Variables, valores locales inocuos y requisitos de secretos/fuentes. |
| Crear | `./.gitignore` | Excluir secretos, datos privados, fuentes tipográficas, temporales, dependencias y resultados de navegador; conservar entregables previstos. |
| Crear | `./.dockerignore` | Excluir secretos, datos de usuario, pruebas/artefactos innecesarios y node_modules locales de la imagen. |
| Crear | `./Dockerfile` | Imagen Node.js verificada, instalación de producción, usuario de servicio, puerto y arranque. |
| Crear | `./compose.yaml` | Servicio web, volumen de datos, variables, puerto y comprobación de salud. |
| Crear | `./README.md` | Inicio rápido, instalación limpia, demostración, pruebas, Docker, inventario y limitaciones reales. |
| Crear | `./NOTICE.md` | Procedencia, enlaces, uso de IA, licencias de dependencias y límites de redistribución de normas/fuentes. |
| Crear | `./src/server.mjs` | Abrir recursos, escuchar puerto y cerrar ordenadamente ante señales; exportar arranque para pruebas. |
| Crear | `./src/app.mjs` | Componer Express, middleware, rutas, vistas y errores con dependencias inyectables de prueba. |
| Crear | `./src/config.mjs` | Leer y validar entorno, rutas absolutas de datos, secretos y límites. |
| Crear | `./src/data/installation-lock.mjs` | Exclusión por instalación y mantenimiento según M08. |
| Crear | `./scripts/bootstrap-admin.mjs` | Primer administrador sin demostración, según M01. |
| Crear | `./scripts/unlock.mjs` | Recuperación offline de marca abandonada, según M08. |
| Crear | `./src/data/database.mjs` | Conexión node:sqlite, claves foráneas, transacciones, índices y control de escritura/mantenimiento. |
| Crear | `./src/data/migrations/001_initial.sql` | Tablas, claves, índices, dominios y protecciones de inmutabilidad enumeradas. |
| Crear | `./src/data/migrate.mjs` | Aplicar migraciones registradas de forma transaccional y comprobar versión de esquema. |
| Crear | `./src/repositories/catalog.mjs` | Consultas parametrizadas de biblioteca/búsqueda, relaciones y administración editorial. |
| Crear | `./src/repositories/identity.mjs` | Usuarios, ámbitos, asignaciones y comprobaciones persistidas de acceso. |
| Crear | `./src/repositories/evaluations.mjs` | Copias, respuestas, revisiones, cierres, correcciones e historial por ámbito. |
| Crear | `./src/repositories/evidence.mjs` | Archivos y referencias con comprobación de relación histórica y ámbito. |
| Crear | `./src/repositories/reports.mjs` | Guardar/recuperar payload y huella de reportes emitidos. |
| Crear | `./src/repositories/operations.mjs` | Registrar eventos mínimos de diagnóstico sin datos secretos. |
| Crear | `./src/services/auth.mjs` | Hash scrypt, comparación, login, desactivación y autorizaciones por rol/asignación. |
| Crear | `./src/services/catalog.mjs` | Validación de entidades editoriales, jerarquía y archivo sin pérdida de historia. |
| Crear | `./src/services/evaluations.mjs` | Crear, responder, cerrar y corregir con contratos, versión y transacciones definidos. |
| Crear | `./src/services/compliance.mjs` | Funciones puras de conteos, cálculo exacto, estados, coberturas y formato sin cruces de límite. |
| Crear | `./src/services/dashboard.mjs` | Seleccionar últimas evaluaciones, agregar conteos y listar brechas/acciones. |
| Crear | `./src/services/evidence.mjs` | Validar, confirmar, descargar y retirar referencias sin dañar archivos históricos. |
| Crear | `./src/services/reports.mjs` | Preparar y guardar snapshot de emisión, PDFKit/CSV y reproducción de contenido. |
| Crear | `./src/services/backup.mjs` | Respaldo detenido, manifiesto, integridad y restauración en destino limpio. |
| Crear | `./src/http/session-store.mjs` | Adaptador persistente SQLite get/set/destroy/touch y expiración para express-session. |
| Crear | `./src/http/middleware.mjs` | Sesión, actor activo, CSRF/origen, petición identificada, límites, permisos, errores y carga acotada. |
| Crear | `./src/http/validation.mjs` | Campos permitidos y validadores de rutas, fechas, texto, URLs y entidades de administración. |
| Crear | `./src/http/routes/auth.mjs` | Login/logout y flujos de error sin revelar usuarios. |
| Crear | `./src/http/routes/catalog.mjs` | Biblioteca, búsqueda, mapa y ficha sin SQL en vistas. |
| Crear | `./src/http/routes/scopes.mjs` | Contexto autorizado, tablero e historial/comparación. |
| Crear | `./src/http/routes/evaluations.mjs` | Crear, guardar, adjuntar, cerrar y corregir usando servicios; HTML y JSON. |
| Crear | `./src/http/routes/reports.mjs` | Emisión y descarga autorizada con contenido de evaluación seleccionada. |
| Crear | `./src/http/routes/admin.mjs` | Administración de catálogo, usuarios, asignaciones y ámbitos por lista permitida. |
| Crear | `./src/views/partials/header.ejs` | Cabecera, navegación, ámbito visible, foco y referencias CSS/JS locales. |
| Crear | `./src/views/partials/footer.ejs` | Cierre de página, aviso académico y recursos de ayuda. |
| Crear | `./src/views/partials/messages.ejs` | Confirmaciones y errores accesibles con contenido escapado. |
| Crear | `./src/views/login.ejs` | Formulario de inicio de sesión con CSRF y mensajes genéricos; accesible sin autenticación previa. |
| Crear | `./src/views/library.ejs` | Índice agrupado y búsqueda con familia, código y edición. |
| Crear | `./src/views/map.ejs` | Mapa gráfico navegable generado desde datos y equivalente textual. |
| Crear | `./src/views/norm.ejs` | Ficha completa, fuentes/tipo de acceso, estado editorial y acceso rápido a evaluación. |
| Crear | `./src/views/scopes.ejs` | Listado de registros independientes visibles para el actor. |
| Crear | `./src/views/dashboard.ejs` | Porcentajes, estados, coberturas, gráficos y brechas con acciones. |
| Crear | `./src/views/evaluation.ejs` | Lista histórica, cuatro respuestas, evidencia, estado de guardado y ciclo de edición. |
| Crear | `./src/views/history.ejs` | Fechas, alcance, autor y vínculos a evaluaciones conservadas. |
| Crear | `./src/views/compare.ejs` | Comparación de dos evaluaciones con diferencias de ítems/denominador visibles. |
| Crear | `./src/views/error.ejs` | Errores recuperables sin trazas ni información privada. |
| Crear | `./src/views/admin/index.ejs` | Acceso a administración autorizado. |
| Crear | `./src/views/admin/catalog.ejs` | Tablas editoriales con filtros, alta, edición y archivo. |
| Crear | `./src/views/admin/catalog-form.ejs` | Formularios de catálogo según descriptores de servidor, sin campos SQL arbitrarios. |
| Crear | `./src/views/admin/users.ejs` | Usuarios y asignaciones, con estado activo y rol general. |
| Crear | `./src/views/admin/user-form.ejs` | Alta/edición y contraseñas sin devolver su hash al navegador. |
| Crear | `./src/views/admin/scopes.ejs` | Listado administrativo de organizaciones/proyectos. |
| Crear | `./src/views/admin/scope-form.ejs` | Nombre, tipo, personas, perfil y archivo de ámbito. |
| Crear | `./src/public/app.css` | Diseño adaptable, contraste, teclado, tablas, fichas, mapa, impresión y estados sin depender solo del color. |
| Crear | `./src/public/evaluation.js` | Guardado progresivo, versión de escritura, mensajes y recuperación de errores sin alterar cálculo en cliente. |
| Crear | `./src/public/charts.js` | Gráficos basados en datos del servidor y valores textuales accesibles. |
| Crear | `./seed/catalog.json` | Catorce partes, perfiles, fuentes, enlaces, apartados e ítems propios verificables; enmienda vinculada a 3-2. |
| Crear | `./seed/basic-task-index.json` | Correspondencia de mínimos y tareas del Básico 2011 con ítem/fuente/localizador/verificación; no inventar completitud. |
| Crear | `./seed/demo.json` | Dos ámbitos ficticios independientes y evaluaciones de ejemplo con resultados distintos y evidencias identificadas. |
| Crear | `./seed/evidence/ejemplo_enunciado.md` | Evidencia ficticia identificada, utilizable en el recorrido de adjunto; no acta real del equipo. |
| Crear | `./seed/evidence/ejemplo_prueba.md` | Evidencia ficticia de demostración, sin resultados atribuidos a pruebas ejecutadas del proyecto. |
| Crear | `./scripts/migrate.mjs` | Entrada de consola para migrar y mostrar versión sin secretos. |
| Crear | `./scripts/seed.mjs` | Importar catálogo por claves estables y cargar demostración optativa sin sobrescribir datos existentes. |
| Crear | `./scripts/verify-content.mjs` | Validar estructura, catorce partes, trece mínimos, ≥5 en otras partes y cobertura completa de tareas verificadas del Básico. |
| Crear | `./scripts/verify-links.mjs` | Verificar destinos públicos con tiempo/límite de redirecciones; registrar no verificable ante bloqueos; no descargar textos protegidos. |
| Crear | `./scripts/backup.mjs` | Entrada de consola con origen/destino comprobados y rechazo de servicio activo. |
| Crear | `./scripts/restore.mjs` | Entrada de consola de restauración en destino limpio, con manifiesto/versiones/huellas. |
| Crear | `./scripts/export-example.mjs` | Usar login/CSRF/exportación HTTP reales para generar los archivos del entregable 6. |
| Crear | `./scripts/capture-system.mjs` | Iniciar entorno de demostración aislado y capturar pantallas reales mediante Playwright. |
| Crear | `./scripts/generate-deliverables.mjs` | Generar PDF académicos y presentación desde editables, datos y resultados reales; fallar si faltan fuentes obligatorias. |
| Crear | `./scripts/generate-diagrams.mjs` | Renderizar los Mermaid editables a SVG/PNG con navegador configurado para documentos. |
| Crear | `./scripts/measure-performance.mjs` | Preparar datos de ensayo y registrar mediciones/repeticiones/errores sin tocar la base del usuario. |
| Crear | `./scripts/check-artifacts.mjs` | Comprobar existencia, apertura estructural de PDF/PPTX, fuentes declaradas y relación entre fuentes y entregables. |
| Crear | `./playwright.config.mjs` | Servidor, navegador/ejecutable, contexto y salidas aisladas de E2E. |
| Crear | `./tests/helpers.mjs` | Directorios temporales únicos, aplicación real con puerto libre, sesiones y carga sintética de prueba. |
| Crear | `./tests/compliance.test.mjs` | Casos independientes exactos del documento 04 y agregación 20 % frente a promedio incorrecto 50 %. |
| Crear | `./tests/access.test.mjs` | Tres roles, asignaciones, desactivación, CSRF, origen y rutas/descargas directas. |
| Crear | `./tests/evaluations.test.mjs` | Copia histórica, cuatro valores, límites de pertenencia, revisiones obsoletas, cierre inmutable y corrección vinculada. |
| Crear | `./tests/evidence-reports.test.mjs` | Cargas válidas/inválidas, archivos compartidos históricos, PDF/CSV, payload de emisión y protección de fórmulas CSV. |
| Crear | `./tests/persistence-backup.test.mjs` | Cerrar/reabrir SQLite, reiniciar servidor, copia/restauración coherente y rechazo de destino inseguro. |
| Crear | `./tests/catalog.test.mjs` | Administración, jerarquías, códigos, archivo y nueva familia con apartado sin GP/IS. |
| Crear | `./tests/ui.spec.mjs` | Recorridos de biblioteca, evaluación, tablero, historial, administración/exportación; teclado y conteo de clics técnico. |
| Crear | `./docs/informe_tecnico.md` | Informe completo del sistema construido, validación, conclusiones, referencias y declaración de IA; no rellenar resultados antes de ejecutarlos. |
| Crear | `./docs/manual_usuario.md` | Roles, recorridos, estados, contexto, cierre/corrección, evidencia y reportes con capturas reales. |
| Crear | `./docs/manual_tecnico.md` | Instalación local/Docker, configuración, datos, arquitectura, seguridad, recuperación, actualización y mantenimiento. |
| Crear | `./docs/informe_pruebas.md` | Entorno, comandos, casos, resultados, fallos y comprobaciones no ejecutadas. |
| Crear | `./docs/referencias.md` | Referencias oficiales verificadas y citas APA consistentes con catálogo/informe. |
| Crear | `./docs/declaracion_ia.md` | Actividades asistidas y revisiones humanas pendientes, sin inventar aportes individuales. |
| Crear | `./docs/inventario_entrega.md` | Rutas, formatos, generación, verificaciones y pendientes personales del inventario final. |
| Crear | `./docs/presentacion.json` | Contenido editable de diapositivas, tiempos y tres intervenciones con nombres pendientes. |
| Crear | `./docs/guion_demostracion.md` | Guion de diez minutos con datos de demostración y reparto real por completar. |
| Crear | `./docs/diagramas/arquitectura.mmd` | Fuente editable de capas, componentes y persistencia del sistema construido. |
| Crear | `./docs/diagramas/modelo_datos.mmd` | Fuente editable del ER real con relaciones y copias históricas. |
| Crear | `./docs/diagramas/ciclo_evaluacion.mmd` | Fuente editable de borrador/cierre/corrección. |
| Generar | `./docs/diagramas/arquitectura.svg` y `./docs/diagramas/arquitectura.png` | Diagrama para consulta y para insertar en PDF. |
| Generar | `./docs/diagramas/modelo_datos.svg` y `./docs/diagramas/modelo_datos.png` | Modelo real renderizado desde su editable. |
| Generar | `./docs/diagramas/ciclo_evaluacion.svg` y `./docs/diagramas/ciclo_evaluacion.png` | Ciclo renderizado desde su editable. |
| Generar | `./docs/capturas/login.png` | Pantalla real de inicio de sesión de demostración. |
| Generar | `./docs/capturas/biblioteca.png` | Biblioteca real con partes cargadas. |
| Generar | `./docs/capturas/mapa.png` | Mapa real navegable. |
| Generar | `./docs/capturas/ficha.png` | Ficha real con fuente y tipo de acceso. |
| Generar | `./docs/capturas/evaluacion.png` | Lista real con respuestas y evidencia ficticia identificada. |
| Generar | `./docs/capturas/tablero.png` | Indicadores reales de la evaluación de ejemplo. |
| Generar | `./docs/capturas/historial.png` | Comparación/historial real del ejemplo. |
| Generar | `./docs/capturas/administracion.png` | Administración real de contenido. |
| Crear | `./evidencias/README.md` | Índice de productos GP/IS y distinción entre trabajo redactado, ejemplo y pendiente humano. |
| Crear | `./evidencias/enunciado_trabajo.md` | Alcance y condiciones de entrega reales; revisión/aceptación del cliente pendientes. |
| Crear | `./evidencias/plan_proyecto.md` | Tareas, recursos, estimaciones como tales, estrategia de versiones, pruebas y entrega; aprobación humana pendiente. |
| Crear | `./evidencias/asignacion_roles.md` | Plantilla con GP/LT/AN/DIS/PR/CL y responsables reales por completar. |
| Crear | `./evidencias/cronograma.md` | Tres semanas acordadas, hitos y discrepancia entre las dos semanas de la portada y las tres del cronograma de la guía; se adoptaron tres semanas por decisión del usuario; fechas Moodle pendientes. |
| Crear | `./evidencias/riesgos.md` | Riesgos normativos, instalación, capacidad y recuperación, con estado basado en hechos. |
| Crear | `./evidencias/reporte_avance.md` | Avance técnico verificable, limitaciones y próximos pasos; no reuniones inventadas. |
| Crear | `./evidencias/acta_reunion_plantilla.md` | Plantilla sin participantes, fecha, acuerdos o firmas ficticios. |
| Crear | `./evidencias/solicitud_cambio_plantilla.md` | Estados propuesta/evaluada/aceptada y campos para decisiones reales. |
| Crear | `./evidencias/validacion_requisitos_plantilla.md` | Plantilla de revisión de cliente y vínculos a requisitos verificables. |
| Crear | `./evidencias/acta_aceptacion_plantilla.md` | Criterios de entrega y campos pendientes de aceptación/firma real. |
| Crear | `./evidencias/registro_respaldo.md` | Procedimiento y ensayos efectivamente realizados, sin inventar periodicidad. |
| Crear | `./entregables/README.md` | Índice de los siete entregables y fuentes editables. |
| Generar | `./entregables/informe_tecnico.pdf` | PDF desde informe editable, diagramas, capturas y referencias verificadas. |
| Generar | `./entregables/manual_usuario.pdf` | PDF del manual contrastado con recorridos reales. |
| Generar | `./entregables/manual_tecnico.pdf` | PDF del manual reproducible de instalación y mantenimiento. |
| Generar | `./entregables/informe_pruebas.pdf` | PDF del registro de pruebas realmente ejecutadas/no ejecutadas. |
| Generar | `./entregables/evaluacion_ejemplo.pdf` y `./entregables/evaluacion_ejemplo.csv` | Archivos producidos mediante la función HTTP de exportación del sistema. |
| Generar | `./entregables/presentacion.pptx` y `./entregables/presentacion.pdf` | Presentación editable y PDF desde el mismo contenido de diapositivas. |
| Generar | `./entregables/evidencias_perfil_basico.zip` | Carpeta de evidencias y sus fuentes editables, conservando etiquetas de plantilla/pendiente. |
| Modificar | `./docs/01_matriz_trazabilidad.md` | Reemplazar destinos propuestos por archivos reales, pruebas y pendientes comprobables. |
| Modificar | `./docs/02_decisiones_pendientes.md` | Registrar aprobaciones efectivas, decisiones y cualquier desviación acordada. |
| Modificar | `./docs/03_registro_lectura_y_estado.md` | Añadir transición de diseño a construcción y estado real de verificación. |
| Modificar | `./docs/05_fuentes_normativas_iniciales.md` | Incorporar resultados reales de enlace, acceso, edición y cobertura final. |
| Modificar | `./docs/07_capacidades_entorno.md` | Actualizar capacidades y límites tras instalación y ensayos realizados. |
| Modificar | `./docs/08_acceso_perfil_basico_2011.md` | Registrar consultas adicionales y cierre real o persistencia de la dependencia de fuente. |
| Modificar | `./design_draft.md` | Registrar aprobación de esta sección, conciliación final y destino de diseño acordado. |
| Existente: actualizado tras resolución aprobada | `./docs/designs/iso-guia-29110.md` | Diseño guardado en el destino confirmado; entrada revisada preservada y resolución aplicada. |
| Generar en ejecución | `./data/**` | Datos privados, temporales, informes internos, archivos y registros; ignorados por Git. Ningún archivo de producción fuente se generará aquí. |
| Generar en verificación | `./artifacts/test-results/**` y `./playwright-report/**` | Logs, resultados, trazas y capturas de prueba variables; conservar evidencia resumida pertinente en el informe. |

Las fuentes académicas editables, el PPTX y los PDF se conservan en el repositorio preparado, salvo secretos, datos privados y fuentes tipográficas. El PDF original de la actividad se mantiene como entrada local; no se redistribuyen normas oficiales descargadas. Los archivos de respaldo estarán fuera del directorio vivo y se identificarán mediante manifiesto.

### Secuencia de construcción y controles

La secuencia ejecuta la lista anterior por grupos, sin autorizar archivos de fuente adicionales ni cambiar arquitectura. Cada control se registrará solo después de ejecutarlo.

| Fase | Archivos asignados (además de actualizar README/config/app) | Superficie y control de salida |
| --- | --- | --- |
| 1 Base | package.json/lock, .env.example, .gitignore/.dockerignore; src/server.mjs, app.mjs, config.mjs; data/database.mjs, migrate.mjs, installation-lock.mjs, migrations/001_initial.sql; repositories/identity.mjs, operations.mjs; services/auth.mjs; http/session-store.mjs, middleware.mjs, validation.mjs, routes/auth.mjs; views/partials/*, login.ejs y error.ejs; src/public/app.css; scripts/migrate.mjs, bootstrap-admin.mjs, unlock.mjs; tests/helpers.mjs, access.test.mjs | `npm ci`, `npm run db:migrate`, `npm run admin:create`, `node --test tests/access.test.mjs`; arrancar con `npm start`, GET /health=200, login válido crea sesión y logout la destruye. Sesión/CSRF/expiración y repetición de bootstrap pasan. Tras login, /library puede seguir pendiente hasta fase 2; no registrar esa ruta hasta construirla. |
| 2 Catálogo/ámbitos | repositories/catalog.mjs; services/catalog.mjs; routes/catalog.mjs y admin.mjs; routes/scopes.mjs inicialmente solo listado/contexto; views/library.ejs, map.ejs, norm.ejs, scopes.ejs, admin/* del inventario; seed/catalog.json, demo.json, basic-task-index.json y seed/evidence/*; scripts/seed.mjs, verify-content.mjs, verify-links.mjs; tests/catalog.test.mjs | `npm run seed:catalog`; `node --test tests/catalog.test.mjs tests/access.test.mjs`; login→biblioteca/mapa/ficha; admin crea familia/perfiles/norma/ámbito/usuario/asignación; importación repetida preserva cambios. `npm run verify:content` registra cobertura real y puede fallar por fuente completa pendiente; no confundir con fallo de CRUD o permisos. |
| 3 Evaluación/cálculo | repositories/evaluations.mjs; services/evaluations.mjs, compliance.mjs, dashboard.mjs; routes/evaluations.mjs y ampliación scopes.mjs; views/evaluation.ejs, dashboard.ejs; src/public/evaluation.js y charts.js; tests/compliance.test.mjs, evaluations.test.mjs | `node --test tests/compliance.test.mjs tests/evaluations.test.mjs`; crear/responder con copia persistida; estados/límites exactos, aislamiento por ámbito, conflicto 409 y tablero ponderado pasan. |
| 4 Historia/evidencias | repositories/evidence.mjs; services/evidence.mjs; ampliar evaluations service/routes y vistas; views/history.ejs, compare.ejs; tests/evidence-reports.test.mjs inicialmente cargas/historia | `node --test tests/evaluations.test.mjs tests/evidence-reports.test.mjs`; adjuntar/descargar/retirar con permisos; fallos y cuota; cierre inmutable por HTTP y SQL; corrección vinculada e historia no alterada. Reinicio recupera datos. |
| 5 Reportes/operación | repositories/reports.mjs; services/reports.mjs, backup.mjs; routes/reports.mjs; scripts/backup.mjs, restore.mjs, export-example.mjs, measure-performance.mjs; Dockerfile, compose.yaml; tests/persistence-backup.test.mjs y completar evidence-reports.test.mjs | `npm test`, `npm run export:example`, `npm run test:performance`; PDF/CSV por HTTP y payload verificable; copia/restore exclusivos íntegros. `docker compose config` y build/up/health solo se declaran probados si el motor está disponible y se ejecutan. |
| 6 Entrega | playwright.config.mjs, tests/ui.spec.mjs; scripts/capture-system.mjs, generate-deliverables.mjs, generate-diagrams.mjs, check-artifacts.mjs; NOTICE.md; todos los editables docs/informe*, manual*, referencias.md, declaracion_ia.md, inventario_entrega.md, presentacion.json, guion_demostracion.md, diagramas/*.mmd; evidencias/* y entregables/README.md; salidas PDF/PPTX/ZIP/diagramas/capturas del inventario; actualizar los documentos existentes enumerados | `npm run test:e2e`, `npm run capture`, `npm run docs:build`, `node scripts/check-artifacts.mjs`; revisar visualmente archivos reales. Inventario distingue pruebas pasadas, pendientes normativos, humanos y Docker/segunda máquina. No cerrar alcance total si verify:content sigue fallando. |

Comprobar nombres del inventario antes de aplicar: las rutas de recursos públicos se ajustan literalmente a las ya autorizadas (sin crear duplicados); mantener el listado único como referencia. Los tres archivos fuente nuevos autorizados por esta resolución son `src/data/installation-lock.mjs`, `scripts/bootstrap-admin.mjs` y `scripts/unlock.mjs`; agregar sus filas al inventario, junto a comandos y pruebas descritos. No se requieren nuevos paquetes salvo JSZip. Las pruebas evolucionan por fase con casos reales; no registrar pruebas omitidas como aprobadas. La fuente completa del Básico se investiga en paralelo desde fase 1 y no bloquea construir el sistema, pero condiciona la aceptación final del contenido.



La investigación de fuente continúa desde el primer grupo: `basic-task-index.json` debe demostrar qué tareas se verificaron y cuál es su fuente. Su contrato incluye `edition`, `source_url`, `source_locator`, `full_text_verified`, `inventory_complete`, `expected_task_codes`, `minimum_items` y `mappings` de código de tarea a identificadores de ítem. Mientras no se haya consultado la fuente completa, los indicadores de completitud son false y la lista esperada no se rellena con códigos supuestos. La validación estricta exige fuente completa verificada, inventario completo, cobertura de todos los códigos esperados, ítems existentes y los trece mínimos con identificadores propios. No llenar las tareas faltantes con enunciados inventados ni marcar un registro como verificado por existir su URL. Si esa dependencia persiste, la validación falla, los documentos y la aplicación muestran la limitación y el inventario no declara el proyecto íntegramente completo.

### Casos y evidencia de verificación

| Conjunto | Casos mínimos independientes | Evidencia que se conservará |
| --- | --- | --- |
| Cálculo | T=0; sin respuestas; 0 revisado; algunos/todos NA; 0,5; 39,5/40; 79,5/80; 99,5/100; evidencia completa/incompleta; conteos inválidos; agregación ponderada 20 %; redondeo que no cruce estados. | Resultados de `tests/compliance.test.mjs`, versión y errores reales. |
| Persistencia | Guardar respuesta y archivo, cerrar aplicación y base, reiniciar y recuperar. | Resultado de integración, identificadores ficticios y huellas del archivo recuperado. |
| Historial | Catálogo de cinco ítems y evaluación al 40 %; agregar sexto ítem; mantener historial anterior; nueva copia con seis; cierre inmutable; corrección vinculada. | Conteos esperados frente a observados y captura real. |
| Permisos | Admin/evaluador/consultor; sin asignación; desactivación; ruta de archivo/exportación directa; CSRF ausente/incorrecto; manipulación de id de otro ámbito. | Código HTTP, operación y contexto de cada caso, sin secretos. |
| Concurrencia | Dos escrituras con la misma revisión; guardado iniciado antes del cierre; archivo en carga al cerrarse la evaluación. | Una escritura aceptada y conflicto controlado; evaluación cerrada inalterada y limpieza temporal. |
| Archivos | Tipos válidos, mayor de 10 MiB, sexto adjunto, extensión discordante, traversal, URL ejecutable/local y evidencia compartida al corregir. | Aceptación/denegación y comprobación de archivo histórico conservado. |
| Exportación | PDF parseable, CSV esperado, norma/ámbito/responsable/fecha correctos, estado de borrador, payload conservado, campos CSV con prefijos de fórmula. | Archivo producido por HTTP, registro de emisión y revisión visual del PDF real. |
| Extensibilidad | Familia ajena a ISO/IEC 29110 con apartados sin GP/IS e ítems administrados; evaluar, mostrar tablero y exportar. | Prueba y ruta del ejemplo sintético, sin modificar código. |
| Rendimiento | 20 ámbitos, 200 evaluaciones en total, hasta 300 ítems por evaluación y cinco sesiones concurrentes; al menos diez cargas de ficha y diez de lista, con tiempos de navegador y servidor. | Datos individuales y resumen, equipo, entorno y carga; aprobación de laboratorio pendiente si solo se probó local. |
| Recorridos | Buscar/abrir ficha, respuesta en dos clics, adjuntar evidencia, tablero/brechas, historial, crear contenido/usuario y exportar. | Playwright, capturas reales y comprobación de teclado. El ensayo con usuario nuevo se registra aparte. |
| Recuperación | Respaldo con servicio detenido, manifiesto, destino limpio, reapertura y evidencia con misma huella; rechazar restauración encima de servicio activo. | Registro de respaldo/ensayo y limitaciones reales de Docker/segunda máquina. |
| Entregables | Abrir PDF/PPTX, comprobar Times New Roman en documentos académicos, 12 puntos/1,5/1,27 cm, fuentes editables, citas, IA y plantillas sin firmas inventadas. | Lista de archivos, revisión visual y pendientes personales concretos. |

No repetir baterías completas sin cambios o fallos que lo justifiquen. Primero resolver los fallos del conjunto afectado y luego ejecutar las comprobaciones de integración que puedan verse impactadas. Una salida de comando, una captura o un archivo existente no se interpretará por sí solo como aceptación docente.

### Condición de término e inventario final

El inventario final relacionará los siete entregables con rutas existentes, comandos ejecutados, resultados observados y pendientes. Distinguir aplicación construida, pruebas técnicas realizadas y participación personal que debe completar el equipo: nombres, roles, fechas, contribuciones Git auténticas, revisión del cliente, actas, aceptación, instalación en otra máquina y exposición.

La publicación remota no se realizará por el mero hecho de preparar el código para GitHub. Se podrá dejar repositorio local y una guía de publicación; un repositorio remoto, despliegue público o envío externo deberá corresponder a la autorización aplicable. No se generarán commits con identidades ficticias de los integrantes.

Estado y aprobaciones: véase la tabla final.

## Conciliación con el brief aprobado

No se encontraron contradicciones pendientes entre las decisiones del brief y este diseño. La comprobación del agente autor se limita a reconciliar el contexto de origen; no sustituye ni simula la revisión independiente Goldfish.

El alcance conserva los siete módulos/entregables, las catorce partes, la profundidad completa exigida al Básico, los mínimos de las demás partes, las reglas confirmadas, Node.js/SQLite/Docker Compose, las tres semanas y la distinción entre evidencia real, ficticia y pendiente humana. La ampliación a otros proyectos se concreta con ámbitos independientes conforme a T-01, sin modificar el agregado entre normas dentro del ámbito.

El brief dejó explícitamente para el diseño bibliotecas, sesiones, modelo, interfaz, historial, permisos, volumen y recuperación. Sus concreciones se aprobaron mediante T-01 a T-05 y las aprobaciones de sección posteriores. Los paquetes de documentos/pruebas, rutas, esquema y comandos del plan detallado son dependencias e interfaces concretadas durante ese proceso; no se presentan como decisiones existentes en el brief ni como código ya construido.

La [conciliación detallada](../egm/conciliacion_diseno.md) conserva la correspondencia y las aprobaciones. El acceso completo al Básico 2011, los datos del equipo y las pruebas no ejecutadas siguen pendientes; no se eliminan de la aceptación por aprobar el documento.

## Base documental y aprobación por secciones

La fuente de transición es el brief aprobado. El [informe Goldfish](../egm/revision_concepto.md) aporta once asuntos mayores y tres menores; sus recomendaciones guían las decisiones posteriores y no sustituyen la selección del autor cuando existan alternativas de arquitectura.

| Sección | Situación verificable |
| --- | --- |
| Problema, visión general, objetivos y límites | Aprobada por el usuario mediante «si» en respuesta a su aprobación de sección. |
| Plan técnico | Aprobado por el usuario mediante «si» tras la solicitud de aprobación de sección; conserva T-01 a T-05 A. |
| Alternativas consideradas | Aprobada por el usuario mediante «si» tras su solicitud de aprobación de sección. |
| Plan detallado de implementación | Aprobado por el usuario mediante «si» tras su solicitud de aprobación de sección. |
| Revisión independiente del diseño | Terminada: diez revisiones, cinco etapas. |
| Resolución posterior | 22 ajustes aprobados mediante «acepto todas» y aplicados. |
| Implementación y pruebas | Autorizadas; consultar el registro de estado para resultados reales. |

Estado y aprobaciones: véase la tabla final. Las secciones y el destino aprobados se conservan.

*Drafted with EGM / Redactado con EGM.*
