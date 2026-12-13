# Manual de usuario — ISO-Guía 29110

## Propósito y acceso

La aplicación permite consultar normas y registrar autoevaluaciones por organización o proyecto. Cada ámbito conserva sus respuestas e historial. El porcentaje es una convención académica; no certifica a la entidad ni demuestra por sí solo suficiencia de evidencias.

Abrir la URL facilitada por el administrador. En la instalación local preparada es http://localhost:3000. Ingresar correo y contraseña. No compartir una cuenta cuando se necesite identificar quién realizó cada operación.

![Pantalla real de inicio de sesión.](capturas/login.png)

Las cuentas de demostración son docente@iso-guia.local (admin), evaluador@iso-guia.local (evaluator) y consultor@iso-guia.local (consultant). La contraseña pública de ejemplo es Demo-segura-29110! cuando se carga explícitamente la configuración demo. Esos usuarios son para ejercicios y no para datos reales.

## Roles y ámbitos

Administrador administra contenido, usuarios y ámbitos y puede evaluar todos. Evaluador consulta y modifica los ámbitos que le asignaron. Consultor solo consulta y exporta sus asignaciones. Si un ámbito no aparece, pedir al administrador que revise la asignación; escribir su URL no concede permiso.

En Organizaciones y proyectos seleccionar el ámbito antes de evaluar. El encabezado de evaluación identifica siempre organización/proyecto, norma, edición y número. Cambiar de ámbito no traslada respuestas entre proyectos.

## Biblioteca, índice y mapa

La biblioteca agrupa documentos por tipo y permite filtrar familia y perfil. El buscador consulta código, título y contenido explicativo. El enlace Ver ficha abre propósito, introducción, audiencia y referencias. Limpiar restablece los filtros.

![Biblioteca real con buscador y filtros.](capturas/biblioteca.png)

El mapa organiza enlaces por conceptos/perfiles, evaluación/certificación y guías. Puede recorrerse con Tab y Enter. Los enlaces de norma abren la misma ficha que la biblioteca.

![Mapa real navegable.](capturas/mapa.png)

## Ficha y acceso al documento oficial

La ficha conserva la edición de la actividad y puede enlazar una sucesora separada. Descargar o consultar norma abre una fuente externa: el acceso puede ser gratuito, de pago, institucional o pendiente de confirmar. La aplicación no incluye copias de normas protegidas; una ficha o muestra no equivale al texto completo.

![Ficha real del Perfil Básico.](capturas/ficha.png)

El Perfil Básico muestra la limitación de cobertura de 2011 mientras siga pendiente. No interpretar la cantidad de ítems como afirmación de que se incluyeron todas sus tareas.

## Crear y responder una evaluación

Con ámbito seleccionado, pulsar Crear nueva evaluación para copiar el catálogo vigente o Abrir última evaluación para continuar/consultar la existente. Desde la ficha, abrir/crear y elegir una respuesta permiten el recorrido técnico de dos clics con contexto preparado.

Seleccionar Cumple, Parcial, No cumple o No aplica. Con JavaScript, la selección guarda de inmediato y confirma debajo de la respuesta; sin JavaScript, usar Guardar respuesta y detalle. Responsable y fecha son obligatorios y se proponen inicialmente a partir del usuario y fecha actual. Revisarlos antes de guardar.

NA exige explicación. Abrir Responsable, fecha, observación y acción de mejora para escribirla. Si falta, el sistema muestra el detalle y solicita justificar. Para Parcial/No cumple registrar una acción concreta y responsable; el tablero presenta esas brechas.

![Lista real de verificación.](capturas/evaluacion.png)

Si otra sesión ya cambió la evaluación, la operación recibe conflicto. Recargar, revisar cambios y volver a editar conscientemente. El sistema no sobrescribe automáticamente ni reintenta una respuesta obsoleta.

## Evidencias

Guardar primero una respuesta. Si se acaba de responder mediante guardado rápido, recargar para actualizar la sección de evidencias y el conjunto de indicadores. Abrir Evidencias y adjuntar archivo o enlace con descripción.

Se permiten cinco referencias por respuesta y archivos de hasta 10 MiB en PDF, PNG, JPEG o texto plano. HTML/SVG/ejecutables se rechazan. Un enlace debe usar HTTP o HTTPS y no es consultado automáticamente por el servidor. La aplicación registra la referencia; una persona debe revisar si el contenido es pertinente y suficiente.

Retirar referencia solo está disponible en borrador. Una corrección puede compartir un archivo con la evaluación anterior; retirarlo de un borrador no borra el histórico. Falta de capacidad o archivo no disponible produce un mensaje; contactar al administrador y no simular evidencia mediante un enlace inexistente.

## Interpretar el tablero

El tablero se consulta por ámbito y familia. Usa la evaluación más reciente de cada norma, no suma versiones históricas de la misma. Muestra cumplimiento ponderado, cobertura de normas, ítems sin respuesta y brechas Parcial/No cumple.

![Tablero real de la entidad ficticia.](capturas/tablero.png)

Los ítems sin responder siguen contando en T. NA se excluye del denominador. Sin respuestas corresponde No iniciado; todos NA significa No aplica, sin porcentaje. Con respuestas y 0 % se muestra En inicio. Entre 40 y menos de 80 corresponde En progreso; desde 80 y menos de 100, Casi conforme. El 100 % exige referencias para cada C para mostrar Conforme; de otro modo muestra Pendiente de evidencias.

La cobertura de catálogo informa cuántas normas se evaluaron. Un porcentaje elevado sobre una sola norma no significa que se revisó toda la familia. El cálculo académico tampoco sustituye una auditoría.

## Cierre, corrección e historial

Cerrar evaluación conserva contenido, respuestas y resultado, incluso si existen preguntas pendientes. No equivale a aceptación del cliente. Una cerrada puede consultarse/exportarse, pero no reabrirse. Crear corrección inicia un nuevo borrador vinculado con las mismas copias y respuestas; crear nueva evaluación desde ficha toma el catálogo actual.

Historial permite abrir versiones y comparar dos evaluaciones de la misma norma/ámbito. Si cambian texto o alcance, se advierte que la variación numérica no demuestra mejora por sí sola.

![Historial real de demostración.](capturas/historial.png)

## Exportar PDF o CSV

Abrir la evaluación y pulsar Exportar PDF o Exportar CSV. El reporte incluye ámbito, norma/edición, ciclo, fecha/responsable, resultado, respuestas, brechas y evidencias referenciadas. El CSV puede abrirse en una hoja de cálculo; conserva Unicode y protege prefijos de fórmulas. Los reportes emitidos se conservan como datos históricos.

La carpeta entregables contiene un ejemplo exportado de Andina Software Demo, organización ficticia. No presentarlo como evaluación real de los integrantes.

## Administración

Crear primero una familia y perfiles, luego normas, apartados, ítems y enlaces. Una norma puede asociarse con varios perfiles de su misma familia. Los apartados admiten jerarquía sin ciclos; cada ítem pertenece a un apartado de su norma. El catálogo admite una familia ajena a ISO/IEC 29110 sin cambiar código.

![Administración real.](capturas/administracion.png)

Archivar contenido evita su uso nuevo sin reescribir evaluaciones antiguas. Los registros con dependencias no se eliminan de forma destructiva. Usuarios y ámbitos con historial se desactivan/archivan. Siempre debe quedar un administrador activo.

## Problemas frecuentes y accesibilidad

Si vence la sesión, iniciar sesión de nuevo; el máximo es ocho horas aunque haya actividad. Si el formulario vence o falla CSRF, recargar. Si hay conflicto de edición, revisar la versión nueva. Si el ámbito no aparece, revisar asignaciones. Si falta disco o se rechaza un archivo, consultar el mensaje y al administrador.

Usar Tab/Shift+Tab para navegar y Enter/Espacio para activar controles. El foco tiene contorno visible. El enlace Ir al contenido aparece al enfocar. El mapa y porcentajes incluyen textos; la información no depende únicamente de color. La vista se adapta a una pantalla estrecha y permite desplazamiento horizontal en tablas.


## Contexto del ejemplo exportado

El ejemplo final utiliza una evaluación nueva con 80 ítems copiados del catálogo actual: trece mínimos respondidos y 67 entradas secundarias aún sin respuesta. Las evaluaciones iniciales de trece ítems se conservan como historia. La diferencia de porcentaje entre ellas refleja cambio de alcance y no debe interpretarse como mejora o deterioro de prácticas. El índice de fuente oficial sigue marcado pendiente.
