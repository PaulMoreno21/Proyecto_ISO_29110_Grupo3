# Plan del proyecto

## Base y estrategia

Ciclo de vida predictivo de tres semanas (Tabla 8 de la guía). Arquitectura de tres capas: presentación (Express/EJS), lógica de negocio (servicios) y datos (repositorios y SQLite).

## Tareas y estimaciones

| Grupo | Trabajo | Estimación de esfuerzo | Dependencia |
| --- | --- | --- | --- |
| Planificación | Requisitos, fuentes, matriz, alcance, roles/riesgos | 12–18 horas | Guía de la actividad |
| Diseño | Arquitectura, modelo de datos y revisión del diseño | 12–20 horas | Requisitos y matriz de trazabilidad |
| Construcción | Datos, auth, catálogo, evaluaciones, evidencia/reportes/admin | 35–55 horas | Diseño aprobado |
| Verificación | Cálculo, HTTP, seguridad, historial, recuperación, navegador/rendimiento | 16–24 horas | Módulos construidos |
| Entrega | Informe, manuales, evidencias, presentación y ensayo | 16–24 horas | Resultados de pruebas |

Las estimaciones se recalibran en cada reporte de avance comparando lo planificado con lo real.

## Recursos y responsabilidades

Equipo de cuatro integrantes (roles en asignacion_roles.md), computadoras con Node.js 22.13 o superior, navegador, Git y repositorio en GitHub.

## Calidad y versiones

Cada incremento debe arrancar y pasar sus pruebas (npm test y npm run test:e2e) antes de integrarse. La estrategia de control de versiones es Git con repositorio remoto en GitHub; cada integrante trabaja en su rama y se integra a main después de revisión. package-lock.json y las migraciones se versionan junto con el código.

## Riesgos, respaldo y cambios

Los riesgos se gestionan en riesgos.md. El repositorio remoto en GitHub actúa como respaldo del código y la base de datos se respalda con npm run backup (ver registro_respaldo.md). Las solicitudes de cambio se evalúan por alcance, plazo, costo y riesgo, y registran su estado: propuesta, evaluada, aceptada o rechazada.

## Aprobación

| Revisado por | Rol | Fecha | Firma |
| --- | --- | --- | --- |
| [Nombre] | Gestor del proyecto (GP) | [fecha] | |
| [Nombre] | Cliente (CL) | [fecha] | |
