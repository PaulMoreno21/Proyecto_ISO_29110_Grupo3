# Stage 7 — Critic Review

Modo uninterrupted, pasada única. Target `docs/designs/iso-guia-29110.md`, FeatureRange 1–493. Las tres instancias nativas fallaron inicialmente por cuota de uso, sin resultado de revisión. Se reintentaron una vez y las tres devolvieron reportes completos: ninguna quedó `not run`.

| Lente | Agente | Estado final | Resultado bruto |
| --- | --- | --- | --- |
| Design Critic | /root/design_s7_design | completed, retry 1 | 0 Blocker, 1 Major, 1 Nit. |
| Structural | /root/design_s7_structural | completed, retry 1 | 0 Blocker, 0 Major, 1 Nit. |
| Style | /root/design_s7_style | completed, retry 1 | 0 Blocker, 0 Major, 4 Nit. |

Resultados originales: [Design](s7_design_raw.md), [Structural](s7_structural_raw.md) y [Style](s7_style_raw.md). Las tres confirmaron lectura completa de persona, estándar cuando correspondía y rango, y declararon contexto consultado. Fueron de solo lectura y no intercambiaron hallazgos.

## S7-D-1 — Major: presupuesto global de almacenamiento

Target, sección «Ciclo de evaluación y conservación de evidencias»: «hasta 10 MiB por archivo y cinco evidencias por respuesta». El máximo individual no acota el volumen global compartido con SQLite. La misma sección conserva historia y «Docker, datos y recuperación» ubica base y evidencias en un directorio persistente común.

Propuesta: fijar capacidad y presupuesto de adjuntos, reserva operativa y comportamiento ante agotamiento; rechazar cargas antes de consumir esa reserva y preservar archivos históricos. El diseño no se modificó durante la revisión.

## Ajustes editoriales

- **S7-D-2 / S7-S-1 / S7-T-1 — Nit:** cambiar anuncios de decisiones futuras ya resueltas por referencias al contenido vigente.
- **S7-T-2 — Nit:** apartar de la aceptación activa los criterios que solo corresponderían a alternativas B no seleccionadas.
- **S7-T-3 — Nit:** conservar una sola aclaración de atribución de elecciones y eliminar repeticiones sin decisión adicional.
- **S7-T-4 — Nit:** definir localmente C/P/NC/NA/T al introducirlos.

Resultado bruto: 0 Blocker, 1 Major y 6 Nit. Las observaciones temporales se solapan; tras agruparlas hay 1 Major y 4 grupos Nit. Los conteos no equivalen a pruebas del sistema ni a correcciones aplicadas.

La revisión continúa a Stage 8 sin pausa, según la modalidad elegida.
