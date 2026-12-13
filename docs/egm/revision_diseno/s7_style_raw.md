# Resultado nativo Stage 7 — Style

Origen: respuesta final real de `/root/design_s7_style`, obtenida en el reintento único tras un fallo de cuota. Se conserva íntegra a continuación.

Identidad: **Style Goldfish**, Stage 7 Critic, modo REVIEW, preset uninterrupted, revisión de una sola pasada. Leí completa la persona `agents/style.md`, sin estándar adicional. Revisé íntegramente el **FeatureRange 1–493** de `docs/designs/iso-guia-29110.md`. No consulté el plan desde la línea 494 ni el snapshot 01.

Contexto consultado: ambos manifiestos; snapshots 02–06 completos; `guia_actividad_texto.txt` completo. De las fuentes autorizadas, leí completos los textos 01–02 y extractos pertinentes de 03–08 sobre sincronía de SQLite, sesiones, parámetros de scrypt, generación PDF y respaldo. No consulté web adicional, memoria, historial ni nuevos reportes de otras lentes. No modifiqué archivos ni ejecuté código, compilación o pruebas.

Resultado: **0 Blocker, 0 Major, 4 Nit**.

**S7-T-1 — Nit — Referencias temporales desactualizadas**

Ámbito: Visión general, G-08 y restricciones técnicas; líneas 16, 18, 41 y 99.

Citas: «se decidirán en el plan técnico»; «las bibliotecas […] y el modelo se acordarán»; «El mecanismo concreto se decidirá».

El documento declara en las líneas 6 y 76 que esas decisiones están resueltas, y después presenta sus selecciones. Las formulaciones conservadas del proceso de redacción hacen que el lector dude de cuáles decisiones siguen pendientes.

Recomendación editorial: sustituir esos futuros por referencias al resultado vigente: «La organización de proyectos y los indicadores se definen en T-01», «Las bibliotecas y el modelo se describen en el plan técnico» y «El historial utiliza copia por evaluación, según T-03». Mantener como pendientes únicamente las comprobaciones que todavía requieren ejecución.

**S7-T-2 — Nit — Criterios de aceptación activos mezclados con alternativas no seleccionadas**

Ámbito: aceptación de T-01 y T-04; líneas 131 y 248.

Citas: «Para B, comprobar además […]» y «Si se elige B, probar además […]».

Ambos párrafos aparecen después de confirmar A como decisión. Aunque las tablas identifican correctamente las alternativas, la redacción condicional dentro de «Aceptación prevista» deja incierto si esas comprobaciones forman parte de la aceptación vigente.

Acción: **RELOCATE**.

Recomendación editorial: trasladar las comprobaciones de B a su descripción como antecedente, con el rótulo «Criterio que correspondería a la alternativa B». Dejar en los párrafos de aceptación solo los criterios aplicables a A. No requiere modificar ninguna decisión.

**S7-T-3 — Nit — Repetición de aclaraciones de atribución sin decisión adicional**

Ámbito: decisiones T-01–T-05 y alternativas consideradas; líneas 110, 167, 208, 246, 298, 438–450.

Citas: «sin atribuir un motivo de descarte al usuario»; «El usuario no declaró un motivo técnico para descartarla»; «No hay rechazos de mantenedores o decisiones docentes documentados».

Es útil distinguir la selección expresa del usuario del análisis técnico del autor. La misma aclaración se repite en cada decisión, en la introducción de alternativas y en dos filas consecutivas. La frase sobre mantenedores no modifica ningún criterio de implementación o aceptación.

Acción: **DROP** para las repeticiones y para la frase sobre mantenedores.

Recomendación editorial: conservar una sola declaración general, por ejemplo: «Las selecciones son decisiones expresas del usuario; los costes y límites son análisis del diseño». Mantener los mecanismos y consecuencias particulares de cada alternativa.

**S7-T-4 — Nit — Abreviaturas de respuestas sin definición local**

Ámbito: contenido histórico y modelo de datos; líneas 210, 218 y 347.

Citas: «dos C y tres NC»; «contar en T»; «C/P/NC/NA».

GP e IS se desarrollan al introducirse, pero las abreviaturas de respuesta y T aparecen sin una equivalencia explícita dentro del rango revisado. La línea 38 enumera los nombres completos y el documento 04 contiene las definiciones, aunque el lector debe inferir o consultar esa correspondencia para interpretar el ejemplo.

Recomendación editorial: añadir junto a la primera aparición «C: Cumple; P: Cumple parcialmente; NC: No cumple; NA: No aplica; T: total de ítems de la evaluación». Puede incorporarse en G-05 o antes del ejemplo de la línea 210.

Conservé como **KEEP**, sin reportarlas como defectos, las cautelas que afectan decisiones concretas de aceptación: cobertura pendiente del Básico 2011, pruebas humanas pendientes, validación real de Docker, suficiencia humana de evidencias y límites del ensayo de rendimiento. El rango distingue en general resultados esperados de pruebas ejecutadas; la ausencia de implementación es coherente con esta fase.
