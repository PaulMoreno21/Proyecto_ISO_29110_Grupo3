# Actualización de construcción

Estado actual: Node 24.15.0/npm 11.12.1, SQLite funcional, 32 pruebas Node y dos recorridos de navegador aprobados; ocho capturas y documentos PDF/PPTX generados. Rendimiento local: 50 cargas por pantalla con cinco sesiones, máximos ficha 273,12 ms y lista 1494,44 ms. Compose valida; endpoint Docker Linux inexistente, contenedor y segunda máquina no probados. Times New Roman regular/negrita/cursiva disponibles y embebidas. El registro inicial siguiente se conserva como antecedente histórico, no como estado actual.

---

## Registro anterior conservado

# Capacidades verificadas del entorno

Fecha: 12 de diciembre de 2026. Este registro documenta herramientas disponibles y límites observados; no es un informe de pruebas de ISO-Guía 29110, que todavía no se ha implementado.

| Capacidad | Comprobación realizada | Resultado y límite |
| --- | --- | --- |
| Node.js | Consulta de versión. | v24.15.0. La versión objetivo de instalación y de la imagen Docker se fijará durante el diseño. |
| SQLite integrado en Node.js | Abrir una base en memoria mediante `node:sqlite`, consultar `sqlite_version()` y cerrarla. | SQLite 3.51.3 respondió. No se creó una base del proyecto ni se probaron persistencia, permisos, concurrencia o migraciones. La elección del controlador del sistema sigue perteneciendo al diseño. |
| Python | Consulta al ejecutable real `C:/Users/Admin/AppData/Local/Python/pythoncore-3.14-64/python.exe`. | Python 3.14.6. El alias genérico `python` no funciona en esta sesión; las instrucciones finales no deben depender de una ruta privada del equipo de desarrollo. |
| Generación local de documentos | Importar ReportLab y consultar versión. | ReportLab 5.0.0 disponible. Todavía no se generó ni revisó un PDF de entrega. El método reproducible se especificará sin asumir que esta instalación exista en el equipo docente. |
| Fuente tipográfica | Comprobar archivos de Windows. | Existen `C:/Windows/Fonts/times.ttf` y `timesbd.ttf`. Su presencia permite generar localmente documentos con Times New Roman; no autoriza empaquetar ni redistribuir esos archivos tipográficos. |
| Navegador | Comprobar ejecutable. | Brave está instalado. No se ha verificado automatización, captura ni impresión del sistema. Las capturas finales deben provenir de recorridos reales. |
| Docker Compose | Consultar versión. | v5.7.0. Configuración del proyecto pendiente de diseño e implementación. |
| Docker Engine | Consultar versión e información por `docker_engine` y `dockerDesktopLinuxEngine`; segunda conexión con configuración temporal independiente. | Se obtuvo «permission denied». No se pudo consultar versión del servidor ni ejecutar contenedores. No se concluye que el motor esté detenido. |
| Agentes Goldfish | Iniciar coordinador nativo con `fork_turns: "none"`; verificar rutas de personas y observar arranque de dos revisores nativos. | Revisión en curso. Hay cuatro plazas globales, por lo que el coordinador lanza dos revisores simultáneos por ronda. La finalización debe acreditarse con resultados reales de cada revisor. |

La extracción completa de la guía se realizó antes de esta revisión con herramientas estándar de Node.js en un directorio temporal. El PDF original permanece en el proyecto. No se requiere instalar MiKTeX para continuar el desarrollo.

## Verificaciones que siguen pendientes

- Instalación de dependencias concretas del proyecto y comprobación de compatibilidad.
- Inicio del sistema y recorridos reales de biblioteca, evaluación, administración y exportación.
- Pruebas de cálculo, estados, historial, persistencia, evidencias y autorización en servidor.
- Medición de rendimiento y revisión de teclado, contraste y textos alternativos.
- Generación y revisión visual de informe, manuales y presentación.
- Ejecución de Docker Compose, recreación de contenedores y ensayo de respaldo/restauración.
- Instalación en un equipo distinto y validaciones que requieran participantes reales.

Las limitaciones de Docker no impiden escribir, ejecutar localmente y documentar la aplicación una vez aprobado el diseño. La verificación del despliegue debe registrarse separadamente y no declararse aprobada por disponer de un archivo Compose.
