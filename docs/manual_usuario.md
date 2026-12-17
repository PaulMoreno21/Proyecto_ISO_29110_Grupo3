# Manual de usuario — ISO-Guía 29110

## Para qué sirve esta aplicación

ISO-Guía 29110 le ayuda a conocer la familia de normas ISO/IEC 29110 y a revisar qué tanto la aplica una organización o un proyecto. Puede consultar la biblioteca de catorce partes. Las cuatro guías de perfil permiten evaluar prácticas ítem por ítem y adjuntar evidencias; las otras diez partes informativas tienen listas de revisión para dejar constancia de lectura. El tablero presenta ambos avances por separado. Cada ámbito conserva sus evaluaciones, revisiones e historial.

Tenga en cuenta que el porcentaje que calcula la aplicación es una autoevaluación académica: sirve para saber dónde está y qué falta, pero no reemplaza una certificación formal.

## Cómo entrar

Abra en el navegador la dirección que le dio el administrador. Con el paquete Windows, utilice **Iniciar ISO-Guia 29110**: abre la dirección correcta y selecciona otro puerto si el anterior está ocupado o reservado por Windows. Con la instalación desde código mediante npm, la dirección predeterminada es http://localhost:3000. Escriba su correo y su contraseña y pulse Iniciar sesión.

![Pantalla de inicio de sesión.](capturas/login.png)

Para la demostración hay tres cuentas de prueba, todas con la contraseña Demo-segura-29110!:

| Cuenta | Rol | Qué puede hacer |
| --- | --- | --- |
| docente@iso-guia.local | Administrador | Todo: contenido, usuarios, ámbitos y evaluaciones |
| evaluador@iso-guia.local | Evaluador | Responder y modificar las evaluaciones de los ámbitos asignados |
| consultor@iso-guia.local | Consultor | Consultar y exportar, sin modificar |

Le recomendamos que cada persona use su propia cuenta: así el sistema registra correctamente quién respondió o modificó cada cosa.

Si al ingresar aparece un error de origen (ORIGIN_INVALID), revise que esté usando exactamente la dirección configurada; por ejemplo, localhost y 127.0.0.1 no son lo mismo para el navegador.

## Roles y ámbitos

En una computadora, el menú de la izquierda (Biblioteca de normas, Mapa de la familia, Organizaciones y proyectos y, con un ámbito elegido, Tablero e Historial) queda fijo mientras baja por la página, así que siempre está a la vista. En el celular aparece arriba de la página.

Las listas largas se dividen en páginas. Utilice **Anterior**, **Siguiente** o los números de página: la biblioteca muestra 6 documentos por página (las 14 partes de la familia ocupan tres páginas), los ámbitos hasta 9 registros, las fichas hasta 10 tareas y las evaluaciones hasta 15 ítems por página. El historial, las brechas, las comparaciones y la administración también tienen paginación. Los filtros se conservan al navegar; los indicadores y reportes incluyen el conjunto completo de datos.

Al pulsar **Seleccionar ámbito**, permanece en la misma pantalla y página. En la ficha de una norma puede cambiar de proyecto sin volver a la biblioteca. Los enlaces de las brechas y el guardado de evidencias abren la página del ítem correspondiente.

En las evaluaciones, cada fila muestra una vista breve de la tarea y las opciones **C, P, NC y NA**. Abra **Detalle y observación** para leer el enunciado completo, producto, rol, fuente y campos de respuesta. **Evidencias** se despliega por separado. La vista muestra 15 ítems por página; las 67 tareas del Perfil Básico ocupan cinco páginas. Si selecciona NA sin justificarlo, el detalle se abre para solicitar la observación. El resumen por proceso también se puede desplegar.

Al guardar la primera respuesta de un ítem, **Evidencias** aparece y se abre automáticamente. Puede adjuntar un archivo o registrar un enlace inmediatamente, sin recargar la página. El formulario se habilita después de que el servidor confirme el guardado.

En la aplicación, un ámbito es una organización o un proyecto que se evalúa. El administrador crea los ámbitos y asigna a cada usuario los que le corresponden.

- El administrador gestiona el contenido, los usuarios y los ámbitos, y puede evaluar cualquiera.
- El evaluador consulta y modifica solo los ámbitos que le asignaron.
- El consultor solo puede consultar y exportar los ámbitos asignados.

Si un ámbito no le aparece, pida al administrador que revise sus asignaciones. Escribir la dirección de un ámbito en el navegador no da permiso para verlo.

Antes de evaluar, entre a Organizaciones y proyectos y seleccione el ámbito con el que va a trabajar. En la parte superior de cada evaluación verá siempre la organización o proyecto, la norma, la edición y el número de evaluación, para que no haya confusiones. Cambiar de ámbito no mueve respuestas de un proyecto a otro.

## Buscar una norma: biblioteca y mapa

La biblioteca muestra las catorce partes agrupadas por tipo de documento. Puede escribir en el buscador un código, una palabra del título o del contenido (por ejemplo «Básico») y filtrar por familia, tipo o perfil. El botón Limpiar quita los filtros. Para ver el detalle de una norma, pulse Ver ficha.

![Biblioteca con buscador y filtros.](capturas/biblioteca.png)

El mapa presenta la familia de forma visual, agrupada en tres bloques: conceptos y perfiles, evaluación y certificación, y guías. Cada enlace abre la misma ficha que la biblioteca. También puede recorrer el mapa con el teclado (Tab para avanzar y Enter para abrir).

![Mapa navegable.](capturas/mapa.png)

## La ficha de una norma

La ficha explica, con redacción propia, para qué sirve la norma, a quién va dirigida y qué contiene, y muestra los perfiles relacionados. Al final están los enlaces a las fuentes oficiales.

El texto del botón le indica qué esperar:

- «Descargar o consultar» aparece cuando la norma es gratuita.
- «Consultar en la fuente» aparece cuando la norma es de pago.

Junto a cada enlace se indica el tipo de acceso, el resultado de la última verificación y su fecha. Además del enlace a iso.org, cada norma tiene un enlace a su ficha en la tienda oficial de IEC, donde se ve la edición vigente y el precio. La aplicación no incluye copias de las normas, porque están protegidas por derechos de autor.

![Ficha del Perfil Básico.](capturas/ficha.png)

Las cuatro guías de perfil (Entrada, Básico, Intermedio y Avanzado) son evaluables en la aplicación. El Perfil Básico tiene 67 tareas GP/IS, organizadas por proceso y actividad; los 13 ítems mínimos de la guía del curso están integrados en sus tareas equivalentes. Las guías de Entrada, Intermedio y Avanzado tienen cinco ítems propios cada una en esta versión académica: esos ítems no representan una transcripción exhaustiva de todas las tareas oficiales de sus guías.

Las otras diez partes de la familia son informativas y revisables. Cada una muestra una lista de cinco puntos redactados por el equipo para dejar constancia de lectura. Esa revisión se marca como revisado o pendiente, con usuario y fecha. No se crea una evaluación de cumplimiento para esas partes y la revisión no suma ni resta puntaje.

## Crear y responder una evaluación

Con el ámbito ya seleccionado, abra la ficha de una guía de perfil evaluable y elija una opción:

- Iniciar evaluación: copia la lista vigente y empieza desde cero.
- Abrir última evaluación: continúa la que ya existe.

Desde la ficha de una evaluación existente solo necesita dos clics para abrirla y marcar una respuesta. En el Perfil Básico, la lista se organiza como una ruta de tareas: una tarea se puede editar después de completar el paso previo. Las actividades GP.2 y GP.3 acompañan el trabajo de IS y no bloquean el avance de las fases IS siguientes. El cierre GP.4 depende de que se complete IS.6. Una respuesta parcial o No cumple no libera el siguiente paso; No aplica lo libera solo cuando la propia tarea lo declara aplicable según el contexto.

Cada ítem se responde con una de cuatro opciones: Cumple (C), Parcial (P), No cumple (NC) o No aplica (NA). Al elegirla, la respuesta se guarda sola y aparece una confirmación debajo. Si el navegador tiene JavaScript desactivado, use el botón Guardar respuesta y detalle.

El sistema propone como responsable al usuario actual y como fecha la de hoy; revíselos antes de guardar si la respuesta corresponde a otra persona o a otra fecha.

Algunas respuestas piden más información:

- No aplica exige explicar por qué. Si falta la justificación, el sistema abre el detalle y se la pide. Si el ítem ya tenía una observación, el sistema la usa como justificación, abre el detalle y le avisa para que la revise.
- En Parcial y No cumple conviene escribir una acción de mejora concreta y quién la hará. Esas brechas aparecerán después en el tablero.

Cada ítem muestra también el producto de trabajo que lo respalda y el rol orientativo. Por ejemplo: «Producto: Registro de riesgos… · Rol orientativo: GP, LT».

![Lista de verificación.](capturas/evaluacion.png)

Si otra persona modificó la misma evaluación mientras usted la tenía abierta, el sistema muestra un aviso de conflicto y no guarda su cambio. Recargue la página, revise lo que cambió y vuelva a responder. Así nadie borra sin querer el trabajo de otro.

## Adjuntar evidencias

Una evidencia es lo que demuestra una respuesta: un documento, una captura o un enlace. Para adjuntarla:

1. Guarde primero la respuesta del ítem. Con el guardado rápido, la sección Evidencias aparece sola, sin recargar la página.
2. Abra Evidencias en ese ítem.
3. Adjunte un archivo o escriba un enlace, con una breve descripción.

Cada respuesta admite hasta cinco evidencias. Los archivos pueden ser PDF, PNG, JPEG o texto plano, de hasta 10 MiB; por seguridad se rechazan HTML, SVG y ejecutables. Los enlaces deben empezar por http o https.

La aplicación guarda la evidencia, pero no puede saber si es suficiente: eso lo decide la persona que evalúa.

Las evidencias solo se pueden retirar mientras la evaluación está en borrador. Si una corrección comparte un archivo con la evaluación anterior, retirarlo de la corrección no lo borra de la anterior. Si aparece un mensaje de falta de espacio o de archivo no disponible, comuníquese con el administrador.

## Revisar una parte informativa

En la ficha de una parte marcada **Revisable**, seleccione el ámbito y pulse **Abrir lista de revisión**. Marque cada punto como revisado después de consultar el contenido asociado. La pantalla muestra el porcentaje y quién/cuándo hizo cada marca. Puede desmarcar un punto si lo necesita volver a revisar.

Las revisiones documentales no crean evaluaciones, no tienen respuestas C/P/NC/NA y no afectan el porcentaje de cumplimiento, las brechas, los reportes ni la comparación de evaluaciones. La comparación del historial se reserva para las cuatro guías de perfil evaluables.

## Leer el tablero

El tablero resume el estado de un ámbito para una familia de normas. El porcentaje ponderado, las normas evaluadas, los ítems sin responder y las brechas consideran únicamente documentos evaluables. En indicadores separados muestra cuántas normas informativas tienen revisión y el porcentaje de ítems revisados. Las barras verdes identifican evaluaciones y las azules, revisiones documentales. El registro más reciente de cada evaluación alimenta los indicadores; las revisiones no se combinan con el puntaje.

![Tablero de estado.](capturas/tablero.png)

El porcentaje se calcula así:

Cumplimiento (%) = 100 × (C + 0,5 × P) / (T − NA)

T es el total de ítems e incluye los que todavía no se responden; los NA se restan del total. Los estados son:

| Resultado | Estado |
| --- | --- |
| Sin respuestas | No iniciado |
| Menos de 40 % | En inicio |
| De 40 % a menos de 80 % | En progreso |
| De 80 % a menos de 100 % | Casi conforme |
| 100 % con evidencia en cada ítem C | Conforme |
| 100 % pero falta evidencia en algún C | Pendiente de evidencias |
| Todos los ítems NA | No aplica (sin porcentaje) |

Un porcentaje alto en una sola norma no significa que se haya revisado toda la familia; para eso fíjese en la cobertura.

## Cerrar, corregir y comparar

Cuando termine una evaluación, pulse Cerrar evaluación. El sistema guarda el contenido, las respuestas y el resultado tal como están, aunque queden ítems sin responder. Una evaluación cerrada se puede consultar y exportar, pero ya no se puede modificar. Cerrarla tampoco equivale a la aceptación del cliente.

Para registrar mejoras sobre una evaluación cerrada, pulse Crear corrección. Se crea un borrador nuevo, vinculado a la anterior y con sus mismas respuestas, sobre el cual puede trabajar. En cambio, si crea una evaluación nueva desde la ficha, esta toma la lista vigente del catálogo.

En Organizaciones y proyectos → Historial puede abrir las versiones y comparar dos evaluaciones de la misma norma y del mismo ámbito. Si entre una y otra cambió el texto o el alcance, el sistema lo advierte, porque entonces la diferencia en el porcentaje no prueba por sí sola una mejora.

Arriba de la tabla aparece un resumen, por ejemplo «27 de 67 ítems cambiaron: 27 mejoraron · 0 empeoraron». La columna Cambio indica si cada ítem Mejoró (fondo verde), Empeoró (fondo rojo) o Cambió sin una dirección clara, por ejemplo al pasar a No aplica. Con **Ver solo los cambios** la tabla muestra únicamente los ítems que cambiaron, y con **Ver todos los ítems** vuelve a la lista completa. Las fechas se muestran como 15/12/2026 10:01 y el ciclo como Borrador o Cerrada.

![Historial de evaluaciones.](capturas/historial.png)

En la demostración puede ver un caso real: nuestra autoevaluación del proyecto (evaluación #3, antes) y su corrección (evaluación #4, después).

## Exportar a PDF o CSV

Dentro de la evaluación, pulse Exportar PDF o Exportar CSV. El reporte incluye el ámbito, la norma y su edición, la fecha, el responsable, el resultado, las respuestas, las brechas y las evidencias. El CSV se abre en cualquier hoja de cálculo y respeta las tildes y la ñ. Cada reporte emitido queda guardado y no cambia aunque después se modifique el catálogo.

En la carpeta entregables hay un reporte de ejemplo generado con la propia aplicación.

## Administración

Esta sección es solo para el administrador. Para cargar contenido nuevo, siga este orden: primero la familia y sus perfiles, luego las normas y, dentro de cada norma, sus apartados, ítems y enlaces. Una norma puede pertenecer a varios perfiles de su misma familia, y cada ítem pertenece a un apartado de su norma. Se puede agregar incluso una familia de normas distinta de ISO/IEC 29110 sin cambiar el código.

![Administración.](capturas/administracion.png)

Para no perder historial, la aplicación no borra contenido que ya se usó en evaluaciones: en su lugar se archiva y deja de ofrecerse para evaluaciones nuevas. Lo mismo pasa con usuarios y ámbitos, que se desactivan. Siempre debe quedar al menos un administrador activo.

## Problemas frecuentes

| Situación | Qué hacer |
| --- | --- |
| La sesión se cerró | Vuelva a ingresar. La sesión dura 30 minutos sin actividad y como máximo 8 horas |
| Error al enviar un formulario | Recargue la página e inténtelo otra vez |
| Aviso de conflicto | Otra persona cambió la evaluación: recargue y revise antes de responder |
| No aparece un ámbito | Pida al administrador que revise sus asignaciones |
| Se rechazó un archivo | Revise el formato y el tamaño (PDF, PNG, JPEG o texto, hasta 10 MiB) |
| Falta espacio para evidencias | Comuníquese con el administrador |

## Accesibilidad

Toda la aplicación se puede usar con el teclado: Tab y Shift+Tab para moverse, y Enter o Espacio para activar. El elemento seleccionado siempre se ve resaltado, y al presionar Tab por primera vez aparece el enlace Ir al contenido. Los estados y porcentajes se muestran también con texto, no solo con colores, y la vista se adapta a pantallas pequeñas.
