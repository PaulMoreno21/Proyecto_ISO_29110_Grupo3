# Guion de defensa detallado — versión extendida de 28 minutos

Preparado por Paul Moreno. La guía de la actividad pide una presentación y demostración en vivo de 10 minutos por equipo; para esa presentación se usa docs/guion_demostracion.md. Este guion detallado sirve para ensayar los clics paso a paso o por si el docente pide una defensa más larga. El reparto de los bloques entre [Nombre 1] y [Nombre 4] lo decide el equipo.

**Toda la defensa se realiza navegando por la aplicación.** Cada paso indica qué pulsar, qué decir y qué comprobar. La gestión del proyecto se explica desde sus evaluaciones, responsables, evidencias, brechas e historial.

**Distinción vigente de listas:** las cuatro guías de perfil (Entrada, Básico, Intermedio y Avanzado) son evaluables. Solo el Perfil Básico tiene sus 67 tareas GP/IS completas; los otros tres perfiles usan cinco ítems académicos cada uno, no exhaustivos. Las otras diez partes informativas se consultan con una lista binaria de revisión, que registra responsable y fecha, sin evidencias, puntaje, brechas ni comparación. Al mostrar cualquier función, explicar el modo que corresponda.

Distribución: siete minutos por integrante, 28 minutos en total. Las preguntas van después. Ensayar con cronómetro para superar los 25 minutos de explicación y demostración.

Completar [Nombre 1], [Nombre 2], [Nombre 3] y [Nombre 4] con nombres reales. Los textos entre comillas son frases para decir mientras se muestra la pantalla. No leerlos de corrido: señalar el dato o realizar el clic correspondiente.

## Recorrido y reparto

| Tiempo | Integrante | Pantallas y acciones |
| --- | --- | --- |
| 0:00–7:00 | [Nombre 1] | Acceso → biblioteca → filtros → mapa → ficha y perfiles |
| 7:00–14:00 | [Nombre 2] | Crear proyecto → seleccionar ámbito → evaluar GP/IS → adjuntar evidencia |
| 14:00–21:00 | [Nombre 3] | Resultado → tablero → brechas → cierre → corrección → comparación → exportación |
| 21:00–28:00 | [Nombre 4] | Administración → asignación de acceso → consultor → gestión del proyecto en GP/IS → cierre |

Se entrega el ratón al siguiente integrante manteniendo la aplicación abierta. No cambiar al editor, terminal, repositorio o materiales externos durante los bloques.

## Preparación antes de la defensa

1. Arrancar la instalación elegida y realizar cualquier migración o carga antes de exponer, con el servicio detenido cuando corresponda.
2. Abrir el navegador A en **http://localhost:3000/login** si esa es la dirección de APP_BASE_URL. Comprobar la cuenta administradora **docente@iso-guia.local** y la contraseña configurada.
3. Revisar que existe la **Guía del Perfil Básico**, código 5-1-2, y confirmar el número real de ítems cargados. Un pull no actualiza por sí solo el catálogo de SQLite.
4. Reservar un nombre nuevo, por ejemplo **Demo defensa 01**. Si ya existe por un ensayo, usar Demo defensa 02 y sustituirlo en todos los pasos.
5. Tener disponible el archivo ficticio **seed/evidence/ejemplo_prueba.md** para el selector de archivos de la aplicación.
6. En el navegador B, con una sesión privada separada, iniciar sesión como **consultor@iso-guia.local** y dejar abierta **Organizaciones y proyectos**. El nuevo proyecto se le asignará durante la defensa.
7. Localizar dentro de la aplicación el ámbito **ISO-Guía 29110 — proyecto del Grupo 3 (autoevaluación)** y sus evaluaciones preparadas. Anotar qué versiones se mostrarán sin asumir IDs fijos.
8. Confirmar que la autoevaluación del Grupo 3 contiene respuestas, observaciones, evidencias y acciones suficientes para explicar la gestión. Si no está disponible, preparar antes una evaluación identificada como ejemplo; no inventar durante la exposición resultados del equipo.
9. No proyectar contraseñas, .env, hashes ni secretos. Los nombres de responsables y las reuniones/validaciones mencionadas deben corresponder a lo efectivamente registrado.

**Contextos que se deben anunciar al cambiar:**

- **Demo defensa 01:** simulación nueva que se modifica en vivo.
- **Grupo 3:** autoevaluación preparada del propio proyecto, que se consulta para explicar gestión y seguimiento.

---

## Integrante 1 — 0:00 a 7:00

### 0:00–1:00 · Acceso y presentación con la aplicación abierta

**Paso 1. Hacer:** mantener visible el formulario de acceso y presentar a los cuatro integrantes.

**Decir:**

> “Buenos días. Somos [Nombre 1], [Nombre 2], [Nombre 3] y [Nombre 4]. Vamos a mostrar ISO-Guía 29110 recorriendo la aplicación: consultaremos una norma, crearemos un proyecto, evaluaremos prácticas y seguiremos sus mejoras hasta obtener un reporte.”

**Paso 2. Hacer:** completar **Correo electrónico** y **Contraseña** con la cuenta administradora de demostración. Pulsar **Iniciar sesión**.

**Decir:**

> “Utilizamos un administrador para recorrer todas las funciones. Más adelante compararemos su acceso con una cuenta consultora. Cada usuario conserva un rol y los ámbitos que puede consultar.”

**Comprobar:** aparece **Biblioteca de normas**. Si la sesión ya estaba iniciada, comenzar desde esa pantalla y señalar el usuario de la cabecera.

### 1:00–3:00 · Biblioteca, búsqueda y filtros

**Paso 3. Hacer:** pulsar **Biblioteca de normas** en el menú y señalar los grupos y documentos.

**Decir:**

> “Esta biblioteca reúne las catorce partes de referencia. El problema que atendemos es poder localizar una parte, comprender para qué sirve y relacionarla después con prácticas y evidencias de un proyecto.”

Desplazarse para mostrar dos grupos distintos. Explicar lo visible en lugar de enumerar funciones que no se estén mostrando.

**Paso 4. Hacer:** en **Buscar por palabra clave**, escribir **Perfil Básico**. Pulsar **Buscar**.

**Decir:**

> “La búsqueda permite llegar a la información por su título, código o contenido. En este recorrido trabajaremos con el Perfil Básico.”

**Paso 5. Hacer:** pulsar **Limpiar**. Abrir el selector **Perfil**, señalar Entrada, Básico, Intermedio y Avanzado, seleccionar **Básico** y pulsar **Buscar**.

**Decir:**

> “Estos son perfiles normativos. Caracterizan la referencia que puede utilizar una organización o proyecto. Administrador, Evaluador y Consultor son permisos del sistema; los responsables de trabajo, como Gestor o Programador, son otro concepto.”

**Comprobar:** el filtro seleccionado es visible. No afirmar que todo documento relacionado con Básico es exclusivamente de ese perfil.

### 3:00–4:00 · Mapa navegable

**Paso 6. Hacer:** pulsar **Ver mapa de la familia**. Señalar los grupos y localizar **5-1-2**.

**Decir:**

> “El mapa ofrece un recorrido por la familia. Los documentos están relacionados, pero cumplen propósitos distintos: conceptos, perfiles, evaluación y guías de aplicación.”

Pulsar el enlace de **5-1-2**.

**Comprobar:** se abre **Guía del Perfil Básico**.

### 4:00–5:30 · Ficha y acceso a fuentes

**Paso 7. Hacer:** señalar código y edición. Desplazarse por **Una mirada a esta parte**, **¿A quién está dirigida?** y **Contenido principal**.

**Decir:**

> “La ficha presenta una explicación propia, el propósito y los destinatarios. La edición permite identificar qué referencia se utiliza y evita confundirla con otra versión de la misma parte.”

**Paso 8. Hacer:** desplazarse hasta **Documentos oficiales y vinculados**. Señalar tipo de acceso, comprobación y el botón **Consultar en la fuente** o **Descargar o consultar**.

**Decir:**

> “Cada referencia conserva su enlace y condiciones de acceso. El botón conduce a la fuente correspondiente. La aplicación no redistribuye copias de normas protegidas y una página de catálogo no equivale al texto completo.”

Para mantener el recorrido en la aplicación, señalar el botón y su destino sin abrir la página externa durante este bloque.

### 5:30–7:00 · Perfiles y estructura de la ficha

**Paso 9. Hacer:** señalar **Perfiles relacionados** y el panel lateral. En 5-1-2 muestra la acción **Iniciar evaluación**; para una parte informativa como 1-1, abrir su ficha desde la biblioteca y mostrar **Abrir lista de revisión**.

**Decir:**

> “La ficha relaciona el documento con los perfiles a los que sirve. En las guías de perfil se evalúa el ámbito; en las partes informativas se puede dejar constancia de lectura en la lista revisable. Esta revisión no es una evaluación de conformidad y no suma al porcentaje.”

**Paso 10. Hacer:** bajar a **Estructura de la lista** y señalar un apartado GP y otro IS.

**Decir:**

> “Aquí vemos cómo se descompone la revisión en actividades e ítems. En el Básico distinguimos Gestión del Proyecto e Implementación de Software. Cada ítem se podrá responder, asignar a un responsable y respaldar con evidencia.”

Señalar un enunciado concreto y explicar qué producto permitiría revisarlo, sin afirmar que el equipo ya lo tiene aprobado.

Si se abre una lista revisable, explicar la marca **Revisado/Pendiente** y dónde se conserva el usuario y la fecha; no buscar evidencia ni puntaje en ese flujo. Volver a 5-1-2 para la demostración de C/P/NC/NA y evidencias.

**Transición:**

> “Ya encontramos la referencia y su estructura. [Nombre 2] creará un proyecto y registrará una evaluación en vivo.”

---

## Integrante 2 — 7:00 a 14:00

### 7:00–8:30 · Crear un proyecto

**Paso 11. Hacer:** pulsar **Administración** → **Organizaciones y proyectos** → **Crear ámbito**.

**Decir:**

> “Un ámbito es el registro que evaluamos. Puede representar una organización o un proyecto. Vamos a crear un ejemplo nuevo para que los cambios de la defensa no modifiquen las evaluaciones preparadas del equipo.”

**Paso 12. Hacer:** completar:

| Campo | Valor |
| --- | --- |
| Tipo | Proyecto |
| Nombre | Demo defensa 01, o el nombre único reservado |
| Tamaño del equipo | 4 |
| Perfil objetivo | Básico |
| Activo | Marcado |

Pulsar **Guardar ámbito**.

**Decir:**

> “El proyecto queda identificado por su nombre, tamaño y perfil objetivo. Tener un perfil Básico no concede permisos a ningún usuario: las asignaciones de acceso se administran por separado.”

### 8:30–9:30 · Seleccionar proyecto y crear evaluación

**Paso 13. Hacer:** pulsar **Organizaciones y proyectos** en el menú. En la tarjeta **Demo defensa 01**, pulsar **Seleccionar ámbito**.

**Comprobar:** vuelve a la biblioteca. Buscar **Perfil Básico**, pulsar **Buscar** y abrir **Ver ficha**.

**Paso 14. Hacer:** comprobar que la ficha muestra **Demo defensa 01** como ámbito seleccionado. Pulsar **Iniciar evaluación** (o **Abrir última evaluación**).

**Decir:**

> “La evaluación copia los ítems disponibles en este momento. Esto conserva qué se evaluó aunque más adelante cambie el catálogo.”

**Comprobar:** el encabezado indica **Demo defensa 01**, norma 5-1-2 y un número de evaluación. Anotar ese número.

**Paso 15. Hacer:** señalar el resultado inicial y **Resultado por proceso o apartado**.

**Decir:**

> “Como todavía no guardamos respuestas, el estado es No iniciado. GP organiza planificación, ejecución, control y cierre; IS incluye requisitos, diseño, construcción, pruebas y entrega.”

### 9:30–12:30 · Cuatro respuestas y seguimiento

Todas las respuestas siguientes pertenecen a una simulación. No acreditan prácticas reales del Grupo 3.

**Paso 16. Hacer:** usar **Ctrl+F**, buscar **GP.1.1** y cerrar la búsqueda con Escape. Señalar **Producto** y **Rol orientativo**. Pulsar **Cumple** y esperar la confirmación.

**Decir:**

> “En esta tarjeta se relacionan práctica, producto y rol. Para el ejemplo marcamos la revisión del enunciado como Cumple. El responsable de la respuesta identifica quién atiende la práctica dentro de este proyecto.”

**Paso 17. Hacer:** buscar **GP.1.2**. Abrir **Responsable, fecha, observación y acción de mejora**. Mantener o completar responsable y fecha. Escribir:

| Campo | Texto |
| --- | --- |
| Observación | Simulación: las instrucciones de entrega están incompletas. |
| Acción de mejora | Completar medio de entrega, fecha y condiciones de aceptación. |

Pulsar **Parcial** y esperar el guardado. Si después se cambia un campo, pulsar **Guardar respuesta y detalle**.

**Decir:**

> “Parcial reconoce una práctica iniciada, pero deja visible lo que falta. Esta acción de mejora permitirá hacer seguimiento desde el tablero.”

**Paso 18. Hacer:** buscar **GP.1.9**, abrir el mismo detalle y escribir:

| Campo | Texto |
| --- | --- |
| Observación | Simulación: todavía no se documentaron los riesgos de este proyecto de ejemplo. |
| Acción de mejora | Elaborar y revisar un registro de riesgos con responsables. |

Pulsar **No cumple** y esperar.

**Decir:**

> “No cumple aporta cero al numerador y queda como brecha. Además del valor guardamos el motivo y la acción, para que el resultado permita gestionar trabajo.”

**Paso 19. Hacer:** buscar **IS.5.7** y señalar que pertenece a Implementación de Software. Pulsar **No aplica** sin escribir justificación.

**Comprobar:** la aplicación solicita justificar; no decir que la respuesta ya se guardó.

**Decir:**

> “No aplica requiere una explicación basada en el alcance. No debe utilizarse para retirar del cálculo una práctica que simplemente no se ha cumplido.”

Escribir en **Observación**:

> Simulación de la defensa: se excluye esta tarea únicamente para ilustrar No aplica; no se afirma una exclusión válida para el proyecto real.

Pulsar **Guardar respuesta y detalle** y esperar.

**Paso 20. Hacer:** señalar la confirmación y recargar con **F5**. Buscar GP.1.1 y comprobar que sigue marcado **Cumple**.

**Decir:**

> “Las respuestas se conservan después de recargar porque están almacenadas en la base de datos. No dependen de mantener esta página abierta.”

### 12:30–14:00 · Adjuntar y recuperar evidencia

**Paso 21. Hacer:** dentro de GP.1.1, abrir **Evidencias**. En el selector de **Archivo (PDF, PNG, JPEG o texto, máximo 10 MiB)** elegir **seed/evidence/ejemplo_prueba.md**. Escribir en **Descripción**: **Archivo ficticio para la demostración**. Pulsar **Adjuntar archivo**.

**Decir:**

> “Adjuntamos un archivo ficticio para demostrar la función. En una evaluación real elegiríamos evidencia pertinente a esta tarea, como el enunciado revisado o su registro de revisión.”

**Paso 22. Hacer:** volver a buscar GP.1.1, abrir **Evidencias** y señalar el archivo registrado, su descripción y enlace de descarga. Si se prueba la descarga, comprobarla en el navegador sin cambiar a otro programa.

**Decir:**

> “La referencia queda asociada a una respuesta concreta y puede recuperarse con permiso. El sistema registra evidencia; una persona debe decidir si su contenido es suficiente para sostener el cumplimiento.”

Señalar también el formulario **Enlace HTTP/HTTPS** y **Guardar enlace** para explicar la segunda forma de registrar evidencia, sin consumir tiempo visitando destinos externos.

**Transición:**

> “Ya registramos los cuatro valores y una evidencia. [Nombre 3] explicará el resultado usando los datos que acabamos de guardar.”

---

## Integrante 3 — 14:00 a 21:00

### 14:00–16:00 · Explicar el cálculo desde la evaluación

**Paso 23. Hacer:** subir al encabezado de la evaluación con **Ctrl+Inicio**. Señalar **Cumplimiento** e **Ítems revisados**; mencionar los conteos auxiliares que realmente aparezcan en la versión presentada.

**Decir:**

> “Los indicadores corresponden a este proyecto y a esta copia de la norma. Cumple aporta un punto, Parcial medio punto y No cumple cero. Los No aplica se excluyen del denominador, pero los ítems sin responder siguen formando parte del total.”

La lista de revisión de las partes informativas se explica aparte: su progreso no entra en esta fórmula ni en una comparación de evaluaciones.

**Paso 24. Hacer:** leer el total y los conteos reales de la pantalla. Explicar oralmente el cálculo usando las cuatro respuestas recién guardadas: un C, un P, un NC y un NA.

**Decir:**

> “En este ejemplo el numerador es uno más medio punto: 1,5. El denominador es el total mostrado menos un No aplica. Dividimos y multiplicamos por cien. El porcentaje es pequeño porque el resto de la lista todavía está sin responder.”

Si el total mostrado es 67, el resultado esperado es **100 × 1,5 / 66 = 2,27 %**. Si el total es otro, utilizar ese total y no afirmar 2,27 %. El número debe coincidir con la pantalla.

**Paso 25. Hacer:** señalar el estado actual y después **Resultado por proceso o apartado**.

**Decir:**

> “Antes de responder veíamos No iniciado. Ahora hay respuestas y se clasifica el avance. Los estados se deciden antes de redondear. El resultado por proceso permite distinguir gestión e implementación dentro de la misma evaluación.”

Explicar brevemente desde estos indicadores: todos NA no produce 100 %, una respuesta NC puede dejar 0 % con estado En inicio y llegar al 100 % sin las referencias requeridas deja Pendiente de evidencias. No marcar masivamente ítems para forzar esos casos durante la defensa.

### 16:00–17:30 · Tablero y brechas

**Paso 26. Hacer:** pulsar **Ver tablero**. En **Familia**, seleccionar **ISO/IEC 29110** y pulsar **Ver familia**.

**Comprobar:** el encabezado sigue indicando **Demo defensa 01**.

**Decir:**

> “El tablero resume el ámbito y la familia seleccionados. Separa el cumplimiento de cuántas normas se evaluaron. Tener una norma revisada no significa haber cubierto toda la biblioteca.”

**Paso 27. Hacer:** en **Avance por norma**, señalar la fila 5-1-2, su barra, estado y evaluación.

**Decir:**

> “Se utiliza la evaluación más reciente de cada norma. Para el conjunto se suman conteos, no se promedian porcentajes, porque las listas pueden tener tamaños distintos.”

**Paso 28. Hacer:** bajar a **Brechas y acciones de mejora**. Localizar **GP.1.2** y **GP.1.9**. Leer una acción y pulsar su enlace.

**Decir:**

> “Estas son las brechas que registramos hace unos minutos. La acción conserva qué falta y podemos volver al ítem para revisar responsable, fecha y evidencia.”

### 17:30–19:30 · Cierre, corrección y comparación en vivo

**Paso 29. Hacer:** en la evaluación de **Demo defensa 01**, subir al encabezado y pulsar **Cerrar evaluación**.

**Comprobar:** aparece **Cerrada · historial conservado**, los controles de respuesta quedan deshabilitados y aparece **Crear corrección**.

**Decir:**

> “El cierre conserva esta versión. No significa que todo esté cumplido ni que el cliente haya aceptado el proyecto; impide modificar el registro histórico.”

**Paso 30. Hacer:** pulsar **Crear corrección** y anotar el número nuevo. Buscar **GP.1.2**. En su detalle, cambiar la observación a **Simulación: se completaron las instrucciones de entrega** y la acción a **Simulación: acción completada y pendiente de revisión de suficiencia**. Pulsar **Cumple** y esperar la confirmación. Si se editan campos después, pulsar **Guardar respuesta y detalle**.

**Decir:**

> “La mejora se registra en otro borrador vinculado. La versión anterior conserva Parcial y esta corrección registra Cumple. Aun así, la evidencia debe sustentar el cambio.”

**Paso 31. Hacer:** pulsar **Historial**. En **Evaluación anterior**, seleccionar la versión recién cerrada. En **Evaluación posterior**, seleccionar la corrección. Pulsar **Comparar misma norma**.

**Comprobar:** los encabezados corresponden a Demo defensa 01. Buscar **GP.1.2** en la tabla; aparece P antes y C después.

**Decir:**

> “Esta diferencia sí corresponde al cambio que acabamos de hacer en vivo. La comparación conserva las dos versiones y permite verificar qué práctica cambió, sin reemplazar la anterior.”

Si el total es 67 y no se modificaron otros valores, el porcentaje pasa aproximadamente de 2,27 % a 3,03 %. No confundir el aumento con suficiencia de evidencia ni con certificación.

### 19:30–21:00 · Exportación desde la aplicación

**Paso 32. Hacer:** pulsar el enlace de la evaluación posterior en la comparación. Comprobar el nombre de proyecto. Pulsar **Exportar PDF** y comprobar el archivo en las descargas del navegador.

**Decir:**

> “El reporte se emite desde esta evaluación con su ámbito, edición, fecha y responsable. No volvemos a transcribir las respuestas para preparar el resultado.”

**Paso 33. Hacer:** mantener o volver a la página de evaluación. Pulsar **Exportar CSV** y señalar que se descargó el segundo formato.

**Decir:**

> “También se genera una hoja de datos para revisión. Cada emisión conserva su contexto, de modo que cambios posteriores no convierten el reporte anterior en una evaluación diferente.”

La defensa continúa dentro de la aplicación; basta comprobar las descargas sin abrir programas externos.

**Transición:**

> “Ya mostramos el recorrido completo de una evaluación. [Nombre 4] enseñará administración, permisos y cómo seguimos la gestión del propio proyecto.”

---

## Integrante 4 — 21:00 a 28:00

### 21:00–22:00 · Administración del contenido

**Paso 34. Hacer:** en el navegador A de administrador, pulsar **Administración**. Señalar **Familias**, **Perfiles**, **Normas**, **Apartados** e **Ítems**.

**Decir:**

> “Esta estructura se administra desde el sistema. Permite ampliar la biblioteca y mantener sus listas sin cambiar el código para cada proyecto.”

**Paso 35. Hacer:** pulsar **Ítems** → **Editar** en un registro de prueba. Señalar **Norma**, **Apartado**, **Código**, **Enunciado**, producto esperado, rol y fuente. Volver sin guardar cambios.

**Decir:**

> “El formulario relaciona cada práctica con su norma y apartado. Los campos de producto, rol y fuente ayudan a mantener el contenido y saber qué se está pidiendo evaluar.”

No cambiar el contenido usado por las evaluaciones de la defensa.

### 22:00–23:30 · Asignaciones y rol consultor

**Paso 36. Hacer:** volver a **Administración** → **Usuarios, roles y asignaciones**. En **consultor@iso-guia.local**, pulsar **Editar y asignar**. Conservar **consultant**, dejar la contraseña vacía y marcar **Demo defensa 01** en los ámbitos. Pulsar **Guardar usuario**.

**Decir:**

> “El rol define las operaciones permitidas y la asignación define sobre qué proyectos se pueden realizar. Damos acceso al proyecto nuevo a esta cuenta de demostración.”

Modificar únicamente la cuenta demo preparada.

**Paso 37. Hacer:** cambiar al navegador B ya autenticado como consultor. Pulsar **Organizaciones y proyectos** y recargar si es necesario. En **Demo defensa 01**, pulsar **Ver tablero** y abrir la evaluación más reciente.

**Comprobar:** los controles de respuesta están deshabilitados; no aparecen **Cerrar evaluación** ni **Crear corrección**; sí existen exportaciones.

**Decir:**

> “Con esta cuenta podemos consultar el resultado y exportarlo, pero no editar respuestas. El acceso cambia según el rol y el proyecto asignado.”

### 23:30–26:30 · Mostrar la gestión del propio proyecto dentro de GP/IS

**Paso 38. Hacer:** volver al navegador A. Pulsar **Organizaciones y proyectos**. En **ISO-Guía 29110 — proyecto del Grupo 3 (autoevaluación)**, pulsar **Historial**. Abrir la evaluación posterior preparada.

**Decir:**

> “Ahora cambiamos de contexto. Dejamos la simulación Demo defensa 01 y consultamos la autoevaluación preparada del propio proyecto. Estas respuestas no son resultado de los clics que acabamos de hacer.”

Si no está cargado ese ámbito, usar una evaluación de ejemplo preparada antes de la defensa y decir explícitamente que ilustra el flujo de gestión; no atribuir sus datos al equipo.

**Paso 39. Hacer:** buscar **GP.1.11**, o la tarea de planificación equivalente disponible. Abrir **Responsable, fecha, observación y acción de mejora** y luego **Evidencias**.

**Decir:**

> “Aquí relacionamos la planificación con un responsable, una fecha y el producto de trabajo registrado. La gestión se puede seguir desde las tareas y sus evidencias, no solamente desde un porcentaje.”

Señalar lo realmente registrado: observación, nombre de producto o enlace. No abrir el editor ni el repositorio. Si falta evidencia o validación, decir que sigue pendiente.

**Paso 40. Hacer:** buscar **GP.1.9** y después **GP.2.1**. En cada uno abrir el detalle y señalar riesgo/seguimiento, responsable y acción si existen.

**Decir:**

> “Los riesgos y el seguimiento del avance también tienen tareas propias. Podemos ver qué se registró, quién lo atiende y qué falta. Un documento sin revisión o una acción sin cerrar no se presenta como trabajo aceptado.”

**Paso 41. Hacer:** buscar **IS.4.4** o **IS.5.4**. Abrir el detalle y **Evidencias** para señalar la referencia registrada a pruebas.

**Decir:**

> “En Implementación de Software relacionamos las tareas de construcción e integración con pruebas y sus resultados. La existencia de una referencia no reemplaza revisar que corresponda a la versión y al trabajo evaluados.”

Si la evidencia enlazada identifica un informe de pruebas, señalar su descripción desde la aplicación. No ejecutar terminales ni cambiar a archivos fuente.

**Paso 42. Hacer:** buscar **GP.4.1** o una tarea que tenga una aprobación pendiente. Mostrar su respuesta y acción de mejora.

**Decir:**

> “También dejamos visible lo que necesita participación real del cliente o del equipo. Una aceptación o una reunión no se convierte en cumplida por existir una plantilla. La acción indica qué falta para poder revisarla.”

**Paso 43. Hacer:** pulsar **Historial**. Elegir las dos versiones preparadas del Grupo 3 en **Evaluación anterior** y **Evaluación posterior**. Pulsar **Comparar misma norma**. Señalar un ítem cuyo valor cambió y otro que siga pendiente.

**Decir:**

> “La comparación muestra el seguimiento del proyecto: qué prácticas cambiaron y cuáles conservan trabajo abierto. Para explicar una mejora debemos relacionar el cambio con su evidencia, no solamente con una cifra mayor.”

Los datos preparados pueden mostrar 41,04 % y 67,16 %: confirmar los valores visibles y no asumir IDs fijos ni afirmar un cotejo normativo que no esté acreditado.

### 26:30–28:00 · Pendientes, persistencia y cierre con el tablero visible

**Paso 44. Hacer:** abrir la evaluación posterior desde la comparación y pulsar **Ver tablero**. Desplazarse a **Brechas y acciones de mejora** y elegir una acción pendiente.

**Decir:**

> “El tablero nos ayuda a priorizar lo siguiente. Esta brecha indica una práctica pendiente y su acción de mejora. La meta es completar y verificar el trabajo que la sustenta, no cambiar la respuesta para elevar el porcentaje.”

**Paso 45. Hacer:** señalar el nombre del ámbito y una evaluación; recargar con **F5** y comprobar que se recupera el contexto y los resultados.

**Decir:**

> “La información está persistida. Cada proyecto conserva sus datos y el historial permite recuperar cómo se evaluó en cada momento. Las cuentas, permisos y acceso a evidencias protegen ese contexto.”

Si preguntan por tecnología, explicar oralmente desde esta pantalla: la interfaz usa Express/EJS, los servicios aplican reglas y los repositorios acceden a SQLite; las contraseñas usan hash scrypt. No cambiar a código o diagramas para completar el tiempo.

**Paso 46. Hacer:** mantener el tablero visible y cerrar.

**Decir:**

> “Durante la demostración consultamos la biblioteca, creamos un proyecto, respondimos GP e IS, adjuntamos evidencia, interpretamos brechas, conservamos una corrección y emitimos reportes. También comprobamos permisos y mostramos cómo seguimos la gestión del propio proyecto desde sus evaluaciones. Muchas gracias; estamos listos para sus preguntas.”

---

## Si algo falla durante el recorrido

| Situación | Acción dentro de la aplicación |
| --- | --- |
| ORIGIN_INVALID | Abrir la URL que coincide con APP_BASE_URL; con la configuración local, http://localhost:3000/login. Iniciar sesión otra vez. |
| Nombre de proyecto repetido | Usar el siguiente nombre de demostración reservado; no eliminar datos de otros proyectos. |
| No aparece confirmación de guardado | Leer el mensaje, esperar y corregir lo solicitado antes de continuar. |
| Conflicto de edición | Recargar, revisar los valores y repetir conscientemente el cambio. |
| No aparece Evidencias tras guardar | Confirmar la respuesta, recargar y buscar de nuevo el ítem. |
| No aparece el proyecto para consultor | Volver a la cuenta administradora, comprobar la asignación y recargar Organizaciones y proyectos en el navegador B. |
| No existe la autoevaluación del Grupo 3 | Usar el ejemplo de gestión preparado y explicar que es ilustrativo. La corrección creada en vivo permite mostrar el historial de funcionamiento. |
| El PDF no abre automáticamente | Comprobar el archivo en Descargas y continuar en la página de evaluación. |
| El catálogo tiene otro número de ítems | Utilizar el total visible y explicar el resultado con ese denominador. |
| La aplicación queda sin respuesta | Comunicar el fallo y recuperar el servicio; no afirmar que un cambio se guardó sin confirmación. No sustituir silenciosamente el recorrido por una sesión simulada. |

## Ensayo

Ensayar una vez con los dos navegadores y el mismo recorrido de clics. Cronometrar aproximadamente siete minutos por persona y 28 en total, sin preguntas. Si se termina antes de 25 minutos, ampliar dentro de la aplicación la interpretación de un ítem, una evidencia, una brecha o una comparación preparada. Evitar leer las frases deprisa o rellenar tiempo esperando cargas. Todos deben poder explicar el proyecto aunque otro integrante tenga el ratón.

## Vigencia de las cifras de pruebas

La última medición detallada en `docs/informe_pruebas.md` corresponde al 15-dic-2026: 40 pruebas automatizadas, 5 recorridos E2E y 10 comprobaciones del instalador aprobadas. Los cambios posteriores de modo revisable/evaluable y secuencia GP/IS aún requieren una nueva corrida; durante la defensa se debe presentar esa cifra como antecedente, no como validación de la rama vigente.
