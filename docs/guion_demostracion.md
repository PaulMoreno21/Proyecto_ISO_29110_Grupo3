# Guion de exposición y demostración — diez minutos

La fuente editable de las diapositivas es presentacion.json. Los tiempos suman 600 segundos.

| Minuto aproximado | Integrante | Acción |
| --- | --- | --- |
| 0:00–2:15 | [Nombre 1] | Problema, alcance, familia ISO/IEC 29110 y arquitectura del sistema. |
| 2:15–5:25 | [Nombre 2] | Demo: biblioteca → ficha del Perfil Básico → ámbito → respuesta, justificación y evidencia → tablero y fórmula. |
| 5:25–9:00 | [Nombre 3] | Historial, corrección y comparación antes/después; exportación; pruebas y evidencias GP/IS. |
| 9:00–10:00 | Todo el equipo | Preguntas y cierre. |

## Preparación antes de exponer

Ejecutar npm ci, cargar la demostración (npm run db:migrate y npm run seed:demo) y comprobar el inicio de sesión docente, la exportación y el navegador. Tener abiertos la biblioteca, el informe de pruebas y la carpeta entregables. No proyectar el archivo .env. Si se va a probar el cierre o la corrección, hacerlo sobre una evaluación distinta de la que se usará para comparar.

## Recorrido

1. Entrar con docente@iso-guia.local y seleccionar el ámbito en Organizaciones y proyectos.
2. Buscar «Perfil Básico» en la biblioteca, abrir la ficha y mostrar edición, fuentes y botón de acceso.
3. Abrir la última evaluación, marcar Parcial en un ítem y registrar la acción de mejora en el detalle. Mostrar que NA exige justificación.
4. Adjuntar una evidencia (por ejemplo seed/evidence/ejemplo_prueba.md).
5. Abrir el tablero: explicar numerador, denominador, estado y lista de brechas.
6. Abrir el historial y comparar dos evaluaciones: mostrar las brechas cerradas entre la primera y la corrección.
7. Exportar PDF/CSV y abrir el resultado.
8. Mostrar administración y cómo se agrega otra familia de normas sin modificar código.

## Preguntas a preparar

¿Por qué T incluye los ítems sin respuesta? ¿Por qué si todo es NA no se muestra 100 %? ¿Qué diferencia hay entre tener evidencia y que sea suficiente? ¿Cómo se conserva un reporte si cambia el catálogo? ¿Cómo se protege la descarga de evidencias? ¿Cómo se respaldan y recuperan los datos? ¿Por qué SQLite y no un servidor de base de datos?
