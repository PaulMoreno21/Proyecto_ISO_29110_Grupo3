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
| Pruebas | Pruebas unitarias del cálculo | 33 pruebas automatizadas y 2 recorridos en navegador aprobados | Completado |

## Problemas detectados y acciones correctivas

| Problema | Acción correctiva | Estado |
| --- | --- | --- |
| Los formularios fallaban con «Origin null» en el navegador por la política de referente | Cambiar la cabecera a strict-origin-when-cross-origin y repetir el recorrido E2E | Cerrado |
| Una petición tardía podía recrear una sesión ya cerrada | Registro de sesiones revocadas y prueba de regresión | Cerrado |
| El tablero mezclaba normas de distintas familias | Filtrar por familia antes del cálculo y prueba de regresión | Cerrado |
| Los 13 ítems mínimos se contaban además de sus tareas equivalentes (80 ítems en lugar de 67), lo que distorsionaba el porcentaje | Integrar cada mínimo en su tarea GP/IS y registrar la correspondencia en basic-task-index.json | Cerrado |
| [otro problema del equipo] | [acción] | [estado] |

## Próximas actividades

Integración final, evaluación del propio proyecto con el sistema, manuales, presentación y acta de aceptación.
