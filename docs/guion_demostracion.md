# Guion de exposición y defensa — diez minutos

En la defensa hay que explicar todo el proyecto, pero sobre todo la aplicación funcionando, y también cómo gestionamos el trabajo. Por eso la mayor parte del tiempo es demostración en vivo. Las diapositivas salen de docs/presentacion.json y suman exactamente 600 segundos.

| Tiempo | Quién | Qué se presenta | Diapositivas |
| --- | --- | --- | --- |
| 0:00–2:45 | Anabel Dávila (GP) | Problema, alcance, arquitectura y cómo gestionamos el proyecto | s1, s2, s3, s3b |
| 2:45–4:50 | Paul Moreno (LT) | Demostración: biblioteca, ficha, revisión informativa y evaluación | s4, s5 |
| 4:50–7:00 | Diana Guerra (DIS) | Tablero, historial, corrección y exportación | s6, s7 |
| 7:00–9:15 | Simone Medina (AN) | Evidencias de calidad, autoevaluación antes/después y conclusiones | s8, s9, s10 |
| 9:15–10:00 | Todo el equipo | Preguntas y cierre | s11 |

La guía pide que cada integrante participe en la exposición y demuestre su aporte con commits; con este reparto hablan los cuatro.

## Antes de exponer

- Instalar y cargar la demostración con npm ci --ignore-scripts y npm run setup; arrancar con npm start. En una computadora Windows sin Node.js se puede usar el instalador entregables/ISO-Guia-29110-Windows-x64.zip (docs/instalador_windows.md); abrir la dirección que muestra el acceso Iniciar, porque el puerto puede no ser el 3000.
- Entrar una vez con docente@iso-guia.local (contraseña Demo-segura-29110!) y comprobar que se puede exportar un PDF.
- Tener abiertas tres pestañas: la biblioteca, la evaluación #4 y el historial del ámbito del Grupo 3. Tener a mano la carpeta evidencias y el informe de pruebas.
- No proyectar el archivo .env.
- Si se va a probar el cierre o una corrección, hacerlo sobre una evaluación distinta de la #3 y la #4, que se usan para comparar.
- Ensayar al menos una vez con cronómetro.
- Para ensayar los clics paso a paso está docs/guion_defensa_detallado.md, la versión extendida que preparó Paul; en la presentación se sigue este guion de 10 minutos.

## Qué decir en cada parte

### 1. Presentación del problema (Anabel)

Idea central: «Las normas ISO/IEC 29110 están hechas para equipos pequeños como el nuestro, pero leerlas no dice si un proyecto las aplica. Construimos una herramienta que las reúne y permite evaluarse con evidencias».

- Alcance: las 14 partes y los 7 módulos de la guía. Las cuatro guías de perfil son evaluables; el Perfil Básico contiene 67 tareas GP/IS. Las otras diez partes informativas tienen listas de revisión sin puntaje.
- Arquitectura: tres capas (vistas, servicios y datos) y SQLite, que viene dentro de Node.js y no necesita otro servidor.

### 2. Cómo gestionamos el proyecto (Anabel)

Esta es una de las preguntas que suelen hacer. Hay que contarlo con nuestras propias palabras:

- Aplicamos el Perfil Básico a nuestro propio trabajo: GP para planificar y controlar, IS para construir y probar.
- Roles: Anabel Dávila (GP), Paul Moreno (LT), Simone Medina (AN) y Diana Guerra (DIS); los cuatro programamos (PR). El docente es el cliente.
- Planificación: enunciado, plan, cronograma de 3 semanas y registro de 7 riesgos (carpeta evidencias).
- Seguimiento: reporte de avance, registro de defectos (20, todos cerrados), commits de cada integrante en GitHub y pruebas antes de integrar.
- Comunicación: grupo de WhatsApp para el día a día, reuniones virtuales para planificar y revisar, y GitHub para integrar el trabajo.
- Un problema real: al clonar el repositorio en limpio, las 33 pruebas fallaban porque la regla data/ del .gitignore también excluía src/data. Cambiamos la regla a /data/, subimos la capa de datos y pasamos de 0/33 a 33/33.

### 3. Demostración de la aplicación (Paul, pasos 1 a 5; Diana, paso 6)

1. Entrar con docente@iso-guia.local y seleccionar el ámbito en Organizaciones y proyectos.
2. En la biblioteca, buscar una parte informativa y abrir su ficha. Mostrar **Lista de revisión** y explicar que deja constancia de lectura con responsable y fecha, sin C/P/NC/NA ni efecto en el puntaje. Luego buscar «Básico» y mostrar su ficha y enlace oficial.
3. Abrir la última evaluación del Perfil Básico y marcar un ítem como Parcial. Mostrar que se guarda y que el porcentaje cambia. Abrir «Detalle y observación» y escribir una acción de mejora. Explicar que las tareas de este perfil se habilitan según su secuencia GP/IS; las listas se presentan en páginas de 15 ítems.
4. Marcar un ítem como No aplica para mostrar que el sistema pide justificación. Señalar cómo se colapsa una tarea cumplida.
5. Adjuntar una evidencia (por ejemplo, seed/evidence/ejemplo_prueba.md) y señalar el producto y el rol que indica cada ítem. La evidencia se adjunta a respuestas evaluables.
6. Abrir el tablero: explicar la fórmula 100 × (C + 0,5 × P) / (T − NA), el estado y las brechas. Mostrar por separado el avance azul de revisión documental, que no se agrega al cumplimiento.

### 4. Historial, pruebas y autoevaluación (Diana, pasos 1 a 3; Simone, pasos 4 a 6)

1. En Historial, comparar la evaluación #3 (antes, 41,04 %) con la #4 (después, 67,16 %). Señalar el resumen «27 de 67 ítems cambiaron», pulsar «Ver solo los cambios» y mostrar un ítem que pasó de No cumple a Cumple.
2. Explicar que una evaluación cerrada ya no se puede modificar, y que para corregirla se crea una versión nueva vinculada.
3. Exportar el PDF y abrirlo.
4. Calidad: la ejecución actual registra 44/44 pruebas unitarias, 5/5 recorridos E2E y 10/10 comprobaciones del instalador. La cobertura es 98,06 % de líneas, 84,24 % de funciones y 76,01 % de ramas; ramas queda 3,99 puntos bajo la meta interna del 80 %.
5. Pendientes: validar el instalador en otra computadora y ampliar la cobertura de ramas hasta 80 %. La revisión informativa no altera el puntaje; las tareas GP e IS del Perfil Básico avanzan en secuencia y GP.2/GP.3 continúan en paralelo.
6. Si hay tiempo, mostrar en Administración cómo se agrega una norma sin tocar el código.

## Preguntas probables y cómo responderlas

| Pregunta | Respuesta corta |
| --- | --- |
| ¿Por qué T incluye los ítems sin responder? | Porque si no, una evaluación con una sola respuesta «Cumple» daría 100 % |
| ¿Por qué si todo es NA no sale 100 %? | Porque no hay nada que medir: el denominador sería cero y el estado es «No aplica» |
| ¿Tener evidencia significa que se cumple? | No. El sistema guarda la evidencia, pero decidir si es suficiente le corresponde a quien evalúa |
| ¿Qué pasa con un reporte si cambia el catálogo? | No cambia: el reporte guarda una copia de sus datos y su huella SHA-256 |
| ¿Por qué algunas partes se revisan y otras se evalúan? | Las cuatro guías de perfil sirven para evaluar prácticas; las otras diez partes son informativas. Su checklist registra lectura, sin cumplimiento, brechas ni comparación |
| ¿Las cuatro guías tienen el mismo nivel de detalle? | No. El Perfil Básico contiene las 67 tareas GP/IS; las otras tres guías tienen cinco ítems académicos propios cada una y no son listas exhaustivas |
| ¿La revisión de una parte informativa afecta el puntaje? | No. Se muestra como avance documental independiente y queda fuera de la comparación de evaluaciones |
| ¿Se puede modificar una evaluación cerrada? | No; la base de datos lo impide con triggers. Se crea una corrección vinculada |
| ¿Por qué SQLite y no MySQL? | Una empresa pequeña tiene pocos usuarios a la vez y le conviene una instalación sin servidor de base de datos |
| ¿Cómo protegen las evidencias? | Se valida el tipo de archivo, se guarda con nombre aleatorio y solo se descarga con permiso |
| ¿Cómo respaldan los datos? | Con npm run backup y npm run restore; lo probamos el 13-dic-2026 con una restauración real. El instalador de Windows además hace un respaldo antes de cada reinstalación |
| ¿Cómo lo instala alguien sin conocimientos técnicos? | Con el instalador para Windows: se extrae el ZIP, se ejecuta Instalar.cmd y se abre el acceso «Iniciar ISO-Guia 29110». No hace falta instalar Node.js ni Docker |
| ¿Por qué la lista está en páginas? | Con 300 ítems la página tardaba más de 2 s; con 15 ítems por página carga en menos de 0,6 s y es más fácil de recorrer |
| ¿Cómo midieron la calidad? | Con 13 métricas con fórmula y meta, medidas antes y después (informe técnico) |
| ¿Cómo se organizaron? | Con los roles del Perfil Básico, un grupo de WhatsApp, reuniones virtuales y GitHub; el seguimiento está en la carpeta evidencias |
| ¿Qué hizo cada integrante? | Cada uno explica su parte señalando sus commits: Paul (repositorio, Docker, instalador de Windows y paginación), Anabel (plan, datos, autoevaluación, instalación y revisión de usabilidad), Diana (defectos y fichas), Simone (productos por ítem y enlaces) |
| ¿Usaron inteligencia artificial? | Sí, y lo declaramos en el informe (docs/declaracion_ia.md): para código, pruebas y borradores. Nosotros revisamos, probamos y decidimos |
