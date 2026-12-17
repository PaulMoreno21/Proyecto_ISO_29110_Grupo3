# Entregables

| N.º | Entregable (Tabla 9 de la guía) | Archivo |
| --- | --- | --- |
| 1 | Código fuente en repositorio Git | Raíz del repositorio: src/, seed/, tests/, scripts/, README.md |
| 2 | Sistema funcional con usuario de prueba | ISO-Guia-29110-Windows-x64.zip y su .sha256; instalación sin Docker en docs/instalador_windows.md; alternativas Dockerfile y compose.yaml |
| 3 | Informe técnico (APA 7) | informe_tecnico.pdf (editable: docs/informe_tecnico.md) |
| 4 | Carpeta de evidencias del Perfil Básico | evidencias_perfil_basico.zip (registros de evidencias, informes, matriz, manifiesto de capturas y esquema de modos) e informe_pruebas.pdf |
| 5 | Manual de usuario y manual técnico | manual_usuario.pdf y manual_tecnico.pdf |
| 6 | Reporte de evaluación generado por el sistema | evaluacion_ejemplo.pdf y evaluacion_ejemplo.csv |
| 7 | Presentación de 10 minutos | presentacion.pptx y presentacion.pdf (guion: docs/guion_demostracion.md) |

Los PDF y la presentación se regeneran con `npm run docs:build` a partir de los editables de docs/.

Las capturas del informe técnico están fechadas entre el 13 y el 15-dic-2026 y corresponden a una versión anterior a los modos revisable/evaluable. El manifiesto `docs/capturas/manifest.json` las identifica como históricas. El esquema `docs/diagramas/modos_evaluacion.png` muestra la lógica actual, pero no es una captura de la aplicación. Las nuevas capturas de interfaz y las pruebas de regresión siguen pendientes.

El paquete Windows se construye con `npm run installer:windows` y se verifica con `npm run test:installer:windows`. Su guía es `instalador_windows.pdf` (editable: `docs/instalador_windows.md`); los resultados reales están en `evidencias/prueba_instalador_windows.md` y su JSON. Queda pendiente validarlo en otro equipo Windows y comprobar los accesos de escritorio y menú Inicio.
