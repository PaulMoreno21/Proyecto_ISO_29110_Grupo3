# ISO-Guía 29110: biblioteca digital y autoevaluación de prácticas

Universidad de las Fuerzas Armadas ESPE

Carrera de Ingeniería de Software · Aseguramiento de la Calidad del Software

Docente: Ing. Diego Gamboa Mgtr. · NRC/paralelo: 36844/5

Integrantes: Anabel Dávila, Paul Moreno, Diana Guerra y Simone Medina

Sangolquí, diciembre de 2026

## Resumen

Las normas de la familia ISO/IEC 29110 están pensadas para equipos pequeños, como el nuestro, pero leerlas no basta para saber si un proyecto las está aplicando. Por eso construimos ISO-Guía 29110, una aplicación web que reúne las catorce partes de la familia y distingue las cuatro guías de perfil evaluables de las diez partes informativas revisables. Una revisión registra quién consultó cada punto y cuándo, sin alterar puntajes. Las evaluaciones de las guías de perfil permiten respuestas y evidencias; el Perfil Básico organiza sus 67 tareas GP/IS en una secuencia. La aplicación usa Node.js, Express, plantillas EJS y SQLite, de modo que se instala sin un servidor de base de datos aparte. Calcula cumplimiento, muestra brechas, exporta PDF/CSV y conserva versiones cerradas e inmutables. Al evaluar nuestro propio proyecto, el Perfil Básico pasó de 41,04 % a 67,16 %. Los últimos resultados de prueba documentados son 40 pruebas automatizadas, 5 recorridos en el navegador y 10 comprobaciones del instalador, todos medidos el 15-dic-2026; los cambios posteriores de modos y secuencias todavía requieren una corrida nueva para actualizar ese resultado. Los porcentajes son una autoevaluación académica, no una certificación.

Palabras clave: ISO/IEC 29110, entidades muy pequeñas, autoevaluación, SQLite, trazabilidad.

## Introducción

La familia ISO/IEC 29110 agrupa perfiles y guías para entidades muy pequeñas (VSE), es decir, empresas, departamentos o proyectos de hasta 25 personas. Sus documentos van desde conceptos generales y vocabulario hasta los perfiles de software, la forma de evaluarlos y guías de aplicación. La actividad del curso nos pidió dos cosas a la vez: relacionar esos documentos con prácticas que se puedan verificar y usar el Perfil Básico para gestionar nuestro propio desarrollo (Guía de actividad, 2026).

Al revisar la guía notamos que el problema no es solo tener una lista de preguntas. Si una lista no guarda qué edición de la norma se usó ni en qué se apoya cada respuesta, el resultado pierde valor con el tiempo. Un porcentaje, por sí solo, tampoco explica qué evidencias hay, qué se excluyó ni qué cambió entre una evaluación y otra. Por eso decidimos que cada organización o proyecto tuviera su propio espacio, con historial y con acceso controlado según el rol de cada usuario.

En cuanto a las fuentes, las fichas conservan las ediciones que indica la guía y, cuando existe una edición más reciente, la enlazan como referencia complementaria; por ejemplo, el Perfil Básico de 2011 aparece junto a su sucesor de 2025 (ISO/IEC, 2011). Los botones llevan a las fuentes oficiales y la aplicación no guarda copias de normas protegidas por derechos de autor.

## Objetivos

Objetivo general: construir una guía web, fácil de ampliar, que permita consultar la familia ISO/IEC 29110 y registrar el estado de aplicación de sus prácticas, sin perder la relación entre el contenido evaluado, las respuestas y las evidencias.

Objetivos específicos:

- Organizar las catorce partes como una biblioteca con buscador, filtros y un mapa navegable.
- Redactar una ficha propia para cada parte, con sus fuentes y el tipo de acceso al documento oficial.
- Registrar organizaciones y proyectos, y evaluarlos con listas de verificación que admitan evidencias.
- Calcular porcentajes, estados y brechas, y conservar el historial de evaluaciones.
- Exportar los resultados y administrar contenido, usuarios y permisos sin tocar el código.
- Gestionar nuestro propio trabajo con los productos del Perfil Básico (procesos GP e IS) y dejar pruebas verificables.

## Alcance y decisiones que tomamos

Implementamos los siete módulos que pide la guía: M1 Biblioteca, M2 Fichas, M3 Acceso oficial, M4 Listas y evidencias, M5 Tablero, M6 Reportes y M7 Administración. Las cuatro guías de perfil (Entrada, Básico, Intermedio y Avanzado) son evaluables. El Perfil Básico contiene sus 67 tareas GP/IS completas; las guías de los otros tres perfiles tienen cinco ítems propios cada una en esta versión académica, por lo que no se presentan como transcripción exhaustiva de las guías oficiales. Las otras diez partes informativas tienen cinco puntos de revisión cada una. Su marca binaria deja constancia de lectura, pero no es evaluación de conformidad ni aporta al puntaje.

Una decisión importante fue tratar organizaciones y proyectos como ámbitos independientes. Comparten el mismo catálogo de normas, pero cada uno tiene sus propias evaluaciones, y no se suman entre sí. Así evitamos que el resultado de un proyecto se mezcle con el de otro. Cada usuario tiene un rol: el administrador ve todo, el evaluador modifica solo los ámbitos que le asignaron y el consultor únicamente consulta y exporta.

Seguimos el cronograma de tres semanas de la Tabla 8 de la guía: planificación y análisis, diseño y construcción, y pruebas, entrega y cierre. La sección «Cómo organizamos y gestionamos el proyecto» explica cómo lo llevamos en la práctica.

## Requisitos y trazabilidad

Partimos de la guía y la convertimos en una matriz de trazabilidad (docs/01_matriz_trazabilidad.md). Allí relacionamos cada requisito funcional (RF-01 a RF-15) y no funcional (RNF-01 a RNF-07), y los ocho criterios de la rúbrica, con el archivo que lo implementa, la prueba que lo comprueba y el documento que lo explica. Nos sirvió como lista de control: antes de dar un módulo por terminado revisábamos que su fila estuviera completa.

A grandes rasgos, RF-01 a RF-04 corresponden a la biblioteca, el buscador, el mapa, las fichas y las fuentes; RF-05 a RF-08, a los ámbitos, las listas evaluables y revisables, las cuatro respuestas posibles para evaluación y las evidencias; RF-09 a RF-12, al cálculo, el desglose por procesos, el tablero y las brechas; y RF-13 a RF-15, a los reportes, el historial y la administración.

**Vigencia de las capturas.** Las capturas incluidas en las Figuras 3–5 y 7 se tomaron antes de separar formalmente las listas revisables y evaluables. Se conservan como evidencia visual de los flujos previos de biblioteca, evaluación, tablero y comparación; no demuestran la interfaz ni el estado de revisión de la rama actual. La evidencia de los nuevos modos se describe en este informe y en la Figura 8; las capturas actualizadas quedan pendientes de tomar en una ejecución de la aplicación.

Un detalle que corregimos durante el proyecto: la guía presenta trece ítems mínimos del Perfil Básico (Tabla 7) que coinciden con tareas que ya estaban en la lista. Al principio los cargamos aparte y el perfil terminó con 80 ítems, lo que contaba dos veces la misma práctica. Los integramos en su tarea equivalente (por ejemplo, «revisar el enunciado del trabajo» corresponde a GP.1.1) y la lista quedó con las 67 tareas reales.

Para el requisito de usabilidad RNF-01, desde la ficha de una guía evaluable se puede abrir la evaluación y marcar una respuesta, que se guarda de inmediato. La lista muestra 15 ítems por página y despliega el detalle, la observación y las evidencias solo cuando se necesitan. El Perfil Básico habilita las tareas en secuencia: GP.1 precede a IS.1; GP.2 y GP.3 continúan en paralelo al trabajo IS sin bloquearlo; GP.4 depende de IS.6. Al seleccionar un ámbito, el usuario permanece en la misma pantalla. Las fechas se muestran como 15/12/2026 10:01, los porcentajes con coma decimal y el ciclo como Borrador o Cerrada. Para documentos revisables, una lista independiente registra las marcas de revisión y su progreso.

## Justificación tecnológica

Elegimos Node.js porque nos permite usar JavaScript tanto en el servidor como en el navegador, y porque desde la versión 22 incluye SQLite y funciones de criptografía, sin instalar nada adicional. Express organiza las rutas y EJS genera las páginas en el servidor. Así las páginas funcionan con formularios normales, y el JavaScript del navegador solo se usa para el guardado rápido y los gráficos.

Para la base de datos elegimos SQLite en lugar de un servidor como PostgreSQL o MySQL: una entidad muy pequeña tiene pocos usuarios a la vez y le conviene una instalación sencilla. La base es un solo archivo que, junto con las evidencias, se guarda en una carpeta persistente. Además, la aplicación impide que el servidor y las tareas de mantenimiento (como un respaldo) trabajen al mismo tiempo sobre los mismos datos.

Para los documentos usamos PDFKit (reportes y documentos del curso) y PptxGenJS (diapositivas editables). JSZip empaqueta las evidencias y Playwright se ha usado para recorrer la aplicación y tomar capturas históricas. Las capturas de la rama actual están pendientes; la Figura 8 es un esquema funcional nuevo, no una captura. Las versiones exactas quedan fijadas en package-lock.json, de modo que cualquier integrante instala lo mismo con npm ci.

## Arquitectura

La aplicación tiene tres capas. La de presentación son las vistas EJS, el CSS y un poco de JavaScript. Las rutas reciben cada solicitud, validan los datos y comprueban sesión, origen, token CSRF y permisos. La capa de servicios contiene las reglas: el cálculo, las evaluaciones, las evidencias y los reportes. Por último, los repositorios hacen las consultas a SQLite con parámetros, y las migraciones definen las tablas, sus relaciones y las protecciones del historial.

![Figura 1. Arquitectura de la aplicación. Elaboración propia a partir de la implementación.](diagramas/arquitectura.png)

La aplicación se construye como una función que recibe la base de datos y la configuración. Esto nos permitió probarla con bases temporales, puertos libres y un reloj controlado, y comprobar las reglas sin depender de la interfaz, además de probar las respuestas HTTP reales.

## Modelo de datos

El catálogo está formado por familias, perfiles, normas, relación entre normas y perfiles, enlaces, apartados e ítems. Cada norma declara el modo `evaluative` o `reviewable`. Usuarios, ámbitos y membresías representan permisos generales y roles ISO asignados al equipo del ámbito. Al crear una evaluación, el sistema copia los apartados e ítems vigentes; las respuestas apuntan a esa copia para preservar el contexto. Las revisiones documentales guardan marcas por ámbito y por ítem de catálogo, junto con el usuario y la fecha. Las evidencias pueden ser archivo (con huella SHA-256) o enlace. Cada reporte emitido conserva en SQLite su contenido, emisor y huella.

![Figura 2. Modelo de datos implementado. Las copias por evaluación preservan el contexto histórico.](diagramas/modelo_datos.png)

Las claves foráneas, las restricciones y los índices evitan relaciones incoherentes y aceleran las búsquedas. Además, la base tiene triggers que rechazan cualquier cambio sobre una evaluación cerrada o un reporte emitido, aunque alguien intente hacerlo directamente con SQL. Durante el proyecto, uno de esos triggers detuvo incluso a nuestro propio script de carga de datos (defecto DEF-12), lo que nos confirmó que la protección funciona.

## Implementación de los módulos

En la biblioteca se puede buscar por código, título o contenido, filtrar por familia, tipo y perfil, y abrir la ficha de cada parte. El mapa muestra las partes agrupadas por propósito y se puede recorrer con el teclado. Cada ficha presenta el propósito, una introducción, a quién va dirigida, el contenido principal, los perfiles relacionados y los enlaces externos con el tipo de acceso y la fecha de verificación.

Verificamos los enlaces a mano el 13 de diciembre de 2026 en la tienda oficial de IEC (IEC Webstore), porque iso.org bloquea las verificaciones automáticas. De las 14 partes, 5 son gratuitas y 9 de pago. En esa revisión descubrimos que las ediciones de 2011 y 2012 de los perfiles Básico y de Entrada fueron reemplazadas en 2025 por ediciones gratuitas, que ahora la ficha enlaza. El detalle está en docs/referencias.md.

![Figura 3. Biblioteca real con las catorce partes cargadas.](capturas/biblioteca.png)

Desde Administración se crean y editan familias, perfiles, normas, apartados, ítems y enlaces, además de usuarios y ámbitos. Quisimos que el sistema sirviera también para otras normas, así que agregar una familia nueva no requiere cambiar código. Para no romper la jerarquía, el sistema no permite mover a otra norma un apartado que tiene subapartados. Además, volver a cargar el catálogo no borra lo que el administrador ya editó.

Cada ítem de las listas indica qué documento lo respalda y qué rol lo realiza. Por ejemplo, GP.1.9 pide un «Registro de riesgos: descripción, probabilidad, impacto, respuesta y responsable», a cargo del Gestor del proyecto (GP) y del Líder técnico (LT); e IS.3.7 pide un «Registro de trazabilidad: requisitos → elementos de diseño → casos de prueba», a cargo del Diseñador (DIS). En el Perfil Básico usamos los roles de la guía (GP, LT, AN, DIS, PR, CL y ET); en las demás partes, los roles propios de cada contexto, como evaluador o dirección de la entidad.

Cada respuesta evaluable guarda el valor, responsable, fecha, observación y acción de mejora; NA exige una justificación. En el Perfil Básico, el ítem desbloqueado más próximo aparece como paso actual, las tareas cumplidas se pueden colapsar y las posteriores permanecen bloqueadas hasta que la anterior cumpla el criterio de secuencia. La ruta respeta la relación entre GP e IS descrita arriba. Si dos personas editan la misma evaluación a la vez, la segunda recibe un aviso de conflicto en lugar de borrar el trabajo de la primera.

Las diez partes informativas son revisables. Cada lista conserva el estado revisado/pendiente por ítem, además del usuario y la hora de la marca. No tiene respuestas C/P/NC/NA, evidencias ni porcentaje de cumplimiento propio; su porcentaje de revisión se muestra separado en el tablero y no entra en resultados, brechas, exportaciones ni comparaciones de evaluaciones. La comparación se limita a evaluaciones de normas evaluables.

![Figura 4. Lista de verificación de una evaluación del Perfil Básico.](capturas/evaluacion.png)

Las evidencias pueden ser archivos PDF, PNG, JPEG o de texto, de hasta 10 MiB. La aplicación comprueba el tamaño, la extensión y el contenido real del archivo, lo guarda con un nombre aleatorio y registra su huella. También hay una cuota total y una reserva mínima de disco. Si el servidor se interrumpe en medio de una carga, al arrancar limpia los archivos temporales y aparta los que quedaron sin registrar, para revisarlos, sin borrar nada del historial.

## Cálculo y estados

La fórmula que pide la guía es 100 × (C + 0,5 × P) / (T − NA). C son los ítems que cumplen, P los que cumplen parcialmente, T el total de ítems y NA los que no aplican. Para los casos límite definimos estas reglas:

- Los ítems sin responder sí cuentan en T. Si no contaran, una evaluación con una sola respuesta «Cumple» daría 100 %.
- «No cumple» suma cero y «No aplica» se resta del total.
- Si todos los ítems son NA, el resultado no se puede calcular y el estado es «No aplica», no 100 %.
- Los estados son: En inicio (menos de 40 %), En progreso (de 40 % a menos de 80 %), Casi conforme (de 80 % a menos de 100 %) y Conforme (100 %). Para mostrar «Conforme», cada ítem C necesita su evidencia; si falta alguna, el estado es «Pendiente de evidencias».

El sistema clasifica con números enteros antes de redondear, para que un 79,996 % no aparezca como «Casi conforme». El tablero usa la evaluación más reciente de cada norma de la familia elegida y muestra aparte la cobertura, es decir, cuántas normas se han evaluado. Una norma sin evaluar no se cuenta como incumplida.

![Figura 5. Tablero de estado de un ámbito evaluado.](capturas/tablero.png)

## Historial y reportes

Una evaluación cerrada conserva su contenido, su resultado y quién la cerró, y ya no se puede modificar. Si hay que corregir algo, se crea una corrección: un borrador nuevo, vinculado al anterior, que parte de sus mismas respuestas. La vista Comparar muestra ambas versiones ítem por ítem y avisa si cambió el texto o el alcance, porque en ese caso una diferencia en el porcentaje no prueba por sí sola una mejora.

![Figura 6. Ciclo de evaluación y corrección.](diagramas/ciclo_evaluacion.png)

Cada reporte PDF o CSV guarda una copia de sus datos y su huella SHA-256 en el momento de emitirlo. Si después cambia el catálogo, el reporte sigue mostrando lo que se evaluó. El CSV además neutraliza los valores que una hoja de cálculo podría interpretar como fórmulas. El reporte de ejemplo de los entregables lo generamos con la propia aplicación, iniciando sesión y usando su opción de exportar.

## Seguridad y operación

Las contraseñas se guardan con scrypt, un algoritmo pensado para que adivinarlas sea muy costoso, con una sal distinta por usuario. La aplicación limita los intentos de inicio de sesión, renueva la sesión al entrar y vuelve a comprobar en el servidor que el usuario sigue activo y asignado antes de cada operación, incluso al terminar de subir un archivo.

Las cookies de sesión no son accesibles desde JavaScript. Una sesión se cierra tras 30 minutos sin actividad o, como máximo, después de 8 horas. Durante la revisión del código encontramos un caso en que una petición tardía podía revivir una sesión ya cerrada; lo corregimos con un registro de sesiones revocadas y una prueba que lo comprueba.

El respaldo se hace con el servicio detenido. Copia la base, las evidencias y los reportes, y genera un manifiesto con la huella de cada archivo. La restauración solo se hace en una carpeta vacía y verifica la integridad antes de terminar.

## Pruebas y resultados

El informe docs/informe_pruebas.md detalla comandos, entornos y resultados fechados. La última corrida cuantitativa documentada (15-dic-2026) registró 40 pruebas automatizadas, 5 recorridos de navegador y 10 comprobaciones del instalador, aprobados. La rama posterior agrega cobertura de arranque, secuencia, modo de revisión y navegación contextual; todavía no se ha registrado una corrida posterior, así que esos resultados históricos no se presentan como verificación de la versión actual.

Los cinco recorridos en el navegador, medidos el 15-dic-2026, entraron a la aplicación como lo haría un usuario: biblioteca, mapa, selección de ámbito, respuesta, evidencia, tablero, historial y administración, además de la navegación con teclado, la vista en un celular, el paso entre páginas, la justificación obligatoria de No aplica y el formulario de evidencia. Las Figuras 3–5 y 7 proceden de esos recorridos de la versión anterior; no cubren los modos revisable/evaluable ni la secuencia GP/IS añadidos después.

El 13 de diciembre de 2026 repetimos la instalación completa desde un clon vacío del repositorio. Con el comando npm run setup, la instalación quedó en tres pasos. También probamos un respaldo real con su restauración y ejecutamos la aplicación en Docker: el contenedor arrancó sano, se pudo iniciar sesión y emitir un reporte, y los datos se conservaron al reiniciarlo (evidencias/prueba_instalacion.md).

Para que el docente no tenga que instalar Node.js ni Docker, preparamos además un instalador para Windows (entregables/ISO-Guia-29110-Windows-x64.zip, explicado en docs/instalador_windows.md). El paquete trae su propio Node.js, crea accesos para iniciar y detener la aplicación y conserva los datos al reinstalar. Su prueba automática (npm run test:installer:windows) aprueba diez comprobaciones: instalación sin Node.js en el equipo y en una ruta con espacios y tildes, inicio sin duplicar el servidor, inicio de sesión, detención controlada, reinstalación con respaldo previo, cambio automático de puerto y rechazo de un paquete alterado. Al instalarlo en uno de nuestros equipos apareció un defecto real: Windows reservaba el puerto 3000 y la aplicación no arrancaba (DEF-16). Lo corregimos haciendo que el lanzador elija otro puerto libre. Queda pendiente instalarlo en un equipo distinto al de desarrollo (evidencias/prueba_instalador_windows.md).

En rendimiento, medimos con 20 ámbitos, 200 evaluaciones y cinco usuarios a la vez. La ficha y la lista real de 67 ítems cargan en menos de los dos segundos que pide RNF-04. Una lista artificial de 300 ítems superaba ese límite y la registramos como defecto. Al paginar la lista en grupos de 15 ítems, la misma medición bajó a un máximo de 559 ms y el defecto quedó cerrado (métricas M10 y M11).

## Autoevaluación del propio proyecto: ciclo antes/después

Quisimos comprobar que la herramienta detecta problemas reales y permite medir su corrección, así que la usamos con nuestro propio proyecto. Creamos el ámbito «ISO-Guía 29110 — proyecto del Grupo 3 (autoevaluación)», de tipo proyecto, con cuatro integrantes y el Perfil Básico como objetivo, y evaluamos las 67 tareas GP/IS. Estos datos se cargan con npm run seed:demo, así que el docente puede revisar ambas evaluaciones en la aplicación.

Seguimos cinco pasos:

1. Línea base. Evaluamos el repositorio tal como estaba publicado en GitHub en el commit f1e7448 (12-dic-2026). Cada respuesta «Cumple» enlaza al archivo de esa versión, y cada «Parcial» o «No cumple» tiene su observación y su acción de mejora. Cerramos esa evaluación (#3), que quedó sin poder modificarse.
2. Diagnóstico. Clonamos el repositorio en una carpeta vacía y seguimos el README y el manual técnico como lo haría alguien externo. Cada problema lo registramos como defecto.
3. Corrección. Corregimos cada defecto y lo verificamos repitiendo el mismo comando que lo había revelado.
4. Reevaluación. A partir de la evaluación cerrada creamos una corrección (#4). Solo cambiamos las respuestas cuya evidencia cambió, y cada «Cumple» nuevo enlaza al archivo corregido.
5. Comparación. La vista Comparar contrasta ambas evaluaciones ítem por ítem (Figura 7), y los reportes emitidos (entregables/autoevaluacion_antes.pdf y autoevaluacion_despues.pdf) conservan la huella de cada emisión.

| Problema detectado (antes) | Cómo se detectó | Acción correctiva | Verificación (después) | Ítems afectados |
| --- | --- | --- | --- | --- |
| D1. La regla data/ de .gitignore excluía src/data: el repositorio no contenía la capa de datos | npm test desde un clon: 0 de 33, ERR_MODULE_NOT_FOUND en los seis archivos | Regla cambiada a /data/; capa de datos reconstruida (20 tablas, 27 triggers) | npm test 33/33; npm run test:e2e 2/2 | GP.1.10, GP.1.15, IS.3.8, IS.4.3, IS.4.4, IS.4.7, IS.5.3, IS.5.4 |
| D2. package.json exigía Node.js >=24.15 <25; los equipos del grupo usan 22.16 | npm ci mostró EBADENGINE | engines >=22.13; README y manual técnico actualizados | Instalación, migración, carga de demo y arranque con Node 22.16 | IS.1.2, IS.5.7, IS.5.8 |
| D3. El Perfil Básico tenía 80 ítems: 13 mínimos duplicaban tareas existentes | Conteo del catálogo frente a las 67 tareas del perfil | Cada mínimo se integró en su tarea GP/IS (seed/basic-task-index.json) | verify:content informa 67 tareas y 13 mínimos integrados | IS.5.6 |
| D4. Dos pruebas seleccionaban ítems por posición (items[3], items[4]) | Fallaron 3 pruebas al cambiar el catálogo | Selección por código (GP.2.5 y GP.3.1) | 33/33 aprobadas | IS.3.6 |
| D5. Enunciado, manuales y PDF contenían textos «pendiente» y notas del proceso de redacción | Revisión de los entregables | Documentos reescritos y PDF regenerados | Búsqueda de «pendiente» en los PDF sin coincidencias de ese tipo | GP.1.1, IS.2.6, IS.5.9 |
| D6. La lista de 300 ítems supera 2 s con cinco sesiones en el equipo del grupo | npm run test:performance con Node 22.16 | Abierto al reevaluar; cerrado el 15-dic-2026 con la paginación de 15 ítems por página | 300 ítems: mediana 481 ms y máximo 559 ms | RNF-04 |

| Indicador | Antes (#3) | Después (#4) | Variación |
| --- | --- | --- | --- |
| Cumplimiento global | 41,04 % · En progreso | 67,16 % · En progreso | +26,12 puntos |
| GP · Gestión del Proyecto | 36,54 % · En inicio | 50,00 % · En progreso | +13,46 puntos |
| IS · Implementación de Software | 43,90 % · En progreso | 78,05 % · En progreso | +34,15 puntos |
| Respuestas C / P / NC | 12 / 31 / 24 | 32 / 26 / 9 | +20 C; −15 NC |
| C sin evidencia | 0 | 0 | Sin cambio |

![Figura 7. Comparación ítem por ítem de la evaluación #3 (antes) y la corrección #4 (después).](capturas/ciclo_comparacion.png)

![Figura 8. Esquema de los modos de evaluación de guías de perfil y revisión de partes informativas; no representa una captura de la interfaz.](diagramas/modos_evaluacion.png)

La mejora se concentra en Implementación de Software, porque los defectos D1 a D5 afectaban la construcción, la integración y la configuración del producto. Gestión del Proyecto avanzó menos, y es lógico: las nueve respuestas «No cumple» que quedan dependen de registros que solo nosotros y el cliente podemos producir. Son el acta de verificación y la aprobación del plan (GP.1.13, GP.1.14), las solicitudes de cambio (GP.2.2), las reuniones con el equipo y el cliente (GP.2.3, GP.2.4, IS.1.1), la validación de requisitos (IS.2.4), la verificación del manual por un usuario (IS.5.10) y el acta de aceptación (GP.4.1). Cada una tiene su acción de mejora registrada en la evaluación #4. Para llegar al estado «Casi conforme» (80 %) necesitamos al menos 9 puntos más de los 67 posibles; por ejemplo, convertir en «Cumple» esas nueve respuestas.

## Métricas de calidad

Uno de los comentarios que recibimos fue que las métricas estaban definidas pero no se usaban. Por eso cada métrica de esta tabla tiene su fórmula, el instrumento con el que se mide y una meta, y la calculamos con datos reales del repositorio, de la aplicación y de nuestros scripts. Los archivos de origen están en docs/mediciones.

| Métrica | Fórmula o instrumento | Meta | Antes | Después | Estado |
| --- | --- | --- | --- | --- | --- |
| M1. Cumplimiento del Perfil Básico del proyecto | 100×(C+0,5P)/(T−NA), evaluaciones #3 y #4 | ≥ 80 % al cierre | 41,04 % | 67,16 % | No cumple; acciones abiertas |
| M2. Respuestas No cumple | Conteo de NC en la lista de 67 tareas | ≤ 3 | 24 | 9 | Mejora; no cumple |
| M3. Respuestas C sin evidencia | C sin archivo ni enlace (indicador del sistema) | 0 | 0 | 0 | Cumple |
| M4. Pruebas automatizadas aprobadas desde un clon | Aprobadas / ejecutadas, npm test | 100 % | 0/33 (0 %) | 33/33 (100 %); 40/40 tras la revisión del 15-dic-2026 | Cumple |
| M5. Recorridos de navegador aprobados | Aprobados / ejecutados, npm run test:e2e | 100 % | 0/2 | 2/2; 5/5 tras la revisión del 15-dic-2026 | Cumple |
| M6. Instalación reproducible | Pasos del README completados: npm ci, db:migrate, seed:demo, start | 4/4 | 1/4 (con advertencia EBADENGINE) | 4/4 | Cumple |
| M7. Exactitud del catálogo del Básico | Ítems duplicados / ítems del perfil | 0 % | 13/80 (16,25 %) | 0/67 (0 %) | Cumple |
| M8. Cobertura de ramas | node --test --experimental-test-coverage, total | ≥ 80 % | No medible | 76,27 %; 77,20 % el 15-dic-2026 (cálculo 100 %) | No cumple |
| M9. Requisitos funcionales con prueba automatizada | RF con prueba en la matriz / 15 | 100 % | 14/15 | 14/15 (RF-04 se verifica manualmente) | Parcial |
| M10. Tiempo de la ficha (RNF-04) | Mediana y máximo de 50 cargas, 5 sesiones | < 2000 ms | No medible | 322,53 ms / 369,00 ms | Cumple |
| M11. Tiempo de la lista (RNF-04) | Mediana y máximo de 50 cargas, 5 sesiones | < 2000 ms | 300 ítems sin paginar: 2033,33 / 2340,54 ms | 67 ítems: 593,49 / 1095,88 ms; 300 ítems paginados: 481,17 / 558,53 ms | Cumple |
| M12. Eficacia de corrección de defectos | Defectos corregidos / detectados en la revisión | 100 % | — | 5/6 (83 %) al reevaluar; 6/6 (100 %) el 15-dic-2026 | Cumple |
| M13. Vulnerabilidades de dependencias | npm audit | 0 | 0 | 0 | Cumple |

Las métricas M4 a M7 fueron las que más nos sorprendieron: el repositorio publicado no se podía instalar ni probar en otro equipo, aunque el código funcionaba en la computadora donde se desarrolló. No lo habíamos notado porque siempre probábamos sobre la copia local. Desde entonces, cada medición la repetimos a partir de un clon limpio.

La cobertura (M8) la medimos por ramas y no por líneas, porque el código tiene líneas largas y la cobertura por líneas (98,26 %) da una idea demasiado optimista. El módulo de cálculo (src/services/compliance.mjs) tiene el 100 % de sus ramas cubiertas. Los que menos cobertura tienen son el tablero (src/services/dashboard.mjs, 33,33 %) y la configuración (src/config.mjs, 40 %), y son el siguiente objetivo de pruebas.

La métrica M11 tiene su propia historia. En nuestros equipos, con Node.js 22.16 y Microsoft Edge, la lista artificial de 300 ítems superaba el límite en dos ejecuciones seguidas (medianas de 2026 y 2033 ms). El servidor generaba la página en unos 30 ms, pero el HTML pesaba 489 KB y el tiempo se iba en el navegador. Primero probamos una optimización de CSS (content-visibility) que empeoró el resultado (mediana de 2532 ms), así que la revertimos. La solución fue mostrar la lista en páginas de 15 ítems: con 300 ítems y cinco sesiones, la mediana bajó a 481 ms y el máximo a 559 ms (docs/mediciones/rendimiento_lista_300_paginada.json). Además, la lista quedó más fácil de recorrer.

## Cómo organizamos y gestionamos el proyecto

Además de construir la aplicación, la actividad nos pedía gestionar el trabajo con el Perfil Básico. Lo aplicamos con sus dos procesos: Gestión del Proyecto (GP), para planificar y controlar, e Implementación de Software (IS), para construir y probar.

Roles. Repartimos los roles de la guía entre los cuatro integrantes (evidencias/asignacion_roles.md). Anabel Dávila fue la Gestora del proyecto; Paul Moreno, el Líder técnico; Simone Medina, la Analista; y Diana Guerra, la Diseñadora. Los cuatro participamos como Programadores. El docente cumple el rol de Cliente, porque es quien valida los requisitos y acepta el producto. En un equipo pequeño es normal que una misma persona tenga varios roles.

Planificación (GP.1). Al inicio redactamos el enunciado del trabajo, el plan con las tareas y sus estimaciones, el cronograma de tres semanas y el registro de riesgos (siete riesgos, entre ellos no poder acceder al texto completo de las normas de pago y que la instalación fallara en otro equipo).

Ejecución y control (GP.2 y GP.3). El reporte de avance compara lo planificado con lo real, y en él anotamos cada problema con su acción correctiva. El registro de riesgos indica el estado de cada riesgo (mitigado o en seguimiento). Los cambios de alcance se registran como solicitudes de cambio, que se evalúan por esfuerzo, plazo y riesgo antes de aceptarse.

Control de versiones. El código está en GitHub y cada integrante sube sus aportes con commits propios. La regla del plan es que un cambio se integra solo si pasan las pruebas (npm test y npm run test:e2e). El repositorio también funciona como respaldo del código, y la base de datos se respalda con npm run backup (evidencias/registro_respaldo.md).

Defectos. Todos los defectos que encontramos están en evidencias/registro_defectos.md, con cómo se detectaron, su severidad, la causa, la corrección y cómo se verificó. Hasta ahora hay 20 registrados y todos están cerrados. Los últimos cinco salieron del instalador de Windows y de una revisión de usabilidad del 15 de diciembre.

Cierre (GP.4). El proyecto se cierra con el acta de aceptación del cliente y el informe de pruebas.

La autoevaluación descrita antes fue, en la práctica, nuestra forma de controlar la gestión: nos mostró con números qué faltaba. Los resultados muestran que lo que más nos costó fue mantener al día los registros de gestión (actas, solicitudes de cambio y validaciones): ahí están las nueve respuestas «No cumple» que quedan.

Comunicación. Nos coordinamos por un grupo de WhatsApp para el día a día, hicimos reuniones virtuales para planificar y revisar avances, y usamos GitHub para integrar el trabajo. Cada cambio importante se subía como un commit con un mensaje que describe lo que aporta, así que el historial del repositorio muestra quién hizo qué.

Reparto del trabajo. Según el historial de commits:

- Paul Moreno creó el repositorio con la primera versión del sistema (12-dic-2026), amplió las instrucciones de instalación con Docker en el README y, al final, preparó el instalador para Windows, la paginación de las listas y la lista de verificación compacta.
- Anabel Dávila subió el plan del proyecto, la capa de datos (src/data), la lista de las 67 tareas del Perfil Básico, el ciclo de autoevaluación con las métricas de calidad, la instalación con npm run setup, las pruebas de respaldo y de Docker, la revisión de la documentación y, al final, la revisión de usabilidad (fechas y porcentajes en español y comparación que resalta los cambios).
- Diana Guerra subió el registro de defectos con su antes y después y las introducciones ampliadas de las catorce fichas.
- Simone Medina subió el producto y el rol de cada ítem de las listas y la verificación manual de los enlaces y tipos de acceso.

Un problema real. Al clonar el repositorio en un equipo limpio para revisarlo, ninguna de las 33 pruebas pasaba: todas fallaban con ERR_MODULE_NOT_FOUND. Revisando la causa encontramos que la regla data/ del archivo .gitignore, pensada para no subir la base de datos, también excluía la carpeta src/data con el código de la capa de datos. En la computadora donde se programó todo funcionaba, por eso no lo habíamos notado. Cambiamos la regla a /data/, reconstruimos y subimos la capa de datos, y repetimos las pruebas desde un clon nuevo: 33 de 33. Desde entonces, cada medición la hacemos a partir de un clon limpio (defecto DEF-07).

## Uso de inteligencia artificial

Como pide la guía, declaramos que usamos un asistente de inteligencia artificial para proponer soluciones técnicas, generar partes del código, apoyar la preparación de pruebas y redactar borradores de la documentación. Las decisiones y la validación final fueron nuestras. El detalle por cada parte del proyecto está en docs/declaracion_ia.md.

## Lo que aprendimos

- Que un proyecto funcione en la computadora de quien lo programó no significa que funcione en otra. Probar desde un clon limpio nos reveló el defecto más grave del proyecto.
- Una métrica solo sirve si se mide. Al calcular las nuestras con datos reales, algunas no cumplieron la meta, y eso nos indicó qué mejorar.
- Las protecciones del historial deben estar en la base de datos y no solo en la interfaz; así frenaron incluso nuestros propios errores.
- La parte de gestión exige constancia: los registros se hacen mientras se trabaja, no al final.

Cada integrante se queda además con un aprendizaje ligado a su parte del trabajo:

- Anabel Dávila (gestión y autoevaluación): medir el proyecto con nuestra propia herramienta mostró con números lo que faltaba, sobre todo en los registros de gestión.
- Paul Moreno (repositorio e instalación): unas instrucciones de instalación solo sirven si alguien las sigue desde cero; probarlas en limpio reveló pasos que faltaban.
- Diana Guerra (defectos): registrar cada defecto con su causa y su verificación evita corregir el síntoma y repetir el mismo error.
- Simone Medina (contenido y fuentes): las normas cambian; al verificar los enlaces encontramos que las ediciones 2011 y 2012 habían sido reemplazadas en 2025.

## Conclusiones

Construimos una aplicación que reúne la familia ISO/IEC 29110 y permite evaluar organizaciones y proyectos con evidencias, historial y reportes que no se pueden alterar. Gracias a su arquitectura, el sistema se puede reutilizar en otros proyectos y ampliar con nuevas familias, normas e ítems desde la administración, sin cambiar el código. Las pruebas automatizadas detectan regresiones en las reglas del negocio y complementan los recorridos en el navegador.

Al aplicar el sistema a nuestro propio proyecto, el cumplimiento del Perfil Básico subió de 41,04 % a 67,16 % tras corregir defectos de configuración, contenido y pruebas. Después cerramos también el defecto de rendimiento, añadimos la distinción entre revisión documental y evaluación, habilitamos las cuatro guías de perfil y ordenamos las tareas del Perfil Básico como una secuencia. El instalador para Windows permite usar la aplicación sin instalar Node.js ni Docker. También quedaron identificadas las nueve prácticas de gestión que todavía faltan para llegar al estado «Casi conforme».

Como trabajo futuro proponemos ampliar y contrastar con fuentes oficiales las listas académicas de Entrada, Intermedio y Avanzado antes de presentarlas como exhaustivas, probar el instalador en otros equipos Windows, actualizar la medición de pruebas de la rama vigente, subir la cobertura de ramas por encima del 80 % y hacer una prueba de usabilidad con una empresa pequeña real. Para publicar con datos persistentes en un servidor institucional se requiere almacenamiento durable para la base y los archivos.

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
