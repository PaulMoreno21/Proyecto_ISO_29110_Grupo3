# Entregables

| N.º | Entregable (Tabla 9 de la guía) | Archivo |
| --- | --- | --- |
| 1 | Código fuente en repositorio Git | Raíz del repositorio: src/, seed/, tests/, scripts/, README.md |
| 2 | Sistema funcional con usuario de prueba | ISO-Guia-29110-Windows-x64.zip y su .sha256; instalación sin Docker en docs/instalador_windows.md; alternativas Dockerfile y compose.yaml |
| 3 | Informe técnico (APA 7) | informe_tecnico.pdf (editable: docs/informe_tecnico.tex) |
| 4 | Carpeta de evidencias del Perfil Básico | evidencias_perfil_basico.zip (registros de evidencias, informes, matriz, manifiesto de capturas y esquema de modos) e informe_pruebas.pdf (editable: docs/informe_pruebas.tex) |
| 5 | Manual de usuario y manual técnico | manual_usuario.pdf y manual_tecnico.pdf |
| 6 | Reporte de evaluación generado por el sistema | evaluacion_ejemplo.pdf y evaluacion_ejemplo.csv |
| 7 | Presentación de 10 minutos | presentacion.pptx y presentacion.pdf (guion: docs/guion_demostracion.md) |

Los manuales y la presentación se regeneran con `npm run docs:build`. Los informes se compilan desde sus fuentes TeX en `docs/` con XeLaTeX. `informe_proyecto.pdf` es el informe integral complementario; su fuente es `docs/informe_proyecto.tex`.

Las capturas existentes en `docs/capturas/` documentan recorridos de una versión anterior a la separación revisable/evaluable. El manifiesto las identifica como históricas. Los informes actuales describen la lógica vigente y usan diagramas funcionales cuando corresponde; no atribuyen esas capturas antiguas a la interfaz actual.

El paquete Windows se construye con `npm run installer:windows` y se verifica con `npm run test:installer:windows`. Su guía es `instalador_windows.pdf` (editable: `docs/instalador_windows.md`); los resultados reales están en `evidencias/prueba_instalador_windows.md` y su JSON. Queda pendiente validarlo en otro equipo Windows y comprobar los accesos de escritorio y menú Inicio.
