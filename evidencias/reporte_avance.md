# Reporte de avance y cierre de incremento

| Campo | Valor |
| --- | --- |
| Fecha | 17-dic-2026 |
| Periodo | Cierre de implementación y preparación de entrega |
| Elaborado por | Equipo Grupo 3; roles de gestión según `asignacion_roles.md` |
| Repositorio | Rama `feat/iso29110-profile-checklists`; PR #1 abierto |

## Avance frente al plan

| Fase | Trabajo completado | Estado |
| --- | --- | --- |
| Planificación y análisis | Enunciado, plan, cronograma, matriz de requisitos y riesgos | Completado |
| Diseño | Arquitectura por capas y modelo de datos relacional | Completado |
| Construcción | M1–M7; biblioteca y mapa; guías de perfil evaluables; listas documentales revisables; tablero separado; roles de equipo; secuencia de tareas GP/IS; mejoras de navegación y temas | Implementado en la rama indicada |
| Contenido | 14 partes; Perfil Básico con 67 tareas GP/IS y 13 mínimos integrados; Entrada, Intermedio y Avanzado con 5 ítems académicos cada uno; 10 partes informativas con 5 puntos de revisión cada una | Implementado; las listas de los perfiles distintos al Básico no se presentan como exhaustivas |
| Instalador | ZIP Windows reconstruido para el código vigente; huella SHA-256 actualizada | Generado y revisado en la rama |
| Pruebas | 44/44 pruebas unitarias, 5/5 recorridos E2E, 10/10 comprobaciones del instalador; cobertura 98,06 % de líneas, 84,24 % de funciones y 76,01 % de ramas | Ejecutado sobre la implementación actual; ramas está 3,99 puntos porcentuales bajo la meta interna del 80 % |
| Evidencia de la implementación vigente | Tabla de trazabilidad en los informes, esquema de modos separado y manifiesto que identifica las capturas históricas | Incorporada; las capturas nuevas de interfaz siguen pendientes |
| Documentación de cierre | Informe técnico, matriz, manuales, informe de pruebas, evidencia de cambio y presentación alineados con la implementación | Actualizados y regenerados el 17-dic-2026 |

## Cambios incorporados en el incremento

1. Se distingue entre normas evaluables (las cuatro guías de perfil) y partes informativas revisables (las diez restantes). Las revisiones registran estado, responsable y fecha, y se excluyen del puntaje y de la comparación de evaluaciones.
2. En el Perfil Básico, las tareas GP e IS siguen prerrequisitos: GP.1 habilita IS.1; GP.2 y GP.3 acompañan el desarrollo sin bloquear el avance de IS; GP.4 depende del cierre de IS.6.
3. Se añadieron mejoras de usabilidad, paginación contextual y control de inicio exclusivo, y se reconstruyó el paquete de Windows.
4. Se incorporó evidencia trazable desde los servicios, las rutas, las vistas y la migración de base de datos. El esquema de modos está actualizado, pero se identifica expresamente como diagrama y no como captura de pantalla.

## Pendientes antes del cierre aceptado

| Pendiente | Responsable / evidencia esperada | Estado |
| --- | --- | --- |
| Ampliar la cobertura de ramas de 76,01 % a la meta interna del 80 % | Equipo; nueva medición en `docs/informe_pruebas.md` | Abierto |
| Actualizar capturas del sistema con el flujo vigente | Equipo; `docs/capturas/manifest.json` | Abierto; la aplicación no se inició durante esta actualización documental |
| Revisar el PR #1 y resolver comentarios | Equipo | Abierto |
| Registrar la aceptación formal del docente | Cliente/docente; `acta_aceptacion.md` | Pendiente de aprobación del cliente |

## Historial del repositorio

El incremento se agrupó en commits temáticos: `95fba8e` (modos de listas y roles), `6bac482` (presentación y temas), `b9f8950` (bloqueos de inicio y paginación) y `59ae14a` (paquete Windows). La rama fue publicada y se abrió el PR #1. La aceptación del PR no sustituye la aceptación académica del cliente.
