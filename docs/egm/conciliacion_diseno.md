# Conciliación del diseño con su brief

Fecha: 2026-12-12. Realizada por el agente autor del diseño, antes del guardado final. No es una revisión independiente Goldfish ni un resultado de pruebas del sistema.

Origen: [brief aprobado](../../concepts_brief.md). Documento conciliado: [design_draft.md](../../design_draft.md). Se releyó el brief, sus decisiones y alternativas y se contrastaron con las secciones de diseño redactadas y aprobadas en la conversación.

## Contradicciones

**No se encontraron contradicciones pendientes.** La diferencia entre dos semanas de portada y tres del cronograma se mantiene documentada; el usuario eligió expresamente tres semanas antes del diseño. No se atribuye esa resolución al docente.

## Correspondencia de alcance y decisiones

| Compromiso del brief | Concreción en el diseño | Aprobación y límite |
| --- | --- | --- |
| «catorce partes exigidas por la actividad» y siete módulos/entregables | Objetivos G-01–G-15, lista de entregables, inventario de archivos y verificación de contenido. | Alcance y primera sección aprobados; no se declara contenido cargado o sistema construido. |
| «todas las tareas verificadas del Perfil Básico» | Inventario tarea–ítem–fuente de edición 2011 y validación estricta que falla si falta cobertura; trece mínimos preservados. | Se mantiene la dependencia del texto completo. Una aprobación de diseño no acredita acceso o verificación normativa. |
| «Node.js, SQLite, Docker Compose, tres semanas» | Aplicación Express/EJS, repositorios node:sqlite, servicio y volumen persistente, controles en tres semanas. | Tecnología y plazo elegidos expresamente; no se introducen PostgreSQL, React o servicios distribuidos. |
| «T como total de ítems» y estados/coberturas confirmados | Conteos desde copias, fracción exacta, casos del documento 04, última evaluación por norma del ámbito, cobertura separada. | No se cambia denominador, intervalos, tratamiento de NA ni requisito documental de Conforme. |
| «evaluaciones e historiales independientes» para otros proyectos | T-01 A: organizaciones y proyectos como ámbitos independientes, catálogo compartido. | Opción A elegida por el usuario; no consolidación implícita entre proyectos. |
| Preservar «contenido y contexto» histórico | T-03 A: copia por evaluación; T-05 A: borrador/cierre/corrección vinculada; archivos referenciados conservados. | Ambas A elegidas expresamente. No se promete historial de cada edición intermedia de borrador. |
| Hash y «permisos comprobados en servidor» | T-04 A: rol global con asignaciones; sesiones persistentes, controles de solicitud y scrypt documentado. | T-04 A elegida y plan técnico aprobado. Los parámetros serán objeto de pruebas reales al implementar. |
| Agregar familias sin código y estructura variable | Datos de familias/perfiles/normas/apartados/ítems; rutas de administración acotadas y prueba sin GP/IS. | Plan técnico y detallado aprobados; no se añade un motor arbitrario de fórmulas. |
| Reportes y documentos basados en resultados reales | Exportación HTTP PDF/CSV, payload emitido, capturas Playwright, PDF/editables y declaración de IA. | No se afirman resultados de pruebas o capturas existentes; no se inventan actas, firmas ni aportes. |

## Concreciones de arquitectura, interfaces y dependencias

El brief señalaba expresamente que «las bibliotecas, interfaz, sesiones y detalles del modelo se decidirán durante el diseño». Las siguientes decisiones no se atribuyen retrospectivamente al brief:

- Express/EJS se eligió en T-02 A; ámbitos, contenido histórico, roles y ciclo se eligieron en T-01/T-03/T-04/T-05 A.
- El plan técnico aprobado concretó node:sqlite, sesiones SQLite, scrypt, almacenamiento de archivos, exportación PDF/CSV, límites y recuperación con servicio detenido.
- El plan detallado aprobado concretó esquema, transacciones, rutas, validaciones, inventario de archivos y herramientas de documentos/pruebas: Multer, Helmet, PDFKit, Playwright, markdown-it, PptxGenJS, Mermaid CLI y pdf-lib, además de las dependencias web ya elegidas.
- La resolución de versiones exactas y bloqueo queda como comprobación de instalación. No autoriza sustituir la arquitectura ni añadir dependencias funcionales sin documentarlas.

No se identificó una decisión no planteada por el brief que cambie silenciosamente alcance, arquitectura o interfaz externa. Las concreciones anteriores están dentro de asuntos que el brief dejó abiertos y fueron presentadas en secciones que el usuario aprobó.

## Dependencias que no quedan resueltas por aprobación

Acceso al texto completo y cobertura de tareas 2011; información y disponibilidad reales del equipo; resultados de pruebas; instalación en otro equipo; validación de Docker; fuentes tipográficas autorizadas para regenerar los PDF; reuniones, firmas, aceptación y exposición reales.

## Guardado final y revisión pendiente

Se aprobaron todas las secciones y el usuario confirmó expresamente `docs/designs/iso-guia-29110.md` como destino definitivo. El guardado ajusta los enlaces relativos a su nueva ubicación, sin cambiar las decisiones aprobadas. Después se revisará el diseño con Goldfish de contexto nuevo en la modalidad que seleccione el usuario. El informe conceptual previo permanece como antecedente y no se contabiliza como revisión del diseño completo.
