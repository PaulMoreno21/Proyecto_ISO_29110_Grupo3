# Revisión conceptual Goldfish — ISO-Guía 29110

Autor del proyecto: Paul Moreno, según configuración Git; identidad académica y equipo pendientes de confirmar. Fecha: 2026-12-12. Síntesis asistida por IA, compilada por `/root/goldfish_synthesis`.

**Estado: revisión conceptual completada; recomendaciones no aprobadas como decisiones del autor.** No se creó código ni se avanzó a diseño formal. La ausencia de implementación y de pruebas ejecutadas es coherente con esta fase.

## Alcance y evidencia de ejecución

Target: [06_hipotesis_para_revision.md](../06_hipotesis_para_revision.md), completo. Entradas explícitas adicionales, leídas completas por cada revisor: [04_reglas_calculo_propuestas.md](../04_reglas_calculo_propuestas.md), [01_matriz_trazabilidad.md](../01_matriz_trazabilidad.md) y [05_fuentes_normativas_iniciales.md](../05_fuentes_normativas_iniciales.md). Estándar externo: `C:/Users/Admin/.codex/plugins/cache/egm/egm/0.2.0/resources/document_standards/heilmeier-standard.md`, aplicado proporcionalmente al concepto. No se verificaron de nuevo las fuentes web ni se consultó el PDF original en esta ronda; se evaluaron los documentos explícitos.

El sintetizador confirmó la existencia de las siete personas, los cuatro documentos y el estándar antes de delegar. Cada revisor nativo recibió únicamente su rol, las rutas explícitas y las condiciones de evaluación; confirmó lectura completa de sus seis archivos. Los reportes enlazados conservan íntegramente las respuestas finales recibidas y su origen real. El agente principal conservó copias de las [entradas revisadas](entradas/) y un [manifiesto SHA-256](entradas/manifest.json) antes de correcciones posteriores; confirmó que los originales no cambiaron durante las siete revisiones.

Límite de concurrencia global: cuatro agentes activos, incluyendo raíz y sintetizador. Se ejecutaron rondas de **dos, dos, dos y un revisor**, sin transmitir hallazgos de una lente a otra. No fueron siete revisores simultáneos. Todos fueron iniciados con `fork_turns: "none"`: esto aísla la conversación heredada; la exclusión de instrucciones del host **no está verificada**. Los revisores declararon no consultar historial, memoria ni otros archivos. No hubo fallos, reintentos ni lentes `not run`.

| Lente | Agente nativo / ronda | Estado | Hallazgos brutos | Reporte completo |
| --- | --- | --- | --- | --- |
| egm-design | /root/goldfish_synthesis/design_brainstormer / 1 | completed | 6 Major, 1 Nit | [Reporte](revisiones/egm-design.md) |
| egm-codebase-details | /root/goldfish_synthesis/codebase_brainstormer / 1 | completed | 3 Major, 1 Nit | [Reporte](revisiones/egm-codebase-details.md) |
| egm-zoom-out | /root/goldfish_synthesis/zoom_brainstormer / 2 | completed | 2 Major, 2 Nit | [Reporte](revisiones/egm-zoom-out.md) |
| egm-comprehension | /root/goldfish_synthesis/comprehension_brainstormer / 2 | completed | 5 Major, 2 Nit | [Reporte](revisiones/egm-comprehension.md) |
| egm-implementation-readiness | /root/goldfish_synthesis/readiness_brainstormer / 3 | completed | 5 Major | [Reporte](revisiones/egm-implementation-readiness.md) |
| egm-structural | /root/goldfish_synthesis/structural_brainstormer / 3 | completed | 5 Major, 2 Nit | [Reporte](revisiones/egm-structural.md) |
| egm-inventive-catalyst | /root/goldfish_synthesis/inventive_brainstormer / 4 | completed | 2 Major, 1 Nit | [Reporte](revisiones/egm-inventive-catalyst.md) |

Resultado bruto: **0 Blocker, 28 Major, 9 Nit**. Tras agrupar solapamientos: **0 Blocker, 11 Major y 3 Nit**. Se conserva la severidad mayor reportada en cada grupo; el desacuerdo menor sobre valor y práctica actual se explicita en M9. Los conteos no constituyen votación ni prueba de corrección.

## Hallazgos deduplicados

No se identificó un Blocker para continuar la síntesis conceptual. Esto no acredita viabilidad completa, cumplimiento de la rúbrica, cobertura normativa exhaustiva ni aprobación del diseño.

### M1 — Capacidad, coste e hitos de las tres semanas — Major

**Origen:** design 1–2; zoom-out 1; comprehension 4; implementation-readiness 5; structural 4; inventive-catalyst 1.  
**Referencias:** `06`, Hipótesis, Alcance confirmado y Cuestiones; `01`, Entregables y Restricciones transversales.

La duración está acordada, pero faltan dedicación disponible, reparto de esfuerzo editorial/técnico/documental, recursos para fuentes y puntos intermedios de control. La exposición de tres personas no prueba capacidad disponible de construcción. El riesgo puede descubrirse demasiado tarde.

**Mitigación propuesta:** estimar rangos de horas y costes, con supuestos y disponibilidad humana por confirmar; incluir reserva y dependencias. Proponer hitos de cobertura/fuentes, recorrido integrado y entrega verificada. Reutilizar la matriz como aceptación. Si los recursos no alcanzan, exponer la diferencia para decisión, sin reducir unilateralmente requisitos ni inventar disponibilidad.

### M2 — Acceso al Perfil Básico 2011 y cobertura normativa — Major

**Origen:** design 3; zoom-out 2; comprehension 5; implementation-readiness 5; structural 5; inventive-catalyst 2.  
**Referencias:** `05`, Pendiente principal de investigación y Criterios para completar el contenido; `01`, RF-06 y Tabla 6; `06`, Cuestiones.

La falta del texto completo ya está reconocida. Impide afirmar todas las tareas de 2011 y estimar con confianza su trabajo editorial. Los trece mínimos académicos no sustituyen el inventario completo. La cobertura de normas evaluadas tampoco mide completitud de tareas.

**Mitigación propuesta:** hito temprano de acceso autorizado y correspondencia tarea–ítem–fuente, responsable por confirmar y criterio de cierre. Distinguir contenido provisional/verificado; comunicar la cobertura pendiente en ficha, evaluación y exportación. Si persiste, registrar la limitación y llevarla a resolución académica real. No sustituir 2011 por 2025 ni reconstruir tareas desde el catálogo. Esto condiciona la aceptación de RF-06, no obliga a detener toda la preparación.

### M3 — Identidad, edición, revisión y archivado — Major

**Origen:** implementation-readiness 1; structural 1; parte de design 5.  
**Referencias:** `06`, Cuestiones, primer párrafo; `04`, Agregación y comparación; `05`, Diferencias; `01`, RF-14 y RF-15.

No están diferenciadas conceptualmente la parte estable, su edición oficial y la revisión de su lista propia. Un cambio de ítems, sucesora o archivado puede alterar interpretación histórica, cobertura y selección de la evaluación actual.

**Mitigación propuesta:** preservar la identidad y el contexto exactos usados por cada evaluación; definir qué cambios crean revisión y qué entra en el tablero tras archivar. Mantener la línea base académica separada de sucesoras. **Examen previsto:** dos evaluaciones, modificación de catálogo y archivado, explicando historial y agregado resultantes. No se decide todavía un esquema de datos.

### M4 — Ciclo de vida histórico de evidencias — Major

**Origen:** implementation-readiness 2; structural 2; design 5.  
**Referencias:** `04`, Orden de clasificación; `01`, RF-08, RF-10 y RF-14; `06`, Cuestiones.

El estado «Conforme» depende de evidencia registrada. Sustituir, retirar o perder acceso a archivos/enlaces puede cambiar el significado del estado histórico aunque las respuestas permanezcan.

**Mitigación propuesta:** conservar asociaciones y referencias documentales utilizadas y definir reemplazo, retiro y representación de inaccesibilidad. Separar existencia registrada, disponibilidad actual y suficiencia humana. Un enlace no garantiza preservar contenido externo. **Examen previsto:** evaluación al 100 %, evidencia añadida y luego reemplazada, contrastando historial, consulta actual e informe previo.

### M5 — Recuperación coherente y reversión — Major

**Origen:** codebase-details 3; implementation-readiness 3; design 5.  
**Referencias:** `01`, RNF-02, RNF-06, RF-08 y Tabla 7 GP.2; `06`, Hipótesis y Alcance.

Reiniciar verifica persistencia, pero no restauración conjunta de SQLite y archivos. Respaldar el repositorio no respalda necesariamente datos/evidencias. Una actualización fallida requiere una combinación compatible de aplicación, datos y adjuntos.

**Mitigación propuesta:** resultado esperado de recuperación documentada, con alcance y responsabilidad por concretar; antes de actualizar datos existentes, prever respaldo y reversión compatibles. **Examen final propuesto:** restaurar una copia coherente en entorno limpio y abrir una evaluación con evidencia. No se exigen servicios adicionales.

### M6 — Reproducción de resultados e informes — Major

**Origen:** codebase-details 1; implementation-readiness 4.  
**Referencias:** `04`, Precisión y Agregación y comparación; `01`, RF-09–11, RF-13–14.

Versionar ítems no basta para explicar discrepancias entre tablero, exportación e historial o reproducir un reporte si cambia en el futuro una regla aprobada.

**Mitigación propuesta:** poder recuperar organización, evaluaciones incluidas, revisiones, filtros, conteos, momento de generación y versión de reglas aplicada. No es preciso exhibir todo en cada pantalla. Toda futura corrección debe acordar si recalcula lo anterior y cómo se comunica. **Examen:** reconstruir el resultado de un reporte y explicar comparaciones con denominadores distintos. No se cambia ahora ninguna regla.

### M7 — Diagnóstico de operaciones y fallos — Major

**Origen:** codebase-details 2.  
**Referencias:** `01`, RF-07, RF-08, RF-13, RF-15 y RNF-03; `06`, Alcance y Cuestiones.

No se define todavía cómo investigar fallos de guardado, cargas, exportaciones o denegaciones. El historial de evaluaciones no equivale a un registro de diagnóstico.

**Mitigación propuesta:** registro local proporcional de momento, operación, identificador, actor cuando corresponda, entidad y resultado; causas técnicas consultables por administrador. Omitir contraseñas, secretos y contenido innecesario. Comunicar fallos de guardado de forma clara y relacionarlos con el registro. No se justifica observabilidad distribuida.

### M8 — Volumen y límites de almacenamiento — Major

**Origen:** design 4.  
**Referencias:** `01`, RF-08, RF-11, RF-13, RNF-02 y RNF-04; `06`, Hipótesis y Alcance.

Faltan usuarios/operaciones simultáneas esperadas, organizaciones, evaluaciones, ítems y volumen de adjuntos para evaluar las mediciones de dos segundos y el consumo de almacenamiento.

**Mitigación propuesta:** escenario académico y escenario de prueba mayor, ambos explícitos; tamaños/cantidades de archivos y conservación por concretar. Ensayar carga con escritura o exportación representativa. Esto permite comprobar las tecnologías aprobadas, sin sustituirlas ni inventar cargas de producción.

### M9 — Procedimiento actual, usuarios y beneficio observable — Major

**Origen:** design 6 y comprehension 1 (Major); zoom-out 3, structural 6 e inventive-catalyst 3 (Nit); observación Heilmeier de implementation-readiness.  
**Referencias:** `06`, Hipótesis y Alternativas; `01`, Cobertura por módulo y Rúbrica.

Se entiende qué se construirá y su finalidad académica; no cómo trabaja hoy el equipo ni qué fricción concreta mejorará para cada rol. Las lentes discrepan sobre severidad, no sobre la ausencia. Se conserva Major por afectar la justificación del concepto.

**Mitigación propuesta:** describir hechos disponibles del proceso actual; donde no existan, declarar hipótesis para validación humana. Beneficio esperado, todavía no medido: localizar edición/fuente, reconstruir resultados y conservar una evaluación interpretable. No inventar hojas de cálculo actuales, ahorro de tiempo ni motivos de selección tecnológica.

### M10 — Contexto de evaluación y primer uso — Major

**Origen:** comprehension 2–3.  
**Referencias:** `01`, RF-05, RF-06, M4 y RNF-01; `04`, Orden de clasificación; `06`, Alcance y Cuestiones.

La relación entre perfil objetivo, selección de norma y evaluación queda implícita. El marcado de máximo dos clics empieza con contexto ya preparado y no valora cómo llega un usuario nuevo ni si reconoce el guardado.

**Mitigación propuesta:** escenario breve que muestre organización, norma, edición y evaluación activas, selección de nueva/existente y reconocimiento del contenido. Mantener la medida de clics aprobada y proponer una prueba de primer uso separada, confirmación de guardado y aviso de evidencia pendiente. Interfaz y modelo siguen abiertos.

### M11 — Extensibilidad transversal de estructuras — Major

**Origen:** structural 3.  
**Referencias:** `01`, RF-06, M7 y Restricciones; `04`, Agregación y comparación; `06`, Alcance.

Si mapa, listas, gráficos y exportación suponen siempre GP/IS o profundidad fija, agregar familias requerirá cambiar código.

**Mitigación propuesta:** representar estructura editorial/etiquetas en datos y consumirla coherentemente en los módulos. Delimitar extensión a contenido compatible con las reglas vigentes, sin prometer fórmulas futuras automáticas. **Examen:** nueva familia con apartados sin GP/IS, navegación, cálculo y exportación.

### N1 — Ensayo de rendimiento comparable — Nit

**Origen:** codebase-details 4. **Referencia:** `01`, RNF-04.  
Definir inicio/fin de carga, repeticiones y errores; conservar tiempos individuales, equipo, entorno y volumen. La matriz ya contempla parte del contexto. No implica monitorización permanente.

### N2 — Rótulos de aprobación inconsistentes — Nit

**Origen:** design 7; zoom-out 4; comprehension 7; structural 7. **Referencias:** `06`, «Reglas propuestas para confirmar»; `04`, título y Aprobación; `01`, RF-09.  
Proponer actualización editorial para distinguir reglas confirmadas, diseño pendiente y recomendaciones nuevas. No reabrir denominador/agregación ni sustituir aprobación existente. Los originales de entrada se mantienen intactos en esta entrega.

### N3 — Glosario inicial — Nit

**Origen:** comprehension 6. **Referencias:** `04`, Fórmula y dominio; `01`, RF-07 y Tabla 7.  
Explicar C, P, NC, NA, GP e IS junto a sus primeras apariciones y distinguir sin respuesta de NC/NA. No se cambia el dominio de respuestas.

## Heilmeier y resultado de la lente inventiva

| Pregunta | Estado conceptual tras revisión |
| --- | --- |
| Objetivo | Comprensible; consulta, autoevaluación y reportes académicos trazables. |
| Práctica actual y límites | Desconocidos en los documentos; M9 queda pendiente, sin inventar hechos. |
| Enfoque y fundamento | Integrar contenido, respuestas y evidencia con cálculo coherente es una hipótesis comprobable; no innovación demostrada. |
| Impacto | Finalidad académica explícita; beneficio operativo por validar, M9. |
| Riesgos | Reconocidos y ampliados por M1–M11; sin Blocker conceptual. |
| Coste | No cuantificado; M1 y M8 siguen abiertos. |
| Tiempo | Tres semanas confirmadas; capacidad e hitos por acordar. |
| Exámenes | Matriz y casos de cálculo previstos; añadir controles intermedios y escenarios señalados. |

Inventive-catalyst no detectó un falso compromiso. Responder rápido y exigir documentación ya se separan mediante «Pendiente de evidencias»; edición académica y sucesora se conservan separadas. Propuso opcionalmente **segmentación del trabajo** y **acción preliminar** sobre fuentes/instalación, con costes secundarios de coordinación e investigación temprana. No es una arquitectura elegida.

Resultado final ideal, todavía aspiracional: una aplicación con el catálogo editable conserva la versión evaluada; el marcado rápido comunica evidencia pendiente; tablero e informe usan las mismas reglas; los entregables derivan de registros auténticos y las dependencias humanas/editoriales permanecen visibles.

## Decisiones conservadas y asuntos abiertos

Se conservan Node.js, SQLite, Docker Compose, tres semanas, M1–M7, RF-01–15, RNF-01–07, siete entregables, tres capas y extensión de familias sin código. Se conserva íntegramente `04`: T total, estados especiales, intervalos exactos, evidencia para Conforme, agregación por conteos, última evaluación por norma activa y coberturas separadas.

La asignación de organizaciones y la matriz administrador/evaluador/consultor, las bibliotecas, sesiones, esquema y pantallas siguen pendientes de diseño; esta ronda no las eligió. Las recomendaciones M1–M11 y N1–N3 son insumos para decidir, **no cambios aprobados**. No se atribuyen motivos de rechazo al autor sobre alternativas tecnológicas.

La revisión queda entregada junto con [concepts_brief.md](../../concepts_brief.md). No se avanzó a egm-draft, código, commits ni publicación.

