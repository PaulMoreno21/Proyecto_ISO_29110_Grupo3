# Reporte de avance

| Campo | Valor |
| --- | --- |
| Fecha | [fecha] |
| Periodo | Semanas 1 y 2 |
| Elaborado por | [Nombre], Gestor del proyecto |

## Avance frente al plan

| Fase | Planificado | Real | Estado |
| --- | --- | --- | --- |
| Planificación y análisis | Enunciado, plan, matriz de requisitos | Enunciado, plan, matriz RF/RNF y rúbrica | Completado |
| Diseño | Arquitectura por capas y modelo de datos | Diseño de tres capas, diagrama de arquitectura y modelo entidad-relación | Completado |
| Construcción M1–M5 | Biblioteca, fichas, acceso, listas y tablero | M1–M5 implementados; además M6 y M7 adelantados | Completado |
| Contenido | 14 partes y listas de verificación | 14 partes; Básico con 67 tareas que integran los 13 mínimos; 5 ítems por cada otra parte | Completado |
| Pruebas | Pruebas unitarias del cálculo | 44 pruebas automatizadas, 5 recorridos en navegador y 10 comprobaciones del instalador para Windows aprobados (15-dic-2026) | Completado |

## Problemas detectados y acciones correctivas

| Problema | Acción correctiva | Estado |
| --- | --- | --- |
| Los formularios fallaban con «Origin null» en el navegador por la política de referente | Cambiar la cabecera a strict-origin-when-cross-origin y repetir el recorrido E2E | Cerrado |
| Una petición tardía podía recrear una sesión ya cerrada | Registro de sesiones revocadas y prueba de regresión | Cerrado |
| El tablero mezclaba normas de distintas familias | Filtrar por familia antes del cálculo y prueba de regresión | Cerrado |
| Los 13 ítems mínimos se contaban además de sus tareas equivalentes (80 ítems en lugar de 67), lo que distorsionaba el porcentaje | Integrar cada mínimo en su tarea GP/IS y registrar la correspondencia en basic-task-index.json | Cerrado |
| El repositorio no contenía src/data (regla data/ de .gitignore): desde un clon, 0 de 33 pruebas | Corregir la regla a /data/, reconstruir y versionar la capa de datos | Cerrado: 33/33 y 2/2 |
| package.json exigía Node.js 24 y el equipo usa 22.16 (EBADENGINE) | Requisito >=22.13; README y manual técnico actualizados | Cerrado |
| Dos pruebas seleccionaban ítems por posición y fallaron al cambiar el catálogo | Selección por código de ítem | Cerrado |
| La lista sintética de 300 ítems supera 2 s con cinco sesiones (Node.js 22.16) | Paginar la lista en grupos de 15 ítems | Cerrado: máximo 559 ms (15-dic-2026) |
| En un equipo Windows el puerto 3000 estaba reservado y la aplicación instalada no arrancaba | Elegir otro puerto libre automáticamente y propagar el error real al arrancar | Cerrado |
| Historial, comparación y reportes mostraban fechas técnicas, ciclo en inglés y punto decimal | Formato en español en vistas, PDF y CSV | Cerrado |
| [otro problema del equipo] | [acción] | [estado] |

## Próximas actividades

Atender las nueve respuestas NC de la autoevaluación (evaluación #4: actas, aprobación del plan, solicitudes de cambio, validación de requisitos y aceptación), probar el instalador de Windows en otra computadora, presentación y acta de aceptación.
