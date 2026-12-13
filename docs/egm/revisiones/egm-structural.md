# Reporte nativo egm-structural

Origen: respuesta final real del agente `/root/goldfish_synthesis/structural_brainstormer`, recibido el 2026-12-12. Se conserva íntegro a continuación.

Revisor: **Structural Goldfish — egm-structural-Brainstormer**, id `/root/goldfish_synthesis/structural_brainstormer`. Modo: **BRAINSTORM**. Revisión estrictamente de lectura; no modifiqué archivos.

Leí completos estos seis archivos:

- `C:/Users/Admin/.codex/plugins/cache/egm/egm/0.2.0/agents/structural.md`
- `C:/Users/Admin/.codex/plugins/cache/egm/egm/0.2.0/resources/document_standards/heilmeier-standard.md`
- `docs/06_hipotesis_para_revision.md`
- `docs/04_reglas_calculo_propuestas.md`
- `docs/01_matriz_trazabilidad.md`
- `docs/05_fuentes_normativas_iniciales.md`

Apliqué Heilmeier a una hipótesis conceptual. No considero defectos la ausencia de código o pruebas ejecutadas ni exijo resolver ahora todos los detalles del diseño. Las mitigaciones siguientes son **propuestas para discutir; no decisiones aprobadas**. No propongo tecnologías nuevas ni cambios en las reglas de cálculo confirmadas.

**Resultado:** no encuentro un Blocker para continuar la síntesis conceptual. Encuentro cinco riesgos Major de mantenibilidad y dos ajustes Nit. Varios riesgos ya están reconocidos por el documento: el trabajo pendiente consiste en convertirlos en compromisos verificables para el diseño.

1. **Major — Versionado y archivado necesitan una frontera conceptual explícita.**  
   **Dimensión:** deuda técnica y mantenibilidad.  
   **Referencias:** `06_hipotesis_para_revision.md`, «Cuestiones que la revisión deberá cuestionar», primer párrafo; `04_reglas_calculo_propuestas.md`, «Agregación y comparación»; `01_matriz_trazabilidad.md`, RF-14 y RF-15.  
   Se exige conservar respuestas y contenido, pero todavía no se establece qué cambios crean una nueva revisión ni cómo se relacionan las revisiones con la identidad de una norma. Sin esa distinción, editar el catálogo, archivar una norma o cambiar sus ítems puede afectar simultáneamente historial, selección de la evaluación más reciente, cobertura y comparación. La conservación de ítems por sí sola tampoco garantiza conservar el significado de sus apartados o evidencias.  
   **Mitigación propuesta:** llevar al diseño un principio de conservación de identidad y contexto: cada evaluación identifica inequívocamente la revisión del contenido utilizado; los cambios posteriores no alteran su interpretación; el archivado no elimina registros referenciados. Precisar después qué componentes se preservan y qué cambios originan revisión.  
   **Examen previsto:** explicar el resultado esperado de crear dos evaluaciones, modificar el catálogo y archivar la norma, mostrando qué permanece consultable y qué entra en el tablero actual. No requiere ejecutar código en esta fase.

2. **Major — El resultado depende también del ciclo de vida de las evidencias.**  
   **Dimensión:** deuda técnica y mantenibilidad.  
   **Referencias:** `04_reglas_calculo_propuestas.md`, «Orden de clasificación»; `01_matriz_trazabilidad.md`, RF-08, RF-10 y RF-14.  
   La condición aprobada de «Conforme» depende de evidencia registrada para cada C. Por ello, sustituir, borrar o perder acceso a una evidencia puede modificar el estado aunque las respuestas no cambien. El concepto preserva respuestas y contenido, pero no enuncia todavía cómo conservar el vínculo documental que justificaba un estado histórico. Esto puede producir discrepancias entre historial, tablero y un reporte ya generado.  
   **Mitigación propuesta:** incluir expresamente las referencias de evidencia y su relación con las respuestas dentro del contexto histórico que deba conservarse. Definir posteriormente qué ocurre al sustituir o retirar una evidencia y cómo se representa en consultas históricas. Mantener la distinción aprobada entre existencia documental y suficiencia revisada por una persona.  
   **Examen previsto:** describir un caso de evaluación con 100 % que recibe evidencia y luego cambia esa evidencia, contrastando consulta actual, historial y reporte.

3. **Major — La extensibilidad puede quedar acoplada a la estructura de una familia.**  
   **Dimensión:** deuda técnica y mantenibilidad.  
   **Referencias:** `06_hipotesis_para_revision.md`, «Alcance confirmado»; `01_matriz_trazabilidad.md`, RF-06, M7 y «Restricciones transversales»; `04_reglas_calculo_propuestas.md`, «Agregación y comparación», primer párrafo.  
   El objetivo de incorporar familias sin modificar código convive con partes organizadas por proceso, actividad y tarea, y otras organizadas por apartados. Si navegación, indicadores o exportación presuponen GP/IS o una profundidad fija, cada nueva familia trasladará cambios a varios módulos. El documento ya permite apartados cuando no hay procesos; falta elevar esa variabilidad a una condición transversal.  
   **Mitigación propuesta:** expresar en el concepto que la estructura editorial y sus etiquetas deben poder representarse como datos, y que presentación, evaluación y exportación deben consumir esa misma estructura. Delimitar la promesa: agregar contenido compatible con las reglas aprobadas; no prometer adaptación automática a cualquier fórmula futura.  
   **Examen previsto:** recorrido conceptual de una familia nueva con apartados sin GP/IS, manteniendo navegación, cálculo aprobado y exportación.

4. **Major — El plazo tiene duración, pero carece de capacidad y controles intermedios.**  
   **Dimensión:** deuda técnica y mantenibilidad; Heilmeier: costo, plazo y exámenes.  
   **Referencias:** `06_hipotesis_para_revision.md`, «Hipótesis», «Alcance confirmado» y último párrafo de «Cuestiones que la revisión deberá cuestionar»; `01_matriz_trazabilidad.md`, «Entregables» y «Restricciones transversales».  
   Las tres semanas están confirmadas y el riesgo de alcance se reconoce. Sin embargo, no hay una estimación conceptual de dedicación disponible, reparto del trabajo editorial/técnico, costo de acceso autorizado a fuentes ni hitos intermedios. Los siete entregables y las validaciones humanas comparten esa capacidad. El riesgo de mantenibilidad es resolver el apuro con lógica duplicada, documentación divergente y pendientes que solo conoce una persona.  
   **Mitigación propuesta:** completar una estimación inicial con supuestos y rangos, responsables por función y puntos de revisión durante las tres semanas. Incluir explícitamente trabajo editorial y actividades humanas pendientes. Si se detecta incompatibilidad, elevarla para acuerdo; no recortar unilateralmente el alcance aprobado.  
   **Exámenes propuestos:** revisión de cobertura documental y diseño; recorrido integrado de evaluación, tablero e historial; revisión final de instalación, exportación y entregables. Las fechas y criterios concretos siguen pendientes de acuerdo.

5. **Major — La fuente del Perfil Básico es una dependencia de contenido que puede provocar rehacer listas e historial.**  
   **Dimensión:** deuda técnica y mantenibilidad.  
   **Referencias:** `06_hipotesis_para_revision.md`, «Cuestiones que la revisión deberá cuestionar», tercer párrafo; `05_fuentes_normativas_iniciales.md`, «Criterios para completar el contenido» y «Pendiente principal de investigación»; `01_matriz_trazabilidad.md`, RF-06 y «Contenido de la Tabla 6».  
   Está correctamente declarado que no se ha obtenido y revisado el texto completo de 2011. Si los ítems provisionales se convierten en contenido estable antes de completar la correspondencia tarea–ítem, la revisión posterior puede obligar a reestructurar listas y generar diferencias de denominadores. No es un impedimento para sintetizar el concepto; sí impide afirmar cobertura exhaustiva de esas tareas.  
   **Mitigación propuesta:** tratar el inventario pendiente como una dependencia editorial con responsable, hito y criterio de cierre. Diferenciar contenido provisional del verificado y conservar la procedencia de cada ítem. Mantener las referencias académicas y sucesoras separadas conforme a lo ya acordado.  
   **Examen previsto:** correspondencia revisable tarea–ítem–fuente para la edición exigida antes de declarar completitud.

6. **Nit — La justificación de valor todavía depende demasiado de la lista de funciones.**  
   **Referencias:** `06_hipotesis_para_revision.md`, «Hipótesis» y «Alternativas consideradas»; Heilmeier: situación actual, enfoque e impacto.  
   Se entiende qué se construirá, pero no queda explícito cómo realiza hoy el equipo esta actividad, qué dificultad concreta tiene y qué mejora espera observar. La comparación de tecnologías no responde a esas preguntas.  
   **Mitigación propuesta:** añadir al futuro Concepts Brief unas frases sobre el proceso actual y su límite, verificándolas con el equipo. Explicar por qué reunir contenido, evidencias e indicadores ayuda al usuario. No atribuir hechos actuales no conocidos ni exigir una innovación científica.

7. **Nit — Algunos rótulos conservan un estado anterior a la aprobación de cálculo.**  
   **Referencias:** `06_hipotesis_para_revision.md`, «Reglas propuestas para confirmar»; `01_matriz_trazabilidad.md`, RF-09, «agregación y denominador sujetos a acuerdo»; `04_reglas_calculo_propuestas.md`, estado inicial y «Aprobación del usuario».  
   El cuerpo documenta la confirmación, pero el título y la fila RF-09 todavía presentan esas reglas como pendientes. Esto puede inducir a una sesión posterior a reabrir decisiones ya tomadas.  
   **Mitigación propuesta:** al actualizar los artefactos, distinguir de forma consistente «reglas confirmadas para revisión» de «diseño pendiente», conservando el registro de aprobación.

Los documentos ya ofrecen buenas bases para evitar deuda: cálculo único, separación del redondeo, conteos agregados, historial del contenido, controles en servidor y evidencias auténticas diferenciadas. La síntesis debería conservar esas decisiones y convertir los riesgos anteriores en condiciones de diseño y exámenes previstos, sin presentar las propuestas del revisor como acuerdos del usuario.
