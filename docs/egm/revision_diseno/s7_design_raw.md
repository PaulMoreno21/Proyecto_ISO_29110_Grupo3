# Resultado nativo Stage 7 — Design Critic

Origen: respuesta final real de `/root/design_s7_design`, obtenida en el reintento único tras un fallo de cuota. Se conserva íntegra a continuación.

**Stage 7 — Design Critic Goldfish · Mode REVIEW · single-pass**

Identidad: `/root/design_s7_design`, lente `design_critic`. Revisión documental de arquitectura, riesgos, alternativas e integridad funcional. Resultado: **0 Blocker, 1 Major, 1 Nit**.

Leí completas la persona `agents/design_critic.md`, el estándar `resources/document_standards/feature-spec-standard.md` y las líneas **1–493** de `docs/designs/iso-guia-29110.md`. No evalué el Detailed Implementation Plan ni consulté el snapshot 01 del target completo.

Contexto consultado: manifiesto de entradas; snapshots **02–06 completos** —brief, matriz, reglas de cálculo, conciliación y revisión conceptual previa autorizada— y `guia_actividad_texto.txt`, **doce páginas completas**. No consulté memoria, historial ni reportes nuevos de otras lentes. No escribí archivos, implementé código, compilé ni ejecuté pruebas.

Del manifiesto de fuentes web consulté exclusivamente las copias locales autorizadas:

- `01.txt`: texto completo sobre motores de plantillas, configuración de vistas y `res.render`.
- `02.txt`: texto completo; especialmente «Start From Scratch», enrutamiento y acceso a datos.
- `03.txt`: estabilidad de `node:sqlite`, `DatabaseSync`, ejecución síncrona, `timeout`, sentencias preparadas y `sqlite.backup`.
- `04.txt`: `MemoryStore`, cookies seguras y proxy, `resave`, `touch`, regeneración y destrucción de sesión.
- `05.txt`: recomendaciones generales y sección `scrypt`, con costes CPU/memoria.
- `06.txt`: `crypto.scrypt`, `maxmem` y referencias a efectos del threadpool.
- `07.txt`: creación del documento, salida mediante streams, `pipe`/`end`, fuentes y almacenamiento de páginas en memoria.
- `08.txt`: introducción de la API de respaldo, copia tradicional y sus límites, instantánea de destino y fragmentos sobre bloqueo/progreso.

No consulté web adicional ni necesité comprobar el HTML original.

**S7-D-1 — Major — Falta un presupuesto global de almacenamiento y una política ante agotamiento**

**Secciones:** «Ciclo de evaluación y conservación de evidencias», «Docker, datos y recuperación» y «Volumen, rendimiento y diagnósticos propuestos».

**Citas verificables del target:**

- Línea 327: «hasta 10 MiB por archivo y cinco evidencias por respuesta».
- Línea 331: «La administración ordinaria no eliminará historial».
- Línea 392: «un directorio persistente de datos que contenga la base, sus archivos auxiliares, evidencias y metadatos necesarios».
- Línea 402: «doscientas evaluaciones, hasta trescientos ítems por evaluación».

Los límites individuales no limitan el consumo acumulado del servicio. Con archivos distintos, el escenario ampliado permite **200 × 300 × 5 × 10 MiB = 3.000.000 MiB, aproximadamente 2,86 TiB**, sin contar base, copias históricas, temporales ni respaldos. No afirmo que sea el volumen esperado: demuestra que el escenario descrito no proporciona un límite operativo de almacenamiento.

**Riesgo:** un usuario autorizado puede agotar el mismo volumen utilizado por SQLite y las sesiones. El efecto deja de estar limitado a rechazar una evidencia: puede impedir guardar respuestas, iniciar sesión o producir el respaldo coherente previsto. Conservar historia sin un presupuesto global hace crecer esta exposición durante la reutilización en otros proyectos.

**Mitigación:** definir en el diseño una capacidad inicial y un volumen representativo de adjuntos; una cuota global y, si corresponde, por ámbito; una reserva para base, temporales y operación; y el comportamiento cuando se alcanza el umbral. Rechazar nuevas cargas antes de comprometer esa reserva y comunicar la causa. Establecer una política administrada para archivos huérfanos que preserve toda referencia histórica requerida. Dimensionar también el destino del respaldo y su espacio temporal. Esto mantiene SQLite, Docker Compose y el historial aprobados; no requiere añadir servicios.

**S7-D-2 — Nit — El texto conserva decisiones técnicas como futuras después de declararlas resueltas**

**Secciones:** «Overview — Visión general», «Open Questions» y «Restricciones y responsabilidades confirmadas».

**Citas verificables del target:**

- Línea 18: «las bibliotecas, la estructura concreta de componentes y el modelo se acordarán durante la sección técnica».
- Línea 76: «Las decisiones de arquitectura tratadas durante el diseño están resueltas».
- Línea 99: «las interfaces concretas y el modelo definitivo se completarán en esta sección».

La sección técnica posterior del mismo rango ya presenta Express/EJS, `node:sqlite`, sesiones persistentes, componentes y modelo lógico. La redacción prospectiva conserva el estado de una elaboración por etapas dentro del documento definitivo.

**Riesgo:** un lector nuevo puede interpretar que partes sustanciales de la arquitectura siguen abiertas o que requieren otra selección, aunque las decisiones aprobadas ya estén expuestas.

**Mitigación:** actualizar esas frases para remitir a las decisiones y secciones existentes, dejando como pendientes únicamente las comprobaciones reales enumeradas en las líneas 78–83. No hace falta cambiar ninguna elección aprobada.

El diseño aborda el problema, objetivos, límites, capas, flujos, alternativas y sus costes, aislamiento, historia, seguridad y recuperación con suficiente contexto para entender la solución propuesta. La dependencia del texto completo del Básico 2011 está declarada y condiciona correctamente la aceptación del contenido; su ausencia no se presenta como cobertura conseguida. Tampoco considero defectos la ausencia de código ni las pruebas todavía no ejecutadas. La principal brecha arquitectónica identificada es el control acumulado del almacenamiento.
