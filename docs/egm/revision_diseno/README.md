# Revisión Goldfish del diseño completo

**Estado actual:** cinco etapas y diez revisiones terminadas. Consolidación en [consolidated_review_report.md](consolidated_review_report.md); resolución propuesta en [goldfish_review_report.md](goldfish_review_report.md), aprobada mediante «acepto todas» y aplicada (22 propuestas). El snapshot de entrada conserva su SHA-256 original; el target actual incluye la resolución y la aplicación está implementada.

Modo elegido por el usuario: **completo consolidado, sin pausas entre etapas**. Las referencias web enlazadas fueron autorizadas expresamente mediante la pregunta de contexto previa al inicio.

## Entrada estable

Diseño: `docs/designs/iso-guia-29110.md`, 837 líneas. Separación semántica: FeatureRange 1–493 y DetailedRange 494–837. Las copias y SHA-256 se conservan en `entradas/manifest.json`. El contexto incluye los enlaces internos existentes incorporados por el protocolo y el texto extraído de la guía original de doce páginas, cuya huella también consta en el manifiesto.

Las ocho referencias web se descargaron como HTML con respuesta HTTP 200 y se conservaron con huellas en `fuentes_web/manifest.json`. Los archivos `.txt` son extracciones legibles del texto HTML, con navegación, scripts y estilos omitidos. Se conserva el HTML original para comprobar la extracción. Los revisores deberán declarar qué fuentes y secciones realmente consultaron.

## Protocolo

1. Etapa 5: Zoom Out e Inventive Catalyst, contexto nuevo y trabajo en paralelo.
2. Etapa 6: Comprehension, instancia directa que lee solo el diseño y conserva sus paráfrasis.
3. Etapa 7: Design, Structural y Style sobre FeatureRange, en paralelo.
4. Etapa 8: Zoom Out sobre el documento completo y el reporte de etapa 5.
5. Etapa 9: Implementation Readiness, Codebase Details y Style sobre DetailedRange, en paralelo.

Los revisores son de solo lectura y se lanzan con `fork_turns: "none"`. La exclusión de instrucciones del host no está verificada. No se comparten hallazgos entre revisores de una misma etapa. La etapa 8 recibe el reporte de etapa 5 por exigencia del protocolo. Una instancia fallida se reintenta una vez; si vuelve a fallar se registra `not run`, nunca como revisión limpia.

No se editará el diseño mientras transcurren las etapas. Los reportes se escribirán después de recibir resultados nativos reales. Un reporte conceptual anterior no sustituye ninguna de estas cinco etapas. No se ha ejecutado código del sistema ni se han realizado sus pruebas por preparar esta revisión.
