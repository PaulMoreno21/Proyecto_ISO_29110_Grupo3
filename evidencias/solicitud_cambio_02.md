# Solicitud de cambio N.º 02

| Campo | Valor |
| --- | --- |
| Fecha | 17-dic-2026 |
| Solicitante | Equipo de desarrollo, Grupo 3 |
| Estado | Implementada por el equipo; validación del cliente pendiente |

## Descripción y motivo

Separar las partes informativas de ISO/IEC 29110, que se consultan, de las cuatro guías de perfil que la aplicación permite evaluar. Las partes informativas deben tener una lista de revisión con estado revisado/pendiente y responsable/fecha, sin puntaje. Las evaluaciones deben mantener la secuencia GP/IS del Perfil Básico, mostrar el siguiente paso y dejar colapsar tareas cumplidas. El tablero debe distinguir avance evaluable y revisión documental.

El motivo es evitar que una norma informativa aparezca «No calculable» como si tuviera una evaluación pendiente y, a la vez, conservar evidencia de lectura. La extensión mantiene evaluables las guías de Entrada, Básico, Intermedio y Avanzado. Solo el Perfil Básico cuenta con las 67 tareas completas de GP e IS; las listas de cinco ítems para los otros tres perfiles son propias del equipo y no se consideran exhaustivas.

## Evaluación del impacto

| Aspecto | Impacto |
| --- | --- |
| Requisitos y productos afectados | Catálogo y migración 4; ficha de norma; revisión documental; evaluaciones; secuencia; tablero; permisos de equipo; manuales, informe técnico, pruebas, presentación y ZIP de evidencias |
| Esfuerzo | Implementación registrada en cuatro commits temáticos; horas no medidas |
| Calendario | Añadido durante el cierre del proyecto, 17-dic-2026 |
| Riesgo | Medio: las nuevas rutas requieren pruebas de regresión en la rama vigente |

## Decisión

El equipo decidió implementar el cambio, alineándolo con el alcance de consulta y evaluación y haciendo explícita la frontera entre información y puntaje. La aprobación formal del cliente no consta todavía y se registrará en el acta de aceptación.

## Implementación

Rama `feat/iso29110-profile-checklists`, PR #1. Commits principales: `95fba8e` (modos por perfil y roles), `6bac482` (navegación y temas), `b9f8950` (bloqueos y paginación) y `59ae14a` (ZIP de Windows). La documentación de la rama describe la implementación. La última ejecución de pruebas registrada antecede a este cambio; ejecutar pruebas específicas de revisión y secuencia sigue pendiente.
