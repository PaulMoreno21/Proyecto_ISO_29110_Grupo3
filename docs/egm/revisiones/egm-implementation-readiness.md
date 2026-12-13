# Reporte nativo egm-implementation-readiness

Origen: respuesta final real del agente `/root/goldfish_synthesis/readiness_brainstormer`, recibido el 2026-12-12. Rutas de persona y estándar relativas a C:/Users/Admin/.codex/plugins/cache/egm/egm/0.2.0/. Se conserva íntegro a continuación.

**Revisor:** Implementation Readiness Goldfish — `/root/goldfish_synthesis/readiness_brainstormer`.  
**Modo:** BRAINSTORM. Revisión conceptual, exclusivamente de lectura.

Leí íntegramente los seis archivos autorizados:

- `agents/implementation_readiness.md`.
- `resources/document_standards/heilmeier-standard.md`.
- `docs/06_hipotesis_para_revision.md`.
- `docs/04_reglas_calculo_propuestas.md`.
- `docs/01_matriz_trazabilidad.md`.
- `docs/05_fuentes_normativas_iniciales.md`.

No consulté historial, memoria ni otros archivos; no modifiqué archivos. Los siguientes puntos son **propuestas de mitigación no aprobadas**.

La hipótesis tiene alcance identificable, restricciones tecnológicas acordadas, criterios de aceptación detallados y una advertencia correcta sobre la conservación del contenido evaluado. No encuentro un Blocker conceptual desde migración y compatibilidad. Sí encuentro riesgos Major que conviene convertir en compromisos del próximo documento conceptual antes del diseño.

1. **Major — Migración y compatibilidad: identidad de la norma frente a sus revisiones.**  
   **Referencia:** `06_hipotesis_para_revision.md`, «Cuestiones que la revisión deberá cuestionar»; `04_reglas_calculo_propuestas.md`, «Agregación y comparación»; `05_fuentes_normativas_iniciales.md`, «Diferencias que debe explicar el sistema».  
   **Riesgo:** se exige conservar versiones y utilizar únicamente la evaluación más reciente de cada norma activa, pero no se distingue todavía la identidad estable de una parte, su edición oficial y la revisión de su lista propia. La introducción de una sucesora, el cambio de ítems o la desactivación de una norma podrían sustituir inadvertidamente la referencia académica o cambiar qué evaluación aparece en el agregado.  
   **Mitigación propuesta:** declarar conceptualmente esas tres identidades y exigir que cada evaluación conserve su vínculo con la edición y lista utilizadas. La futura política de activación, sustitución y archivado deberá explicar sus efectos sobre las evaluaciones existentes y el tablero actual, preservando la línea base académica. Esto desarrolla las reglas confirmadas; no cambia la fórmula ni el criterio de evaluación más reciente.

2. **Major — Migración y compatibilidad: evidencia histórica incompleta.**  
   **Referencia:** `06_hipotesis_para_revision.md`, «Cuestiones que la revisión deberá cuestionar»; `01_matriz_trazabilidad.md`, RF-08, RF-14 y RF-15; `04_reglas_calculo_propuestas.md`, «Orden de clasificación».  
   **Riesgo:** conservar respuestas y contenido evaluado no garantiza por sí solo conservar las evidencias que sustentaban el estado histórico. Reemplazar o eliminar un archivo, modificar una referencia o retirar su asociación podría cambiar retrospectivamente la condición documental de «Conforme». Un enlace externo también puede dejar de funcionar.  
   **Mitigación propuesta:** incluir como compromiso la conservación trazable de las referencias y asociaciones de evidencia utilizadas en cada evaluación histórica. El diseño deberá precisar qué cambios se permiten, cómo se registra un retiro y cómo se muestra una evidencia ya inaccesible. Distinguir existencia registrada de disponibilidad actual y suficiencia humana, sin prometer preservar el contenido de sitios externos.

3. **Major — Despliegue y reversión: persistencia conjunta de base de datos y archivos.**  
   **Referencia:** `06_hipotesis_para_revision.md`, «Hipótesis» y «Alcance confirmado»; `01_matriz_trazabilidad.md`, RNF-02, RNF-06 y RF-08.  
   **Riesgo:** Docker Compose con datos persistentes y un ensayo de reinicio no cubren todavía restauración ni reversión tras una actualización fallida. Si las respuestas y los archivos adjuntos se recuperan de momentos diferentes, pueden quedar referencias sin archivo o evidencias sin evaluación asociada. No hay datos heredados que migrar actualmente; el riesgo comienza cuando se registran las primeras evaluaciones.  
   **Mitigación propuesta:** incorporar al alcance conceptual una recuperación coherente del conjunto de datos y evidencias. Antes de cualquier actualización con datos existentes, el diseño deberá definir respaldo, comprobación de restauración y tratamiento de cambios de estructura. Una reversión deberá recuperar una combinación compatible de aplicación, datos y archivos. No requiere elegir herramientas adicionales.

4. **Major — Compatibilidad de resultados: reproducibilidad del cálculo histórico.**  
   **Referencia:** `04_reglas_calculo_propuestas.md`, «Precisión» y «Agregación y comparación»; `01_matriz_trazabilidad.md`, RF-09, RF-10, RF-13 y RF-14.  
   **Riesgo:** las reglas actuales están bien definidas y aprobadas, pero conservar únicamente respuestas e ítems dejaría ambigua la reproducción de reportes si posteriormente se aprueba una corrección del cálculo o clasificador. El mismo registro podría producir otro resultado sin que cambie la evaluación original.  
   **Mitigación propuesta:** establecer el compromiso de identificar la regla de cálculo aplicada y preservar el contexto necesario para reproducir los resultados emitidos. Cualquier cambio futuro deberá acordar explícitamente si recalcula resultados previos y cómo lo comunica. No propongo alterar ninguna regla aprobada ahora.

5. **Major — Heilmeier proporcional: viabilidad del plazo sin estimación de recursos.**  
   **Referencia:** `06_hipotesis_para_revision.md`, «Hipótesis», «Alcance confirmado» y «Cuestiones que la revisión deberá cuestionar»; `01_matriz_trazabilidad.md`, «Entregables» y «Restricciones transversales».  
   **Riesgo:** el plazo de tres semanas está confirmado, pero no se presenta una estimación de dedicación del equipo, disponibilidad para validaciones ni esfuerzo para obtener el texto completo pendiente. Esto deja sin respuesta suficiente la pregunta de costo de Heilmeier y dificulta juzgar si caben desarrollo, contenido, pruebas, manuales y participación humana. El acceso al Perfil Básico 2011 es una dependencia explícita de cobertura, no una tarea editorial menor.  
   **Mitigación propuesta:** añadir al siguiente documento conceptual un presupuesto aproximado de horas por actividad, disponibilidad humana por confirmar y puntos de control dentro de las tres semanas. Identificar cuándo debe resolverse el acceso a la fuente y qué limitación se declarará si no se obtiene. No hace falta un cronograma de implementación ni cambiar el alcance aprobado para exponer esta incertidumbre.

**Aplicación proporcional de Heilmeier:** objetivos, enfoque, alcance, riesgos y exámenes finales tienen sustento en el conjunto leído. El impacto está implícito en la evaluación académica trazable; convendría expresarlo en una frase sin jerga. La práctica actual y su limitación no están descritas explícitamente: puede completarse con una descripción verificada del proceso de partida, sin inventar que el equipo utiliza hojas de cálculo u otro método. El costo requiere el tratamiento del hallazgo 5; las tres semanas necesitan puntos de control para funcionar como criterio verificable.

La ausencia de código, esquemas detallados, bibliotecas elegidas o pruebas ejecutadas es coherente con esta fase y **no se considera defecto**.
